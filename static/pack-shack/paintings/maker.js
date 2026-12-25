/* Written by src/minecraft/painting-maker/build.mjs: do not edit by hand. Holds three.js (MIT, threejs.org). */
(()=>{var wu=0,Yl=1,Au=2;var Wr=1,Tu=2,er=3,ei=0,rn=1,Tn=2,ps=0,tr=1,$l=2,Jl=3,Zl=4,Eu=5;var ms=100,Cu=101,Ru=102,Iu=103,Pu=104,Lu=200,Du=201,Nu=202,Uu=203,Kl=204,jl=205,Ou=206,Fu=207,Bu=208,ku=209,zu=210,Gu=211,Vu=212,Hu=213,Wu=214,ia=0,sa=1,ra=2,Ys=3,aa=4,oa=5,la=6,ca=7,Ql=0,Xu=1,qu=2,En=0,ec=1,tc=2,nc=3,ic=4,sc=5,rc=6,ac=7;var oc=300,Si=301,Xi=302,Xr=303,qr=304,ha=1e3,qn=1001,ua=1002,mt=1003,Oa=1004;var lc=1005;var nn=1006,Yu=1007;var gs=1008;var an=1009,cc=1010,hc=1011,nr=1012,Fa=1013,kn=1014,Cn=1015,zn=1016,Ba=1017,ka=1018,_s=1020,uc=35902,dc=35899,fc=1021,pc=1022,gn=1023,Jn=1026,ti=1027,mc=1028,za=1029,qi=1030,Ga=1031;var Va=1033,Yr=33776,$r=33777,Jr=33778,Zr=33779,Ha=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,$a=37492,Ja=37496,Za=37488,Ka=37489,Kr=37490,ja=37491,Qa=37808,eo=37809,to=37810,no=37811,io=37812,so=37813,ro=37814,ao=37815,oo=37816,lo=37817,co=37818,ho=37819,uo=37820,fo=37821,po=36492,mo=36494,go=36495,_o=36283,xo=36284,jr=36285,yo=36286;var Rr=2300,da=2301,ta=2302,Gl=2303,Vl=2400,Hl=2401,Wl=2402;var $u=3200;var gc=0,Ju=1,bi="",fn="srgb",us="srgb-linear",Ir="linear",tt="srgb";var na=7680;var Zu=519,Ku=512,ju=513,Qu=514,_c=515,e3=516,t3=517,xc=518,yc=519,n3=35044;var Qr="300 es",wn=2e3,Pr=2001;function wf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Af={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Af.Float16Array=Float16Array);function Tf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function i3(){let n=Lr("canvas");return n.style.display="block",n}var eu={},$s=null;function vc(...n){let e="THREE."+n.shift();$s?$s("log",e,...n):console.log(e,...n)}function s3(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Oe(...n){n=s3(n);let e="THREE."+n.shift();if($s)$s("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ne(...n){n=s3(n);let e="THREE."+n.shift();if($s)$s("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Yn(...n){let e=n.join(" ");e in eu||(eu[e]=!0,Oe(...n))}function r3(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var a3={[ia]:ia,[ra]:la,[aa]:aa,[Ys]:oa,[sa]:sa,[la]:ra,[ca]:ca,[oa]:Ys},Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xl=Math.PI/180,fa=180/Math.PI;function e1(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]).toLowerCase()}function Ye(n,e,t){return Math.max(e,Math.min(t,n))}function Ef(n,e){return(n%e+e)%e}function yl(n,e,t){return(1-t)*n+t*e}function vo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Mc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Rf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var $e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*x;m<0&&(u=-u,f=-f,g=-g,x=-x,m=-m);let _=1-o;if(m<.9995){let S=Math.acos(m),E=Math.sin(S);_=Math.sin(_*S)/E,o=Math.sin(o*S)/E,l=l*_+u*o,c=c*_+f*o,h=h*_+g*o,d=d*_+x*o}else{l=l*_+u*o,c=c*_+f*o,h=h*_+g*o,d=d*_+x*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vl.copy(this).projectOnVector(e),this.sub(vl)}reflect(e){return this.sub(vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new V,tu=new Kn,Be=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=s[0],m=s[3],_=s[6],S=s[1],E=s[4],w=s[7],T=s[2],M=s[5],p=s[8];return r[0]=a*x+o*S+l*T,r[3]=a*m+o*E+l*M,r[6]=a*_+o*w+l*p,r[1]=c*x+h*S+d*T,r[4]=c*m+h*E+d*M,r[7]=c*_+h*w+d*p,r[2]=u*x+f*S+g*T,r[5]=u*m+f*E+g*M,r[8]=u*_+f*w+g*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ml.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new Be,nu=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){let n={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[us]:{primaries:e,whitePoint:i,transfer:Ir,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}var We=If();function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ds,pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ds===void 0&&(Ds=Lr("canvas")),Ds.width=e.width,Ds.height=e.height;let s=Ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ds}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vi(t[i]/255)*255):t[i]=vi(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pf=0,Js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=e1(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sl(s[a].image)):r.push(Sl(s[a]))}else r=Sl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Lf=0,bl=new V,ln=class n extends Zn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qn,s=qn,r=nn,a=gs,o=gn,l=an,c=n.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=e1(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bl).x}get height(){return this.source.getSize(bl).y}get depth(){return this.source.getSize(bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ha:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ha:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=oc;ln.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ye(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,w=(f+1)/2,T=(_+1)/2,M=(h+u)/4,p=(d+x)/4,b=(g+m)/4;return E>w&&E>T?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=M/i,r=p/i):w>T?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=M/s,r=b/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=p/r,s=b/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends Zn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends ma{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ki=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,d,u,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,u,f,g,x,m)}set(e,t,i,s,r,a,o,l,c,h,d,u,f,g,x,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=g,_[11]=x,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Df,e,Nf)}lookAt(e,t,i){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),Ui.crossVectors(i,un),Ui.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ui.crossVectors(i,un)),Ui.normalize(),I1.crossVectors(un,Ui),s[0]=Ui.x,s[4]=I1.x,s[8]=un.x,s[1]=Ui.y,s[5]=I1.y,s[9]=un.y,s[2]=Ui.z,s[6]=I1.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],m=i[10],_=i[14],S=i[3],E=i[7],w=i[11],T=i[15],M=s[0],p=s[4],b=s[8],I=s[12],R=s[1],U=s[5],G=s[9],N=s[13],B=s[2],H=s[6],Q=s[10],z=s[14],ee=s[3],J=s[7],te=s[11],_e=s[15];return r[0]=a*M+o*R+l*B+c*ee,r[4]=a*p+o*U+l*H+c*J,r[8]=a*b+o*G+l*Q+c*te,r[12]=a*I+o*N+l*z+c*_e,r[1]=h*M+d*R+u*B+f*ee,r[5]=h*p+d*U+u*H+f*J,r[9]=h*b+d*G+u*Q+f*te,r[13]=h*I+d*N+u*z+f*_e,r[2]=g*M+x*R+m*B+_*ee,r[6]=g*p+x*U+m*H+_*J,r[10]=g*b+x*G+m*Q+_*te,r[14]=g*I+x*N+m*z+_*_e,r[3]=S*M+E*R+w*B+T*ee,r[7]=S*p+E*U+w*H+T*J,r[11]=S*b+E*G+w*Q+T*te,r[15]=S*I+E*N+w*z+T*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],x=e[7],m=e[11],_=e[15],S=l*f-c*u,E=o*f-c*d,w=o*u-l*d,T=a*f-c*h,M=a*u-l*h,p=a*d-o*h;return t*(x*S-m*E+_*w)-i*(g*S-m*T+_*M)+s*(g*E-x*T+_*p)-r*(g*w-x*M+m*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],x=e[13],m=e[14],_=e[15],S=t*o-i*a,E=t*l-s*a,w=t*c-r*a,T=i*l-s*o,M=i*c-r*o,p=s*c-r*l,b=h*x-d*g,I=h*m-u*g,R=h*_-f*g,U=d*m-u*x,G=d*_-f*x,N=u*_-f*m,B=S*N-E*G+w*U+T*R-M*I+p*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return e[0]=(o*N-l*G+c*U)*H,e[1]=(s*G-i*N-r*U)*H,e[2]=(x*p-m*M+_*T)*H,e[3]=(u*M-d*p-f*T)*H,e[4]=(l*R-a*N-c*I)*H,e[5]=(t*N-s*R+r*I)*H,e[6]=(m*w-g*p-_*E)*H,e[7]=(h*p-u*w+f*E)*H,e[8]=(a*G-o*R+c*b)*H,e[9]=(i*R-t*G-r*b)*H,e[10]=(g*M-x*w+_*S)*H,e[11]=(d*w-h*M-f*S)*H,e[12]=(o*I-a*U-l*b)*H,e[13]=(t*U-i*I+s*b)*H,e[14]=(x*E-g*T-m*S)*H,e[15]=(h*T-d*E+u*S)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,x=a*h,m=a*d,_=o*d,S=l*c,E=l*h,w=l*d,T=i.x,M=i.y,p=i.z;return s[0]=(1-(x+_))*T,s[1]=(f+w)*T,s[2]=(g-E)*T,s[3]=0,s[4]=(f-w)*M,s[5]=(1-(u+_))*M,s[6]=(m+S)*M,s[7]=0,s[8]=(g+E)*p,s[9]=(m-S)*p,s[10]=(1-(u+x))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let c=1/a,h=1/o,d=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,t.setFromRotationMatrix(Nn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=wn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===wn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Pr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=wn,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===wn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Pr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ns=new V,Nn=new yt,Df=new V(0,0,0),Nf=new V(1,1,1),Ui=new V,I1=new V,un=new V,su=new yt,ru=new Kn,zi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(su,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ru.setFromEuler(this),this.setFromQuaternion(ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Uf=0,au=new V,Us=new Kn,pi=new yt,P1=new V,Ar=new V,Of=new V,Ff=new Kn,ou=new V(1,0,0),lu=new V(0,1,0),cu=new V(0,0,1),hu={type:"added"},Bf={type:"removed"},Os={type:"childadded",child:null},wl={type:"childremoved",child:null},Al=!0,Tl=!0,jn=class n extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=e1(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new zi,i=new Kn,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new Be}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Al,this.matrixWorldAutoUpdate=Tl,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(ou,e)}rotateY(e){return this.rotateOnAxis(lu,e)}rotateZ(e){return this.rotateOnAxis(cu,e)}translateOnAxis(e,t){return au.copy(e).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ou,e)}translateY(e){return this.translateOnAxis(lu,e)}translateZ(e){return this.translateOnAxis(cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?P1.copy(e):P1.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Ar,P1,this.up):pi.lookAt(P1,Ar,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(pi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hu),Os.child=e,this.dispatchEvent(Os),Os.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bf),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hu),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,Of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,Ff,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Al}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Al=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl=e}};jn.DEFAULT_UP=new V(0,1,0);var yi=class extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kf={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),_=this._getHandJoint(c,x);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new yi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},o3={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},as={h:0,s:0,l:0};function El(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=We.workingColorSpace){return this.r=e,this.g=t,this.b=i,We.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=We.workingColorSpace){if(e=Ef(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=El(a,r,e+1/3),this.g=El(a,r,e),this.b=El(a,r,e-1/3)}return We.colorSpaceToWorking(this,s),this}setStyle(e,t=fn){function i(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let i=o3[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return We.workingToColorSpace(Yt.copy(this),e),Math.round(Ye(Yt.r*255,0,255))*65536+Math.round(Ye(Yt.g*255,0,255))*256+Math.round(Ye(Yt.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(Yt.copy(this),t);let i=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=fn){We.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,i=Yt.g,s=Yt.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(as),Un.s===0&&(Un.h=as.h),as.s===0&&(as.h=Un.h);let i=yl(Un.h,as.h,t),s=yl(Un.s,as.s,t),r=yl(Un.l,as.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Ke;Ke.NAMES=o3;var Nr=class extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new V,mi=new V,Cl=new V,gi=new V,Fs=new V,Bs=new V,uu=new V,Rl=new V,Il=new V,Pl=new V,Ll=new gt,Dl=new gt,Nl=new gt,Ur=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){On.subVectors(s,t),mi.subVectors(i,t),Cl.subVectors(e,t);let a=On.dot(On),o=On.dot(mi),l=On.dot(Cl),c=mi.dot(mi),h=mi.dot(Cl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ll.setScalar(0),Dl.setScalar(0),Nl.setScalar(0),Ll.fromBufferAttribute(e,t),Dl.fromBufferAttribute(e,i),Nl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ll,r.x),a.addScaledVector(Dl,r.y),a.addScaledVector(Nl,r.z),a}static isFrontFacing(e,t,i,s){return On.subVectors(i,t),mi.subVectors(e,t),On.cross(mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),On.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Fs.subVectors(s,i),Bs.subVectors(r,i),Rl.subVectors(e,i);let l=Fs.dot(Rl),c=Bs.dot(Rl);if(l<=0&&c<=0)return t.copy(i);Il.subVectors(e,s);let h=Fs.dot(Il),d=Bs.dot(Il);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Fs,a);Pl.subVectors(e,r);let f=Fs.dot(Pl),g=Bs.dot(Pl);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Bs,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return uu.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(uu,o);let _=1/(m+x+u);return a=x*_,o=u*_,t.copy(i).addScaledVector(Fs,a).addScaledVector(Bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),L1.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),L1.copy(i.boundingBox)),L1.applyMatrix4(e.matrixWorld),this.union(L1)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Tr),D1.subVectors(this.max,Tr),ks.subVectors(e.a,Tr),zs.subVectors(e.b,Tr),Gs.subVectors(e.c,Tr),!Ul(zf,ks,zs,Gs,D1)))return!1;Oi.subVectors(zs,ks),Fi.subVectors(Gs,zs),os.subVectors(ks,Gs);let t=[0,-Oi.z,Oi.y,0,-Fi.z,Fi.y,0,-os.z,os.y,Oi.z,0,-Oi.x,Fi.z,0,-Fi.x,os.z,0,-os.x,-Oi.y,Oi.x,0,-Fi.y,Fi.x,0,-os.y,os.x,0];return Ul(t,ks,zs,Gs,D1)?(N1.crossVectors(Oi,Fi),t=[N1.x,N1.y,N1.z],Ul(t,ks,zs,Gs,D1)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new V,new V,new V,new V,new V,new V,new V,new V],Fn=new V,L1=new Gi,ks=new V,zs=new V,Gs=new V,Oi=new V,Fi=new V,os=new V,Tr=new V,D1=new V,N1=new V,ls=new V,zf=[1,0,0,0,1,0,0,0,1];function Ul(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ls.fromArray(n,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=e.dot(ls),c=t.dot(ls),h=i.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ct=new V,U1=new $e,Gf=0,$n=class extends Zn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=n3,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?Mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)U1.fromBufferAttribute(this,t),U1.applyMatrix3(e),this.setXY(t,U1.x,U1.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rf(e,this.array)}};var Or=class extends $n{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fr=class extends $n{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var on=class extends $n{constructor(e,t,i){super(new Float32Array(e),t,i)}},Vf=new Gi,Er=new V,Ol=new V,Ks=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Vf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);let t=Er.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Er,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(Ol)),this.expandByPoint(Er.copy(e.center).sub(Ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hf=0,bn=new yt,Fl=new jn,Vs=new V,dn=new Gi,Cr=new Gi,Wn=new V,O1=new V,F1=new V,Qn=class n extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=e1(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wf(e)?Fr:Or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Be().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,i){return bn.makeTranslation(e,t,i),this.applyMatrix4(bn),this}scale(e,t,i){return bn.makeScale(e,t,i),this.applyMatrix4(bn),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new on(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(O1.addVectors(this.boundingBox.min,dn.min),F1.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(O1),this.boundingBox.expandByPoint(F1)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(O1.addVectors(dn.min,Cr.min),F1.addVectors(dn.max,Cr.max),dn.expandByPoint(O1),dn.expandByPoint(F1)):(dn.expandByPoint(Cr.min),dn.expandByPoint(Cr.max))}dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Wn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wn.fromBufferAttribute(o,c),l&&(Vs.fromBufferAttribute(e,c),Wn.add(Vs)),s=Math.max(s,i.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new $n(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new V,l[I]=new V;let h=new V,d=new V,u=new V,f=new $e,g=new $e,x=new $e,m=new V,_=new V;function S(I,R,U){c[I]=c[R]=c[U]=1,h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,U),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,U),d.sub(h),u.sub(h),g.sub(f),x.sub(f);let G=1/(g.x*x.y-x.x*g.y);isFinite(G)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(G),_.copy(u).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(G),o[I].add(m),o[R].add(m),o[U].add(m),l[I].add(_),l[R].add(_),l[U].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,R=E.length;I<R;++I){let U=E[I],G=U.start,N=U.count;for(let B=G,H=Math.min(e.count,G+N);B<H;B+=3)S(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let w=new V,T=new V,M=new V,p=new V;function b(I){M.fromBufferAttribute(s,I),p.copy(M);let R=o[I];w.copy(R),w.sub(M.multiplyScalar(M.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),T.crossVectors(p,R);let G=T.dot(l[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,G)}for(let I=0,R=i.count;I<R;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new $n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,d=new V;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wn.fromBufferAttribute(e,t),Wn.normalize(),e.setXYZ(t,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let _=0;_<h;_++)u[g++]=c[f++]}return new $n(u,h,d)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bl=new V,Wf=new V,Xf=new Be,Bn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Bl.subVectors(i,t).cross(Wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Bl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Xf.getNormalMatrix(e),s=this.coplanarPoint(Bl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qf=0,ds=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=e1(),this.name="",this.type="Material",this.blending=tr,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=jl,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Bn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xi=new V,kl=new V,B1=new V,k1=new V,_a=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){kl.copy(e).add(t).multiplyScalar(.5),B1.copy(t).sub(e).normalize(),k1.copy(this.origin).sub(kl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(B1),o=k1.dot(this.direction),l=-k1.dot(B1),c=k1.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(kl).addScaledVector(B1,u),f}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let i=xi.dot(this.direction),s=xi.dot(xi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,_=i.x-a.x,S=i.y-a.y,E=i.z-a.z,w=Math.abs(l),T=Math.abs(c),M=Math.abs(h),p,b,I,R,U,G,N,B,H,Q,z,ee;if(w>=T&&w>=M?(I=l,G=d,H=g,ee=_,l>=0?(p=c,b=h,R=u,U=f,N=x,B=m,Q=S,z=E):(p=h,b=c,R=f,U=u,N=m,B=x,Q=E,z=S)):T>=M?(I=c,G=u,H=x,ee=S,c>=0?(p=h,b=l,R=f,U=d,N=m,B=g,Q=E,z=_):(p=l,b=h,R=d,U=f,N=g,B=m,Q=_,z=E)):(I=h,G=f,H=m,ee=E,h>=0?(p=l,b=c,R=d,U=u,N=g,B=x,Q=_,z=S):(p=c,b=l,R=u,U=d,N=x,B=g,Q=S,z=_)),I===0)return null;let J=p/I,te=b/I,_e=1/I,Se=R-J*G,ze=U-te*G,j=N-J*H,me=B-te*H,we=Q-J*ee,Pe=z-te*ee,fe=we*me-Pe*j,ke=Se*Pe-ze*we,wt=j*ze-me*Se;if(s){if(fe<0||ke<0||wt<0)return null}else if((fe<0||ke<0||wt<0)&&(fe>0||ke>0||wt>0))return null;let Re=fe+ke+wt;if(Re===0)return null;let Je=_e*(fe*G+ke*H+wt*ee);return(Re>0?Je<0:Je>0)?null:this.at(Je/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xa=class extends ds{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},du=new yt,cs=new _a,z1=new Ks,fu=new V,G1=new V,V1=new V,H1=new V,pu=new V,mu=new V,gu=new V,W1=new $e,X1=new $e,q1=new $e,zl=new gt,Y1=new gt,_u=new V,$1=new V,sn=class extends jn{constructor(e=new Qn,t=new xa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Y1.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(zl.fromBufferAttribute(a[c],t),o?Y1.addScaledVector(zl,d):Y1.addScaledVector(zl.sub(i),d))}i.add(Y1)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),z1.copy(i.boundingSphere),z1.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(z1.containsPoint(cs.origin)===!1&&(cs.intersectSphere(z1,fu)===null||cs.origin.distanceToSquared(fu)>(e.far-e.near)**2))&&(du.copy(r).invert(),cs.copy(e.ray).applyMatrix4(du),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],_=a[m.materialIndex],S=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=S,T=E;w<T;w+=3){let M=o.getX(w),p=o.getX(w+1),b=o.getX(w+2);s=J1(this,_,e,i,c,h,d,M,p,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,_=x;m<_;m+=3){let S=o.getX(m),E=o.getX(m+1),w=o.getX(m+2);s=J1(this,a,e,i,c,h,d,S,E,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],_=a[m.materialIndex],S=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=S,T=E;w<T;w+=3){let M=w,p=w+1,b=w+2;s=J1(this,_,e,i,c,h,d,M,p,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,_=x;m<_;m+=3){let S=m,E=m+1,w=m+2;s=J1(this,a,e,i,c,h,d,S,E,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Yf(n,e,t,i,s,r,a,o){let l;if(e.side===rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ei,o),l===null)return null;$1.copy(o),$1.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo($1);return c<t.near||c>t.far?null:{distance:c,point:$1.clone(),object:n}}function J1(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,G1),n.getVertexAttribute("position",l,V1),n.getVertexAttribute("position",c,H1);let h=Yf(n,e,t,i,G1,V1,H1,_u);if(h){let d=new V;Ur.getBarycoord(_u,G1,V1,H1,d),s&&(n.getVertexAttribute("uv",o,W1),n.getVertexAttribute("uv",l,X1),n.getVertexAttribute("uv",c,q1),h.uv=new $e().addScaledVector(W1,d.x).addScaledVector(X1,d.y).addScaledVector(q1,d.z)),r&&(n.getVertexAttribute("uv1",o,W1),n.getVertexAttribute("uv1",l,X1),n.getVertexAttribute("uv1",c,q1),h.uv1=new $e().addScaledVector(W1,d.x).addScaledVector(X1,d.y).addScaledVector(q1,d.z)),a&&(n.getVertexAttribute("normal",o,pu),n.getVertexAttribute("normal",l,mu),n.getVertexAttribute("normal",c,gu),h.normal=new V().addScaledVector(pu,d.x).addScaledVector(mu,d.y).addScaledVector(gu,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};Ur.getNormal(G1,V1,H1,u.normal),h.face=u,h.barycoord=d}return h}var ya=class extends ln{constructor(e=null,t=1,i=1,s,r,a,o,l,c=mt,h=mt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=new Ks,$f=new $e(.5,.5),Z1=new V,fs=class{constructor(e=new Bn,t=new Bn,i=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=wn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],m=r[10],_=r[11],S=r[12],E=r[13],w=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,_-g,T-S).normalize(),s[1].setComponents(c+a,f+h,_+g,T+S).normalize(),s[2].setComponents(c+o,f+d,_+x,T+E).normalize(),s[3].setComponents(c-o,f-d,_-x,T-E).normalize(),i)s[4].setComponents(l,u,m,w).normalize(),s[5].setComponents(c-l,f-u,_-m,T-w).normalize();else if(s[4].setComponents(c-l,f-u,_-m,T-w).normalize(),t===wn)s[5].setComponents(c+l,f+u,_+m,T+w).normalize();else if(t===Pr)s[5].setComponents(l,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);let t=$f.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Z1.x=s.normal.x>0?e.max.x:e.min.x,Z1.y=s.normal.y>0?e.max.y:e.min.y,Z1.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Z1)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xu=new yt,va=class n{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];xu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new fs),i[s].setFromProjectionMatrix(xu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Br=class extends ln{constructor(e=[],t=Si,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Mi=class extends ln{constructor(e,t,i=kn,s,r,a,o=mt,l=mt,c,h=Jn,d=1){if(h!==Jn&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},kr=class extends Mi{constructor(e,t=kn,i=Si,s,r,a=mt,o=mt,l,c=Jn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zr=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},js=class n extends Qn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new on(c,3)),this.setAttribute("normal",new on(h,3)),this.setAttribute("uv",new on(d,2));function g(x,m,_,S,E,w,T,M,p,b,I){let R=w/p,U=T/b,G=w/2,N=T/2,B=M/2,H=p+1,Q=b+1,z=0,ee=0,J=new V;for(let te=0;te<Q;te++){let _e=te*U-N;for(let Se=0;Se<H;Se++){let ze=Se*R-G;J[x]=ze*S,J[m]=_e*E,J[_]=B,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[_]=M>0?1:-1,h.push(J.x,J.y,J.z),d.push(Se/p),d.push(1-te/b),z+=1}}for(let te=0;te<b;te++)for(let _e=0;_e<p;_e++){let Se=u+_e+H*te,ze=u+_e+H*(te+1),j=u+(_e+1)+H*(te+1),me=u+(_e+1)+H*te;l.push(Se,ze,me),l.push(ze,j,me),ee+=6}o.addGroup(f,ee,I),f+=ee,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gr=class n extends Qn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],x=[],m=[];for(let _=0;_<h;_++){let S=_*u-a;for(let E=0;E<c;E++){let w=E*d-r;g.push(w,-S,0),x.push(0,0,1),m.push(E/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let S=0;S<o;S++){let E=S+c*_,w=S+c*(_+1),T=S+1+c*(_+1),M=S+1+c*_;f.push(E,w,M),f.push(w,T,M)}this.setIndex(f),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(x,3)),this.setAttribute("uv",new on(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function xs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(yu(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(yu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function $t(n){let e={};for(let t=0;t<n.length;t++){let i=xs(n[t]);for(let s in i)e[s]=i[s]}return e}function yu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Jf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Sc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var l3={clone:xs,merge:$t},Zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends ds{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zf,this.fragmentShader=Kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=Jf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new $e().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m4":this.uniforms[i].value=new yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ma=class extends An{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Sa=class extends ds{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ba=class extends ds{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function K1(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Vi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wa=class extends Vi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hl:r=e,o=2*t-i;break;case Wl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hl:a=e,l=2*i-t;break;case Wl:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,_=-u*m+2*u*x-u*g,S=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,E=(-1-f)*m+(1.5+f)*x+.5*g,w=f*m-f*x;for(let T=0;T!==o;++T)r[T]=_*a[h+T]+S*a[c+T]+E*a[l+T]+w*a[d+T];return r}},Aa=class extends Vi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ta=class extends Vi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ea=class extends Vi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-t)/(s-t),x=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let x=a[c+g],m=a[l+g],_=f*u+g*2,S=d[_],E=d[_+1],w=e*u+g*2,T=h[w],M=h[w+1],p=Qf(i,t,S,T,s);r[g]=c3(p,x,E,M,m)}return r}};function c3(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function jf(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Qf(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=c3(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=jf(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var mn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hs(t,this.TimeBufferType),this.values=Hs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Hs(e.times,Array),values:Hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),K1(e.settings)&&(i.settings={inTangents:Hs(e.settings.inTangents,Array),outTangents:Hs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ea(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case da:t=this.InterpolantFactoryMethodLinear;break;case ta:t=this.InterpolantFactoryMethodSmooth;break;case Gl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Oe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return ta;case this.InterpolantFactoryMethodBezier:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;K1(this.settings)&&(vu(this.settings.inTangents,e),vu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;K1(this.settings)&&(Mu(this.settings.inTangents,e),Mu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ne("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Tf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ta,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,K1(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Mu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=da;var Hi=class extends mn{constructor(e,t,i){super(e,t,i)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Rr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}};Ca.prototype.ValueTypeName="color";var Ra=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}};Ra.prototype.ValueTypeName="number";var Ia=class extends Vi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vr=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends mn{constructor(e,t,i){super(e,t,i)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Rr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}};Pa.prototype.ValueTypeName="vector";var La=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},h3=new La,Da=class{constructor(e){this.manager=e!==void 0?e:h3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var j1=new V,Q1=new Kn,Xn=new V,Hr=class extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(j1,Q1,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(j1,Q1,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(j1,Q1,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(j1,Q1,Xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bi=new V,Su=new $e,bu=new $e,tn=class extends Hr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Su,bu),t.subVectors(bu,Su)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Na=class extends Hr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ws=-90,Xs=1,Qs=class extends jn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Ws,Xs,e,t);s.layers=this.layers,this.add(s);let r=new tn(Ws,Xs,e,t);r.layers=this.layers,this.add(r);let a=new tn(Ws,Xs,e,t);a.layers=this.layers,this.add(a);let o=new tn(Ws,Xs,e,t);o.layers=this.layers,this.add(o);let l=new tn(Ws,Xs,e,t);l.layers=this.layers,this.add(l);let c=new tn(Ws,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ua=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bc="\\[\\]\\.:\\/",e2=new RegExp("["+bc+"]","g"),wc="[^"+bc+"]",t2="[^"+bc.replace("\\.","")+"]",n2=/((?:WC+[\/:])*)/.source.replace("WC",wc),i2=/(WCOD+)?/.source.replace("WCOD",t2),s2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),r2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),a2=new RegExp("^"+n2+i2+s2+r2+"$"),o2=["material","materials","bones","map"],ea=["__proto__","constructor","prototype"],Xl=class{constructor(e,t,i){let s=i||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e2,"")}static parseTrackName(e){let t=a2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);o2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ea.includes(i)||ea.includes(t.objectIndex)||ea.includes(s)||ea.includes(r)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Xl;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Im=new Float32Array(1);var ql=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Ac(n,e,t,i){let s=l2(i);switch(t){case fc:return n*e;case mc:return n*e/s.components*s.byteLength;case za:return n*e/s.components*s.byteLength;case qi:return n*e*2/s.components*s.byteLength;case Ga:return n*e*2/s.components*s.byteLength;case pc:return n*e*3/s.components*s.byteLength;case gn:return n*e*4/s.components*s.byteLength;case Va:return n*e*4/s.components*s.byteLength;case Yr:case $r:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jr:case Zr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wa:case qa:return Math.max(n,16)*Math.max(e,8)/4;case Ha:case Xa:return Math.max(n,8)*Math.max(e,8)/2;case Ya:case $a:case Za:case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ja:case Kr:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case to:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case no:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case io:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case so:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ro:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ao:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case oo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case lo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case co:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ho:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case uo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case po:case mo:case go:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _o:case xo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case jr:case yo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l2(n){switch(n){case an:case cc:return{byteLength:1,components:1};case nr:case hc:case zn:return{byteLength:2,components:1};case Ba:case ka:return{byteLength:2,components:4};case kn:case Fa:case Cn:return{byteLength:4,components:1};case uc:case dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function L3(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function h2(n){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let x=u[f],m=u[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let g=0,x=u.length;g<x;g++){let m=u[g];n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var u2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d2=`#ifdef USE_ALPHAHASH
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
#endif`,f2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_2=`#ifdef USE_AOMAP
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
#endif`,x2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y2=`#ifdef USE_BATCHING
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
#endif`,v2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w2=`#ifdef USE_IRIDESCENCE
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
#endif`,A2=`#ifdef USE_BUMPMAP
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
#endif`,T2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,L2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,N2=`#define PI 3.141592653589793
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
} // validated`,U2=`vec3 transformedNormal = objectNormal;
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
#endif`,O2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z2="gl_FragColor = linearToOutputTexel( gl_FragColor );",G2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V2=`#ifdef USE_ENVMAP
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
#endif`,H2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,W2=`#ifdef USE_ENVMAP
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
#endif`,X2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q2=`#ifdef USE_ENVMAP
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
#endif`,Y2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K2=`#ifdef USE_GRADIENTMAP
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
}`,j2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n0=`#ifdef USE_ANISOTROPY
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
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
#endif`,l0=`uniform sampler2D dfgLUT;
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
}`,c0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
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
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,up=`uniform sampler2D t2D;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`uniform float backgroundBlurriness;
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`#include <common>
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
}`,_p=`#if DEPTH_PACKING == 3200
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
}`,xp=`#define DISTANCE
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
}`,yp=`#define DISTANCE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,bp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Tp=`#define LAMBERT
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
}`,Ep=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Rp=`#define MATCAP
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
}`,Ip=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,Lp=`#define PHONG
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
}`,Dp=`#define PHONG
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
}`,Np=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Op=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Bp=`uniform float size;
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
}`,kp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Gp=`uniform vec3 color;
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
}`,Vp=`uniform float rotation;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:u2,alphahash_pars_fragment:d2,alphamap_fragment:f2,alphamap_pars_fragment:p2,alphatest_fragment:m2,alphatest_pars_fragment:g2,aomap_fragment:_2,aomap_pars_fragment:x2,batching_pars_vertex:y2,batching_vertex:v2,begin_vertex:M2,beginnormal_vertex:S2,bsdfs:b2,iridescence_fragment:w2,bumpmap_pars_fragment:A2,clipping_planes_fragment:T2,clipping_planes_pars_fragment:E2,clipping_planes_pars_vertex:C2,clipping_planes_vertex:R2,color_fragment:I2,color_pars_fragment:P2,color_pars_vertex:L2,color_vertex:D2,common:N2,defaultnormal_vertex:U2,displacementmap_pars_vertex:O2,displacementmap_vertex:F2,emissivemap_fragment:B2,emissivemap_pars_fragment:k2,colorspace_fragment:z2,colorspace_pars_fragment:G2,envmap_fragment:V2,envmap_common_pars_fragment:H2,envmap_pars_fragment:W2,envmap_pars_vertex:X2,envmap_physical_pars_fragment:n0,envmap_vertex:q2,fog_vertex:Y2,fog_pars_vertex:$2,fog_fragment:J2,fog_pars_fragment:Z2,gradientmap_pars_fragment:K2,lightmap_pars_fragment:j2,lights_lambert_fragment:Q2,lights_lambert_pars_fragment:e0,lights_pars_begin:t0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:a0,lights_physical_fragment:o0,lights_physical_pars_fragment:l0,lights_fragment_begin:c0,lights_fragment_maps:h0,lights_fragment_end:u0,lightprobes_pars_fragment:d0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:_0,map_pars_fragment:x0,map_particle_fragment:y0,map_particle_pars_fragment:v0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:S0,morphinstance_vertex:b0,morphcolor_vertex:w0,morphnormal_vertex:A0,morphtarget_pars_vertex:T0,morphtarget_vertex:E0,normal_fragment_begin:C0,normal_fragment_maps:R0,normal_pars_fragment:I0,normal_pars_vertex:P0,normal_vertex:L0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:O0,iridescence_pars_fragment:F0,opaque_fragment:B0,packing:k0,premultiplied_alpha_fragment:z0,project_vertex:G0,dithering_fragment:V0,dithering_pars_fragment:H0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:Y0,shadowmap_vertex:$0,shadowmask_pars_fragment:J0,skinbase_vertex:Z0,skinning_pars_vertex:K0,skinning_vertex:j0,skinnormal_vertex:Q0,specularmap_fragment:ep,specularmap_pars_fragment:tp,tonemapping_fragment:np,tonemapping_pars_fragment:ip,transmission_fragment:sp,transmission_pars_fragment:rp,uv_pars_fragment:ap,uv_pars_vertex:op,uv_vertex:lp,worldpos_vertex:cp,background_vert:hp,background_frag:up,backgroundCube_vert:dp,backgroundCube_frag:fp,cube_vert:pp,cube_frag:mp,depth_vert:gp,depth_frag:_p,distance_vert:xp,distance_frag:yp,equirect_vert:vp,equirect_frag:Mp,linedashed_vert:Sp,linedashed_frag:bp,meshbasic_vert:wp,meshbasic_frag:Ap,meshlambert_vert:Tp,meshlambert_frag:Ep,meshmatcap_vert:Cp,meshmatcap_frag:Rp,meshnormal_vert:Ip,meshnormal_frag:Pp,meshphong_vert:Lp,meshphong_frag:Dp,meshphysical_vert:Np,meshphysical_frag:Up,meshtoon_vert:Op,meshtoon_frag:Fp,points_vert:Bp,points_frag:kp,shadow_vert:zp,shadow_frag:Gp,sprite_vert:Vp,sprite_frag:Hp},i1=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new js(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:ps});r.uniforms.tEquirect.value=t;let a=new sn(s,r),o=t.minFilter;return t.minFilter===gs&&(t.minFilter=nn),new Qs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},bo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qs(1,10,null),this._boxMesh=new sn(new js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Si||e.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=d3(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=u3(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d3(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u3(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wo(n,e,t){return new i1(n,{minFilter:gs,generateMipmaps:e,type:zn,colorSpace:us,depthBuffer:t})}function sr(n,e,t){return new An({name:n,uniforms:e,vertexShader:Ge.cube_vert,fragmentShader:t,side:rn,blending:ps,depthTest:!1,depthWrite:!1})}function u3(n){return sr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function d3(n){return sr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wp=256,f3=256,Xp=512,Cc=class{constructor(e){this._cubeMapGenerator=new bo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(vo(6/r),16),Wp),o=Math.min(2*a,f3),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=wo(a,!1,!1),i.texture.minFilter=nn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=qp());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Si||e.mapping===Xi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(vo(s),f3),Xp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function qp(){return sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ge={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},ii={basic:{uniforms:$t([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:$t([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:$t([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:$t([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:$t([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:$t([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:$t([ge.points,ge.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:$t([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:$t([ge.common,ge.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:$t([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:$t([ge.sprite,ge.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:$t([ge.common,ge.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:$t([ge.lights,ge.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};ii.physical={uniforms:$t([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Mo={r:0,b:0,g:0},Yp=new yt,D3=new Be;D3.set(-1,0,0,0,1,0,0,0,1);function $p(n,e,t,i,s,r){let a=new Ke(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function x(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let p=M.mapping;(p===Si||p===Xi||p===Xr||p===qr)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=e.get(M)}return M}function m(T){let M=T.background,p=f.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(T,p));let b=T.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==b){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Cc(n)),p.renderTarget=g.fromTexture(M,b,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function _(T){let M=!1,p=x(T);p===null?E(a,o):p&&p.isColor&&(E(p,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(T,M){let p=x(M);p&&p.isCubeTexture?(c===void 0&&(c=new sn(new js(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:xs(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yp.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(D3),c.material.toneMapped=We.getTransfer(p.colorSpace)!==tt,(h!==p||d!==p.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new sn(new Gr(2,2),new An({name:"BackgroundMaterial",uniforms:xs(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=We.getTransfer(p.colorSpace)!==tt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,M){T.getRGB(Mo,Sc(n)),t.buffers.color.setClear(Mo.r,Mo.g,Mo.b,M,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:_,addToRenderList:S,dispose:w}}function Jp(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(U,G,N,B,H){let Q=!1,z=d(U,B,N,G);r!==z&&(r=z,c(r.object)),Q=f(U,B,N,H),Q&&g(U,B,N,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,w(U,G,N,B),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function d(U,G,N,B){let H=B.wireframe===!0,Q=i[G.id];Q===void 0&&(Q={},i[G.id]=Q);let z=U.isInstancedMesh===!0?U.id:0,ee=Q[z];ee===void 0&&(ee={},Q[z]=ee);let J=ee[N.id];J===void 0&&(J={},ee[N.id]=J);let te=J[H];return te===void 0&&(te=u(l()),J[H]=te),te}function u(U){let G=[],N=[],B=[];for(let H=0;H<t;H++)G[H]=0,N[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:N,attributeDivisors:B,object:U,attributes:{},index:null}}function f(U,G,N,B){let H=r.attributes,Q=G.attributes,z=0,ee=N.getAttributes();for(let J in ee)if(ee[J].location>=0){let _e=H[J],Se=Q[J];if(Se===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(Se=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(Se=U.instanceColor)),_e===void 0||_e.attribute!==Se||Se&&_e.data!==Se.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function g(U,G,N,B){let H={},Q=G.attributes,z=0,ee=N.getAttributes();for(let J in ee)if(ee[J].location>=0){let _e=Q[J];_e===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(_e=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(_e=U.instanceColor));let Se={};Se.attribute=_e,_e&&_e.data&&(Se.data=_e.data),H[J]=Se,z++}r.attributes=H,r.attributesNum=z,r.index=B}function x(){let U=r.newAttributes;for(let G=0,N=U.length;G<N;G++)U[G]=0}function m(U){_(U,0)}function _(U,G){let N=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;N[U]=1,B[U]===0&&(n.enableVertexAttribArray(U),B[U]=1),H[U]!==G&&(n.vertexAttribDivisor(U,G),H[U]=G)}function S(){let U=r.newAttributes,G=r.enabledAttributes;for(let N=0,B=G.length;N<B;N++)G[N]!==U[N]&&(n.disableVertexAttribArray(N),G[N]=0)}function E(U,G,N,B,H,Q,z){z===!0?n.vertexAttribIPointer(U,G,N,H,Q):n.vertexAttribPointer(U,G,N,B,H,Q)}function w(U,G,N,B){x();let H=B.attributes,Q=N.getAttributes(),z=G.defaultAttributeValues;for(let ee in Q){let J=Q[ee];if(J.location>=0){let te=H[ee];if(te===void 0&&(ee==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),ee==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){let _e=te.normalized,Se=te.itemSize,ze=e.get(te);if(ze===void 0)continue;let j=ze.buffer,me=ze.type,we=ze.bytesPerElement,Pe=me===n.INT||me===n.UNSIGNED_INT||te.gpuType===Fa;if(te.isInterleavedBufferAttribute){let fe=te.data,ke=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,wt=te.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Re=0;Re<J.locationSize;Re++)_(J.location+Re,fe.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Re=0;Re<J.locationSize;Re++)m(J.location+Re);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Re=0;Re<J.locationSize;Re++)E(J.location+Re,Se/J.locationSize,me,_e,ke*we,(wt+Se/J.locationSize*Re)*we,Pe)}else{if(te.isInstancedBufferAttribute){for(let fe=0;fe<J.locationSize;fe++)_(J.location+fe,te.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let fe=0;fe<J.locationSize;fe++)m(J.location+fe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let fe=0;fe<J.locationSize;fe++)E(J.location+fe,Se/J.locationSize,me,_e,Se*we,Se/J.locationSize*fe*we,Pe)}}else if(z!==void 0){let _e=z[ee];if(_e!==void 0)switch(_e.length){case 2:n.vertexAttrib2fv(J.location,_e);break;case 3:n.vertexAttrib3fv(J.location,_e);break;case 4:n.vertexAttrib4fv(J.location,_e);break;default:n.vertexAttrib1fv(J.location,_e)}}}}S()}function T(){I();for(let U in i){let G=i[U];for(let N in G){let B=G[N];for(let H in B){let Q=B[H];for(let z in Q)h(Q[z].object),delete Q[z];delete B[H]}}delete i[U]}}function M(U){if(i[U.id]===void 0)return;let G=i[U.id];for(let N in G){let B=G[N];for(let H in B){let Q=B[H];for(let z in Q)h(Q[z].object),delete Q[z];delete B[H]}}delete i[U.id]}function p(U){for(let G in i){let N=i[G];for(let B in N){let H=N[B];if(H[U.id]===void 0)continue;let Q=H[U.id];for(let z in Q)h(Q[z].object),delete Q[z];delete H[U.id]}}}function b(U){for(let G in i){let N=i[G],B=U.isInstancedMesh===!0?U.id:0,H=N[B];if(H!==void 0){for(let Q in H){let z=H[Q];for(let ee in z)h(z[ee].object),delete z[ee];delete H[Q]}delete N[B],Object.keys(N).length===0&&delete i[G]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Zp(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Kp(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==gn&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==an&&p!==Cn&&!b&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:w,maxSamples:T,samples:M}}function jp(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Bn,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,_=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:i,E=S*4,w=_.clippingState||null;l.value=w,w=h(g,u,E,f);for(let T=0;T!==E;++T)w[T]=t[T];_.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let _=f+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<_)&&(m=new Float32Array(_));for(let E=0,w=f;E!==x;++E,w+=4)a.copy(d[E]).applyMatrix4(S,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var p3=256,Qp=3,e4=20,N3=256,U3=16,t4=3,n4=new V,i4=new Ke,Ao=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=n4}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(i4));let m=new Qs(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(p3,vo(e))}_fromTexture(e,t){e.mapping===Si||e.mapping===Xi?this._setSize(e.image.length===0?p3:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=wo(e,!1,!1),i=Math.log2(e)-Qp;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=s4(),this._integrationMaterial=r4());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/U3);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-t4)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(N3*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=a4());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function s4(){return sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${N3}u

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
	`)}function r4(){return sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:U3}},`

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
	`)}function a4(){return sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e4}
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
	`)}function o4(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Xr||f===qr)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new i1(g.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Xr||f===qr,x=f===Si||f===Xi;if(g||x){let m=t.get(u),_=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return i===null&&(i=new Ao(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return g&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new Ao(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Xr?u.mapping=Si:f===qr&&(u.mapping=Xi),u}function l(u){let f=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function l4(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Yn("WebGLRenderer: "+i+" extension not supported."),s}}}function c4(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,_=0;if(m===void 0)return;let S=x!==null?x.count:m.count-1,E=m.count>=65535?Fr:Or,w=new E(Math.ceil(S/3)*6,1),T=w.array;if(x!==null){let p=x.array;_=x.version;for(let b=0,I=0;b<S;b+=3){let R=p[b+0],U=p[b+1],G=p[b+2];T[I++]=R,T[I++]=U,T[I++]=U,T[I++]=G,T[I++]=G,T[I++]=R}}else{_=m.version;for(let p=0,b=0;p<S;p+=3){let I=p+0,R=p+1,U=p+2;T[b++]=I,T[b++]=R,T[b++]=R,T[b++]=U,T[b++]=U,T[b++]=I}}w.version=_;let M=r.get(g);M&&e.remove(M),r.set(g,w)}function u(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function h4(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function u4(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function d4(n,e,t){let i=new WeakMap,s=new gt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let I=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let w=o.attributes.position.count*E,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let M=new Float32Array(w*T*4*d),p=new ki(M,w,T,d);p.type=Cn,p.needsUpdate=!0;let b=E*4;for(let R=0;R<d;R++){let U=m[R],G=_[R],N=S[R],B=w*T*4*R;for(let H=0;H<U.count;H++){let Q=H*b;f===!0&&(s.fromBufferAttribute(U,H),M[B+Q+0]=s.x,M[B+Q+1]=s.y,M[B+Q+2]=s.z,M[B+Q+3]=0),g===!0&&(s.fromBufferAttribute(G,H),M[B+Q+4]=s.x,M[B+Q+5]=s.y,M[B+Q+6]=s.z,M[B+Q+7]=0),x===!0&&(s.fromBufferAttribute(N,H),M[B+Q+8]=s.x,M[B+Q+9]=s.y,M[B+Q+10]=s.z,M[B+Q+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new $e(w,T)},i.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function f4(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var p4={[ec]:"LINEAR_TONE_MAPPING",[tc]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[ic]:"ACES_FILMIC_TONE_MAPPING",[rc]:"AGX_TONE_MAPPING",[ac]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};function m4(n,e,t,i,s,r){let a=new pn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Qn;h.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new on([0,2,0,0,2,0],2));let d=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new sn(h,d),f=new Na(-1,1,1,-1,0,1),g=null,x=null,m=!1,_,S=null,E=[],w=!1,T=performance.now();this.setSize=function(M,p){a.setSize(M,p),o!==null&&o.setSize(M,p),l!==null&&l.setSize(M,p);for(let b=0;b<E.length;b++){let I=E[b];I.setSize&&I.setSize(M,p)}},this.setEffects=function(M){E=M,w=E.length>0&&E[0].isRenderPass===!0;let p=a.width,b=a.height;E.length>0&&o===null&&(o=new pn(p,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(p,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Mi(p,b),r===!0&&(c.format=ti,c.type=_s)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<E.length;R++){let U=E[R];U.setSize&&U.setSize(p,b),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(M,p){if(m||M.toneMapping===En&&E.length===0)return!1;if(S=p,p!==null){let b=p.width,I=p.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return w===!1&&M.setRenderTarget(a),_=M.toneMapping,M.toneMapping=En,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=_,m=!0;let p=performance.now(),b=(p-T)/1e3;T=p;let I=a,R=o;for(let U=0;U<E.length;U++){let G=E[U];G.enabled!==!1&&(G.render(M,R,I,b),G.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(g!==M.outputColorSpace||x!==M.toneMapping){g=M.outputColorSpace,x=M.toneMapping,d.defines={},We.getTransfer(g)===tt&&(d.defines.SRGB_TRANSFER="");let U=p4[x];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(S),M.render(u,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var O3=new ln,F3=new Mi(1,1),B3=new kr(1),k3=new ki,z3=new ga,G3=new Br,m3=[],g3=[],_3=new Float32Array(16),x3=new Float32Array(9),y3=new Float32Array(4);function rr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=m3[s];if(r===void 0&&(r=new Float32Array(s),m3[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Eo(n,e){let t=g3[e];t===void 0&&(t=new Int32Array(e),g3[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function g4(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function x4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function y4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function v4(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;y3.set(i),n.uniformMatrix2fv(this.addr,!1,y3),Nt(t,i)}}function M4(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;x3.set(i),n.uniformMatrix3fv(this.addr,!1,x3),Nt(t,i)}}function S4(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;_3.set(i),n.uniformMatrix4fv(this.addr,!1,_3),Nt(t,i)}}function b4(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function w4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function A4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function T4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function E4(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function C4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function R4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function I4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function Co(n){return n.version===0&&(n.compareFunction=yc,n.needsUpdate=!0),n}function P4(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Co(F3):r=O3,t.setTexture2D(e||r,s)}function L4(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||z3,s)}function D4(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Co(B3):r=G3,t.setTextureCube(e||r,s)}function N4(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||k3,s)}function U4(n){switch(n){case 5126:return g4;case 35664:return _4;case 35665:return x4;case 35666:return y4;case 35674:return v4;case 35675:return M4;case 35676:return S4;case 5124:case 35670:return b4;case 35667:case 35671:return w4;case 35668:case 35672:return A4;case 35669:case 35673:return T4;case 5125:return E4;case 36294:return C4;case 36295:return R4;case 36296:return I4;case 35678:case 36198:case 36298:case 36306:case 35682:return P4;case 35679:case 36299:case 36307:return L4;case 35680:case 36300:case 36308:case 36293:return D4;case 36289:case 36303:case 36311:case 36292:return N4}}function O4(n,e){n.uniform1fv(this.addr,e)}function F4(n,e){let t=rr(e,this.size,2);n.uniform2fv(this.addr,t)}function B4(n,e){let t=rr(e,this.size,3);n.uniform3fv(this.addr,t)}function k4(n,e){let t=rr(e,this.size,4);n.uniform4fv(this.addr,t)}function z4(n,e){let t=rr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function G4(n,e){let t=rr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function V4(n,e){let t=rr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function H4(n,e){n.uniform1iv(this.addr,e)}function W4(n,e){n.uniform2iv(this.addr,e)}function X4(n,e){n.uniform3iv(this.addr,e)}function q4(n,e){n.uniform4iv(this.addr,e)}function Y4(n,e){n.uniform1uiv(this.addr,e)}function $4(n,e){n.uniform2uiv(this.addr,e)}function J4(n,e){n.uniform3uiv(this.addr,e)}function Z4(n,e){n.uniform4uiv(this.addr,e)}function K4(n,e,t){let i=this.cache,s=e.length,r=Eo(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Co(F3):a=O3;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function j4(n,e,t){let i=this.cache,s=e.length,r=Eo(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||z3,r[a])}function Q4(n,e,t){let i=this.cache,s=e.length,r=Eo(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Co(B3):a=G3;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function e5(n,e,t){let i=this.cache,s=e.length,r=Eo(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||k3,r[a])}function t5(n){switch(n){case 5126:return O4;case 35664:return F4;case 35665:return B4;case 35666:return k4;case 35674:return z4;case 35675:return G4;case 35676:return V4;case 5124:case 35670:return H4;case 35667:case 35671:return W4;case 35668:case 35672:return X4;case 35669:case 35673:return q4;case 5125:return Y4;case 36294:return $4;case 36295:return J4;case 36296:return Z4;case 35678:case 36198:case 36298:case 36306:case 35682:return K4;case 35679:case 36299:case 36307:return j4;case 35680:case 36300:case 36308:case 36293:return Q4;case 36289:case 36303:case 36311:case 36292:return e5}}var Rc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=U4(t.type)}},Ic=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t5(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function v3(n,e){n.seq.push(e),n.map[e.id]=e}function n5(n,e,t){let i=n.name,s=i.length;for(Tc.lastIndex=0;;){let r=Tc.exec(i),a=Tc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){v3(t,c===void 0?new Rc(o,n,e):new Ic(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Pc(o),v3(t,d)),t=d}}}var ir=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);n5(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function M3(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var i5=37297,s5=0;function r5(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var S3=new Be;function a5(n){We._getMatrix(S3,We.workingColorSpace,n);let e=`mat3( ${S3.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(n)){case Ir:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function b3(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+r5(n.getShaderSource(e),o)}else return r}function o5(n,e){let t=a5(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l5={[ec]:"Linear",[tc]:"Reinhard",[nc]:"Cineon",[ic]:"ACESFilmic",[rc]:"AgX",[ac]:"Neutral",[sc]:"Custom"};function c5(n,e){let t=l5[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var So=new V;function h5(){We.getLuminanceCoefficients(So);let n=So.x.toFixed(4),e=So.y.toFixed(4),t=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u5(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(n1).join(`
`)}function d5(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function f5(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function n1(n){return n!==""}function w3(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function A3(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p5=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(n){return n.replace(p5,m5)}function m5(n,e){let t=Ge[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lc(t)}var g5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T3(n){return n.replace(g5,_5)}function _5(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function E3(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var x5={[Wr]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function y5(n){return x5[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v5={[Xi]:"ENVMAP_MODE_REFRACTION"};function M5(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":v5[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S5={[Ql]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[qu]:"ENVMAP_BLENDING_ADD"};function b5(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":S5[n.combine]||"ENVMAP_BLENDING_NONE"}function w5(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=y5(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=M5(t),d=b5(t),u=u5(t),f=d5(r),g=s.createProgram(),x,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(n1).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(n1).join(`
`),m.length>0&&(m+=`
`)):(x=[E3(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(n1).join(`
`),m=[E3(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==En?"#define TONE_MAPPING":"",t.toneMapping!==En?Ge.tonemapping_pars_fragment:"",t.toneMapping!==En?c5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,o5("linearToOutputTexel",t.outputColorSpace),h5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(n1).join(`
`)),a=Lc(a),a=w3(a,t),a=A3(a,t),o=Lc(o),o=w3(o,t),o=A3(o,t),a=T3(a),o=T3(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Qr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=_+x+a,E=_+m+o,w=M3(s,s.VERTEX_SHADER,S),T=M3(s,s.FRAGMENT_SHADER,E);s.attachShader(g,w),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(T)||"",B=U.trim(),H=G.trim(),Q=N.trim(),z=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,w,T);else{let J=b3(s,w,"vertex"),te=b3(s,T,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+J+`
`+te)}else B!==""?Oe("WebGLProgram: Program Info Log:",B):(H===""||Q==="")&&(ee=!1);ee&&(R.diagnostics={runnable:z,programLog:B,vertexShader:{log:H,prefix:x},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(w),s.deleteShader(T),p=new ir(s,g),b=f5(s,g)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,i5)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s5++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}var A5=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nc(e),t.set(e,i)),i}},Nc=class{constructor(e){this.id=A5++,this.code=e,this.usedTimes=0}};function T5(n){return n===qi||n===Kr||n===jr}function E5(n,e,t,i,s,r){let a=new Dr,o=new Dc,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,b,I,R,U,G){let N=R.fog,B=U.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,Q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||H,Q),ee=u[p.type],J=i.precision;p.precision!==null&&(J=i.getMaxPrecision(p.precision),J!==p.precision&&Oe("WebGLProgram.getParameters:",p.precision,"not supported, using",J,"instead."));let te=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,_e=te!==void 0?te.length:0,Se=0;B.morphAttributes.position!==void 0&&(Se=1),B.morphAttributes.normal!==void 0&&(Se=2),B.morphAttributes.color!==void 0&&(Se=3);let ze,j,me,we;if(ee){let le=ii[ee];ze=le.vertexShader,j=le.fragmentShader}else{ze=p.vertexShader,j=p.fragmentShader;let le=o.getVertexShaderStage(p),Fe=o.getFragmentShaderStage(p);o.update(p,le,Fe),me=le.id,we=Fe.id}let Pe=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),ke=U.isInstancedMesh===!0,wt=U.isBatchedMesh===!0,Re=!!p.map,Je=!!p.matcap,ct=!!z,Ve=ct&&z.isPMREMTexture===!0,Et=!!p.aoMap,nt=!!p.lightMap,Ft=!!p.bumpMap&&p.wireframe===!1,it=!!p.normalMap,Gt=!!p.displacementMap,Pt=!!p.emissiveMap,Vt=!!p.metalnessMap,jt=!!p.roughnessMap,Qt=p.anisotropy>0,D=p.clearcoat>0,Ht=p.diffuseRoughness>0,at=p.dispersion>0,st=p.retroreflectivity>0,K=p.iridescence>0,be=p.sheen>0,ye=p.transmission>0,Ae=Qt&&!!p.anisotropyMap,A=D&&!!p.clearcoatMap,y=D&&!!p.clearcoatNormalMap,O=D&&!!p.clearcoatRoughnessMap,Z=Ht&&!!p.diffuseRoughnessMap,W=K&&!!p.iridescenceMap,re=K&&!!p.iridescenceThicknessMap,oe=be&&!!p.sheenColorMap,q=be&&!!p.sheenRoughnessMap,Y=!!p.specularMap,ae=!!p.specularColorMap,ve=!!p.specularIntensityMap,C=ye&&!!p.transmissionMap,$=ye&&!!p.thicknessMap,ie=!!p.gradientMap,se=!!p.alphaMap,ce=p.alphaTest>0,he=!!p.alphaHash,Le=!!p.extensions,ne=En;p.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ne=n.toneMapping);let De=Ve?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Me={shaderID:ee,shaderType:p.type,shaderName:p.name,vertexShader:ze,fragmentShader:j,defines:p.defines,customVertexShaderID:me,customFragmentShaderID:we,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:J,batching:wt,batchingColor:wt&&U._colorsTexture!==null,instancing:ke,instancingColor:ke&&U.instanceColor!==null,instancingMorph:ke&&U.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Re,matcap:Je,envMap:ct,envMapMode:ct&&z.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?De.length-1:null,envMapSize:Ve?De[0].width:null,aoMap:Et,lightMap:nt,bumpMap:Ft,normalMap:it,displacementMap:Gt,emissiveMap:Pt,normalMapObjectSpace:it&&p.normalMapType===Ju,normalMapTangentSpace:it&&p.normalMapType===gc,packedNormalMap:it&&p.normalMapType===gc&&T5(p.normalMap.format),metalnessMap:Vt,roughnessMap:jt,anisotropy:Qt,anisotropyMap:Ae,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:Ht,diffuseRoughnessMap:Z,dispersion:at,retroreflection:st,iridescence:K,iridescenceMap:W,iridescenceThicknessMap:re,sheen:be,sheenColorMap:oe,sheenRoughnessMap:q,specularMap:Y,specularColorMap:ae,specularIntensityMap:ve,transmission:ye,transmissionMap:C,thicknessMap:$,gradientMap:ie,opaque:p.transparent===!1&&p.blending===tr&&p.alphaToCoverage===!1,alphaMap:se,alphaTest:ce,alphaHash:he,combine:p.combine,mapUv:Re&&f(p.map.channel),aoMapUv:Et&&f(p.aoMap.channel),lightMapUv:nt&&f(p.lightMap.channel),bumpMapUv:Ft&&f(p.bumpMap.channel),normalMapUv:it&&f(p.normalMap.channel),displacementMapUv:Gt&&f(p.displacementMap.channel),emissiveMapUv:Pt&&f(p.emissiveMap.channel),metalnessMapUv:Vt&&f(p.metalnessMap.channel),roughnessMapUv:jt&&f(p.roughnessMap.channel),anisotropyMapUv:Ae&&f(p.anisotropyMap.channel),clearcoatMapUv:A&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:W&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(p.sheenRoughnessMap.channel),specularMapUv:Y&&f(p.specularMap.channel),specularColorMapUv:ae&&f(p.specularColorMap.channel),specularIntensityMapUv:ve&&f(p.specularIntensityMap.channel),transmissionMapUv:C&&f(p.transmissionMap.channel),thicknessMapUv:$&&f(p.thicknessMap.channel),alphaMapUv:se&&f(p.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(it||Qt),vertexNormals:!!B.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Re||se),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||B.attributes.normal===void 0&&it===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Se,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(le=>le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Re&&p.map.isVideoTexture===!0&&We.getTransfer(p.map.colorSpace)===tt,decodeVideoTextureEmissive:Pt&&p.emissiveMap.isVideoTexture===!0&&We.getTransfer(p.emissiveMap.colorSpace)===tt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Tn,flipSided:p.side===rn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Le&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&p.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function x(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let I in p.defines)b.push(I),b.push(p.defines[I]);return p.isRawShaderMaterial===!1&&(m(b,p),_(b,p)),b.push(p.customProgramCacheKey),b.join()}function m(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function _(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function S(p){let b=u[p.type],I;if(b){let R=ii[b];I=l3.clone(R.uniforms)}else I=p.uniforms;return I}function E(p,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new w5(n,b,p,s),c.push(I),h.set(b,I)),I}function w(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:S,acquireProgram:E,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:M}}function C5(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function R5(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function C3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function R3(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,x,m,_){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:_},n[e]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=g,S.materialVariant=a(u),S.groupOrder=x,S.renderOrder=u.renderOrder,S.z=m,S.group=_),e++,S}function l(u,f,g,x,m,_,S){S.reversedDepth===!0&&(m=-m);let E=o(u,f,g,x,m,_);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(u,f,g,x,m,_){let S=o(u,f,g,x,m,_);g.transmission>0?i.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,f){t.length>1&&t.sort(u||R5),i.length>1&&i.sort(f||C3),s.length>1&&s.sort(f||C3)}function d(){for(let u=e,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function I5(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new R3,n.set(i,[a])):s>=r.length?(a=new R3,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function P5(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Ke};break;case"SpotLight":t={position:new V,direction:new V,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function L5(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var D5=0;function N5(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function U5(n){let e=new P5,t=L5(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new yt,a=new yt;function o(c){let h=0,d=0,u=0,f=0,g=0,x=0,m=0,_=0,S=0,E=0,w=0,T=0,M=0,p=0,b=0,I=0;c.sort(N5);for(let U=0,G=c.length;U<G;U++){let N=c[U],B=N.color,H=N.intensity,Q=N.distance,z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===qi?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=B.r*H,d+=B.g*H,u+=B.b*H;else if(N.isSunLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let J=N.shadow,te=t.get(N);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[g]=te,i.sunShadowMap[g]=z;let _e=J.getViewportCount();for(let Se=0;Se<_e;Se++)i.sunShadowMatrix[x+Se]=J.getMatrix(Se),i.sunShadowCascade[x+Se]=J._cascadeData[Se];x+=_e,g++}i.sun[f]=ee,f++}else if(N.isDirectionalLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let J=N.shadow,te=t.get(N);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=N.shadow.matrix,T++}i.directional[m]=ee,m++}else if(N.isSpotLight){let ee=e.get(N);ee.position.setFromMatrixPosition(N.matrixWorld),ee.color.copy(B).multiplyScalar(H),ee.distance=Q,ee.coneCos=Math.cos(N.angle),ee.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ee.decay=N.decay,i.spot[S]=ee;let J=N.shadow;if(N.map&&(i.spotLightMap[b]=N.map,b++,J.updateMatrices(N),N.castShadow&&I++),i.spotLightMatrix[S]=J.matrix,N.castShadow){let te=t.get(N);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,i.spotShadow[S]=te,i.spotShadowMap[S]=z,p++}S++}else if(N.isRectAreaLight){let ee=e.get(N);ee.color.copy(B).multiplyScalar(H),ee.halfWidth.set(N.width*.5,0,0),ee.halfHeight.set(0,N.height*.5,0),i.rectArea[E]=ee,E++}else if(N.isPointLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),ee.distance=N.distance,ee.decay=N.decay,N.castShadow){let J=N.shadow,te=t.get(N);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,te.shadowCameraNear=J.camera.near,te.shadowCameraFar=J.camera.far,i.pointShadow[_]=te,i.pointShadowMap[_]=z,i.pointShadowMatrix[_]=N.shadow.matrix,M++}i.point[_]=ee,_++}else if(N.isHemisphereLight){let ee=e.get(N);ee.skyColor.copy(N.color).multiplyScalar(H),ee.groundColor.copy(N.groundColor).multiplyScalar(H),i.hemi[w]=ee,w++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==_||R.spotLength!==S||R.rectAreaLength!==E||R.hemiLength!==w||R.numSunShadows!==g||R.numDirectionalShadows!==T||R.numPointShadows!==M||R.numSpotShadows!==p||R.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=m,i.spot.length=S,i.rectArea.length=E,i.point.length=_,i.hemi.length=w,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+b-I,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=m,R.pointLength=_,R.spotLength=S,R.rectAreaLength=E,R.hemiLength=w,R.numSunShadows=g,R.numDirectionalShadows=T,R.numPointShadows=M,R.numSpotShadows=p,R.numSpotMaps=b,i.version=D5++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,m=0,_=h.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){let w=c[S];if(w.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(_),d++}else if(w.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(_),u++}else if(w.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(_),g++}else if(w.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(_),a.identity(),r.copy(w.matrixWorld),r.premultiply(_),a.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(_),f++}else if(w.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:i}}function I3(n){let e=new U5(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function O5(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new I3(n),e.set(s,[o])):r>=a.length?(o=new I3(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var F5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B5=`uniform sampler2D shadow_pass;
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
}`,k5=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],z5=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],P3=new yt,t1=new V,Ec=new V;function G5(n,e,t){let i=new fs,s=new $e,r=new $e,a=new gt,o=new Sa,l=new ba,c={},h=t.maxTextureSize,d={[ei]:rn,[rn]:ei,[Tn]:Tn},u=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:F5,fragmentShader:B5}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Qn;g.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new sn(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let _=this.type;this.render=function(M,p,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Tu&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wr);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),G=n.state;G.setBlending(ps),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let N=_!==this.type;N&&p.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=M.length;B<H;B++){let Q=M[B],z=Q.shadow;if(z===void 0){Oe("WebGLShadowMap:",Q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ee=z.getFrameExtents();s.multiply(ee),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,z.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=J,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===er){if(Q.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new pn(s.x,s.y,{format:qi,type:zn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),z.map.texture.name=Q.name+".shadowMap",z.map.depthTexture=new Mi(s.x,s.y,Cn),z.map.depthTexture.name=Q.name+".shadowMapDepth",z.map.depthTexture.format=Jn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=mt,z.map.depthTexture.magFilter=mt}else Q.isPointLight?(z.map=new i1(s.x),z.map.depthTexture=new kr(s.x,kn)):(z.map=new pn(s.x,s.y),z.map.depthTexture=new Mi(s.x,s.y,kn)),z.map.depthTexture.name=Q.name+".shadowMap",z.map.depthTexture.format=Jn,this.type===Wr?(z.map.depthTexture.compareFunction=J?xc:_c,z.map.depthTexture.minFilter=nn,z.map.depthTexture.magFilter=nn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=mt,z.map.depthTexture.magFilter=mt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let te=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Q.isPointLight!==!0&&z.updateMatrices(Q,b);let _e=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let Se=0;Se<te;Se++){let ze=z.getCamera(Se);if(Q.isPointLight){let j=z.camera,me=z.matrix,we=Q.distance||j.far;we!==j.far&&(j.far=we,j.updateProjectionMatrix()),t1.setFromMatrixPosition(Q.matrixWorld),j.position.copy(t1),Ec.copy(j.position),Ec.add(k5[Se]),j.up.copy(z5[Se]),j.lookAt(Ec),j.updateMatrixWorld(),me.makeTranslation(-t1.x,-t1.y,-t1.z),P3.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),z._frustum.setFromProjectionMatrix(P3,j.coordinateSystem,j.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Se),n.clear();else{Se===0&&(n.setRenderTarget(z.map),n.clear());let j=z.getViewport(Se);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),G.viewport(a)}i=z.getFrustum(Se),w(p,b,ze,Q,_e,this.type)}z.isPointLightShadow!==!0&&this.type===er&&S(z,b),z.needsUpdate=!1}_=this.type,m.needsUpdate=!1,n.setRenderTarget(I,R,U)};function S(M,p){let b=e.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new pn(s.x,s.y,{format:qi,type:zn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(p,null,b,u,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(p,null,b,f,x,null)}function E(M,p,b,I){let R=null,U=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)R=U;else if(R=b.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let G=R.uuid,N=p.uuid,B=c[G];B===void 0&&(B={},c[G]=B);let H=B[N];H===void 0&&(H=R.clone(),B[N]=H,p.addEventListener("dispose",T)),R=H}if(R.visible=p.visible,R.wireframe=p.wireframe,I===er?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:d[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=n.properties.get(R);G.light=b}return R}function w(M,p,b,I,R,U){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===er)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let B=e.update(M),H=M.material;if(Array.isArray(H)){let Q=B.groups;for(let z=0,ee=Q.length;z<ee;z++){let J=Q[z],te=H[J.materialIndex];if(te&&te.visible){let _e=E(M,te,I,U);M.onBeforeShadow(n,M,p,b,B,_e,J),n.renderBufferDirect(b,null,B,_e,M,J),M.onAfterShadow(n,M,p,b,B,_e,J)}}}else if(H.visible){let Q=E(M,H,I,U);M.onBeforeShadow(n,M,p,b,B,Q,null),n.renderBufferDirect(b,null,B,Q,M,null),M.onAfterShadow(n,M,p,b,B,Q,null)}}let N=M.children;for(let B=0,H=N.length;B<H;B++)w(N[B],p,b,I,R,U)}function T(M){M.target.removeEventListener("dispose",T);for(let b in c){let I=c[b],R=M.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function V5(n,e){function t(){let C=!1,$=new gt,ie=null,se=new gt(0,0,0,0);return{setMask:function(ce){ie!==ce&&!C&&(n.colorMask(ce,ce,ce,ce),ie=ce)},setLocked:function(ce){C=ce},setClear:function(ce,he,Le,ne,De){De===!0&&(ce*=ne,he*=ne,Le*=ne),$.set(ce,he,Le,ne),se.equals($)===!1&&(n.clearColor(ce,he,Le,ne),se.copy($))},reset:function(){C=!1,ie=null,se.set(-1,0,0,0)}}}function i(){let C=!1,$=!1,ie=null,se=null,ce=null;return{setReversed:function(he){if($!==he){let Le=e.get("EXT_clip_control");he?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),$=he;let ne=ce;ce=null,this.setClear(ne)}},getReversed:function(){return $},setTest:function(he){he?fe(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(he){ie!==he&&!C&&(n.depthMask(he),ie=he)},setFunc:function(he){if($&&(he=a3[he]),se!==he){switch(he){case ia:n.depthFunc(n.NEVER);break;case sa:n.depthFunc(n.ALWAYS);break;case ra:n.depthFunc(n.LESS);break;case Ys:n.depthFunc(n.LEQUAL);break;case aa:n.depthFunc(n.EQUAL);break;case oa:n.depthFunc(n.GEQUAL);break;case la:n.depthFunc(n.GREATER);break;case ca:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=he}},setLocked:function(he){C=he},setClear:function(he){ce!==he&&(ce=he,$&&(he=1-he),n.clearDepth(he))},reset:function(){C=!1,ie=null,se=null,ce=null,$=!1}}}function s(){let C=!1,$=null,ie=null,se=null,ce=null,he=null,Le=null,ne=null,De=null;return{setTest:function(Me){C||(Me?fe(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(Me){$!==Me&&!C&&(n.stencilMask(Me),$=Me)},setFunc:function(Me,le,Fe){(ie!==Me||se!==le||ce!==Fe)&&(n.stencilFunc(Me,le,Fe),ie=Me,se=le,ce=Fe)},setOp:function(Me,le,Fe){(he!==Me||Le!==le||ne!==Fe)&&(n.stencilOp(Me,le,Fe),he=Me,Le=le,ne=Fe)},setLocked:function(Me){C=Me},setClear:function(Me){De!==Me&&(n.clearStencil(Me),De=Me)},reset:function(){C=!1,$=null,ie=null,se=null,ce=null,he=null,Le=null,ne=null,De=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],x=null,m=!1,_=null,S=null,E=null,w=null,T=null,M=null,p=null,b=new Ke(0,0,0),I=0,R=!1,U=null,G=null,N=null,B=null,H=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(J)[1]),z=ee>=1):J.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),z=ee>=2);let te=null,_e={},Se=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),j=new gt().fromArray(Se),me=new gt().fromArray(ze);function we(C,$,ie,se){let ce=new Uint8Array(4),he=n.createTexture();n.bindTexture(C,he),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<ie;Le++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D($+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return he}let Pe={};Pe[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),a.setFunc(Ys),it(!1),Gt(Yl),fe(n.CULL_FACE),nt(ps);function fe(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function ke(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function wt(C,$){return C===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===$&&u[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),u[n.DRAW_FRAMEBUFFER]=$,u[n.READ_FRAMEBUFFER]=$,!0):u[C]===$?!1:(n.bindFramebuffer(C,$),u[C]=$,!0)}function Re(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),u[C]||null}function Je(C,$){let ie=g,se=!1;if(C){ie=f.get($),ie===void 0&&(ie=[],f.set($,ie));let ce=C.textures;if(ie.length!==ce.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Le=ce.length;he<Le;he++)ie[he]=n.COLOR_ATTACHMENT0+he;ie.length=ce.length,se=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,se=!0);se&&n.drawBuffers(ie)}function ct(C){return x!==C?(n.useProgram(C),x=C,!0):!1}let Ve={[ms]:n.FUNC_ADD,[Cu]:n.FUNC_SUBTRACT,[Ru]:n.FUNC_REVERSE_SUBTRACT};Ve[Iu]=n.MIN,Ve[Pu]=n.MAX;let Et={[Lu]:n.ZERO,[Du]:n.ONE,[Nu]:n.SRC_COLOR,[Kl]:n.SRC_ALPHA,[zu]:n.SRC_ALPHA_SATURATE,[Bu]:n.DST_COLOR,[Ou]:n.DST_ALPHA,[Uu]:n.ONE_MINUS_SRC_COLOR,[jl]:n.ONE_MINUS_SRC_ALPHA,[ku]:n.ONE_MINUS_DST_COLOR,[Fu]:n.ONE_MINUS_DST_ALPHA,[Gu]:n.CONSTANT_COLOR,[Vu]:n.ONE_MINUS_CONSTANT_COLOR,[Hu]:n.CONSTANT_ALPHA,[Wu]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(C,$,ie,se,ce,he,Le,ne,De,Me){if(C===ps){m===!0&&(ke(n.BLEND),m=!1);return}if(m===!1&&(fe(n.BLEND),m=!0),C!==Eu){if(C!==_||Me!==R){if((S!==ms||T!==ms)&&(n.blendEquation(n.FUNC_ADD),S=ms,T=ms),Me)switch(C){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $l:n.blendFunc(n.ONE,n.ONE);break;case Jl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ne("WebGLState: Invalid blending: ",C);break}else switch(C){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $l:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jl:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",C);break}E=null,w=null,M=null,p=null,b.set(0,0,0),I=0,_=C,R=Me}return}ce=ce||$,he=he||ie,Le=Le||se,($!==S||ce!==T)&&(n.blendEquationSeparate(Ve[$],Ve[ce]),S=$,T=ce),(ie!==E||se!==w||he!==M||Le!==p)&&(n.blendFuncSeparate(Et[ie],Et[se],Et[he],Et[Le]),E=ie,w=se,M=he,p=Le),(ne.equals(b)===!1||De!==I)&&(n.blendColor(ne.r,ne.g,ne.b,De),b.copy(ne),I=De),_=C,R=!1}function Ft(C,$){C.side===Tn?ke(n.CULL_FACE):fe(n.CULL_FACE);let ie=C.side===rn;$&&(ie=!ie),it(ie),C.blending===tr&&C.transparent===!1?nt(ps):nt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let se=C.stencilWrite;o.setTest(se),se&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Vt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(C){U!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),U=C)}function Gt(C){C!==wu?(fe(n.CULL_FACE),C!==G&&(C===Yl?n.cullFace(n.BACK):C===Au?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),G=C}function Pt(C){C!==N&&(z&&n.lineWidth(C),N=C)}function Vt(C,$,ie){C?(fe(n.POLYGON_OFFSET_FILL),(B!==$||H!==ie)&&(B=$,H=ie,a.getReversed()&&($=-$,ie=-ie),n.polygonOffset($,ie))):ke(n.POLYGON_OFFSET_FILL)}function jt(C){C?fe(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function Qt(C){C===void 0&&(C=n.TEXTURE0+Q-1),te!==C&&(n.activeTexture(C),te=C)}function D(C,$,ie){ie===void 0&&(te===null?ie=n.TEXTURE0+Q-1:ie=te);let se=_e[ie];se===void 0&&(se={type:void 0,texture:void 0},_e[ie]=se),(se.type!==C||se.texture!==$)&&(te!==ie&&(n.activeTexture(ie),te=ie),n.bindTexture(C,$||Pe[C]),se.type=C,se.texture=$)}function Ht(){let C=_e[te];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function at(){try{n.compressedTexImage2D(...arguments)}catch(C){Ne("WebGLState:",C)}}function st(){try{n.compressedTexImage3D(...arguments)}catch(C){Ne("WebGLState:",C)}}function K(){try{n.texSubImage2D(...arguments)}catch(C){Ne("WebGLState:",C)}}function be(){try{n.texSubImage3D(...arguments)}catch(C){Ne("WebGLState:",C)}}function ye(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Ne("WebGLState:",C)}}function Ae(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Ne("WebGLState:",C)}}function A(){try{n.texStorage2D(...arguments)}catch(C){Ne("WebGLState:",C)}}function y(){try{n.texStorage3D(...arguments)}catch(C){Ne("WebGLState:",C)}}function O(){try{n.texImage2D(...arguments)}catch(C){Ne("WebGLState:",C)}}function Z(){try{n.texImage3D(...arguments)}catch(C){Ne("WebGLState:",C)}}function W(C){return d[C]!==void 0?d[C]:n.getParameter(C)}function re(C,$){d[C]!==$&&(n.pixelStorei(C,$),d[C]=$)}function oe(C){j.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),j.copy(C))}function q(C){me.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),me.copy(C))}function Y(C,$){let ie=c.get($);ie===void 0&&(ie=new WeakMap,c.set($,ie));let se=ie.get(C);se===void 0&&(se=n.getUniformBlockIndex($,C.name),n.uniformBlockBinding($,se,se),ie.set(C,se))}function ae(C,$,ie){let ce=c.get($).get(C);l[ce]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,ie),l[ce]=ie)}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},te=null,_e={},u={},l={},f=new WeakMap,g=[],x=null,m=!1,_=null,S=null,E=null,w=null,T=null,M=null,p=null,b=new Ke(0,0,0),I=0,R=!1,U=null,G=null,N=null,B=null,H=null,j.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:ke,bindFramebuffer:wt,getBoundFramebuffer:Re,drawBuffers:Je,useProgram:ct,setBlending:nt,setMaterial:Ft,setFlipSided:it,setCullFace:Gt,setLineWidth:Pt,setPolygonOffset:Vt,setScissorTest:jt,activeTexture:Qt,bindTexture:D,unbindTexture:Ht,compressedTexImage2D:at,compressedTexImage3D:st,texImage2D:O,texImage3D:Z,pixelStorei:re,getParameter:W,updateUBOMapping:Y,uniformBlockBinding:ae,texStorage2D:A,texStorage3D:y,texSubImage2D:K,texSubImage3D:be,compressedTexSubImage2D:ye,compressedTexSubImage3D:Ae,scissor:oe,viewport:q,reset:ve}}function H5(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,y){return m?new OffscreenCanvas(A,y):Lr("canvas")}function S(A,y,O){let Z=1,W=Ae(A);if((W.width>O||W.height>O)&&(Z=O/Math.max(W.width,W.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let re=Math.floor(Z*W.width),oe=Math.floor(Z*W.height);u===void 0&&(u=_(re,oe));let q=y?_(re,oe):u;return q.width=re,q.height=oe,q.getContext("2d").drawImage(A,0,0,re,oe),Oe("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+re+"x"+oe+")."),q}else return"data"in A&&Oe("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),A;return A}function E(A){return A.type===Cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function w(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(A,y,O,Z,W,re=!1){if(A!==null){if(n[A]!==void 0)return n[A];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let oe;Z&&(oe=e.get("EXT_texture_norm16"),oe||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=y;if(y===n.RED&&(O===n.FLOAT&&(q=n.R32F),O===n.HALF_FLOAT&&(q=n.R16F),O===n.UNSIGNED_BYTE&&(q=n.R8),O===n.UNSIGNED_SHORT&&oe&&(q=oe.R16_EXT),O===n.SHORT&&oe&&(q=oe.R16_SNORM_EXT)),y===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.R8UI),O===n.UNSIGNED_SHORT&&(q=n.R16UI),O===n.UNSIGNED_INT&&(q=n.R32UI),O===n.BYTE&&(q=n.R8I),O===n.SHORT&&(q=n.R16I),O===n.INT&&(q=n.R32I)),y===n.RG&&(O===n.FLOAT&&(q=n.RG32F),O===n.HALF_FLOAT&&(q=n.RG16F),O===n.UNSIGNED_BYTE&&(q=n.RG8),O===n.UNSIGNED_SHORT&&oe&&(q=oe.RG16_EXT),O===n.SHORT&&oe&&(q=oe.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RG8UI),O===n.UNSIGNED_SHORT&&(q=n.RG16UI),O===n.UNSIGNED_INT&&(q=n.RG32UI),O===n.BYTE&&(q=n.RG8I),O===n.SHORT&&(q=n.RG16I),O===n.INT&&(q=n.RG32I)),y===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGB8UI),O===n.UNSIGNED_SHORT&&(q=n.RGB16UI),O===n.UNSIGNED_INT&&(q=n.RGB32UI),O===n.BYTE&&(q=n.RGB8I),O===n.SHORT&&(q=n.RGB16I),O===n.INT&&(q=n.RGB32I)),y===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),O===n.UNSIGNED_INT&&(q=n.RGBA32UI),O===n.BYTE&&(q=n.RGBA8I),O===n.SHORT&&(q=n.RGBA16I),O===n.INT&&(q=n.RGBA32I)),y===n.RGB&&(O===n.UNSIGNED_SHORT&&oe&&(q=oe.RGB16_EXT),O===n.SHORT&&oe&&(q=oe.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),y===n.RGBA){let Y=re?Ir:We.getTransfer(W);O===n.FLOAT&&(q=n.RGBA32F),O===n.HALF_FLOAT&&(q=n.RGBA16F),O===n.UNSIGNED_BYTE&&(q=Y===tt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&oe&&(q=oe.RGBA16_EXT),O===n.SHORT&&oe&&(q=oe.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function p(A,y){let O;return A?y===null||y===kn||y===_s?O=n.DEPTH24_STENCIL8:y===Cn?O=n.DEPTH32F_STENCIL8:y===nr&&(O=n.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===kn||y===_s?O=n.DEPTH_COMPONENT24:y===Cn?O=n.DEPTH_COMPONENT32F:y===nr&&(O=n.DEPTH_COMPONENT16),O}function b(A,y){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==mt&&A.minFilter!==nn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function I(A){let y=new WeakRef(A);i.get(A).__ref=y,g.add(y),x.register(A,y,y)}function R(A){let y=i.get(A).__ref;y!==void 0&&(g.delete(y),x.unregister(y))}function U(A){N(A.target)}function G(A){B(A.target)}function N(A){A.removeEventListener("dispose",U),R(A),Q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function B(A){A.removeEventListener("dispose",G),R(A),ee(A)}function H(){for(let A of g){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?B(y):N(y))}g.clear(),d.clear()}function Q(A){let y=i.get(A);if(y.__webglInit===void 0)return;let O=A.source,Z=f.get(O);if(Z){let W=Z[y.__cacheKey];W.usedTimes--,W.usedTimes===0&&z(A),Object.keys(Z).length===0&&f.delete(O)}i.remove(A)}function z(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let O=A.source,Z=f.get(O);delete Z[y.__cacheKey],a.memory.textures--}function ee(A){let y=i.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let O=A.depthTexture;if(O&&O.renderTarget===A&&N(O),A.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(y.__webglFramebuffer[W]))for(let re=0;re<y.__webglFramebuffer[W].length;re++)n.deleteFramebuffer(y.__webglFramebuffer[W][re]);else n.deleteFramebuffer(y.__webglFramebuffer[W]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[W])}else{if(Array.isArray(y.__webglFramebuffer))for(let W=0;W<y.__webglFramebuffer.length;W++)n.deleteFramebuffer(y.__webglFramebuffer[W]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let W=0;W<y.__webglColorRenderbuffer.length;W++)y.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[W]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Z=A.textures;for(let W=0,re=Z.length;W<re;W++){let oe=i.get(Z[W]);oe.__webglTexture&&(n.deleteTexture(oe.__webglTexture),a.memory.textures--),i.remove(Z[W])}i.remove(A)}let J=0;function te(){J=0}function _e(){return J}function Se(A){J=A}function ze(){let A=J;return A>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,A}function j(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function me(A,y){let O=i.get(A);if(A.isVideoTexture&&be(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let Z=A.image;if(Z===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(O,A,y);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+y)}function we(A,y){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){nt(O,A,y);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+y)}function Pe(A,y){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){nt(O,A,y);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+y)}function fe(A,y){let O=i.get(A);if(A.version>0&&O.__version!==A.version){Ft(O,A,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+y)}let ke={[ha]:n.REPEAT,[qn]:n.CLAMP_TO_EDGE,[ua]:n.MIRRORED_REPEAT},wt={[mt]:n.NEAREST,[Oa]:n.NEAREST_MIPMAP_NEAREST,[lc]:n.NEAREST_MIPMAP_LINEAR,[nn]:n.LINEAR,[Yu]:n.LINEAR_MIPMAP_NEAREST,[gs]:n.LINEAR_MIPMAP_LINEAR},Re={[Ku]:n.NEVER,[yc]:n.ALWAYS,[ju]:n.LESS,[_c]:n.LEQUAL,[Qu]:n.EQUAL,[xc]:n.GEQUAL,[e3]:n.GREATER,[t3]:n.NOTEQUAL};function Je(A,y){let O=y.magFilter,Z=y.minFilter;if(y.type===Cn&&y.format!==Jn&&y.format!==ti&&e.has("OES_texture_float_linear")===!1&&((O!==mt||Z!==mt&&Z!==Oa)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=mt,Z=Z!==mt&&Z!==nn&&y.mipmaps.length>0?Oa:mt),n.texParameteri(A,n.TEXTURE_WRAP_S,ke[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ke[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ke[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,wt[O]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,wt[Z]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Re[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===mt||y.minFilter!==lc&&y.minFilter!==gs||y.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ct(A,y){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",U),I(y));let Z=y.source,W=f.get(Z);W===void 0&&(W={},f.set(Z,W));let re=j(y);if(re!==A.__cacheKey){W[re]===void 0&&(W[re]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),W[re].usedTimes++;let oe=W[A.__cacheKey];oe!==void 0&&(W[A.__cacheKey].usedTimes--,oe.usedTimes===0&&z(y)),A.__cacheKey=re,A.__webglTexture=W[re].texture}return O}function Ve(A,y,O){return Math.floor(Math.floor(A/O)/y)}function Et(A,y,O,Z){let re=A.updateRanges;if(re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,O,Z,y.data);else{re.sort((ve,C)=>ve.start-C.start);let oe=0;for(let ve=1;ve<re.length;ve++){let C=re[oe],$=re[ve],ie=C.start+C.count,se=Ve($.start,y.width,4),ce=Ve(C.start,y.width,4);$.start<=ie+1&&se===ce&&Ve($.start+$.count-1,y.width,4)===se?C.count=Math.max(C.count,$.start+$.count-C.start):(++oe,re[oe]=$)}re.length=oe+1;let q=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ve=0,C=re.length;ve<C;ve++){let $=re[ve],ie=Math.floor($.start/4),se=Math.ceil($.count/4),ce=ie%y.width,he=Math.floor(ie/y.width),Le=se,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,he),t.texSubImage2D(n.TEXTURE_2D,0,ce,he,Le,ne,O,Z,y.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,ae)}}function nt(A,y,O){let Z=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Z=n.TEXTURE_3D);let W=ct(A,y),re=y.source;t.bindTexture(Z,A.__webglTexture,n.TEXTURE0+O);let oe=i.get(re);if(re.version!==oe.__version||W===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ne=We.getPrimaries(We.workingColorSpace),De=y.colorSpace===bi?null:We.getPrimaries(y.colorSpace),Me=y.colorSpace===bi||ne===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Y=S(y.image,!1,s.maxTextureSize);Y=ye(y,Y);let ae=r.convert(y.format,y.colorSpace),ve=r.convert(y.type),C=M(y.internalFormat,ae,ve,y.normalized,y.colorSpace,y.isVideoTexture);Je(Z,y);let $,ie=y.mipmaps,se=y.isVideoTexture!==!0,ce=oe.__version===void 0||W===!0,he=re.dataReady,Le=b(y,Y);if(y.isDepthTexture)C=p(y.format===ti,y.type),ce&&(se?t.texStorage2D(n.TEXTURE_2D,1,C,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,C,Y.width,Y.height,0,ae,ve,null));else if(y.isDataTexture)if(ie.length>0){se&&ce&&t.texStorage2D(n.TEXTURE_2D,Le,C,ie[0].width,ie[0].height);for(let ne=0,De=ie.length;ne<De;ne++)$=ie[ne],se?he&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,$.width,$.height,ae,ve,$.data):t.texImage2D(n.TEXTURE_2D,ne,C,$.width,$.height,0,ae,ve,$.data);y.generateMipmaps=!1}else se?(ce&&t.texStorage2D(n.TEXTURE_2D,Le,C,Y.width,Y.height),he&&Et(y,Y,ae,ve)):t.texImage2D(n.TEXTURE_2D,0,C,Y.width,Y.height,0,ae,ve,Y.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){se&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,C,ie[0].width,ie[0].height,Y.depth);for(let ne=0,De=ie.length;ne<De;ne++)if($=ie[ne],y.format!==gn)if(ae!==null)if(se){if(he)if(y.layerUpdates.size>0){let Me=Ac($.width,$.height,y.format,y.type);for(let le of y.layerUpdates){let Fe=$.data.subarray(le*Me/$.data.BYTES_PER_ELEMENT,(le+1)*Me/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,le,$.width,$.height,1,ae,Fe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,$.width,$.height,Y.depth,ae,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,C,$.width,$.height,Y.depth,0,$.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,$.width,$.height,Y.depth,ae,ve,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,C,$.width,$.height,Y.depth,0,ae,ve,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{se&&ce&&t.texStorage2D(n.TEXTURE_2D,Le,C,ie[0].width,ie[0].height);for(let ne=0,De=ie.length;ne<De;ne++)$=ie[ne],y.format!==gn?ae!==null?se?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,$.width,$.height,ae,$.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,C,$.width,$.height,0,$.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?he&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,$.width,$.height,ae,ve,$.data):t.texImage2D(n.TEXTURE_2D,ne,C,$.width,$.height,0,ae,ve,$.data)}else if(y.isDataArrayTexture)if(se){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,C,Y.width,Y.height,Y.depth),he)if(y.layerUpdates.size>0){let ne=Ac(Y.width,Y.height,y.format,y.type);for(let De of y.layerUpdates){let Me=Y.data.subarray(De*ne/Y.data.BYTES_PER_ELEMENT,(De+1)*ne/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,Y.width,Y.height,1,ae,ve,Me)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ae,ve,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,C,Y.width,Y.height,Y.depth,0,ae,ve,Y.data);else if(y.isData3DTexture)se?(ce&&t.texStorage3D(n.TEXTURE_3D,Le,C,Y.width,Y.height,Y.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ae,ve,Y.data)):t.texImage3D(n.TEXTURE_3D,0,C,Y.width,Y.height,Y.depth,0,ae,ve,Y.data);else if(y.isFramebufferTexture){if(ce)if(se)t.texStorage2D(n.TEXTURE_2D,Le,C,Y.width,Y.height);else{let ne=Y.width,De=Y.height;for(let Me=0;Me<Le;Me++)t.texImage2D(n.TEXTURE_2D,Me,C,ne,De,0,ae,ve,null),ne>>=1,De>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ne=n.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==ne){ne.appendChild(Y),d.add(y),ne.onpaint=Fe=>{let dt=Fe.changedElements;for(let Sn of d)dt.includes(Sn.image)&&(Sn.needsUpdate=!0)},ne.requestPaint();return}let De;try{De=ne.getElementImageDefaultSize(Y)}catch(Fe){if(Fe.name!=="InvalidStateError")throw Fe;ne.requestPaint();return}let Me=Math.ceil(De.width),le=Math.ceil(De.height);if(Me===0||le===0)return;(ce||A.__width!==Me||A.__height!==le)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Me,le,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=Me,A.__height=le),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Y,{width:Me,height:le}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(se&&ce){let ne=Ae(ie[0]);t.texStorage2D(n.TEXTURE_2D,Le,C,ne.width,ne.height)}for(let ne=0,De=ie.length;ne<De;ne++)$=ie[ne],se?he&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,ae,ve,$):t.texImage2D(n.TEXTURE_2D,ne,C,ae,ve,$);y.generateMipmaps=!1}else if(se){if(ce){let ne=Ae(Y);t.texStorage2D(n.TEXTURE_2D,Le,C,ne.width,ne.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae,ve,Y)}else t.texImage2D(n.TEXTURE_2D,0,C,ae,ve,Y);E(y)&&y.mipmapsAutoUpdate===!0&&w(Z),oe.__version=re.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Ft(A,y,O){if(y.image.length!==6)return;let Z=ct(A,y),W=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);let re=i.get(W);if(W.version!==re.__version||Z===!0){t.activeTexture(n.TEXTURE0+O);let oe=We.getPrimaries(We.workingColorSpace),q=y.colorSpace===bi?null:We.getPrimaries(y.colorSpace),Y=y.colorSpace===bi||oe===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ae=y.isCompressedTexture||y.image[0].isCompressedTexture,ve=y.image[0]&&y.image[0].isDataTexture,C=[];for(let le=0;le<6;le++)!ae&&!ve?C[le]=S(y.image[le],!0,s.maxCubemapSize):C[le]=ve?y.image[le].image:y.image[le],C[le]=ye(y,C[le]);let $=C[0],ie=r.convert(y.format,y.colorSpace),se=r.convert(y.type),ce=M(y.internalFormat,ie,se,y.normalized,y.colorSpace),he=y.isVideoTexture!==!0,Le=re.__version===void 0||Z===!0,ne=W.dataReady,De=b(y,$);Je(n.TEXTURE_CUBE_MAP,y);let Me;if(y.isDepthTexture){if(ce=p(y.format===ti,y.type),Le)if(he)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,$.width,$.height);else for(let le=0;le<6;le++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ce,$.width,$.height,0,ie,se,null)}else if(ae){he&&Le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,ce,$.width,$.height);for(let le=0;le<6;le++){Me=C[le].mipmaps;for(let Fe=0;Fe<Me.length;Fe++){let dt=Me[Fe];y.format!==gn?ie!==null?he?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,0,0,dt.width,dt.height,ie,dt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,ce,dt.width,dt.height,0,dt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,0,0,dt.width,dt.height,ie,se,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,ce,dt.width,dt.height,0,ie,se,dt.data)}}}else{if(Me=y.mipmaps,he&&Le){Me.length>0&&De++;let le=Ae(C[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,ce,le.width,le.height)}for(let le=0;le<6;le++)if(ve){he?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,C[le].width,C[le].height,ie,se,C[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ce,C[le].width,C[le].height,0,ie,se,C[le].data);for(let Fe=0;Fe<Me.length;Fe++){let Sn=Me[Fe].image[le].image;he?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,0,0,Sn.width,Sn.height,ie,se,Sn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,ce,Sn.width,Sn.height,0,ie,se,Sn.data)}}else{he?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ie,se,C[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ce,ie,se,C[le]);for(let Fe=0;Fe<Me.length;Fe++){let dt=Me[Fe];he?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,0,0,ie,se,dt.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,ce,ie,se,dt.image[le])}}}E(y)&&y.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),re.__version=W.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function it(A,y,O,Z,W,re){let oe=r.convert(O.format,O.colorSpace),q=r.convert(O.type),Y=M(O.internalFormat,oe,q,O.normalized,O.colorSpace),ae=i.get(y),ve=i.get(O);if(ve.__renderTarget=y,!ae.__hasExternalTextures){let C=Math.max(1,y.width>>re),$=Math.max(1,y.height>>re);W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?t.texImage3D(W,re,Y,C,$,y.depth,0,oe,q,null):t.texImage2D(W,re,Y,C,$,0,oe,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),K(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,W,ve.__webglTexture,0,st(y)):(W===n.TEXTURE_2D||W>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,W,ve.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(A,y,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let Z=y.depthTexture,W=Z&&Z.isDepthTexture?Z.type:null,re=p(y.stencilBuffer,W),oe=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;K(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st(y),re,y.width,y.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,st(y),re,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,re,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,A)}else{let Z=y.textures;for(let W=0;W<Z.length;W++){let re=Z[W],oe=r.convert(re.format,re.colorSpace),q=r.convert(re.type),Y=M(re.internalFormat,oe,q,re.normalized,re.colorSpace);K(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st(y),Y,y.width,y.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,st(y),Y,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Y,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(A,y,O){let Z=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=i.get(y.depthTexture);W.__renderTarget=y;let re=Z?y.depthTexture.image[0]:y.depthTexture.image;(!W.__webglTexture||re.width!==y.width||re.height!==y.height)&&(re.width=y.width,re.height=y.height,y.depthTexture.needsUpdate=!0),Z?fe(y.depthTexture,0):me(y.depthTexture,0);let oe=W.__webglTexture,q=st(y),Y=Z?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,ae=y.depthTexture.format===ti?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Jn)K(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,Y,oe,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,ae,Y,oe,0);else if(y.depthTexture.format===ti)K(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,Y,oe,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,ae,Y,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(A){let y=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Z){let W=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Z.removeEventListener("dispose",W)};Z.addEventListener("dispose",W),y.__depthDisposeCallback=W}y.__boundDepthTexture=Z}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let Z=0;Z<6;Z++)Pt(y.__webglFramebuffer[Z],A,Z);else A.texture.mipmaps.length>0?Pt(y.__webglFramebuffer[0],A,0):Pt(y.__webglFramebuffer,A,0);else if(O){y.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Z]),y.__webglDepthbuffer[Z]===void 0)y.__webglDepthbuffer[Z]=n.createRenderbuffer(),Gt(y.__webglDepthbuffer[Z],A,!1);else{let W=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,re)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Gt(y.__webglDepthbuffer,A,!1);else{let W=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(A,y,O){let Z=i.get(A);y!==void 0&&it(Z.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Vt(A)}function Qt(A){let y=A.texture,O=i.get(A),Z=i.get(y);A.addEventListener("dispose",G),I(A);let W=A.textures,re=A.isWebGLCubeRenderTarget===!0,oe=W.length>1;if(oe||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=y.version,a.memory.textures++),re){O.__webglFramebuffer=[];for(let q=0;q<6;q++)if(y.mipmaps.length>0){O.__webglFramebuffer[q]=[];for(let Y=0;Y<y.mipmaps.length;Y++)O.__webglFramebuffer[q][Y]=n.createFramebuffer()}else O.__webglFramebuffer[q]=n.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let q=0;q<y.mipmaps.length;q++)O.__webglFramebuffer[q]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(oe)for(let q=0,Y=W.length;q<Y;q++){let ae=i.get(W[q]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&K(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let q=0;q<W.length;q++){let Y=W[q];O.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[q]);let ae=r.convert(Y.format,Y.colorSpace),ve=r.convert(Y.type),C=M(Y.internalFormat,ae,ve,Y.normalized,Y.colorSpace,A.isXRRenderTarget===!0),$=st(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,C,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,O.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Gt(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Je(n.TEXTURE_CUBE_MAP,y);for(let q=0;q<6;q++)if(y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)it(O.__webglFramebuffer[q][Y],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else it(O.__webglFramebuffer[q],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);E(y)?w(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let q=0,Y=W.length;q<Y;q++){let ae=W[q],ve=i.get(ae),C=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(C,ve.__webglTexture),Je(C,ae),it(O.__webglFramebuffer,A,ae,n.COLOR_ATTACHMENT0+q,C,0),E(ae)&&w(C)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,Z.__webglTexture),Je(q,y),y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)it(O.__webglFramebuffer[Y],A,y,n.COLOR_ATTACHMENT0,q,Y);else it(O.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,q,0);E(y)?w(q):y.mipmaps.length>0&&n.texParameteri(q,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Vt(A)}function D(A){let y=A.textures;for(let O=0,Z=y.length;O<Z;O++){let W=y[O];if(E(W)&&W.mipmapsAutoUpdate===!0){let re=T(A),oe=i.get(W).__webglTexture;t.bindTexture(re,oe),w(re),t.unbindTexture()}}}let Ht=[];function at(A){if(A.samples>0){if(K(A)===!1){let y=A.textures,O=A.width,Z=A.height,W=n.COLOR_BUFFER_BIT,re=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=i.get(A),q=y.length>1;if(q)for(let ae=0;ae<y.length;ae++)t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ae=0;ae<y.length;ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(W|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(W|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,oe.__webglColorRenderbuffer[ae]);let ve=i.get(y[ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ve,0)}n.blitFramebuffer(0,0,O,Z,0,0,O,Z,W,n.NEAREST),l===!0&&(Ht.length=0,Ht.push(n.COLOR_ATTACHMENT0+ae),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ht.push(re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let ae=0;ae<y.length;ae++){t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,oe.__webglColorRenderbuffer[ae]);let ve=i.get(y[ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function st(A){return Math.min(s.maxSamples,A.samples)}function K(A){let y=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function be(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function ye(A,y){let O=A.colorSpace,Z=A.format,W=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==us&&O!==bi&&(We.getTransfer(O)===tt?(Z!==gn||W!==an)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",O)),y}function Ae(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=te,this.getTextureUnits=_e,this.setTextureUnits=Se,this.setTexture2D=me,this.setTexture2DArray=we,this.setTexture3D=Pe,this.setTextureCube=fe,this.rebindTextures=jt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=K,this.dispose=H}function W5(n,e){function t(i,s=bi){let r,a=We.getTransfer(s);if(i===an)return n.UNSIGNED_BYTE;if(i===Ba)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ka)return n.UNSIGNED_SHORT_5_5_5_1;if(i===uc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===dc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cc)return n.BYTE;if(i===hc)return n.SHORT;if(i===nr)return n.UNSIGNED_SHORT;if(i===Fa)return n.INT;if(i===kn)return n.UNSIGNED_INT;if(i===Cn)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===fc)return n.ALPHA;if(i===pc)return n.RGB;if(i===gn)return n.RGBA;if(i===Jn)return n.DEPTH_COMPONENT;if(i===ti)return n.DEPTH_STENCIL;if(i===mc)return n.RED;if(i===za)return n.RED_INTEGER;if(i===qi)return n.RG;if(i===Ga)return n.RG_INTEGER;if(i===Va)return n.RGBA_INTEGER;if(i===Yr||i===$r||i===Jr||i===Zr)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ha||i===Wa||i===Xa||i===qa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ya||i===$a||i===Ja||i===Za||i===Ka||i===Kr||i===ja)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ya||i===$a)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ja)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Za)return r.COMPRESSED_R11_EAC;if(i===Ka)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Kr)return r.COMPRESSED_RG11_EAC;if(i===ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qa||i===eo||i===to||i===no||i===io||i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===ho||i===uo||i===fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===eo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===to)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===no)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===io)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===so)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ro)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ao)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===co)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ho)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===po||i===mo||i===go)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===po)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_o||i===xo||i===jr||i===yo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===_o)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_s?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var X5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q5=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new An({vertexShader:X5,fragmentShader:q5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sn(new Gr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oc=class extends Zn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Uc,_={},S=t.getContextAttributes(),E=null,w=null,T=[],M=[],p=new $e,b=null,I=null,R=new tn;R.viewport=new gt;let U=new tn;U.viewport=new gt;let G=[R,U],N=new Ua,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let me=T[j];return me===void 0&&(me=new Zs,T[j]=me),me.getTargetRaySpace()},this.getControllerGrip=function(j){let me=T[j];return me===void 0&&(me=new Zs,T[j]=me),me.getGripSpace()},this.getHand=function(j){let me=T[j];return me===void 0&&(me=new Zs,T[j]=me),me.getHandSpace()};function Q(j){let me=M.indexOf(j.inputSource);if(me===-1)return;let we=T[me];we!==void 0&&(we.update(j.inputSource,j.frame,c||a),we.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",ee);for(let j=0;j<T.length;j++){let me=M[j];me!==null&&(M[j]=null,T[j].disconnect(me))}B=null,H=null,m.reset();for(let j in _)delete _[j];if(e.setRenderTarget(E),f=null,u=null,d=null,s=null,w=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",ee),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Pe=null,fe=null;S.depth&&(fe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=S.stencil?ti:Jn,Pe=S.stencil?_s:kn);let ke={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new pn(u.textureWidth,u.textureHeight,{format:gn,type:an,depthTexture:new Mi(u.textureWidth,u.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let we={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new pn(f.framebufferWidth,f.framebufferHeight,{format:gn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(j){for(let me=0;me<j.removed.length;me++){let we=j.removed[me],Pe=M.indexOf(we);Pe>=0&&(M[Pe]=null,T[Pe].disconnect(we))}for(let me=0;me<j.added.length;me++){let we=j.added[me],Pe=M.indexOf(we);if(Pe===-1){for(let ke=0;ke<T.length;ke++)if(ke>=M.length){M.push(we),Pe=ke;break}else if(M[ke]===null){M[ke]=we,Pe=ke;break}if(Pe===-1)break}let fe=T[Pe];fe&&fe.connect(we)}}function J(j,me){me===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(me.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let me=j.near,we=j.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(we=m.depthFar)),N.near=U.near=R.near=me,N.far=U.far=R.far=we,(B!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,H=N.far),N.layers.mask=j.layers.mask|6,R.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let Pe=j.parent,fe=N.cameras;J(N,Pe);for(let ke=0;ke<fe.length;ke++)J(fe[ke],Pe);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),te(j,N,Pe)};function te(j,me,we){we===null?j.matrix.copy(me.matrixWorld):(j.matrix.copy(we.matrixWorld),j.matrix.invert(),j.matrix.multiply(me.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(me.projectionMatrix),j.projectionMatrixInverse.copy(me.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=fa*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(j){return _[j]};let _e=null;function Se(j,me){if(h=me.getViewerPose(c||a),g=me,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Pe=!1;we.length!==N.cameras.length&&(N.cameras.length=0,Pe=!0);for(let Re=0;Re<we.length;Re++){let Je=we[Re],ct=null;if(f!==null)ct=f.getViewport(Je);else{let Et=d.getViewSubImage(u,Je);ct=Et.viewport,Re===0&&(e.setRenderTargetTextures(w,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(w))}let Ve=G[Re];Ve===void 0&&(Ve=new tn,Ve.layers.enable(Re),Ve.viewport=new gt,G[Re]=Ve),Ve.matrix.fromArray(Je.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Je.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(ct.x,ct.y,ct.width,ct.height),Re===0&&(N.matrix.copy(Ve.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Pe===!0&&N.cameras.push(Ve)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Re=d.getDepthInformation(we[0]);Re&&Re.isValid&&Re.texture&&m.init(Re,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Re=0;Re<we.length;Re++){let Je=we[Re].camera;if(Je){let ct=_[Je];ct||(ct=new zr,_[Je]=ct);let Ve=d.getCameraImage(Je);ct.sourceTexture=Ve}}}}for(let we=0;we<T.length;we++){let Pe=M[we],fe=T[we];Pe!==null&&fe!==void 0&&fe.update(Pe,me,c||a)}_e&&_e(j,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),g=null}let ze=new L3;ze.setAnimationLoop(Se),this.setAnimationLoop=function(j){_e=j},this.dispose=function(){}}},Y5=new yt,V3=new Be;V3.set(-1,0,0,0,1,0,0,0,1);function $5(n,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function i(m,_){_.color.getRGB(m.fogColor.value,Sc(n)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,S,E,w){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),d(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),u(m,_),_.isMeshPhysicalMaterial&&f(m,_,w)):_.isMeshMatcapMaterial?(r(m,_),g(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),x(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,S,E):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===rn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===rn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let S=e.get(_),E=S.envMap,w=S.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Y5.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(V3),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,S,E){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*S,m.scale.value=E*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,S){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===rn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,_){_.matcap&&(m.matcap.value=_.matcap)}function x(m,_){let S=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function J5(n,e,t,i){let s={},r={};function a(S,E){let w=E.program;i.uniformBlockBinding(S,w,s[S.id])}function o(S,E){let w=s[S.id];w===void 0&&(g(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",m));let T=E.program;i.updateUBOMapping(S,T);let M=e.render.frame;r[S.id]!==M&&(c(S),r[S.id]=M)}function l(S){let E=n.createBuffer(),w=S.__size,T=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(S){let E=s[S.id],w=S.uniforms,T=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let M=0,p=w.length;M<p;M++){let b=w[M];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)h(b[I],M,I,T);else h(b,M,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,E,w,T){if(u(S,E,w,T)===!0){let M=S.__offset,p=S.value;if(Array.isArray(p)){let b=0;for(let I=0;I<p.length;I++){let R=p[I],U=x(R,!0);d(R,S.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,S.__data)}}function d(S,E,w){typeof S=="number"||typeof S=="boolean"?E[w]=S:S.isMatrix3?(E[w]=S.elements[0],E[w+1]=S.elements[1],E[w+2]=S.elements[2],E[w+3]=0,E[w+4]=S.elements[3],E[w+5]=S.elements[4],E[w+6]=S.elements[5],E[w+7]=0,E[w+8]=S.elements[6],E[w+9]=S.elements[7],E[w+10]=S.elements[8],E[w+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-w),w):S.toArray(E,w)}function u(S,E,w,T){let M=S.value,p=E+"_"+w;if(Array.isArray(M)){T[p]===void 0&&(T[p]=[]);let b=T[p],I=!1;for(let R=0;R<M.length;R++)f(M[R],b,R)===!0&&(I=!0);return I}return f(M,T,p)}function f(S,E,w){if(E[w]===void 0)return typeof S=="number"||typeof S=="boolean"?E[w]=S:ArrayBuffer.isView(S)?E[w]=S.slice():E[w]=S.clone(),!0;{let T=E[w];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return E[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function g(S){let E=S.uniforms,w=0,T=16;for(let p=0,b=E.length;p<b;p++){let I=Array.isArray(E[p])?E[p]:[E[p]];for(let R=0,U=I.length;R<U;R++){let G=I[R],N=Array.isArray(G.value)?G.value:[G.value],B=Array.isArray(E[p])||Array.isArray(G.value),H=w;for(let z=0,ee=N.length;z<ee;z++){let J=N[z],te=x(J,B),_e=w%T,Se=_e%te.boundary,ze=_e+Se;w+=Se,ze!==0&&T-ze<te.storage&&(w+=T-ze),z===0&&(H=w),w+=te.storage}let Q=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new Q((w-H)/Float32Array.BYTES_PER_ELEMENT),G.__offset=H}}let M=w%T;return M>0&&(w+=T-M),S.__size=w,S.__cache={},this}function x(S,E){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(S){let E=S.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function _(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:_}}var Z5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function K5(){return ni===null&&(ni=new ya(Z5,16,16,qi,zn),ni.name="DFG_LUT",ni.minFilter=nn,ni.magFilter=nn,ni.wrapS=qn,ni.wrapT=qn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var To=class{constructor(e={}){let{canvas:t=i3(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=an}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=f,m=new Set([Va,Ga,za]),_=new Set([an,kn,nr,_s,Ba,ka]),S=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,p=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,G=null,N=null,B=null,H=null;this._outputColorSpace=fn;let Q=0,z=0,ee=null,J=-1,te=null,_e=new gt,Se=new gt,ze=null,j=new Ke(0),me=0,we=t.width,Pe=t.height,fe=1,ke=null,wt=null,Re=new gt(0,0,we,Pe),Je=new gt(0,0,we,Pe),ct=!1,Ve=new fs,Et=new va,nt=!1,Ft=!1,it=new yt,Gt=new V,Pt=new gt,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function Qt(){return ee===null?fe:1}let D=i;function Ht(v,P){return t.getContext(v,P)}let at,st,K,be,ye,Ae,A,y,O,Z,W,re,oe,q,Y,ae,ve,C,$,ie,se,ce,he;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",le,!1),D===null){let P="webgl2";if(D=Ht(P,v),D===null)throw Ht(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(v){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ne("WebGLRenderer: "+v.message),v}function Le(){at=new l4(D),at.init(),se=new W5(D,at),st=new Kp(D,at,e,se),K=new V5(D,at),st.reversedDepthBuffer&&u&&K.buffers.depth.setReversed(!0),N=D.createFramebuffer(),B=D.createFramebuffer(),H=D.createFramebuffer(),be=new u4(D),ye=new C5,Ae=new H5(D,at,K,ye,st,se,be),A=new o4(R),y=new h2(D),ce=new Jp(D,y),O=new c4(D,y,be,ce),Z=new f4(D,O,y,ce,be),C=new d4(D,st,Ae),Y=new jp(ye),W=new E5(R,A,at,st,ce,Y),re=new $5(R,ye),oe=new I5,q=new O5(at),ve=new $p(R,A,K,Z,g,l),ae=new G5(R,Z,st),he=new J5(D,be,st,K),$=new Zp(D,at,be),ie=new h4(D,at,be),be.programs=W.programs,R.capabilities=st,R.extensions=at,R.properties=ye,R.renderLists=oe,R.shadowMap=ae,R.state=K,R.info=be}x!==an&&(I=new m4(x,t.width,t.height,o,s,r));let ne=new Oc(R,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let v=at.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=at.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(v){v===void 0||v===fe||(fe=v,this.setSize(we,Pe,!1))},this.getSize=function(v){return v.set(we,Pe)},this.setSize=function(v,P,X=!0){if(ne.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}we=v,Pe=P,t.width=Math.floor(v*fe),t.height=Math.floor(P*fe),X===!0&&(t.style.width=v+"px",t.style.height=P+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(we*fe,Pe*fe).floor()},this.setDrawingBufferSize=function(v,P,X){we=v,Pe=P,fe=X,t.width=Math.floor(v*X),t.height=Math.floor(P*X),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(x===an){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(_e)},this.getViewport=function(v){return v.copy(Re)},this.setViewport=function(v,P,X,F){v.isVector4?Re.set(v.x,v.y,v.z,v.w):Re.set(v,P,X,F),K.viewport(_e.copy(Re).multiplyScalar(Qt()).round())},this.getScissor=function(v){return v.copy(Je)},this.setScissor=function(v,P,X,F){v.isVector4?Je.set(v.x,v.y,v.z,v.w):Je.set(v,P,X,F),K.scissor(Se.copy(Je).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(v){K.setScissorTest(ct=v)},this.setOpaqueSort=function(v){ke=v},this.setTransparentSort=function(v){wt=v},this.getClearColor=function(v){return v.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,X=!0){let F=0;if(v){let k=!1;if(ee!==null){let ue=ee.texture.format;k=m.has(ue)}if(k){let ue=ee.texture.type,Te=_.has(ue),de=ve.getClearColor(),xe=ve.getClearAlpha(),Ie=de.r,Ue=de.g,qe=de.b;Te?(S[0]=Ie,S[1]=Ue,S[2]=qe,S[3]=xe,D.clearBufferuiv(D.COLOR,0,S)):(E[0]=Ie,E[1]=Ue,E[2]=qe,E[3]=xe,D.clearBufferiv(D.COLOR,0,E))}else F|=D.COLOR_BUFFER_BIT}P&&(F|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(F|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&D.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),G=v},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",le,!1),I!==null&&I.dispose(),ve.dispose(),oe.dispose(),q.dispose(),Ae.dispose(),ye.dispose(),A.dispose(),Z.dispose(),O.dispose(),ce.dispose(),he.dispose(),W.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Wh),ne.removeEventListener("sessionend",Xh),is.stop()};function De(v){v.preventDefault(),vc("WebGLRenderer: Context Lost."),U=!0}function Me(){vc("WebGLRenderer: Context Restored."),U=!1;let v=be.autoReset,P=ae.enabled,X=ae.autoUpdate,F=ae.needsUpdate,k=ae.type;Le(),be.autoReset=v,ae.enabled=P,ae.autoUpdate=X,ae.needsUpdate=F,ae.type=k}function le(v){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Fe(v){let P=v.target;P.removeEventListener("dispose",Fe),dt(P)}function dt(v){Sn(v),ye.remove(v)}function Sn(v){let P=ye.get(v).programs;P!==void 0&&(P.forEach(function(X){W.releaseProgram(X)}),(v.isShaderMaterial||v.isNodeMaterial)&&W.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,X,F,k,ue){P===null&&(P=Vt);let Te=k.isMesh&&k.matrixWorld.determinantAffine()<0,de=Mf(v,P,X,F,k);K.setMaterial(F,Te);let xe=X.index,Ie=1;if(F.wireframe===!0){if(xe=O.getWireframeAttribute(X),xe===void 0)return;Ie=2}let Ue=X.drawRange,qe=X.attributes.position,Ce=Ue.start*Ie,He=(Ue.start+Ue.count)*Ie;ue!==null&&(Ce=Math.max(Ce,ue.start*Ie),He=Math.min(He,(ue.start+ue.count)*Ie)),xe!==null?(Ce=Math.max(Ce,0),He=Math.min(He,xe.count)):qe!=null&&(Ce=Math.max(Ce,0),He=Math.min(He,qe.count));let Tt=He-Ce;if(Tt<0||Tt===1/0)return;ce.setup(k,F,de,X,xe);let ht,lt=$;if(xe!==null&&(ht=y.get(xe),lt=ie,lt.setIndex(ht)),k.isMesh)F.wireframe===!0?(K.setLineWidth(F.wireframeLinewidth*Qt()),lt.setMode(D.LINES)):lt.setMode(D.TRIANGLES);else if(k.isLine){let Wt=F.linewidth;Wt===void 0&&(Wt=1),K.setLineWidth(Wt*Qt()),k.isLineSegments?lt.setMode(D.LINES):k.isLineLoop?lt.setMode(D.LINE_LOOP):lt.setMode(D.LINE_STRIP)}else k.isPoints?lt.setMode(D.POINTS):k.isSprite&&lt.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(at.get("WEBGL_multi_draw"))lt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Wt=k._multiDrawStarts,Ee=k._multiDrawCounts,en=k._multiDrawCount,et=xe?y.get(xe).bytesPerElement:1,ss=ye.get(F).currentProgram.getUniforms();for(let Xt=0;Xt<en;Xt++)ss.setValue(D,"_gl_DrawID",Xt),lt.render(Wt[Xt]/et,Ee[Xt])}else if(k.isInstancedMesh)lt.renderInstances(Ce,Tt,k.count);else if(X.isInstancedBufferGeometry){let Wt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ee=Math.min(X.instanceCount,Wt);lt.renderInstances(Ce,Tt,Ee)}else lt.render(Ce,Tt)};function Ls(v,P,X,F){G!==null&&v.isNodeMaterial&&G.setObject(F,v),nt===!0&&Y.setState(v,X,!1),v.transparent===!0&&v.side===Tn&&v.forceSinglePass===!1?(v.side=rn,v.needsUpdate=!0,wr(v,P,F),v.side=ei,v.needsUpdate=!0,wr(v,P,F),v.side=Tn):wr(v,P,F)}this.compile=function(v,P,X=null){X===null&&(X=v),G!==null&&G.renderStart(v,P,X),M=q.get(X),M.init(P),b.push(M),X.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(M.pushLight(k),k.castShadow&&M.pushShadow(k))}),v!==X&&v.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(M.pushLight(k),k.castShadow&&M.pushShadow(k))}),M.setupLights(),G!==null&&G.updateLights(M.state.lightsArray),Ft=this.localClippingEnabled,nt=Y.init(this.clippingPlanes,Ft),nt===!0&&Y.setGlobalState(this.clippingPlanes,P),G!==null&&ae.render(M.state.shadowsArray,X,P);let F=new Set;return v.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ue=k.material;if(ue)if(Array.isArray(ue))for(let Te=0;Te<ue.length;Te++){let de=ue[Te];Ls(de,X,P,k),F.add(de)}else Ls(ue,X,P,k),F.add(ue)}),M=b.pop(),G!==null&&G.renderEnd(),F},this.compileAsync=function(v,P,X=null){let F=this.compile(v,P,X);return new Promise(k=>{function ue(){if(F.forEach(function(Te){let xe=ye.get(Te).currentProgram;(xe===void 0||xe.isReady())&&F.delete(Te)}),F.size===0){k(v);return}setTimeout(ue,10)}at.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let gl=null;function yf(v){gl&&gl(v)}function Wh(){is.stop()}function Xh(){is.start()}let is=new L3;is.setAnimationLoop(yf),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(v){gl=v,ne.setAnimationLoop(v),v===null?is.stop():is.start()},ne.addEventListener("sessionstart",Wh),ne.addEventListener("sessionend",Xh),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(v,P);let X=ne.enabled===!0&&ne.isPresenting===!0,F=I!==null&&(ee===null||X)&&I.begin(R,ee);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(P),P=ne.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,P,ee),M=q.get(v,b.length),M.init(P),M.state.textureUnits=Ae.getTextureUnits(),b.push(M),it.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Et.setFromArrayCamera(P):Ve.setFromProjectionMatrix(it,wn,P.reversedDepth),Ft=this.localClippingEnabled,nt=Y.init(this.clippingPlanes,Ft),T=oe.get(v,p.length),T.init(),p.push(T),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&_l(Te,P,-1/0,R.sortObjects)}_l(v,P,0,R.sortObjects),T.finish(),G!==null&&G.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(ke,wt),jt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,jt&&ve.addToRenderList(T,v),this.info.autoReset===!0&&this.info.reset(),nt===!0&&Y.beginShadows();let k=M.state.shadowsArray;if(ae.render(k,v,P),nt===!0&&Y.endShadows(),(F&&I.hasRenderPass())===!1){let Te=T.opaque,de=T.transmissive;if(M.setupLights(),P.isArrayCamera){let xe=P.cameras;if(de.length>0)for(let Ie=0,Ue=xe.length;Ie<Ue;Ie++){let qe=xe[Ie];Yh(Te,de,v,qe)}jt&&ve.render(v);for(let Ie=0,Ue=xe.length;Ie<Ue;Ie++){let qe=xe[Ie];qh(T,v,qe,qe.viewport)}}else de.length>0&&Yh(Te,de,v,P),jt&&ve.render(v),qh(T,v,P)}ee!==null&&z===0&&(Ae.updateMultisampleRenderTarget(ee),Ae.updateRenderTargetMipmap(ee)),F&&I.end(R),v.isScene===!0&&v.onAfterRender(R,v,P),ce.resetDefaultState(),J=-1,te=null,b.pop(),b.length>0?(M=b[b.length-1],Ae.setTextureUnits(M.state.textureUnits),nt===!0&&Y.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,G!==null&&G.renderEnd()};function _l(v,P,X,F){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)X=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)M.pushLight(v),v.castShadow&&M.pushShadow(v);else if(v.isSprite){let Te=P.isArrayCamera?Et:Ve;if(!v.frustumCulled||v.intersectsFrustum(Te)){F&&Pt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(it);let de=Z.update(v),xe=v.material;xe.visible&&T.push(v,de,xe,X,Pt.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let Te=P.isArrayCamera?Et:Ve;if(!v.frustumCulled||v.intersectsFrustum(Te)){let de=Z.update(v),xe=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Pt.copy(v.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Pt.copy(de.boundingSphere.center)),Pt.applyMatrix4(v.matrixWorld).applyMatrix4(it)),Array.isArray(xe)){let Ie=de.groups;for(let Ue=0,qe=Ie.length;Ue<qe;Ue++){let Ce=Ie[Ue],He=xe[Ce.materialIndex];He&&He.visible&&T.push(v,de,He,X,Pt.z,Ce,P)}}else xe.visible&&T.push(v,de,xe,X,Pt.z,null,P)}}}let ue=v.children;for(let Te=0,de=ue.length;Te<de;Te++)_l(ue[Te],P,X,F)}function qh(v,P,X,F){let{opaque:k,transmissive:ue,transparent:Te}=v;M.setupLightsView(X),nt===!0&&Y.setGlobalState(R.clippingPlanes,X),F&&K.viewport(_e.copy(F)),k.length>0&&C1(k,P,X),ue.length>0&&C1(ue,P,X),Te.length>0&&C1(Te,P,X),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Yh(v,P,X,F){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[F.id]===void 0){let Ce=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[F.id]=new pn(1,1,{generateMipmaps:!0,type:Ce?zn:an,minFilter:gs,samples:Math.max(4,st.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let ue=M.state.transmissionRenderTarget[F.id],Te=F.viewport||_e;ue.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let de=R.getRenderTarget(),xe=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(ue),R.getClearColor(j),me=R.getClearAlpha(),me<1&&R.setClearColor(16777215,.5),R.clear(),jt&&ve.render(X);let Ue=R.toneMapping;R.toneMapping=En;let qe=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),M.setupLightsView(F),nt===!0&&Y.setGlobalState(R.clippingPlanes,F),C1(v,X,F),Ae.updateMultisampleRenderTarget(ue),Ae.updateRenderTargetMipmap(ue),at.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let He=0,Tt=P.length;He<Tt;He++){let ht=P[He],{object:lt,geometry:Wt,material:Ee,group:en}=ht;if(Ee.side===Tn&&lt.layers.test(F.layers)){let et=Ee.side;Ee.side=rn,Ee.needsUpdate=!0,$h(lt,X,F,Wt,Ee,en),Ee.side=et,Ee.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ae.updateMultisampleRenderTarget(ue),Ae.updateRenderTargetMipmap(ue))}R.setRenderTarget(de,xe,Ie),R.setClearColor(j,me),qe!==void 0&&(F.viewport=qe),R.toneMapping=Ue}function C1(v,P,X){let F=P.isScene===!0?P.overrideMaterial:null;for(let k=0,ue=v.length;k<ue;k++){let Te=v[k],{object:de,geometry:xe,group:Ie}=Te,Ue=Te.material;Ue.allowOverride===!0&&F!==null&&(Ue=F),de.layers.test(X.layers)&&$h(de,P,X,xe,Ue,Ie)}}function $h(v,P,X,F,k,ue){G!==null&&k.isNodeMaterial&&G.setObject(v,k),v.onBeforeRender(R,P,X,F,k,ue),v.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),k.onBeforeRender(R,P,X,F,v,ue),k.transparent===!0&&k.side===Tn&&k.forceSinglePass===!1?(k.side=rn,k.needsUpdate=!0,R.renderBufferDirect(X,P,F,k,v,ue),k.side=ei,k.needsUpdate=!0,R.renderBufferDirect(X,P,F,k,v,ue),k.side=Tn):R.renderBufferDirect(X,P,F,k,v,ue),v.onAfterRender(R,P,X,F,k,ue)}function Jh(v){let P=0;for(let X of v)X.texture!==null&&P++;return P}function wr(v,P,X){P.isScene!==!0&&(P=Vt);let F=ye.get(v),k=M.state.lights,ue=M.state.shadowsArray,Te=k.state.version,de=W.getParameters(v,k.state,ue,P,X,M.state.lightProbeGridArray),xe=W.getProgramCacheKey(de),Ie=F.programs;F.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,F.fog=P.fog;let Ue=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;F.envMap=A.get(v.envMap||F.environment,Ue),F.envMapRotation=F.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Ie===void 0&&(v.addEventListener("dispose",Fe),Ie=new Map,F.programs=Ie,F.programVariants=new Map);let qe=Ie.get(xe);if(qe!==void 0){if(F.currentProgram===qe&&F.lightsStateVersion===Te)return Kh(v,de),qe}else de.uniforms=W.getUniforms(v),G!==null&&v.isNodeMaterial&&G.build(v,X,de),v.onBeforeCompile(de,R),qe=W.acquireProgram(de,xe),Ie.set(xe,qe),F.uniforms=de.uniforms;let Ce=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ce.clippingPlanes=Y.uniform),Kh(v,de),F.needsLights=bf(v),F.lightsStateVersion=Te,F.needsLights&&(Ce.ambientLightColor.value=k.state.ambient,Ce.sunLights.value=k.state.sun,Ce.sunLightShadows.value=k.state.sunShadow,Ce.directionalLights.value=k.state.directional,Ce.directionalLightShadows.value=k.state.directionalShadow,Ce.spotLights.value=k.state.spot,Ce.spotLightShadows.value=k.state.spotShadow,Ce.rectAreaLights.value=k.state.rectArea,Ce.ltc_1.value=k.state.rectAreaLTC1,Ce.ltc_2.value=k.state.rectAreaLTC2,Ce.pointLights.value=k.state.point,Ce.pointLightShadows.value=k.state.pointShadow,Ce.hemisphereLights.value=k.state.hemi,Ce.sunShadowMatrix.value=k.state.sunShadowMatrix,Ce.sunShadowCascade.value=k.state.sunShadowCascade,Ce.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ce.spotLightMatrix.value=k.state.spotLightMatrix,Ce.spotLightMap.value=k.state.spotLightMap,Ce.pointShadowMatrix.value=k.state.pointShadowMatrix),F.numLightProbeGrids=Jh(M.state.lightProbeGridArray),F.currentProgram=qe,F.uniformsList=null,qe}function vf(v,P,X,F,k){let ue=ye.get(v),Te=ue.currentProgram.id+","+F+","+k,de=ue.programVariants.get(Te);return de===void 0?(de=wr(v,P,X),ue.programVariants.set(Te,de)):(ue.currentProgram=de,ue.uniformsList=null,ue.outputColorSpace=F,ue.toneMapping=k),de}function Zh(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=ir.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function Kh(v,P){let X=ye.get(v);X.outputColorSpace=P.outputColorSpace,X.batching=P.batching,X.batchingColor=P.batchingColor,X.instancing=P.instancing,X.instancingColor=P.instancingColor,X.instancingMorph=P.instancingMorph,X.skinning=P.skinning,X.morphTargets=P.morphTargets,X.morphNormals=P.morphNormals,X.morphColors=P.morphColors,X.morphTargetsCount=P.morphTargetsCount,X.numClippingPlanes=P.numClippingPlanes,X.numIntersection=P.numClipIntersection,X.vertexAlphas=P.vertexAlphas,X.vertexTangents=P.vertexTangents,X.toneMapping=P.toneMapping}function Mf(v,P,X,F,k){P.isScene!==!0&&(P=Vt),Ae.resetTextureUnits();let ue=P.fog,Te=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?P.environment:null,de=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:We.workingColorSpace,xe=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Ie=A.get(F.envMap||Te,xe),Ue=F.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qe=!!X.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ce=!!X.morphAttributes.position,He=!!X.morphAttributes.normal,Tt=!!X.morphAttributes.color,ht=En;F.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ht=R.toneMapping);let lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Wt=lt!==void 0?lt.length:0,Ee=ye.get(F),en=M.state.lights;if(nt===!0&&(Ft===!0||v!==te)){let ft=v===te&&F.id===J;Y.setState(F,v,ft)}let et=!1,ss=!1;F.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==en.state.version||k.isBatchedMesh&&Ee.batching===!1||!k.isBatchedMesh&&Ee.batching===!0||k.isBatchedMesh&&Ee.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ee.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ee.instancing===!1||!k.isInstancedMesh&&Ee.instancing===!0||k.isSkinnedMesh&&Ee.skinning===!1||!k.isSkinnedMesh&&Ee.skinning===!0||k.isInstancedMesh&&Ee.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ee.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ee.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ee.instancingMorph===!1&&k.morphTexture!==null||Ee.envMap!==Ie||F.fog===!0&&Ee.fog!==ue||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Y.numPlanes||Ee.numIntersection!==Y.numIntersection)||Ee.vertexAlphas!==Ue||Ee.vertexTangents!==qe||Ee.morphTargets!==Ce||Ee.morphNormals!==He||Ee.morphColors!==Tt||Ee.morphTargetsCount!==Wt||Ee.numLightProbeGrids!==Jh(M.state.lightProbeGridArray)?et=!0:(Ee.outputColorSpace!==de||Ee.toneMapping!==ht)&&(ss=!0):(et=!0,Ee.__version=F.version);let Xt=Ee.currentProgram;(et===!0||ss===!0)&&(Xt=ss===!0?vf(F,P,k,de,ht):wr(F,P,k),G&&F.isNodeMaterial&&G.onUpdateProgram(F,Xt,Ee));let R1=!1,Ni=!1,rs=!1,Ze=Xt.getUniforms(),Ot=Ee.uniforms;if(K.useProgram(Xt.program)&&(R1=!0,Ni=!0,rs=!0),F.id!==J&&(J=F.id,Ni=!0),R1||te!==v){K.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Ze.setValue(D,"projectionMatrix",v.projectionMatrix),Ze.setValue(D,"viewMatrix",v.matrixWorldInverse);let Lt=Ze.map.cameraPosition;Lt!==void 0&&Lt.setValue(D,Gt.setFromMatrixPosition(v.matrixWorld)),st.logarithmicDepthBuffer&&Ze.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Ze.setValue(D,"isOrthographic",v.isOrthographicCamera===!0),te!==v&&(te=v,Ni=!0,rs=!0)}if(Ee.needsLights&&(en.state.sunShadowMap.length>0&&Ze.setValue(D,"sunShadowMap",en.state.sunShadowMap,Ae),en.state.directionalShadowMap.length>0&&Ze.setValue(D,"directionalShadowMap",en.state.directionalShadowMap,Ae),en.state.spotShadowMap.length>0&&Ze.setValue(D,"spotShadowMap",en.state.spotShadowMap,Ae),en.state.pointShadowMap.length>0&&Ze.setValue(D,"pointShadowMap",en.state.pointShadowMap,Ae)),k.isSkinnedMesh){Ze.setOptional(D,k,"bindMatrix"),Ze.setOptional(D,k,"bindMatrixInverse");let ft=k.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),Ze.setValue(D,"boneTexture",ft.boneTexture,Ae))}k.isBatchedMesh&&(Ze.setOptional(D,k,"batchingTexture"),Ze.setValue(D,"batchingTexture",k._matricesTexture,Ae),Ze.setOptional(D,k,"batchingIdTexture"),Ze.setValue(D,"batchingIdTexture",k._indirectTexture,Ae),Ze.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&Ze.setValue(D,"batchingColorTexture",k._colorsTexture,Ae));let Dn=X.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&C.update(k,X,Xt),(Ni||Ee.receiveShadow!==k.receiveShadow)&&(Ee.receiveShadow=k.receiveShadow,Ze.setValue(D,"receiveShadow",k.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&P.environment!==null&&(Ot.envMapIntensity.value=P.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=K5()),Ni){if(Ze.setValue(D,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&Sf(Ot,rs),ue&&F.fog===!0&&re.refreshFogUniforms(Ot,ue),re.refreshMaterialUniforms(Ot,F,fe,Pe,M.state.transmissionRenderTarget[v.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let ft=w,Lt=0;for(let Hn of M.state.lightProbeGridArray)Hn.texture!==null&&(ft.textures[Lt]=Hn.texture,ft.min[Lt]=Hn.boundingBox.min,ft.max[Lt]=Hn.boundingBox.max,ft.resolution[Lt]=Hn.resolution,ft.intensity[Lt]=Hn.intensity,Lt++);for(let Hn in ft)ft[Hn].length=Lt;Ot.probesSH.value=ft.textures,Ot.probesMin.value=ft.min,Ot.probesMax.value=ft.max,Ot.probesResolution.value=ft.resolution,Ot.probesIntensity.value=ft.intensity}ir.upload(D,Zh(Ee),Ot,Ae)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(ir.upload(D,Zh(Ee),Ot,Ae),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Ze.setValue(D,"center",k.center),Ze.setValue(D,"modelViewMatrix",k.modelViewMatrix),Ze.setValue(D,"normalMatrix",k.normalMatrix),Ze.setValue(D,"modelMatrix",k.matrixWorld),F.uniformsGroups!==void 0){let ft=F.uniformsGroups;for(let Lt=0,Hn=ft.length;Lt<Hn;Lt++){let Qh=ft[Lt];he.update(Qh,Xt),he.bind(Qh,Xt)}}return Xt}function Sf(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function bf(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(v,P,X){let F=ye.get(v);F.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),ye.get(v.texture).__webglTexture=P,ye.get(v.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:X,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let X=ye.get(v);X.__webglFramebuffer=P,X.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,X=0){ee=v,Q=P,z=X;let F=null,k=!1,ue=!1;if(v){let de=ye.get(v);if(de.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(D.FRAMEBUFFER,de.__webglFramebuffer),_e.copy(v.viewport),Se.copy(v.scissor),ze=v.scissorTest,K.viewport(_e),K.scissor(Se),K.setScissorTest(ze),J=-1;return}else if(de.__webglFramebuffer===void 0)Ae.setupRenderTarget(v);else if(de.__hasExternalTextures)Ae.rebindTextures(v,ye.get(v.texture).__webglTexture,ye.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ue=v.depthTexture;if(de.__boundDepthTexture!==Ue){if(Ue!==null&&ye.has(Ue)&&(v.width!==Ue.image.width||v.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(v)}}let xe=v.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ue=!0);let Ie=ye.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ie[P])?F=Ie[P][X]:F=Ie[P],k=!0):v.samples>0&&Ae.useMultisampledRTT(v)===!1?F=ye.get(v).__webglMultisampledFramebuffer:Array.isArray(Ie)?F=Ie[X]:F=Ie,_e.copy(v.viewport),Se.copy(v.scissor),ze=v.scissorTest}else _e.copy(Re).multiplyScalar(fe).round(),Se.copy(Je).multiplyScalar(fe).round(),ze=ct;if(X!==0&&(F=N),K.bindFramebuffer(D.FRAMEBUFFER,F)&&K.drawBuffers(v,F),K.viewport(_e),K.scissor(Se),K.setScissorTest(ze),k){let de=ye.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,de.__webglTexture,X)}else if(ue){let de=P;for(let xe=0;xe<v.textures.length;xe++){let Ie=ye.get(v.textures[xe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+xe,Ie.__webglTexture,X,de)}}else if(v!==null&&X!==0){let de=ye.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,de.__webglTexture,X)}J=-1};function jh(v){let P=ye.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=st.textureFormatReadable(v.format),P.__typeReadable=st.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,X,F,k,ue,Te,de=0){if(!(v&&v.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=ye.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Te!==void 0&&(xe=xe[Te]),Array.isArray(xe)&&(xe=xe[0]),xe){let Ie=K.getBoundFramebuffer(D.READ_FRAMEBUFFER);K.bindFramebuffer(D.READ_FRAMEBUFFER,xe);try{let Ue=v.textures[de],qe=Ue.format,Ce=Ue.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);let He=jh(Ue);if(He.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-F&&X>=0&&X<=v.height-k&&D.readPixels(P,X,F,k,se.convert(qe),se.convert(Ce),ue)}finally{K.bindFramebuffer(D.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(v,P,X,F,k,ue,Te,de=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ye.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Te!==void 0&&(xe=xe[Te]),Array.isArray(xe)&&(xe=xe[0]),xe)if(P>=0&&P<=v.width-F&&X>=0&&X<=v.height-k){let Ie=K.getBoundFramebuffer(D.READ_FRAMEBUFFER);K.bindFramebuffer(D.READ_FRAMEBUFFER,xe);let Ue=v.textures[de],qe=Ue.format,Ce=Ue.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);let He=jh(Ue);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Tt),D.bufferData(D.PIXEL_PACK_BUFFER,ue.byteLength,D.STREAM_READ),D.readPixels(P,X,F,k,se.convert(qe),se.convert(Ce),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),K.bindFramebuffer(D.READ_FRAMEBUFFER,Ie);let ht=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await r3(D,ht,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Tt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ue),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Tt),D.deleteSync(ht),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,X=0){let F=Math.pow(2,-X),k=Math.floor(v.image.width*F),ue=Math.floor(v.image.height*F),Te=P!==null?P.x:0,de=P!==null?P.y:0;Ae.setTexture2D(v,0),K.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Te,de,k,ue),K.unbindTexture()},this.copyTextureToTexture=function(v,P,X=null,F=null,k=0,ue=0){let Te,de,xe,Ie,Ue,qe,Ce,He,Tt,ht=v.isCompressedTexture?v.mipmaps[ue]:v.image;if(X!==null)Te=X.max.x-X.min.x,de=X.max.y-X.min.y,xe=X.isBox3?X.max.z-X.min.z:1,Ie=X.min.x,Ue=X.min.y,qe=X.isBox3?X.min.z:0;else{let Ze=Math.pow(2,-k);Te=Math.floor(v.width*Ze),de=Math.floor(v.height*Ze),v.isDataArrayTexture?xe=ht.depth:v.isData3DTexture?xe=Math.floor(ht.depth*Ze):xe=1,Ie=0,Ue=0,qe=0}F!==null?(Ce=F.x,He=F.y,Tt=F.z):(Ce=0,He=0,Tt=0);let lt=se.convert(P.format),Wt=se.convert(P.type),Ee;P.isData3DTexture?(Ae.setTexture3D(P,0),Ee=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ae.setTexture2DArray(P,0),Ee=D.TEXTURE_2D_ARRAY):(Ae.setTexture2D(P,0),Ee=D.TEXTURE_2D),K.activeTexture(D.TEXTURE0),K.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),K.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),K.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let en=K.getParameter(D.UNPACK_ROW_LENGTH),et=K.getParameter(D.UNPACK_IMAGE_HEIGHT),ss=K.getParameter(D.UNPACK_SKIP_PIXELS),Xt=K.getParameter(D.UNPACK_SKIP_ROWS),R1=K.getParameter(D.UNPACK_SKIP_IMAGES);K.pixelStorei(D.UNPACK_ROW_LENGTH,ht.width),K.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ht.height),K.pixelStorei(D.UNPACK_SKIP_PIXELS,Ie),K.pixelStorei(D.UNPACK_SKIP_ROWS,Ue),K.pixelStorei(D.UNPACK_SKIP_IMAGES,qe);let Ni=v.isDataArrayTexture||v.isData3DTexture,rs=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let Ze=ye.get(v),Ot=ye.get(P),Dn=ye.get(Ze.__renderTarget),ft=ye.get(Ot.__renderTarget);K.bindFramebuffer(D.READ_FRAMEBUFFER,Dn.__webglFramebuffer),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Lt=0;Lt<xe;Lt++)Ni&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.get(v).__webglTexture,k,qe+Lt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.get(P).__webglTexture,ue,Tt+Lt)),D.blitFramebuffer(Ie,Ue,Ie+Te,Ue+de,Ce,He,Ce+Te,He+de,D.DEPTH_BUFFER_BIT,D.NEAREST);K.bindFramebuffer(D.READ_FRAMEBUFFER,null),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||v.isRenderTargetTexture||ye.has(v)){let Ze=ye.get(v),Ot=ye.get(P);K.bindFramebuffer(D.READ_FRAMEBUFFER,B),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let Dn=0;Dn<xe;Dn++)Ni?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ze.__webglTexture,k,qe+Dn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ze.__webglTexture,k),rs?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ot.__webglTexture,ue,Tt+Dn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ot.__webglTexture,ue),k!==0?D.blitFramebuffer(Ie,Ue,Ie+Te,Ue+de,Ce,He,Ce+Te,He+de,D.COLOR_BUFFER_BIT,D.NEAREST):rs?D.copyTexSubImage3D(Ee,ue,Ce,He,Tt+Dn,Ie,Ue,Te,de):D.copyTexSubImage2D(Ee,ue,Ce,He,Ie,Ue,Te,de);K.bindFramebuffer(D.READ_FRAMEBUFFER,null),K.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else rs?v.isDataTexture||v.isData3DTexture?D.texSubImage3D(Ee,ue,Ce,He,Tt,Te,de,xe,lt,Wt,ht.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(Ee,ue,Ce,He,Tt,ht.width,ht.height,xe,lt,ht.data):D.texSubImage3D(Ee,ue,Ce,He,Tt,Te,de,xe,lt,Wt,ht):v.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ue,Ce,He,Te,de,lt,Wt,ht.data):v.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ue,Ce,He,ht.width,ht.height,lt,ht.data):D.texSubImage2D(D.TEXTURE_2D,ue,Ce,He,Te,de,lt,Wt,ht);K.pixelStorei(D.UNPACK_ROW_LENGTH,en),K.pixelStorei(D.UNPACK_IMAGE_HEIGHT,et),K.pixelStorei(D.UNPACK_SKIP_PIXELS,ss),K.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),K.pixelStorei(D.UNPACK_SKIP_IMAGES,R1),ue===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(Ee),K.unbindTexture()},this.initRenderTarget=function(v){ye.get(v).__webglFramebuffer===void 0&&Ae.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ae.setTextureCube(v,0):v.isData3DTexture?Ae.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ae.setTexture2DArray(v,0):Ae.setTexture2D(v,0),K.unbindTexture()},this.resetState=function(){Q=0,z=0,ee=null,K.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}};var Fc=n=>(n/=255)<=.04045?n/12.92:((n+.055)/1.055)**2.4,Bc=n=>Math.round(255*Math.min(1,Math.max(0,n<=.0031308?n*12.92:1.055*n**.4166666666666667-.055))),s1=([n,e,t])=>{n=Fc(n),e=Fc(e),t=Fc(t);let i=Math.cbrt(.4122214708*n+.5363325363*e+.0514459929*t),s=Math.cbrt(.2119034982*n+.6806995451*e+.1073969566*t),r=Math.cbrt(.0883024619*n+.2817188376*e+.6299787005*t);return[.2104542553*i+.793617785*s-.0040720468*r,1.9779984951*i-2.428592205*s+.4505937099*r,.0259040371*i+.7827717662*s-.808675766*r]},Io=([n,e,t])=>{let i=(n+.3963377774*e+.2158037573*t)**3,s=(n-.1055613458*e-.0638541728*t)**3,r=(n-.0894841775*e-1.291485548*t)**3;return[Bc(4.0767416621*i-3.3077115913*s+.2309699292*r),Bc(-1.2684380046*i+2.6097574011*s-.3413193965*r),Bc(-.0041960863*i-.7034186147*s+1.707614701*r)]};var j5=(n,e,t,i)=>{let s=Math.hypot(n,e),r=Math.atan2(e,n),a=t-r;for(;a>Math.PI;)a-=2*Math.PI;for(;a<-Math.PI;)a+=2*Math.PI;let o=r+Math.max(-i,Math.min(i,a));return[Math.cos(o)*s,Math.sin(o)*s]};function kc(n,{L:e,pop:t=1.25,span:i=1,min:s=0}={}){let[r,a,o]=s1(n);r=e??Math.min(.74,Math.max(.42,r+.04));let l=Math.hypot(a,o),c=l>.012?Math.max(t,s/l):1,h=[-.38,-.33,-.27,-.19,-.115,-.045,.04,.135,.25].map((d,u)=>{let f=u-2,g=f<3?(3-f)/3:0,x=f>3?(f-3)/3:0,[m,_]=j5(a*c,o*c,g?-1.25:1.75,g?.42*Math.min(1.35,g):.3*x),S=1+g*.1-x*.35;return Io([Math.min(.97,Math.max(u<2?.1:.13,r+d*i)),m*S+g*.012,_*S-g*.03+x*.012])});return{C:h,mid:h[6]}}var Jt=(n,e)=>({1:n.split("|"),2:e.split("|")}),Sg=[Jt("#.#|##.|#..|##.|#.#","##...#|##..##|##.##.|####..|###...|####..|##.##.|##..##|##...#|##...."),Jt("##.|#.#|##.|#.#|##.","##....|####..|##.##.|##..##|####..|####..|##.##.|##..##|##.##.|####.."),Jt("#.#|#.#|###|#.#|#.#","##..##|##..##|##..##|###.##|######|##.###|##..##|##..##|##..##|##..##"),Jt("##.|#.#|##.|#..|#..","##....|####..|##.##.|##..##|##.##.|####..|##....|##....|##....|##...."),Jt("###|#..|##.|#..|#..","##..##|##.##.|####..|##..##|##.##.|####..|##....|##....|##....|##...."),Jt("#.#|#.#|.#.|#.#|#.#","##..##|##..##|.#..#.|.####.|..##..|..##..|.####.|.#..#.|##..##|##..##"),Jt("#..|##.|#.#|##.|#..","##....|##....|####..|##.##.|##..##|##..##|##.##.|####..|##....|##...."),Jt("#.#|###|#.#|#.#|#.#","##..##|###.##|######|##.#.#|##..##|##..##|##..##|##..##|##..##|##..##"),Jt("##.|#.#|##.|##.|#.#","####..|##.##.|##..##|##.##.|####..|###...|####..|##.##.|##..##|##...#"),Jt("###|#..|###|#..|###","######|#####.|##....|##....|####..|####..|##....|##....|#####.|######")],Q5=[Jt("#.#|##.|#.#","##..##|##.##.|####..|####..|##.##.|##..##"),Jt("#.#|.#.|#.#","##..##|.#..#.|..##..|..##..|.#..#.|##..##"),Jt("###|.#.|#.#","######|..##..|..##..|.####.|##..##|#....#"),Jt("##.|#.#|##.","####..|##.##.|##..#.|####..|##.##.|#####."),Jt("#.#|###|#.#","##..##|##..##|###.##|##.###|##..##|##..##")],r1=Q5,a1=(n,e)=>Jt(n,e),bg=[r1[0],r1[3],r1[4],a1("##.|##.|#..","####..|##.##.|##.##.|####..|##....|##...."),a1("###|##.|#..","##..##|##.##.|####..|##.##.|####..|##...."),r1[1],a1("#..|##.|#..","##....|####..|##.##.|##.##.|####..|##...."),r1[2],a1("##.|##.|#.#","####..|##.##.|####..|####..|##.##.|##..##"),a1("###|##.|###","######|##....|####..|####..|##....|######")];var e9={gold:{c:[246.55,213.9,144.15],L:.7,pop:1.35,min:.11},bronze:{c:[204.88,165.39,115.28],L:.62,pop:1.5,min:.1},brass:{c:[205,178,96],L:.68,pop:1.05,min:.1},copper:{c:[204,128,92],L:.61,pop:1.25,min:.11},steel:{c:[160,168,182],L:.64,pop:1.3,min:.022},silver:{c:[206,214,228],L:.74,pop:1.2,min:.022,span:.95},dark:{c:[84,86,102],L:.43,pop:1.3,min:.03,span:1.05},rose:{c:[226,168,156],L:.7,pop:1.3,min:.07}},t9={blued:{c:[89.84,97.81,120.78],L:.56,pop:1.9,min:.05,span:1.15},steel:{c:[150,160,176],L:.63,pop:1.3,min:.025,span:1.15},bright:{c:[196,208,222],L:.72,pop:1.2,min:.025,span:1.05},black:{c:[81.42,79.4,77.19],L:.47,pop:1.5,span:1.2},damask:{c:[132,134,146],L:.55,pop:1.4,min:.02,span:1.2},bronze:{c:[196,150,92],L:.62,pop:1.3,min:.09,span:1.1},gold:{c:[240,204,120],L:.72,pop:1.2,min:.11,span:1.1},frost:{c:[140,196,220],L:.72,pop:1.3,min:.06,span:1.1},violet:{c:[112,88,150],L:.52,pop:1.4,min:.09,span:1.15},crimson:{c:[140,60,66],L:.5,pop:1.3,min:.1,span:1.15},jade:{c:[92,156,120],L:.6,pop:1.3,min:.08,span:1.1}},n9={purple:{c:[70.9,45.21,89.39],L:.47,pop:1.5,min:.09},green:{c:[48.25,73.11,51.43],L:.46,pop:1.6,min:.09},red:{c:[136.9,36.56,30.99],L:.47,pop:1.4,min:.14},blue:{c:[44,76,122],L:.48,pop:1.5,min:.09},teal:{c:[38,98,98],L:.5,pop:1.5,min:.08},brown:{c:[112,72,42],L:.47,pop:1.4,min:.07},tan:{c:[168,118,70],L:.6,pop:1.3,min:.08},black:{c:[52,48,56],L:.37,pop:1.3,min:.018},white:{c:[214,204,184],L:.76,pop:1.2,min:.03},oxblood:{c:[96,32,34],L:.4,pop:1.4,min:.11}},i9={cherry:{c:[124,65.7,39.88],L:.5,pop:1.35,min:.08},ebony:{c:[40.28,30.43,24.59],L:.4,pop:1.3},ash:{c:[179.64,137.32,97.71],L:.62,pop:1.3,min:.07},oak:{c:[146,104,60],L:.56,pop:1.3,min:.08},walnut:{c:[98,64,42],L:.46,pop:1.35,min:.06},birch:{c:[206,184,146],L:.74,pop:1.2,min:.05},driftwood:{c:[139,129,117],L:.6,pop:1.3,min:.018}},s9={turquoise:{c:[31.63,135.67,132.94],L:.66,pop:1.5,min:.13,light:{L:.82,pop:1.5,min:.12,span:.7}},emerald:{c:[22.94,120.97,66.97],L:.64,pop:1.6,min:.15,light:{mid:1,L:.82,pop:1.3,min:.15,span:.7}},ruby:{c:[149.97,23.58,37.76],L:.55,pop:1.4,min:.17,light:{mid:1,L:.7,pop:1.3,min:.17,span:.8}},sapphire:{c:[40,88,190],L:.56,pop:1.3,min:.16,light:{mid:1,L:.76,pop:1.1,min:.12,span:.75}},amethyst:{c:[122,52,180],L:.56,pop:1.3,min:.16,light:{mid:1,L:.75,pop:1.1,min:.14,span:.75}},amber:{c:[214,134,32],L:.68,pop:1.25,min:.14,light:{mid:1,L:.82,pop:1.1,min:.14,span:.7}},moonstone:{c:[176,206,232],L:.78,pop:1.3,min:.05,light:{mid:1,L:.88,pop:1.2,min:.05,span:.6}},rose:{c:[222,84,140],L:.64,pop:1.3,min:.16,light:{mid:1,L:.78,pop:1.1,min:.14,span:.7}}},r9={pink:{c:[200.55,104.14,140.65],L:.62,pop:1.35,min:.16},teal:{c:[40.25,129.67,125.28],L:.56,pop:1.4,min:.1},red:{c:[188,48,44],L:.56,pop:1.25,min:.17},yellow:{c:[230,178,46],L:.74,pop:1.1,min:.14},blue:{c:[46,100,186],L:.56,pop:1.25,min:.14},green:{c:[66,134,72],L:.56,pop:1.3,min:.12},orange:{c:[226,116,40],L:.66,pop:1.15,min:.15},white:{c:[224,222,214],L:.8,pop:1,min:.012,span:.9},lilac:{c:[160,122,200],L:.64,pop:1.2,min:.11}},a9={granite:{c:[128,126,130],L:.6,pop:1.2,min:.012,span:1.05},flint:{c:[72,76,84],L:.46,pop:1.4,min:.02,span:1.2},obsidian:{c:[46,34,62],L:.38,pop:1.5,min:.05,span:1.25},sandstone:{c:[204,172,120],L:.72,pop:1.1,min:.05},slate:{c:[84,104,124],L:.54,pop:1.3,min:.03,span:1.1},moss:{c:[98,116,88],L:.56,pop:1.3,min:.04,span:1.05},bone:{c:[222,210,182],L:.8,pop:1.1,min:.035,span:1.05},redstone:{c:[150,84,70],L:.54,pop:1.2,min:.06,span:1.1}},o9={red:{c:[186,44,48],L:.54,pop:1.2,min:.15},blue:{c:[52,92,170],L:.54,pop:1.2,min:.12},green:{c:[72,124,70],L:.55,pop:1.2,min:.1},gold:{c:[222,172,60],L:.75,pop:1.05,min:.12},white:{c:[226,220,208],L:.84,pop:1,min:.012},black:{c:[54,50,60],L:.38,pop:1.2,min:.015},purple:{c:[112,66,150],L:.5,pop:1.25,min:.12},orange:{c:[216,112,48],L:.66,pop:1.1,min:.13},pink:{c:[222,128,158],L:.73,pop:1.1,min:.1},linen:{c:[196,172,132],L:.74,pop:1.05,min:.045}};var H3={metal:e9,blade:t9,leather:n9,wood:i9,gem:s9,paint:r9,stone:a9,cloth:o9};var l9={crimson:{c:[140,26,40],L:.45,pop:1.3,min:.15},navy:{c:[34,52,104],L:.38,pop:1.4,min:.1},forest:{c:[34,84,52],L:.42,pop:1.4,min:.09},sky:{c:[110,180,232],L:.73,pop:1.2,min:.09},lime:{c:[150,200,60],L:.76,pop:1.1,min:.15},plum:{c:[84,36,84],L:.4,pop:1.4,min:.11},cream:{c:[236,218,180],L:.84,pop:1.05,min:.05,span:.95},charcoal:{c:[50,52,60],L:.36,pop:1.2,min:.015},ice:{c:[150,210,236],L:.78,pop:1.3,min:.06,span:1.05},coral:{c:[240,128,104],L:.71,pop:1.15,min:.13},mint:{c:[130,214,180],L:.8,pop:1.1,min:.08},olive:{c:[92,98,56],L:.48,pop:1.2,min:.05},coyote:{c:[150,122,84],L:.6,pop:1.1,min:.05},sand:{c:[212,190,146],L:.77,pop:1,min:.045},concrete:{c:[142,146,150],L:.62,pop:1,min:.006},rubber:{c:[38,38,42],L:.3,pop:1,min:.008,span:1.05},hivis:{c:[206,230,40],L:.87,pop:1,min:.17,span:.9},signred:{c:[196,30,40],L:.53,pop:1.1,min:.18},signgreen:{c:[10,110,72],L:.47,pop:1.2,min:.1},rust:{c:[150,78,40],L:.5,pop:1.2,min:.09},lava:{c:[236,92,28],L:.64,pop:1.2,min:.18}},Yi=(n,e,t)=>t.map(i=>{let[s,r]=i.split("=");return[s,{kind:n,table:e,name:r||s}]}),_n=Object.fromEntries([...Yi("wood","wood",["oak","walnut","birch","cherry","ebony","ash","driftwood"]),...Yi("metal","metal",["steel","silver","iron=dark","gold","bronze","copper","rosegold=rose"]),...Yi("metal","blade",["blued","frost","violet","jade"]),...Yi("stone","stone",["granite","flint","obsidian","sandstone","slate","mossrock=moss","bone","redstone"]),...Yi("paint","paint",["red","orange","yellow","green","teal","blue","lilac","pink","white"]),...Yi("paint","cloth",["purple"]),...["crimson","navy","forest","sky","lime","plum","cream","charcoal","coral","mint","lava","olive","coyote","sand","concrete","rubber","hivis","signred","signgreen","rust","ice"].map(n=>[n,{kind:n==="ice"?"gem":"paint",own:l9[n]}]),...Yi("leather","leather",["brown","tan","oxblood","black"]),...Yi("gem","gem",["turquoise","emerald","ruby","sapphire","amethyst","amber","moonstone","rose"])]),W3=new Map;function wi(n){let e=W3.get(n);if(e)return e;let t=_n[n];if(!t)throw new Error("no such color: "+n);let{c:i,light:s,...r}=t.own||H3[t.table][t.name];return e=kc(i,r),e.id=n,W3.set(n,e),e}var ar={airplane:{e:0,p:[[8,1,8.31,1.05,8.59,1.19,8.81,1.41,8.95,1.69,9,2,9,5,14.56,8.7,14.79,8.93,14.95,9.21,15,9.54,15,10,9,9,9,11.67,9.06,11.7,9.11,11.74,10.56,12.7,10.79,12.93,10.95,13.21,11,13.54,11,14.5,9,14,8.99,14.1,8.91,14.42,8.73,14.69,8.47,14.88,8.16,14.99,7.84,14.99,7.53,14.88,7.27,14.69,7.09,14.42,7,14.1,7,14,5,14.5,5,13.54,5.05,13.21,5.21,12.93,5.45,12.7,6.89,11.74,6.94,11.7,7,11.67,7,9,1,10,1,9.54,1.05,9.21,1.21,8.93,1.44,8.7,7,5,7,2,7.05,1.69,7.19,1.41,7.41,1.19,7.69,1.05,8,1]]},ammunition:{e:0,p:[[5,12,4.95,12.31,4.81,12.59,4.59,12.81,4.31,12.95,4,13,2,13,1.69,12.95,1.41,12.81,1.19,12.59,1.05,12.31,1,12,1,11,5,11],[10,12,9.95,12.31,9.81,12.59,9.59,12.81,9.31,12.95,9,13,7,13,6.69,12.95,6.41,12.81,6.19,12.59,6.05,12.31,6,12,6,11,10,11],[15,12,14.95,12.31,14.81,12.59,14.59,12.81,14.31,12.95,14,13,12,13,11.69,12.95,11.41,12.81,11.19,12.59,11.05,12.31,11,12,11,11,15,11],[2.74,3.13,3,3.07,3.26,3.13,3.57,3.3,3.85,3.51,4.1,3.74,4.33,4.01,4.53,4.29,4.7,4.6,4.83,4.92,4.92,5.25,4.98,5.59,5,5.94,5,10,1,10,1,5.94,1.02,5.62,1.06,5.31,1.14,5,1.25,4.71,1.39,4.43,1.55,4.16,1.74,3.91,1.96,3.68,2.2,3.47,2.46,3.29,2.74,3.13],[7.74,3.13,8,3.07,8.26,3.13,8.57,3.3,8.85,3.51,9.1,3.74,9.33,4.01,9.53,4.29,9.7,4.6,9.83,4.92,9.92,5.25,9.98,5.59,10,5.94,10,10,6,10,6,5.94,6.02,5.62,6.06,5.31,6.14,5,6.25,4.71,6.39,4.43,6.55,4.16,6.74,3.91,6.96,3.68,7.2,3.47,7.46,3.29,7.74,3.13],[12.74,3.13,13,3.07,13.26,3.13,13.57,3.3,13.85,3.51,14.1,3.74,14.33,4.01,14.53,4.29,14.7,4.6,14.83,4.92,14.92,5.25,14.98,5.59,15,5.94,15,10,11,10,11,5.94,11.02,5.62,11.06,5.31,11.14,5,11.25,4.71,11.39,4.43,11.55,4.16,11.74,3.91,11.96,3.68,12.2,3.47,12.46,3.29,12.74,3.13]]},anchor:{e:0,p:[[8,1,8.35,1.03,8.68,1.12,9,1.27,9.28,1.47,9.53,1.72,9.73,2,9.88,2.32,9.97,2.65,10,3,9.97,3.35,9.88,3.68,9.73,4,9.53,4.28,9.28,4.53,9,4.73,9,5,11,5,11.34,5.06,11.64,5.23,11.87,5.5,11.98,5.83,11.98,6.17,11.87,6.5,11.64,6.77,11.34,6.94,11,7,9,7,9,12.9,9.32,12.82,9.63,12.73,9.93,12.61,10.23,12.48,10.51,12.32,10.79,12.15,11.05,11.96,11.3,11.75,11.54,11.53,11.76,11.29,11.97,11.04,12.16,10.78,12.33,10.5,12.36,10.45,12.4,10.4,11,9,15,9,15,13,13.85,11.85,13.65,12.13,13.44,12.41,13.21,12.67,12.98,12.92,12.73,13.16,12.47,13.39,12.2,13.6,11.91,13.8,11.62,13.99,11.32,14.16,11.01,14.32,10.7,14.46,10.37,14.58,10.05,14.69,9.71,14.79,9.38,14.86,9.03,14.92,8.69,14.97,8.35,14.99,8,15,7.65,14.99,7.31,14.97,6.97,14.92,6.62,14.86,6.29,14.79,5.95,14.69,5.63,14.58,5.3,14.46,4.99,14.32,4.68,14.16,4.38,13.99,4.09,13.8,3.8,13.6,3.53,13.39,3.27,13.16,3.02,12.92,2.78,12.67,2.56,12.41,2.35,12.13,2.15,11.85,1,13,1,9,5,9,3.6,10.4,3.64,10.45,3.67,10.5,3.84,10.78,4.03,11.04,4.24,11.29,4.46,11.53,4.7,11.75,4.95,11.96,5.21,12.15,5.49,12.32,5.77,12.48,6.07,12.61,6.37,12.73,6.68,12.82,7,12.9,7,7,5,7,4.66,6.94,4.36,6.77,4.13,6.5,4.02,6.17,4.02,5.83,4.13,5.5,4.36,5.23,4.66,5.06,5,5,7,5,7,4.73,6.72,4.53,6.47,4.28,6.27,4,6.12,3.68,6.03,3.35,6,3,6.03,2.65,6.12,2.32,6.27,2,6.47,1.72,6.72,1.47,7,1.27,7.32,1.12,7.65,1.03,8,1],[8,2,7.66,2.06,7.36,2.23,7.13,2.5,7.02,2.83,7.02,3.17,7.13,3.5,7.36,3.77,7.66,3.94,8,4,8.34,3.94,8.64,3.77,8.87,3.5,8.98,3.17,8.98,2.83,8.87,2.5,8.64,2.23,8.34,2.06,8,2]]},anvil:{e:0,p:[[16,3,16,4,13.79,4.89,13.49,5.02,13.2,5.17,12.92,5.35,12.65,5.55,12.4,5.77,12.17,6,11.96,6.25,11.76,6.52,11.59,6.8,11.43,7.09,11.3,7.39,11.2,7.7,11.11,8.02,11.05,8.34,11.01,8.67,11,9,11.02,9.32,11.07,9.64,11.16,9.94,11.28,10.22,11.44,10.49,11.62,10.75,11.83,10.98,12.06,11.18,12.32,11.36,12.6,11.51,12.9,11.63,14,12,14,13,4,13,4,12,5.47,11.51,5.77,11.38,6.06,11.21,6.31,11,6.53,10.76,6.71,10.48,6.85,10.19,6.95,9.87,7,9.54,7,9.21,6.95,8.89,6.85,8.57,6.71,8.27,6.52,8,6.3,7.76,6.05,7.55,5.76,7.38,5,7,5,3],[4,7,3.61,6.98,3.23,6.92,2.87,6.83,2.52,6.71,2.18,6.56,1.86,6.38,1.57,6.19,1.29,5.98,1.04,5.76,.81,5.53,.6,5.3,.42,5.07,.28,4.83,.16,4.61,.07,4.39,.02,4.19,0,4,4,4]]},apple:{e:0,p:[[8,5.92,8.3,5.74,8.6,5.59,8.9,5.45,9.19,5.33,9.49,5.23,9.78,5.15,10.06,5.09,10.34,5.04,10.62,5.01,10.89,5,11.15,5.01,11.41,5.03,11.66,5.08,11.9,5.14,12.13,5.22,12.34,5.32,12.55,5.44,12.75,5.57,12.94,5.72,13.11,5.89,13.27,6.08,13.42,6.29,13.55,6.52,13.66,6.76,13.76,7.03,13.85,7.31,13.91,7.61,13.96,7.93,13.99,8.26,14,8.62,14,8.82,13.98,9.05,13.96,9.29,13.94,9.55,13.9,9.82,13.85,10.1,13.8,10.39,13.73,10.68,13.66,10.98,13.57,11.29,13.48,11.59,13.37,11.9,13.25,12.2,13.13,12.49,12.99,12.78,12.83,13.06,12.67,13.33,12.49,13.59,12.31,13.83,12.1,14.05,11.89,14.26,11.66,14.44,11.42,14.61,11.17,14.74,10.9,14.85,10.61,14.93,10.31,14.98,10,15,9.57,14.95,9.17,14.82,8.79,14.64,8.47,14.45,8.22,14.27,8.06,14.14,8,14.09,7.94,14.14,7.78,14.27,7.53,14.45,7.21,14.64,6.83,14.82,6.43,14.95,6,15,5.69,14.98,5.39,14.93,5.1,14.85,4.83,14.74,4.58,14.61,4.34,14.44,4.11,14.26,3.9,14.05,3.69,13.83,3.51,13.59,3.33,13.33,3.17,13.06,3.01,12.78,2.88,12.49,2.75,12.2,2.63,11.9,2.52,11.59,2.43,11.29,2.34,10.98,2.27,10.68,2.2,10.39,2.15,10.1,2.1,9.82,2.06,9.55,2.04,9.29,2.02,9.05,2,8.83,2,8.62,2.01,8.26,2.04,7.93,2.09,7.61,2.15,7.31,2.24,7.03,2.34,6.76,2.45,6.52,2.58,6.29,2.73,6.08,2.89,5.89,3.06,5.72,3.25,5.57,3.45,5.43,3.66,5.32,3.88,5.22,4.1,5.14,4.34,5.08,4.59,5.03,4.85,5.01,5.11,5,5.38,5.01,5.66,5.04,5.94,5.09,6.22,5.15,6.51,5.23,6.81,5.33,7.1,5.45,7.4,5.59,7.7,5.74,8,5.92],[8.76,.99,9.03,.98,9.3,1.04,9.55,1.17,9.77,1.35,9.93,1.58,10.02,1.83,10.03,2.09,9.97,2.34,9.83,2.55,9.76,2.64,9.7,2.72,9.52,2.96,9.36,3.22,9.22,3.49,9.1,3.77,8.99,4.07,8.9,4.38,8.6,4.5,8.3,4.63,8,4.77,7.79,4.67,7.58,4.57,7.36,4.48,7.38,4.18,7.41,3.87,7.45,3.56,7.5,3.25,7.57,2.94,7.65,2.63,7.76,2.33,7.88,2.02,8.03,1.72,8.1,1.58,8.17,1.45,8.32,1.24,8.52,1.08,8.76,.99]]},armor_helmet:{e:0,p:[[8,1,8.34,1.07,8.68,1.15,9.01,1.25,9.34,1.36,9.67,1.49,9.98,1.64,10.29,1.8,10.59,1.97,10.88,2.16,11.16,2.37,11.44,2.58,11.7,2.81,11.95,3.06,12.18,3.31,12.41,3.58,12.62,3.85,12.82,4.14,13,4.43,13.17,4.74,13.33,5.05,13.47,5.37,13.59,5.69,13.7,6.02,13.79,6.36,13.87,6.7,13.92,7.04,13.97,7.39,13.99,7.74,14,8.08,14,13,13.72,13.18,13.43,13.35,13.14,13.52,12.84,13.67,12.54,13.82,12.23,13.95,11.92,14.08,11.61,14.2,11.29,14.3,10.97,14.4,10.65,14.49,10.32,14.56,9.99,14.63,9.66,14.69,9.33,14.73,9,14.77,9,9.6,12.67,8.13,12.91,7.94,13,7.65,12.91,7.35,12.67,7.16,12.37,7.13,8.2,7.96,8,7.98,7.8,7.96,3.63,7.13,3.33,7.16,3.09,7.35,3,7.65,3.09,7.94,3.33,8.13,7,9.6,7,14.77,6.67,14.73,6.34,14.69,6.01,14.63,5.68,14.56,5.35,14.49,5.03,14.4,4.71,14.3,4.39,14.2,4.08,14.08,3.77,13.95,3.46,13.82,3.16,13.67,2.86,13.52,2.57,13.35,2.28,13.18,2,13,2,8.08,2.01,7.74,2.03,7.39,2.08,7.04,2.13,6.7,2.21,6.36,2.3,6.02,2.41,5.69,2.53,5.37,2.67,5.05,2.83,4.74,3,4.43,3.18,4.14,3.38,3.85,3.59,3.58,3.82,3.31,4.05,3.06,4.3,2.81,4.56,2.58,4.84,2.37,5.12,2.16,5.41,1.97,5.71,1.8,6.02,1.64,6.33,1.49,6.66,1.36,6.99,1.25,7.32,1.15,7.66,1.07,8,1]]},arrow_projectile:{e:0,p:[[11.25,6.16,7,10.41,7,13,4,16,3.35,14.06,3.21,14.21,2.95,14.4,2.65,14.5,2.34,14.5,2.04,14.4,1.78,14.22,1.6,13.96,1.5,13.66,1.5,13.35,1.6,13.05,1.79,12.79,1.94,12.65,0,12,3,9,5.59,9,9.84,4.75],[13.5,7,9,2.5,15,1]]},arrow_up:{e:0,p:[[8,1,8.26,1.03,8.5,1.13,8.71,1.29,14.71,7.29,14.9,7.55,15,7.85,15,8.16,14.9,8.46,14.72,8.72,14.46,8.9,14.16,9,13.85,9,13.55,8.9,13.29,8.71,9,4.41,9,14,8.94,14.34,8.77,14.64,8.5,14.87,8.17,14.98,7.83,14.98,7.5,14.87,7.23,14.64,7.06,14.34,7,14,7,4.41,2.71,8.71,2.45,8.9,2.15,9,1.84,9,1.54,8.9,1.28,8.72,1.1,8.46,1,8.16,1,7.85,1.1,7.55,1.29,7.29,7.29,1.29,7.37,1.23,7.66,1.06,8,1]]},atom:{e:0,p:[[13.82,8.93,13.99,9.23,14.15,9.53,14.3,9.82,14.44,10.11,14.58,10.44,14.71,10.77,14.82,11.1,14.91,11.42,14.98,11.74,15.04,12.05,15.07,12.35,15.07,12.66,15.05,12.97,15,13.27,14.91,13.57,14.78,13.86,14.61,14.14,14.39,14.39,14.14,14.61,13.86,14.78,13.57,14.91,13.27,15,12.97,15.05,12.66,15.07,12.36,15.06,12.05,15.03,11.74,14.98,11.42,14.91,11.1,14.82,10.77,14.71,10.44,14.58,10.12,14.44,9.81,14.29,9.52,14.14,9.22,13.98,8.93,13.82,9.18,13.63,9.43,13.45,9.67,13.26,9.91,13.06,10.15,12.86,10.38,12.66,10.61,12.46,10.78,12.54,10.94,12.62,11.31,12.77,11.65,12.89,11.96,12.98,12.23,13.04,12.48,13.07,12.86,13.04,12.98,12.98,13.04,12.86,13.07,12.48,13.04,12.23,12.98,11.96,12.9,11.65,12.77,11.31,12.62,10.94,12.54,10.78,12.46,10.62,12.67,10.38,12.87,10.14,13.07,9.9,13.27,9.66,13.45,9.42,13.64,9.18,13.82,8.93],[8,7,8.34,7.06,8.64,7.23,8.87,7.5,8.98,7.83,8.98,8.17,8.87,8.5,8.64,8.77,8.34,8.94,8,9,7.66,8.94,7.36,8.77,7.13,8.5,7.02,8.17,7.02,7.83,7.13,7.5,7.36,7.23,7.66,7.06,8,7],[3.7,.99,4.01,1.02,4.32,1.07,4.64,1.15,4.96,1.24,5.29,1.35,5.61,1.48,5.94,1.62,6.25,1.77,6.56,1.92,6.86,2.09,7.16,2.26,7.45,2.44,7.74,2.63,8.03,2.82,8.31,2.63,8.6,2.44,8.9,2.26,9.19,2.09,9.5,1.92,9.8,1.77,10.11,1.62,10.45,1.47,10.79,1.34,11.12,1.23,11.45,1.14,11.77,1.07,12.08,1.02,12.39,.99,12.7,.99,13.01,1.01,13.31,1.07,13.6,1.16,13.88,1.29,14.15,1.45,14.39,1.66,14.6,1.91,14.77,2.17,14.9,2.46,14.99,2.75,15.04,3.05,15.07,3.36,15.07,3.66,15.04,3.97,14.99,4.29,14.92,4.61,14.82,4.94,14.71,5.27,14.58,5.61,14.44,5.94,14.31,6.21,14.18,6.48,14.03,6.75,13.87,7.03,13.71,7.3,13.53,7.58,13.35,7.86,13.16,8.13,12.96,8.41,12.77,8.67,12.57,8.93,12.37,9.18,12.16,9.43,11.95,9.67,11.74,9.92,11.53,10.16,11.31,10.39,11.08,10.63,10.86,10.86,10.63,11.08,10.39,11.31,10.16,11.53,9.92,11.74,9.67,11.95,9.43,12.16,9.18,12.37,8.93,12.57,8.67,12.77,8.41,12.96,8.13,13.16,7.86,13.35,7.58,13.53,7.3,13.71,7.03,13.87,6.75,14.03,6.48,14.18,6.21,14.31,5.94,14.44,5.61,14.58,5.27,14.71,4.94,14.82,4.61,14.92,4.29,14.99,3.97,15.04,3.66,15.07,3.36,15.07,3.05,15.04,2.75,14.99,2.46,14.9,2.17,14.77,1.91,14.6,1.66,14.39,1.45,14.15,1.29,13.88,1.16,13.6,1.07,13.31,1.01,13.01,.99,12.7,.99,12.39,1.02,12.08,1.07,11.77,1.14,11.45,1.23,11.12,1.34,10.79,1.47,10.45,1.62,10.11,1.76,9.82,1.91,9.53,2.07,9.23,2.24,8.93,2.42,8.63,2.62,8.33,2.82,8.03,2.63,7.74,2.44,7.45,2.26,7.16,2.09,6.86,1.92,6.56,1.77,6.25,1.62,5.94,1.48,5.61,1.35,5.29,1.24,4.96,1.15,4.64,1.07,4.32,1.02,4.01,.99,3.7,.99,3.4,1.01,3.09,1.06,2.78,1.15,2.48,1.28,2.19,1.45,1.92,1.66,1.66,1.92,1.45,2.19,1.27,2.48,1.15,2.78,1.06,3.09,1.01,3.4,.99,3.7,.99],[12.49,2.99,12.25,3.01,11.98,3.07,11.66,3.16,11.32,3.28,10.94,3.44,10.69,3.56,10.43,3.69,10.18,3.83,9.94,3.97,9.69,4.12,9.92,4.32,10.15,4.52,10.37,4.73,10.59,4.94,10.81,5.15,11.02,5.37,11.24,5.59,11.07,5.86,10.89,6.13,10.71,6.4,10.53,6.66,10.33,6.92,10.14,7.17,10.06,7.26,9.85,7.03,9.63,6.81,9.41,6.59,9.19,6.37,8.97,6.16,8.74,5.94,8.5,5.74,8.27,5.53,8.03,5.33,7.76,5.56,7.5,5.78,7.24,6.02,6.99,6.25,6.74,6.49,6.49,6.74,6.25,6.99,6.02,7.24,5.78,7.5,5.56,7.76,5.33,8.03,5.53,8.27,5.74,8.5,5.94,8.73,6.15,8.96,6.37,9.19,6.59,9.41,6.81,9.63,7.03,9.85,7.26,10.06,7.01,10.26,6.76,10.45,6.52,10.63,6.27,10.8,6.03,10.97,5.79,11.12,5.59,11.24,5.37,11.02,5.15,10.81,4.94,10.59,4.73,10.37,4.52,10.15,4.32,9.92,4.12,9.69,3.96,9.95,3.81,10.21,3.68,10.46,3.55,10.7,3.44,10.94,3.28,11.32,3.16,11.66,3.07,11.97,3.01,12.25,2.99,12.49,3.02,12.87,3.08,12.98,3.19,13.03,3.56,13.07,3.8,13.04,4.08,12.99,4.39,12.9,4.74,12.78,5.11,12.62,5.36,12.5,5.61,12.37,5.87,12.23,6.13,12.08,6.4,11.91,6.68,11.73,6.95,11.55,7.23,11.35,7.48,11.16,7.73,10.97,7.98,10.77,8.23,10.56,8.48,10.35,8.72,10.13,8.96,9.91,9.2,9.68,9.44,9.44,9.67,9.21,9.89,8.98,10.11,8.74,10.33,8.5,10.54,8.25,10.75,8,10.95,7.75,11.15,7.49,11.35,7.23,11.55,6.95,11.73,6.68,11.91,6.4,12.08,6.13,12.23,5.87,12.37,5.61,12.5,5.36,12.62,5.11,12.78,4.74,12.9,4.39,12.99,4.08,13.04,3.8,13.07,3.56,13.03,3.19,12.98,3.08,12.87,3.02,12.49,2.99],[3.58,2.99,3.2,3.02,3.08,3.08,3.02,3.2,2.99,3.58,3.02,3.82,3.07,4.1,3.16,4.41,3.28,4.75,3.44,5.11,3.55,5.35,3.68,5.6,3.81,5.85,3.96,6.1,4.12,6.36,4.33,6.12,4.54,5.88,4.76,5.65,4.98,5.42,5.2,5.2,5.42,4.98,5.65,4.76,5.88,4.54,6.12,4.33,6.36,4.12,6.12,3.97,5.87,3.83,5.62,3.69,5.37,3.56,5.11,3.44,4.74,3.28,4.41,3.16,4.1,3.07,3.82,3.02,3.58,2.99]]},axe:{e:0,p:[[8.01,5.57,8.18,5.84,8.33,6.12,8.46,6.41,8.57,6.7,8.66,7,8.74,7.31,8.79,7.62,2.71,13.71,2.42,13.9,2.09,13.98,1.75,13.95,1.44,13.81,1.19,13.56,1.05,13.25,1.02,12.91,1.1,12.58,1.29,12.29],[7.79,1.21,8.05,1.02,8.34,.93,8.66,.93,8.95,1.02,9.21,1.21,10.09,2.09,10.33,2.32,10.59,2.53,10.85,2.73,11.29,2.29,11.57,2.1,11.89,2.01,12.23,2.03,12.54,2.16,12.79,2.38,12.95,2.68,13,3.01,12.94,3.34,12.77,3.64,13,3.69,13.24,3.74,13.48,3.78,15,4,16,5,15.91,5.33,15.8,5.65,15.68,5.96,15.55,6.27,15.39,6.57,15.23,6.87,15.05,7.15,14.85,7.43,14.65,7.69,14.43,7.95,14.19,8.19,13.95,8.43,13.69,8.65,13.43,8.85,13.15,9.05,12.87,9.23,12.57,9.39,12.27,9.55,11.96,9.68,11.65,9.8,11.33,9.91,11,10,10,9,9.78,7.48,9.73,7.16,9.66,6.85,9.57,6.54,9.47,6.24,9.35,5.94,9.21,5.65,9.06,5.36,8.89,5.09,8.71,4.82,8.52,4.56,8.31,4.32,8.09,4.09,7.21,3.21,7.02,2.95,6.93,2.66,6.93,2.34,7.02,2.05,7.21,1.79]]},backpack:{e:0,p:[[9.5,1,9.83,1.04,10.15,1.15,10.44,1.33,10.67,1.56,10.85,1.85,10.96,2.17,11,2.5,11,3.42,11.29,3.55,11.57,3.71,11.84,3.88,12.09,4.07,12.33,4.27,12.56,4.49,12.78,4.72,12.98,4.97,13.16,5.23,13.33,5.5,13.48,5.78,13.61,6.07,13.73,6.37,13.82,6.68,13.9,7,13.96,7.33,13.99,7.66,14,8,14,13,13.97,13.35,13.88,13.68,13.73,14,13.53,14.29,13.29,14.53,13,14.73,12.68,14.88,12.35,14.97,12,15,12,11.5,11.98,11.17,11.91,10.85,11.81,10.54,11.67,10.25,11.48,9.98,11.27,9.73,11.02,9.52,10.75,9.33,10.46,9.19,10.15,9.09,9.83,9.02,9.5,9,6.5,9,6.17,9.02,5.85,9.09,5.54,9.19,5.25,9.33,4.98,9.52,4.73,9.73,4.52,9.98,4.33,10.25,4.19,10.54,4.09,10.85,4.02,11.17,4,11.5,4,15,3.65,14.97,3.32,14.88,3,14.73,2.71,14.53,2.47,14.29,2.27,14,2.12,13.68,2.03,13.35,2,13,2,8,2.01,7.66,2.05,7.32,2.1,6.98,2.18,6.65,2.29,6.33,2.41,6.01,2.56,5.7,2.73,5.4,2.91,5.12,3.12,4.85,3.34,4.59,3.58,4.35,3.84,4.12,4.11,3.92,4.4,3.73,4.69,3.56,5,3.42,5,2.5,5.04,2.17,5.15,1.85,5.33,1.56,5.56,1.33,5.85,1.15,6.17,1.04,6.5,1],[5.5,6,5.21,6.1,5.02,6.35,5.02,6.65,5.21,6.9,5.5,7,10.5,7,10.79,6.9,10.98,6.65,10.98,6.35,10.79,6.1,10.5,6],[6.5,2,6.25,2.07,6.07,2.25,6,2.5,6,3.1,6.33,3.04,6.66,3.01,7,3,9,3,9.34,3.01,9.67,3.04,10,3.1,10,2.5,9.93,2.25,9.75,2.07,9.5,2],[9.5,10,9.83,10.04,10.15,10.15,10.44,10.33,10.67,10.56,10.85,10.85,10.96,11.17,11,11.5,11,15,5,15,5,11.5,5.04,11.17,5.15,10.85,5.33,10.56,5.56,10.33,5.85,10.15,6.17,10.04,6.5,10]]},basketball:{e:0,p:[[2.71,12.58,2.5,12.33,2.3,12.07,2.12,11.8,1.95,11.52,1.79,11.23,1.64,10.93,1.51,10.63,1.4,10.32,1.3,10.01,1.21,9.69,1.14,9.37,1.08,9.05,1.04,8.72,1.01,8.4,1.36,8.37,1.7,8.36,2.05,8.38,2.39,8.41,2.73,8.47,3.07,8.54,3.4,8.63,3.73,8.74,4.05,8.87,4.36,9.02,4.67,9.19,4.96,9.37,5.24,9.57,5.51,9.78],[6.22,9.07,5.97,8.86,5.7,8.67,5.43,8.48,5.15,8.31,4.86,8.15,4.56,8,4.26,7.87,3.95,7.76,3.64,7.66,3.32,7.57,3,7.5,2.67,7.44,2.35,7.4,2.02,7.37,1.69,7.36,1.36,7.37,1.03,7.39,1.07,7.06,1.12,6.72,1.19,6.39,1.27,6.07,1.37,5.74,1.49,5.43,1.62,5.12,1.77,4.81,1.93,4.52,2.1,4.23,2.29,3.95,2.5,3.68,2.71,3.42,7.29,8],[8,7.29,3.42,2.71,3.68,2.49,3.95,2.29,4.23,2.1,4.52,1.93,4.81,1.77,5.12,1.62,5.43,1.49,5.74,1.37,6.07,1.27,6.39,1.19,6.72,1.12,7.06,1.07,7.39,1.03,7.37,1.36,7.37,1.69,7.38,2.02,7.4,2.34,7.44,2.67,7.5,3,7.57,3.32,7.66,3.64,7.76,3.95,7.87,4.26,8.01,4.56,8.15,4.86,8.31,5.15,8.48,5.43,8.67,5.7,8.86,5.96,9.07,6.22],[6.22,10.49,6.43,10.76,6.63,11.04,6.81,11.34,6.98,11.64,7.13,11.95,7.26,12.27,7.37,12.6,7.46,12.93,7.54,13.27,7.59,13.61,7.62,13.95,7.64,14.3,7.63,14.64,7.6,14.99,7.28,14.96,6.95,14.92,6.63,14.86,6.31,14.79,5.99,14.71,5.68,14.6,5.37,14.49,5.07,14.36,4.77,14.21,4.49,14.05,4.21,13.88,3.93,13.7,3.67,13.5,3.42,13.29],[12.58,13.29,12.32,13.5,12.05,13.71,11.77,13.9,11.48,14.07,11.19,14.23,10.88,14.38,10.57,14.51,10.26,14.63,9.93,14.73,9.61,14.81,9.28,14.88,8.94,14.93,8.61,14.97,8.63,14.64,8.64,14.31,8.63,13.98,8.6,13.66,8.56,13.33,8.5,13,8.43,12.68,8.34,12.36,8.24,12.05,8.13,11.74,8,11.44,7.85,11.14,7.69,10.85,7.52,10.57,7.33,10.3,7.14,10.04,6.93,9.78,8,8.71],[9.78,5.51,9.57,5.24,9.37,4.96,9.19,4.66,9.02,4.36,8.87,4.05,8.74,3.73,8.63,3.4,8.54,3.07,8.47,2.73,8.41,2.39,8.38,2.05,8.37,1.7,8.37,1.35,8.4,1.01,8.73,1.04,9.05,1.08,9.38,1.13,9.7,1.21,10.01,1.29,10.32,1.4,10.63,1.51,10.93,1.64,11.23,1.79,11.52,1.95,11.8,2.12,12.07,2.3,12.33,2.5,12.58,2.71],[14.97,8.61,14.94,8.94,14.88,9.28,14.81,9.61,14.73,9.93,14.63,10.26,14.51,10.57,14.38,10.88,14.23,11.19,14.07,11.48,13.9,11.77,13.71,12.05,13.5,12.32,13.29,12.58,8.71,8,9.78,6.92,10.04,7.14,10.3,7.33,10.57,7.52,10.85,7.69,11.14,7.85,11.44,7.99,11.74,8.13,12.05,8.24,12.36,8.34,12.68,8.43,13,8.5,13.33,8.56,13.66,8.6,13.98,8.62,14.31,8.63,14.64,8.63,14.97,8.61],[14.99,7.6,14.64,7.63,14.3,7.64,13.95,7.62,13.61,7.59,13.27,7.53,12.93,7.46,12.6,7.37,12.27,7.26,11.95,7.13,11.64,6.98,11.34,6.81,11.04,6.63,10.76,6.43,10.49,6.22,13.29,3.42,13.5,3.67,13.7,3.93,13.88,4.2,14.05,4.48,14.21,4.77,14.36,5.07,14.49,5.37,14.6,5.68,14.71,5.99,14.79,6.31,14.86,6.63,14.92,6.95,14.96,7.28,14.99,7.6]]},battle_axe:{e:0,p:[[7.19,7.4,7.45,7.49,7.71,7.59,8,7.77,8.23,8,8.41,8.29,8.51,8.54,8.6,8.81,2.71,14.71,2.42,14.9,2.09,14.98,1.75,14.95,1.44,14.81,1.19,14.56,1.05,14.25,1.02,13.91,1.1,13.58,1.29,13.29],[9,0,10,1,10,1,10.22,2.52,10.27,2.82,10.33,3.11,10.41,3.4,10.51,3.69,10.62,3.97,11.29,3.29,11.58,3.1,11.91,3.02,12.25,3.05,12.56,3.19,12.81,3.44,12.95,3.75,12.98,4.09,12.9,4.42,12.71,4.71,12.03,5.38,12.31,5.49,12.6,5.59,12.89,5.67,13.18,5.73,13.48,5.78,15,6,15,6,15,6,16,7,16,7,16,7.01,15.91,7.33,15.8,7.65,15.68,7.97,15.55,8.27,15.39,8.58,15.23,8.87,15.05,9.15,14.85,9.43,14.65,9.69,14.43,9.95,14.19,10.19,13.95,10.43,13.69,10.65,13.43,10.85,13.15,11.05,12.87,11.23,12.57,11.39,12.27,11.55,11.96,11.68,11.65,11.8,11.33,11.91,11.01,12,11,12,11,12,10,11,10,11,9.78,9.48,9.73,9.15,9.65,8.82,9.56,8.5,9.45,8.19,9.32,7.88,9.15,7.57,8.95,7.3,8.7,7.05,8.43,6.84,8.12,6.68,7.81,6.55,7.5,6.44,7.18,6.35,6.85,6.27,6.52,6.22,5,6,5,6,5,6,4,5,4,5,4,4.99,4.09,4.67,4.2,4.35,4.32,4.03,4.45,3.73,4.61,3.42,4.77,3.13,4.95,2.85,5.15,2.57,5.35,2.31,5.57,2.05,5.81,1.81,6.05,1.57,6.31,1.35,6.57,1.15,6.85,.95,7.13,.77,7.42,.61,7.73,.45,8.03,.32,8.35,.2,8.67,.09,8.99,0,9,0,9,0]]},bell:{e:0,p:[[9,14,8.94,14.34,8.77,14.64,8.5,14.87,8.17,14.98,7.83,14.98,7.5,14.87,7.23,14.64,7.06,14.34,7,14,7,13,9,13],[8,1,8.31,1.05,8.59,1.19,8.81,1.41,8.95,1.69,9,2,9,3.13,9.3,3.22,9.59,3.33,9.87,3.46,10.13,3.62,10.38,3.79,10.62,3.98,10.84,4.19,11.05,4.41,11.24,4.65,11.41,4.91,11.56,5.17,11.69,5.45,11.8,5.74,11.89,6.05,11.95,6.36,11.99,6.67,12,7,12,8,12.03,8.35,12.12,8.68,12.27,9,12.47,9.29,12.71,9.53,13,9.73,13.32,9.88,13.65,9.97,14,10,14,12,2,12,2,10,2.35,9.97,2.68,9.88,3,9.73,3.29,9.53,3.53,9.29,3.73,9,3.88,8.68,3.97,8.35,4,8,4,7,4.01,6.67,4.05,6.34,4.12,6.02,4.21,5.71,4.33,5.4,4.48,5.1,4.65,4.82,4.84,4.55,5.05,4.3,5.28,4.06,5.53,3.85,5.8,3.66,6.08,3.49,6.38,3.34,6.68,3.22,7,3.13,7,2,7.05,1.69,7.19,1.41,7.41,1.19,7.69,1.05,8,1]]},binoculars:{e:0,p:[[10.48,2.07,10.8,2.01,11.13,2,11.45,2.05,11.76,2.15,12.05,2.3,12.32,2.49,12.54,2.73,12.73,2.99,12.87,3.29,12.93,3.48,14.7,9.05,14.79,9.36,14.87,9.69,14.92,10.01,14.97,10.34,14.99,10.67,15,11,15,11.15,14.96,11.49,14.89,11.82,14.78,12.14,14.63,12.44,14.45,12.73,14.24,12.99,14,13.23,13.74,13.44,13.46,13.62,13.15,13.77,12.83,13.88,12.5,13.96,12.17,13.99,11.83,13.99,11.5,13.96,11.17,13.88,10.85,13.77,10.54,13.62,10.26,13.44,10,13.23,9.76,12.99,9.55,12.73,9.37,12.44,9.22,12.14,9.11,11.82,9.04,11.49,9,11.15,9,11,9,10,8.94,9.66,8.77,9.36,8.5,9.13,8.17,9.02,7.83,9.02,7.5,9.13,7.23,9.36,7.06,9.66,7,10,7,11,7,11.15,6.96,11.49,6.89,11.82,6.78,12.14,6.63,12.44,6.45,12.73,6.24,12.99,6,13.23,5.74,13.44,5.46,13.62,5.15,13.77,4.83,13.88,4.5,13.96,4.17,13.99,3.83,13.99,3.5,13.96,3.17,13.88,2.85,13.77,2.54,13.62,2.26,13.44,2,13.23,1.76,12.99,1.55,12.73,1.37,12.44,1.22,12.14,1.11,11.82,1.04,11.49,1,11.15,1,11,1.01,10.67,1.03,10.34,1.08,10.01,1.14,9.69,1.21,9.36,1.3,9.05,3.07,3.48,3.13,3.29,3.27,3,3.45,2.73,3.68,2.49,3.94,2.3,4.24,2.15,4.55,2.05,4.87,2,5.2,2.01,5.52,2.07,5.81,2.17,6.09,2.32,6.34,2.51,6.55,2.74,6.73,3,6.85,3.24,6.93,3.48,6.98,3.74,7,4,7,4,9,4,9,4,9.03,3.67,9.11,3.36,9.24,3.06,9.42,2.78,9.64,2.54,9.89,2.34,10.18,2.18,10.48,2.07],[4,9,3.65,9.03,3.32,9.12,3,9.27,2.71,9.47,2.47,9.71,2.27,10,2.12,10.32,2.03,10.65,2,11,2.03,11.35,2.12,11.68,2.27,12,2.47,12.29,2.71,12.53,3,12.73,3.32,12.88,3.65,12.97,4,13,4.35,12.97,4.68,12.88,5,12.73,5.29,12.53,5.53,12.29,5.73,12,5.88,11.68,5.97,11.35,6,11,5.97,10.65,5.88,10.32,5.73,10,5.53,9.71,5.29,9.47,5,9.27,4.68,9.12,4.35,9.03,4,9],[12,9,11.65,9.03,11.32,9.12,11,9.27,10.71,9.47,10.47,9.71,10.27,10,10.12,10.32,10.03,10.65,10,11,10.03,11.35,10.12,11.68,10.27,12,10.47,12.29,10.71,12.53,11,12.73,11.32,12.88,11.65,12.97,12,13,12.35,12.97,12.68,12.88,13,12.73,13.29,12.53,13.53,12.29,13.73,12,13.88,11.68,13.97,11.35,14,11,13.97,10.65,13.88,10.32,13.73,10,13.53,9.71,13.29,9.47,13,9.27,12.68,9.12,12.35,9.03,12,9]]},bird:{e:0,p:[[10.74,1,11.07,1.02,11.4,1.07,11.72,1.15,12.03,1.27,12.33,1.41,12.61,1.59,12.87,1.79,13.11,2.02,13.32,2.27,13.51,2.54,13.67,2.83,13.8,3.14,13.9,3.45,13.97,3.78,16,5,14,6.2,14,7,13.99,7.34,13.96,7.67,13.91,8.01,13.85,8.34,13.76,8.66,13.66,8.98,13.54,9.3,13.4,9.6,13.25,9.9,13.08,10.19,12.89,10.47,12.69,10.74,12.47,11,12.24,11.24,12,11.48,11.74,11.69,11.47,11.89,11.19,12.08,10.9,12.25,10.6,12.41,10.29,12.54,9.98,12.66,9.66,12.77,9.33,12.85,9,12.92,9,14.5,8.9,14.79,8.65,14.98,8.35,14.98,8.1,14.79,8,14.5,8,13,6,13,6,14.5,5.9,14.79,5.65,14.98,5.35,14.98,5.1,14.79,5,14.5,5,13,2.87,13,2.56,12.95,2.29,12.82,2.07,12.6,1.92,12.33,1.87,12.03,1.91,11.72,2.04,11.45,3.56,9.17,3.27,8.97,3,8.76,2.74,8.54,2.49,8.29,2.26,8.04,2.05,7.77,1.86,7.48,1.68,7.19,1.52,6.88,1.39,6.56,1.27,6.24,1.17,5.91,1.1,5.57,1.04,5.23,1.01,4.89,1,4.54,1.07,4.27,1.27,4.07,1.55,4,7,4,8.03,2.45,8.22,2.19,8.44,1.96,8.68,1.74,8.93,1.55,9.21,1.39,9.5,1.25,9.8,1.14,10.11,1.06,10.42,1.02,10.74,1],[11,3,10.66,3.06,10.36,3.23,10.13,3.5,10.02,3.83,10.02,4.17,10.13,4.5,10.36,4.77,10.66,4.94,11,5,11.34,4.94,11.64,4.77,11.87,4.5,11.98,4.17,11.98,3.83,11.87,3.5,11.64,3.23,11.34,3.06,11,3]]},bomb:{e:0,p:[[14.5,1,14.75,1.07,14.93,1.25,15,1.5,15,2.22,14.98,2.56,14.92,2.89,14.82,3.21,14.68,3.52,14.5,3.81,14.29,4.07,14.05,4.31,13.79,4.52,13.49,4.69,13.19,4.83,12.86,4.92,12.53,4.98,12.19,5,11.86,4.98,11.52,4.91,11.2,4.81,10.9,4.66,10.61,4.49,10.35,4.27,10.11,4.03,9.91,3.76,9.25,2.78,9.03,2.51,8.77,2.3,8.47,2.13,8.14,2.03,7.8,2,7.5,2.03,7.23,2.13,6.99,2.29,6.78,2.49,6.63,2.73,6.53,3,6.5,3.3,6.5,4,9,4,9,6,9.27,6.22,9.52,6.45,9.76,6.71,9.98,6.98,10.18,7.26,10.36,7.55,10.52,7.86,10.66,8.18,10.77,8.51,10.86,8.84,10.93,9.18,10.98,9.53,11,9.87,11,10.22,10.97,10.57,10.92,10.91,10.84,11.25,10.74,11.58,10.62,11.91,10.48,12.22,10.31,12.53,10.13,12.82,9.92,13.1,9.7,13.36,9.46,13.61,9.2,13.84,8.92,14.06,8.64,14.25,8.33,14.42,8.02,14.57,7.7,14.7,7.37,14.81,7.03,14.89,6.69,14.95,6.35,14.99,6,15,5.65,14.99,5.31,14.95,4.97,14.89,4.63,14.81,4.3,14.7,3.98,14.57,3.67,14.42,3.36,14.25,3.08,14.06,2.8,13.84,2.54,13.61,2.3,13.36,2.08,13.1,1.87,12.82,1.69,12.53,1.52,12.22,1.38,11.91,1.26,11.58,1.16,11.25,1.08,10.91,1.03,10.57,1,10.22,1,9.87,1.02,9.53,1.07,9.18,1.14,8.84,1.23,8.51,1.34,8.18,1.48,7.86,1.64,7.55,1.82,7.26,2.02,6.98,2.24,6.71,2.48,6.45,2.73,6.22,3,6,3,4,5.5,4,5.5,3.3,5.52,2.97,5.59,2.65,5.71,2.34,5.87,2.06,6.06,1.79,6.29,1.56,6.56,1.37,6.84,1.21,7.15,1.09,7.47,1.02,7.8,1,8.1,1.02,8.4,1.07,8.69,1.15,8.96,1.26,9.22,1.4,9.47,1.57,9.7,1.76,9.9,1.98,10.08,2.22,10.74,3.21,10.96,3.48,11.23,3.7,11.54,3.86,11.87,3.97,12.22,4,12.57,3.97,12.9,3.86,13.21,3.7,13.48,3.48,13.7,3.21,13.86,2.9,13.97,2.57,14,2.22,14,1.5,14.07,1.25,14.25,1.07,14.5,1]]},bone:{e:0,p:[[10,1,10.35,1.03,10.69,1.12,11,1.27,11.29,1.47,11.53,1.72,11.73,2.01,11.88,2.32,11.97,2.66,12,3.01,11.97,3.36,11.87,3.7,11.72,4.01,11.7,4.13,11.75,4.25,11.86,4.3,11.99,4.28,12.3,4.13,12.63,4.03,12.97,4,13.31,4.02,13.64,4.1,13.96,4.24,14.24,4.43,14.49,4.67,14.7,4.94,14.85,5.24,14.96,5.57,15,5.91,14.99,6.25,14.91,6.59,14.78,6.91,14.6,7.2,14.38,7.45,14.11,7.67,13.81,7.83,13.48,7.94,13.14,7.99,12.8,7.99,12.46,7.93,12.14,7.81,11.85,7.63,11.59,7.41,11.5,7.38,11.41,7.41,7.41,11.41,7.38,11.5,7.41,11.59,7.63,11.85,7.81,12.14,7.93,12.46,7.99,12.8,7.99,13.14,7.94,13.48,7.83,13.81,7.67,14.11,7.45,14.38,7.2,14.6,6.91,14.78,6.59,14.91,6.25,14.99,5.91,15,5.57,14.96,5.24,14.85,4.94,14.7,4.67,14.49,4.43,14.24,4.24,13.96,4.11,13.64,4.02,13.31,4,12.97,4.04,12.63,4.13,12.3,4.28,11.99,4.3,11.86,4.25,11.75,4.13,11.7,4.01,11.72,3.7,11.87,3.37,11.96,3.03,12,2.69,11.98,2.36,11.9,2.04,11.76,1.76,11.57,1.51,11.34,1.3,11.06,1.14,10.76,1.04,10.43,1,10.09,1.01,9.75,1.08,9.41,1.21,9.09,1.39,8.8,1.62,8.55,1.89,8.33,2.19,8.17,2.52,8.06,2.85,8.01,3.2,8.01,3.53,8.07,3.85,8.19,4.15,8.37,4.41,8.59,4.5,8.62,4.59,8.59,8.59,4.59,8.62,4.5,8.59,4.41,8.37,4.16,8.2,3.87,8.08,3.55,8.01,3.22,8.01,2.89,8.05,2.56,8.15,2.23,8.31,1.94,8.51,1.67,8.75,1.44,9.03,1.25,9.34,1.11,9.67,1.03,10,1]]},book:{e:0,p:[[13,11,5.5,11,5.17,11.04,4.85,11.15,4.56,11.33,4.33,11.56,4.15,11.85,4.04,12.17,4,12.5,4.04,12.83,4.15,13.15,4.33,13.44,4.56,13.67,4.85,13.85,5.17,13.96,5.5,14,13,14,13,15,5.5,15,5.17,14.98,4.85,14.91,4.54,14.81,4.25,14.67,3.98,14.48,3.73,14.27,3.52,14.02,3.33,13.75,3.19,13.46,3.09,13.15,3.02,12.83,3,12.5,3,3.5,3.02,3.17,3.09,2.85,3.19,2.54,3.33,2.25,3.52,1.98,3.73,1.73,3.98,1.52,4.25,1.33,4.54,1.19,4.85,1.09,5.17,1.02,5.5,1,13,1],[6,5,11,5,11,3,6,3],[12,13,5.5,13,5.21,12.9,5.02,12.65,5.02,12.35,5.21,12.1,5.5,12,12,12]]},book_open:{e:0,p:[[1,4,1.31,3.83,1.62,3.68,1.94,3.55,2.27,3.43,2.61,3.33,2.94,3.24,3.29,3.18,3.63,3.12,3.98,3.09,4.33,3.07,4.67,3.07,5.02,3.09,5.37,3.12,5.71,3.18,6.06,3.24,6.39,3.33,6.73,3.43,7.06,3.55,7.38,3.68,7.69,3.83,8,4,8,8,9,8,9,3.53,9.33,3.41,9.66,3.31,9.99,3.23,10.33,3.17,10.67,3.12,11.02,3.09,11.36,3.07,11.71,3.07,12.05,3.09,12.4,3.13,12.74,3.18,13.08,3.25,13.41,3.33,13.74,3.44,14.07,3.55,14.38,3.69,14.7,3.84,15,4,15,13,14.7,12.84,14.4,12.69,14.09,12.56,13.77,12.45,13.45,12.35,13.12,12.26,12.79,12.19,12.46,12.14,12.12,12.1,11.79,12.08,11.45,12.07,11.11,12.08,10.77,12.11,10.44,12.15,10.11,12.21,9.78,12.29,9.45,12.38,9.13,12.48,8.82,12.6,8.51,12.74,8.2,12.89,8,13,7.69,12.83,7.38,12.68,7.06,12.55,6.73,12.43,6.39,12.33,6.06,12.24,5.71,12.18,5.37,12.12,5.02,12.09,4.67,12.07,4.33,12.07,3.98,12.09,3.63,12.12,3.29,12.18,2.94,12.24,2.61,12.33,2.27,12.43,1.94,12.55,1.62,12.68,1.31,12.83,1,13]]},bow_and_arrow:{e:0,p:[[2,2,2.21,2,2.42,2.01,2.45,2,2.53,2,2.61,2.02,2.94,2.04,3.27,2.07,3.59,2.1,3.91,2.15,4.23,2.21,4.54,2.27,4.85,2.34,5.16,2.42,5.46,2.51,5.77,2.6,6.06,2.71,6.36,2.82,6.65,2.93,6.94,3.06,7.22,3.19,7.5,3.33,7.77,3.48,8.04,3.63,8.31,3.79,8.57,3.96,8.83,4.13,9.08,4.31,9.33,4.49,9.57,4.69,9.81,4.88,10.04,5.09,10.26,5.3,10.48,5.51,10.7,5.74,10.91,5.96,11.11,6.19,11.31,6.43,11.5,6.67,11.69,6.92,11.87,7.17,12.04,7.43,12.21,7.69,12.37,7.96,12.52,8.23,12.67,8.5,12.81,8.78,12.94,9.06,13.07,9.35,13.18,9.64,13.29,9.94,13.4,10.23,13.49,10.53,13.58,10.84,13.66,11.15,13.73,11.46,13.79,11.77,13.85,12.09,13.9,12.41,13.93,12.73,13.96,13.06,13.98,13.39,14,13.47,14,13.55,13.99,13.56,13.99,13.58,14,13.79,14,14,13.94,14.34,13.77,14.64,13.5,14.87,13.17,14.98,12.83,14.98,12.5,14.87,12.23,14.64,12.06,14.34,12,14,12,13.93,12,13.85,6.68,13.32,4,16,3.35,14.06,3.21,14.21,2.95,14.4,2.65,14.5,2.34,14.5,2.04,14.4,1.78,14.22,1.6,13.96,1.5,13.66,1.5,13.35,1.6,13.05,1.79,12.79,1.94,12.65,0,12,2.68,9.32,2.15,4,2,4,1.66,3.94,1.36,3.77,1.13,3.5,1.02,3.17,1.02,2.83,1.13,2.5,1.36,2.23,1.66,2.06,2,2],[7,10.41,7,12.35,11.93,12.84,11.89,12.51,11.83,12.18,11.77,11.85,11.69,11.52,11.6,11.2,11.5,10.88,11.39,10.57,11.27,10.25,11.14,9.94,11,9.64,10.85,9.34,10.69,9.05,10.52,8.76,10.34,8.48,10.15,8.2,9.95,7.93,9.74,7.67],[3.65,9,5.59,9,8.33,6.26,8.07,6.05,7.8,5.85,7.52,5.66,7.24,5.48,6.95,5.31,6.66,5.15,6.36,5,6.05,4.86,5.75,4.73,5.43,4.61,5.12,4.5,4.8,4.4,4.47,4.31,4.15,4.23,3.82,4.17,3.49,4.11,3.16,4.07],[13.5,7,9,2.5,15,1]]},boxing_glove:{e:0,p:[[13,14,12.95,14.31,12.81,14.59,12.59,14.81,12.31,14.95,12,15,6,15,5.69,14.95,5.41,14.81,5.19,14.59,5.05,14.31,5,14,5,12,13,12],[10,1,10.35,1.02,10.69,1.06,11.04,1.14,11.37,1.24,11.69,1.37,12,1.54,12.29,1.72,12.57,1.94,12.83,2.17,13.06,2.43,13.28,2.71,13.46,3,13.63,3.31,13.76,3.63,13.86,3.96,13.94,4.31,13.98,4.65,14,5,14,7.58,13.99,7.93,13.96,8.28,13.91,8.62,13.84,8.96,13.75,9.3,13.64,9.63,13.51,9.95,13.37,10.27,13,11,5,11,2.41,8.41,2.21,8.15,2.07,7.85,2.01,7.53,2.02,7.19,2.11,6.87,2.27,6.58,2.5,6.34,2.77,6.15,3.08,6.04,3.41,6,4,6,4,5,4.02,4.65,4.06,4.31,4.14,3.96,4.24,3.63,4.37,3.31,4.54,3,4.72,2.71,4.94,2.43,5.17,2.17,5.43,1.94,5.71,1.72,6,1.54,6.31,1.37,6.63,1.24,6.96,1.14,7.31,1.06,7.65,1.02,8,1]]},brain:{e:0,p:[[6,1,6.35,1.03,6.68,1.12,7,1.27,7.29,1.47,7.53,1.71,7.73,2,7.88,2.32,7.97,2.65,8,3,8,4,7.96,4.33,7.85,4.65,7.67,4.94,7.44,5.17,7.15,5.35,6.83,5.46,6.5,5.5,6.21,5.6,6.02,5.85,6.02,6.15,6.21,6.4,6.5,6.5,6.83,6.48,7.15,6.41,7.45,6.31,7.74,6.17,8,6,8,8,7.98,8.33,7.91,8.65,7.81,8.96,7.67,9.25,7.48,9.52,7.27,9.77,7.02,9.98,6.75,10.17,6.46,10.31,6.15,10.41,5.83,10.48,5.5,10.5,5.21,10.6,5.02,10.85,5.02,11.15,5.21,11.4,5.5,11.5,5.82,11.49,6.14,11.44,6.44,11.37,6.74,11.27,7.02,11.15,7.29,11.01,7.54,10.84,7.78,10.65,8,10.45,8,13,7.97,13.34,7.89,13.66,7.75,13.97,7.56,14.25,7.33,14.5,7.06,14.7,6.76,14.85,6.44,14.96,6.1,15,5.76,14.99,5.43,14.92,5.12,14.8,4.83,14.63,4.57,14.41,4.36,14.15,4.19,13.85,4.07,13.54,4.01,13.2,4,13,3.85,13,3.5,12.96,3.16,12.88,2.84,12.76,2.53,12.61,2.24,12.42,1.97,12.21,1.73,11.96,1.52,11.68,1.34,11.38,1.2,11.07,1.09,10.74,1.03,10.4,1,10.05,1.02,9.71,1.07,9.36,1.16,9.03,1.29,8.71,1.46,8.41,1.66,8.12,1.89,7.87,2.15,7.64,2.44,7.44,2.74,7.28,2.52,7.02,2.33,6.74,2.19,6.44,2.08,6.12,2.02,5.79,2,5.45,2.03,5.12,2.11,4.79,2.22,4.47,2.38,4.17,2.58,3.9,2.81,3.66,3.08,3.45,3.37,3.27,3.68,3.14,4,3.05,4,3,4.03,2.65,4.12,2.32,4.27,2,4.47,1.71,4.71,1.47,5,1.27,5.32,1.12,5.65,1.03,6,1],[11,1,11.35,1.03,11.68,1.12,12,1.27,12.29,1.47,12.53,1.71,12.73,2,12.88,2.32,12.97,2.65,13,3,13,3.05,13.32,3.14,13.63,3.27,13.92,3.45,14.19,3.66,14.42,3.9,14.62,4.17,14.78,4.47,14.89,4.79,14.97,5.12,15,5.45,14.98,5.79,14.92,6.12,14.81,6.44,14.67,6.74,14.48,7.02,14.26,7.28,14.56,7.44,14.85,7.64,15.11,7.86,15.34,8.12,15.54,8.4,15.71,8.71,15.84,9.03,15.94,9.36,15.99,9.71,16,10.05,15.98,10.4,15.91,10.74,15.81,11.07,15.67,11.39,15.49,11.68,15.28,11.96,15.04,12.21,14.77,12.43,14.48,12.62,14.16,12.77,13.84,12.88,13.5,12.96,13.15,13,13,13,12.97,13.35,12.88,13.68,12.73,14,12.53,14.29,12.29,14.53,12,14.73,11.68,14.88,11.35,14.97,11,15,10.65,14.97,10.32,14.88,10,14.73,9.71,14.53,9.47,14.29,9.27,14,9.12,13.68,9.03,13.35,9,13,9,10.45,9.26,10.68,9.53,10.89,9.83,11.08,10.14,11.23,10.47,11.35,10.81,11.43,11.15,11.48,11.5,11.5,11.79,11.4,11.98,11.15,11.98,10.85,11.79,10.6,11.5,10.5,11.17,10.48,10.85,10.41,10.54,10.31,10.25,10.17,9.98,9.98,9.73,9.77,9.52,9.52,9.33,9.25,9.19,8.96,9.09,8.65,9.02,8.33,9,8,9,6,9.26,6.17,9.55,6.31,9.85,6.41,10.17,6.48,10.5,6.5,10.79,6.4,10.98,6.15,10.98,5.85,10.79,5.6,10.5,5.5,10.17,5.46,9.85,5.35,9.56,5.17,9.33,4.94,9.15,4.65,9.04,4.33,9,4,9,3,9.03,2.65,9.12,2.32,9.27,2,9.47,1.71,9.71,1.47,10,1.27,10.32,1.12,10.65,1.03,11,1]]},bug:{e:0,p:[[14,7,14.34,7.06,14.64,7.23,14.87,7.5,14.98,7.83,14.98,8.17,14.87,8.5,14.64,8.77,14.34,8.94,14,9,12,9,12,10.13,12.3,10.22,12.59,10.33,12.87,10.46,13.13,10.62,13.38,10.79,13.62,10.98,13.84,11.19,14.05,11.41,14.24,11.65,14.41,11.91,14.56,12.17,14.69,12.45,14.8,12.74,14.89,13.05,14.95,13.36,14.99,13.67,15,14,14.94,14.34,14.77,14.64,14.5,14.87,14.17,14.98,13.83,14.98,13.5,14.87,13.23,14.64,13.06,14.34,13,14,12.97,13.66,12.89,13.34,12.76,13.04,12.58,12.77,12.36,12.54,12.11,12.34,11.82,12.18,11.71,12.5,11.57,12.81,11.4,13.1,11.21,13.38,11,13.65,10.76,13.89,10.51,14.12,10.24,14.32,9.95,14.49,9.65,14.65,9.33,14.77,9.01,14.87,8.67,14.94,8.34,14.99,8,15,7.66,14.99,7.32,14.94,6.99,14.87,6.67,14.77,6.35,14.65,6.05,14.49,5.76,14.32,5.49,14.12,5.23,13.89,5,13.65,4.79,13.38,4.6,13.1,4.43,12.81,4.29,12.5,4.18,12.18,3.89,12.34,3.63,12.54,3.41,12.78,3.24,13.06,3.11,13.36,3.03,13.67,3,14,2.94,14.34,2.77,14.64,2.5,14.87,2.17,14.98,1.83,14.98,1.5,14.87,1.23,14.64,1.06,14.34,1,14,1.01,13.67,1.05,13.34,1.12,13.02,1.21,12.71,1.33,12.4,1.48,12.1,1.65,11.82,1.84,11.55,2.05,11.3,2.28,11.06,2.53,10.85,2.8,10.66,3.08,10.49,3.38,10.34,3.68,10.22,4,10.13,4,9,2,9,1.66,8.94,1.36,8.77,1.13,8.5,1.02,8.17,1.02,7.83,1.13,7.5,1.36,7.23,1.66,7.06,2,7],[8,1,8.35,1.02,8.7,1.06,9.04,1.14,9.37,1.24,9.69,1.38,10,1.54,10.3,1.73,10.58,1.94,10.83,2.18,11.07,2.44,11.28,2.71,11.47,3.01,11.63,3.32,11.76,3.64,11.92,3.39,12,3.1,12.01,2.9,12.09,2.57,12.29,2.3,12.56,2.1,12.88,2,13.22,2.02,13.53,2.15,13.78,2.37,13.94,2.67,14,3,13.98,3.33,13.92,3.67,13.83,3.99,13.7,4.3,13.54,4.59,13.35,4.86,13.12,5.11,12.88,5.34,12.6,5.53,12.31,5.7,12,5.82,12,6,4,6,4,5.83,3.69,5.7,3.4,5.53,3.12,5.34,2.88,5.11,2.65,4.86,2.46,4.59,2.3,4.3,2.17,3.99,2.08,3.67,2.02,3.33,2,3,2.06,2.67,2.22,2.37,2.47,2.15,2.78,2.02,3.12,2,3.44,2.1,3.71,2.3,3.91,2.57,4,2.9,4.01,3.1,4.08,3.39,4.24,3.64,4.37,3.32,4.53,3.01,4.72,2.71,4.93,2.44,5.17,2.18,5.42,1.94,5.7,1.73,6,1.54,6.31,1.38,6.63,1.24,6.96,1.14,7.3,1.06,7.65,1.02,8,1]]},bullet:{e:0,p:[[4,12,2,12,1.69,11.95,1.41,11.81,1.19,11.59,1.05,11.31,1,11,1,5,1.05,4.69,1.19,4.41,1.41,4.19,1.69,4.05,2,4,4,4],[9.12,4,9.46,4.01,9.81,4.04,10.16,4.09,10.5,4.15,10.83,4.24,11.17,4.34,11.49,4.47,11.81,4.61,12.12,4.76,12.42,4.94,12.71,5.13,12.99,5.34,13.26,5.56,13.51,5.79,13.76,6.04,13.98,6.31,14.2,6.58,14.39,6.87,14.57,7.17,14.74,7.47,14.83,7.73,14.86,8,14.83,8.27,14.74,8.53,14.57,8.83,14.39,9.13,14.2,9.42,13.98,9.69,13.76,9.96,13.51,10.21,13.26,10.44,12.99,10.66,12.71,10.87,12.42,11.06,12.12,11.24,11.81,11.39,11.49,11.53,11.17,11.66,10.83,11.76,10.5,11.85,10.16,11.91,9.81,11.96,9.46,11.99,9.12,12,5,12,5,4]]},bullseye:{e:0,p:[[7,3,7.35,3.01,7.69,3.04,8.03,3.09,8.36,3.15,8.68,3.24,9,3.34,9,5,8.65,5.35,8.32,5.22,7.99,5.12,7.65,5.05,7.31,5.01,6.96,5,6.61,5.02,6.27,5.07,5.93,5.15,5.6,5.25,5.28,5.39,4.97,5.55,4.68,5.74,4.41,5.95,4.15,6.19,3.92,6.45,3.71,6.73,3.52,7.02,3.37,7.33,3.23,7.65,3.13,7.98,3.06,8.32,3.01,8.67,3,9.01,3.02,9.36,3.06,9.7,3.14,10.04,3.24,10.38,3.38,10.7,3.54,11,3.73,11.3,3.94,11.57,4.17,11.83,4.43,12.06,4.7,12.27,5,12.46,5.3,12.62,5.62,12.76,5.96,12.86,6.3,12.94,6.64,12.98,6.99,13,7.33,12.99,7.68,12.94,8.02,12.87,8.35,12.77,8.67,12.63,8.98,12.48,9.27,12.29,9.55,12.08,9.81,11.85,10.05,11.59,10.26,11.32,10.45,11.03,10.61,10.72,10.75,10.4,10.85,10.07,10.93,9.73,10.98,9.39,11,9.04,10.99,8.69,10.95,8.35,10.88,8.01,10.78,7.68,10.65,7.35,11,7,12.66,7,12.76,7.33,12.85,7.67,12.92,8.01,12.97,8.36,12.99,8.7,13,9.05,12.99,9.4,12.95,9.75,12.9,10.09,12.83,10.43,12.73,10.77,12.62,11.1,12.49,11.42,12.34,11.73,12.17,12.04,11.99,12.33,11.79,12.62,11.57,12.89,11.33,13.15,11.09,13.39,10.82,13.62,10.55,13.84,10.26,14.04,9.97,14.22,9.66,14.38,9.34,14.52,9.02,14.65,8.69,14.76,8.35,14.85,8.01,14.92,7.66,14.96,7.31,14.99,6.97,15,6.62,14.99,6.27,14.96,5.93,14.9,5.59,14.83,5.25,14.74,4.92,14.63,4.6,14.5,4.28,14.35,3.98,14.18,3.68,14,3.4,13.8,3.12,13.58,2.86,13.35,2.62,13.1,2.39,12.84,2.17,12.56,1.97,12.28,1.79,11.98,1.63,11.67,1.48,11.36,1.35,11.03,1.25,10.7,1.16,10.36,1.09,10.02,1.04,9.68,1.01,9.33,1,8.98,1.01,8.63,1.04,8.29,1.09,7.94,1.17,7.6,1.26,7.27,1.37,6.94,1.5,6.61,1.64,6.3,1.81,5.99,1.99,5.69,2.19,5.41,2.41,5.14,2.64,4.88,2.89,4.63,3.15,4.4,3.42,4.18,3.71,3.98,4,3.8,4.31,3.64,4.63,3.49,4.95,3.36,5.28,3.25,5.62,3.16,5.96,3.09,6.3,3.04,6.65,3.01,7,3],[12.76,2.53,13.15,2.15,13.42,2.01,13.73,2.05,13.95,2.27,13.99,2.58,13.85,2.85,13.47,3.24,15,4,13,6,10.71,6,8.72,7.99,8.87,8.29,8.96,8.62,9,8.95,8.98,9.29,8.9,9.62,8.77,9.94,8.58,10.22,8.35,10.47,8.08,10.68,7.78,10.84,7.46,10.95,7.13,11,6.79,10.99,6.45,10.93,6.14,10.81,5.84,10.63,5.58,10.42,5.37,10.16,5.19,9.86,5.07,9.55,5.01,9.21,5,8.87,5.05,8.54,5.16,8.21,5.32,7.91,5.53,7.65,5.78,7.42,6.06,7.23,6.37,7.1,6.71,7.02,7.04,7,7.38,7.04,7.71,7.13,8.01,7.28,10,5.29,10,3,12,1]]},buoy:{e:0,p:[[8,1,8.35,1.01,8.7,1.03,9.04,1.08,9.39,1.14,9.73,1.22,10.06,1.31,10.39,1.42,10.72,1.55,11.04,1.69,11.35,1.85,11.65,2.03,11.94,2.22,12.23,2.42,12.5,2.64,12.76,2.87,13.01,3.11,13.25,3.37,13.47,3.64,13.68,3.91,13.88,4.2,14.06,4.5,14.23,4.81,14.38,5.12,14.52,5.44,14.64,5.77,14.74,6.1,14.82,6.44,14.89,6.78,14.95,7.13,14.98,7.48,15,7.83,15,8.17,14.98,8.52,14.95,8.87,14.89,9.22,14.82,9.56,14.74,9.9,14.64,10.23,14.52,10.56,14.38,10.88,14.23,11.19,14.06,11.5,13.88,11.8,13.68,12.09,13.47,12.36,13.25,12.63,13.01,12.89,12.76,13.13,12.5,13.36,12.23,13.58,11.94,13.78,11.65,13.97,11.35,14.15,11.04,14.31,10.72,14.45,10.39,14.58,10.06,14.69,9.73,14.78,9.39,14.86,9.04,14.92,8.7,14.97,8.35,14.99,8,15,7.65,14.99,7.3,14.97,6.96,14.92,6.61,14.86,6.27,14.78,5.94,14.69,5.61,14.58,5.28,14.45,4.96,14.31,4.65,14.15,4.35,13.97,4.06,13.78,3.77,13.58,3.5,13.36,3.24,13.13,2.99,12.89,2.75,12.63,2.53,12.36,2.32,12.09,2.12,11.8,1.94,11.5,1.77,11.19,1.62,10.88,1.48,10.56,1.36,10.23,1.26,9.9,1.18,9.56,1.11,9.22,1.05,8.87,1.02,8.52,1,8.17,1,7.83,1.02,7.48,1.05,7.13,1.11,6.78,1.18,6.44,1.26,6.1,1.36,5.77,1.48,5.44,1.62,5.12,1.77,4.81,1.94,4.5,2.12,4.2,2.32,3.91,2.53,3.64,2.75,3.37,2.99,3.11,3.24,2.87,3.5,2.64,3.77,2.42,4.06,2.22,4.35,2.03,4.65,1.85,4.96,1.69,5.28,1.55,5.61,1.42,5.94,1.31,6.27,1.22,6.61,1.14,6.96,1.08,7.3,1.03,7.65,1.01,8,1],[2.47,10.29,2.6,10.6,2.76,10.9,2.93,11.19,3.11,11.47,3.32,11.73,3.53,11.99,3.76,12.23,4.01,12.47,4.26,12.68,4.53,12.88,4.81,13.07,5.1,13.24,5.4,13.4,5.71,13.53,6.28,12.16,6.85,10.77,6.55,10.62,6.26,10.45,6,10.24,5.76,10,5.55,9.74,5.37,9.45,5.23,9.15],[10.77,9.15,10.63,9.45,10.45,9.74,10.24,10,10,10.24,9.74,10.45,9.45,10.63,9.15,10.77,10.29,13.53,10.6,13.4,10.9,13.24,11.19,13.07,11.47,12.88,11.73,12.68,11.99,12.47,12.23,12.23,12.47,11.99,12.68,11.73,12.88,11.47,13.07,11.19,13.24,10.9,13.4,10.6,13.53,10.29],[8,6,7.65,6.03,7.32,6.12,7,6.27,6.71,6.47,6.47,6.71,6.27,7,6.12,7.32,6.03,7.65,6,8,6.03,8.35,6.12,8.68,6.27,9,6.47,9.29,6.71,9.53,7,9.73,7.32,9.88,7.65,9.97,8,10,8.35,9.97,8.68,9.88,9,9.73,9.29,9.53,9.53,9.29,9.73,9,9.88,8.68,9.97,8.35,10,8,9.97,7.65,9.88,7.32,9.73,7,9.53,6.71,9.29,6.47,9,6.27,8.68,6.12,8.35,6.03,8,6],[5.71,2.47,5.4,2.6,5.1,2.76,4.81,2.93,4.53,3.11,4.26,3.32,4.01,3.53,3.76,3.76,3.53,4.01,3.32,4.26,3.11,4.53,2.93,4.81,2.76,5.1,2.6,5.4,2.47,5.71,3.84,6.28,5.23,6.85,5.37,6.55,5.55,6.26,5.76,6,6,5.76,6.26,5.55,6.55,5.37,6.85,5.23,6.28,3.84],[9.15,5.23,9.45,5.37,9.74,5.55,10,5.76,10.24,6,10.45,6.26,10.63,6.55,10.77,6.85,12.16,6.28,13.53,5.71,13.4,5.4,13.24,5.1,13.07,4.81,12.88,4.53,12.68,4.26,12.47,4.01,12.23,3.76,11.99,3.53,11.73,3.32,11.47,3.11,11.19,2.93,10.9,2.76,10.6,2.6,10.29,2.46]]},butterfly:{e:0,p:[[2.17,2,2.48,2.02,2.79,2.1,3.08,2.22,3.35,2.38,3.59,2.59,6,5,6,13,6.03,13.32,6.1,13.62,6.21,13.9,6.37,14.15,6.16,14.37,5.92,14.55,5.66,14.71,5.39,14.84,5.1,14.93,4.8,14.98,4.5,15,4.16,14.98,3.83,14.91,3.5,14.79,3.2,14.64,2.92,14.44,2.67,14.21,2.46,13.94,2.28,13.65,2.14,13.34,2.05,13.01,2.01,12.67,2.01,12.33,2.05,11.99,2.14,11.66,2.28,11.35,2.46,11.06,2.67,10.79,2.92,10.56,3.2,10.36,3.5,10.21,3.83,10.09,4.16,10.02,4.5,10,3.41,10,3.08,9.98,2.75,9.93,2.42,9.85,2.11,9.74,1.8,9.6,1.52,9.42,1.25,9.23,1,9,.77,8.75,.58,8.48,.4,8.2,.26,7.89,.15,7.58,.07,7.25,.02,6.92,0,6.59,0,4,.03,3.65,.12,3.32,.27,3,.47,2.71,.71,2.47,1,2.27,1.32,2.12,1.65,2.03,2,2],[14,2,14.35,2.03,14.68,2.12,15,2.27,15.29,2.47,15.53,2.71,15.73,3,15.88,3.32,15.97,3.65,16,4,16,6.59,15.98,6.92,15.93,7.25,15.85,7.58,15.74,7.89,15.6,8.2,15.42,8.48,15.23,8.75,15,9,14.75,9.23,14.48,9.42,14.2,9.6,13.89,9.74,13.58,9.85,13.25,9.93,12.92,9.98,12.59,10,11.5,10,11.84,10.02,12.17,10.09,12.5,10.21,12.8,10.36,13.08,10.56,13.33,10.79,13.54,11.06,13.72,11.35,13.86,11.66,13.95,11.99,13.99,12.33,13.99,12.67,13.95,13.01,13.86,13.34,13.72,13.65,13.54,13.94,13.33,14.21,13.08,14.44,12.8,14.64,12.5,14.79,12.17,14.91,11.84,14.98,11.5,15,11.2,14.98,10.9,14.93,10.61,14.84,10.34,14.71,10.08,14.55,9.84,14.37,9.63,14.15,9.79,13.9,9.9,13.62,9.97,13.32,10,13,10,5,12.41,2.59,12.65,2.38,12.92,2.22,13.21,2.1,13.52,2.02,13.83,2],[10.08,1.22,10.33,1.04,10.63,1.03,10.88,1.2,10.99,1.48,10.92,1.78,8.96,4.71,8.99,4.85,9,5,9,13,8.94,13.34,8.77,13.64,8.5,13.87,8.17,13.98,7.83,13.98,7.5,13.87,7.23,13.64,7.06,13.34,7,13,7,5,7.01,4.86,7.04,4.71,5.08,1.78,5.01,1.48,5.12,1.2,5.37,1.03,5.67,1.04,5.92,1.22,7.78,4.02,8,4,8.22,4.02]]},carnival_mask:{e:0,p:[[13.73,4.36,14.03,4.33,14.33,4.38,14.6,4.53,14.82,4.75,14.95,5.02,15,5.33,15,8,14.98,8.35,14.94,8.69,14.86,9.04,14.76,9.37,14.62,9.69,14.46,10,14.28,10.29,14.06,10.57,13.83,10.83,13.57,11.06,13.29,11.28,13,11.46,12.69,11.62,12.37,11.76,12.04,11.86,11.69,11.94,11.35,11.98,11,12,10.65,11.98,10.31,11.94,9.96,11.86,9.63,11.76,9.31,11.62,9,11.46,8.71,11.28,8.43,11.06,8.17,10.83,8,10.76,7.83,10.83,7.57,11.06,7.29,11.28,7,11.46,6.69,11.62,6.37,11.76,6.03,11.86,5.69,11.94,5.35,11.98,5,12,4.65,11.98,4.31,11.94,3.97,11.86,3.63,11.76,3.31,11.62,3,11.46,2.71,11.27,2.43,11.06,2.17,10.83,1.94,10.57,1.72,10.29,1.54,10,1.38,9.69,1.24,9.37,1.14,9.03,1.06,8.69,1.02,8.35,1,8,1,5.33,1.05,5.02,1.18,4.75,1.4,4.53,1.67,4.38,1.97,4.33,2.27,4.37,6.08,5.45,6.39,5.53,6.71,5.6,7.03,5.65,7.35,5.69,7.68,5.71,8,5.72,8.32,5.71,8.65,5.69,8.97,5.65,9.29,5.6,9.61,5.53,9.92,5.45],[4.89,7.05,4.49,6.99,4.09,7,3.7,7.07,3.33,7.18,2.99,7.32,2.69,7.46,2.44,7.61,2.25,7.73,2.13,7.82,2.09,7.85,2.11,7.9,2.17,8.04,2.27,8.24,2.41,8.49,2.6,8.77,2.82,9.06,3.09,9.34,3.39,9.59,3.73,9.8,4.11,9.95,4.51,10.01,4.91,10,5.3,9.93,5.67,9.82,6.01,9.69,6.31,9.54,6.56,9.39,6.75,9.27,6.87,9.18,6.92,9.15,6.89,9.1,6.83,8.96,6.73,8.76,6.59,8.51,6.4,8.23,6.18,7.94,5.91,7.66,5.61,7.41,5.27,7.2,4.89,7.05],[13.92,7.85,13.87,7.82,13.75,7.73,13.55,7.61,13.3,7.46,13.01,7.31,12.67,7.18,12.3,7.07,11.91,7,11.51,6.99,11.11,7.05,10.73,7.2,10.39,7.41,10.09,7.66,9.82,7.94,9.6,8.23,9.41,8.51,9.27,8.76,9.17,8.96,9.11,9.1,9.09,9.15,9.13,9.18,9.25,9.27,9.44,9.39,9.69,9.54,9.99,9.68,10.33,9.82,10.7,9.93,11.09,10,11.49,10.01,11.89,9.95,12.27,9.8,12.61,9.59,12.91,9.34,13.18,9.06,13.4,8.77,13.59,8.49,13.73,8.24,13.83,8.04,13.89,7.9,13.92,7.85]]},castle:{e:0,p:[[13.38,3.55,13.56,3.29,13.84,3.15,14.16,3.15,14.44,3.29,14.62,3.55,15.93,6.82,15.98,7,16,7.19,16,15,10,15,10,12,9.97,11.65,9.88,11.32,9.73,11,9.53,10.71,9.29,10.47,9,10.27,8.68,10.12,8.35,10.03,8,10,7.65,10.03,7.32,10.12,7,10.27,6.71,10.47,6.47,10.71,6.27,11,6.12,11.32,6.03,11.65,6,12,6,15,0,15,0,7.19,.02,7,.07,6.82,1.38,3.55,1.56,3.29,1.84,3.15,2.16,3.15,2.44,3.29,2.62,3.55,3.93,6.82,3.98,7,4,7.19,4,9,6,9,6,6,10,6,10,9,12,9,12,7.19,12.02,7,12.07,6.82],[2,8,1.69,8.05,1.41,8.19,1.19,8.41,1.05,8.69,1,9,1,11,3,11,3,9,2.95,8.69,2.81,8.41,2.59,8.19,2.31,8.05,2,8],[14,8,13.69,8.05,13.41,8.19,13.19,8.41,13.05,8.69,13,9,13,11,15,11,15,9,14.95,8.69,14.81,8.41,14.59,8.19,14.31,8.05,14,8],[7.34,.71,7.55,.47,7.84,.33,8.16,.33,8.45,.47,8.66,.71,11,5,5,5]]},cauldron:{e:0,p:[[13.92,8,13.96,8.33,13.99,8.66,14,9,13.99,9.33,13.96,9.66,13.92,9.99,13.85,10.32,13.77,10.64,13.67,10.96,13.55,11.27,13.42,11.57,13.27,11.87,13.1,12.16,12.92,12.44,12.72,12.7,12.51,12.96,12.83,13.45,12.97,13.76,12.99,14.11,12.9,14.44,12.69,14.72,12.4,14.92,12.06,15,11.72,14.96,11.41,14.81,11.17,14.56,10.95,14.23,10.65,14.39,10.33,14.53,10.01,14.65,9.69,14.76,9.36,14.84,9.02,14.91,8.68,14.96,8.34,14.99,8,15,7.66,14.99,7.32,14.96,6.98,14.91,6.64,14.85,6.31,14.76,5.98,14.65,5.66,14.53,5.35,14.39,5.05,14.23,4.83,14.56,4.59,14.81,4.28,14.96,3.94,15,3.6,14.92,3.31,14.72,3.1,14.44,3.01,14.11,3.03,13.76,3.17,13.45,3.49,12.96,3.28,12.7,3.08,12.43,2.9,12.16,2.73,11.87,2.58,11.57,2.44,11.27,2.33,10.96,2.23,10.64,2.15,10.32,2.08,9.99,2.04,9.66,2.01,9.33,2,8.99,2.01,8.66,2.04,8.33,2.09,8],[14,5,14.34,5.06,14.64,5.23,14.87,5.5,14.98,5.83,14.98,6.17,14.87,6.5,14.64,6.77,14.34,6.94,14,7,2,7,1.66,6.94,1.36,6.77,1.13,6.5,1.02,6.17,1.02,5.83,1.13,5.5,1.36,5.23,1.66,5.06,2,5,9,5,9.03,4.66,9.12,4.33,9.26,4.02,9.46,3.73,9.69,3.49,9.97,3.29,10.28,3.14,10.61,3.04,10.95,3,11.29,3.02,11.63,3.1,11.94,3.24,12.23,3.42,12.48,3.66,12.69,3.93,12.85,4.23,12.93,4.48,12.98,4.74,13,5],[4,2,4.34,2.06,4.64,2.23,4.87,2.5,4.98,2.83,4.98,3.17,4.87,3.5,4.64,3.77,4.34,3.94,4,4,3.66,3.94,3.36,3.77,3.13,3.5,3.02,3.17,3.02,2.83,3.13,2.5,3.36,2.23,3.66,2.06,4,2],[8,0,8.34,.06,8.64,.23,8.87,.5,8.98,.83,8.98,1.17,8.87,1.5,8.64,1.77,8.34,1.94,8,2,7.66,1.94,7.36,1.77,7.13,1.5,7.02,1.17,7.02,.83,7.13,.5,7.36,.23,7.66,.06,8,0]]},checkmark:{e:0,p:[[13.29,3.29,13.55,3.1,13.85,3,14.16,3,14.46,3.1,14.72,3.28,14.9,3.54,15,3.84,15,4.15,14.9,4.45,14.71,4.71,6.71,12.71,6.45,12.89,6.16,12.99,5.84,12.99,5.55,12.89,5.29,12.71,1.29,8.71,1.1,8.45,1,8.15,1,7.84,1.1,7.54,1.28,7.28,1.54,7.1,1.84,7,2.15,7,2.45,7.1,2.71,7.29,6,10.59]]},chess_bishop:{e:0,p:[[8,0,8.31,.05,8.59,.2,8.82,.42,8.96,.71,9,1.02,8.94,1.34,8.79,1.61,8.56,1.83,8.78,1.99,9.01,2.16,9.25,2.35,9.49,2.56,9.73,2.78,9.97,3.03,7,6,8,7,10.87,4.13,11.04,4.39,11.21,4.67,11.36,4.95,11.5,5.24,11.62,5.54,11.73,5.85,11.83,6.17,11.9,6.49,11.95,6.82,11.99,7.16,12,7.5,11.99,7.88,11.96,8.24,11.9,8.59,11.83,8.92,11.74,9.23,11.63,9.53,11.51,9.8,11.37,10.07,11.21,10.31,11.05,10.54,10.87,10.75,10.67,10.95,10.47,11.13,10.64,11.4,10.82,11.66,11.02,11.91,11.23,12.16,11.45,12.39,11.68,12.61,11.93,12.81,12.18,13,12.44,13.18,12.72,13.35,13,13.5,13,15,3,15,3,13.5,3.28,13.35,3.56,13.18,3.82,13,4.07,12.81,4.32,12.61,4.55,12.39,4.77,12.16,4.98,11.91,5.18,11.66,5.36,11.4,5.53,11.13,5.33,10.95,5.13,10.75,4.95,10.54,4.79,10.31,4.63,10.07,4.49,9.8,4.37,9.52,4.26,9.23,4.17,8.92,4.1,8.59,4.04,8.24,4.01,7.88,4,7.5,4.01,7.13,4.05,6.76,4.12,6.41,4.21,6.06,4.32,5.73,4.44,5.4,4.59,5.08,4.75,4.78,4.93,4.48,5.11,4.2,5.31,3.93,5.52,3.66,5.73,3.41,5.95,3.17,6.17,2.95,6.4,2.73,6.62,2.53,6.84,2.34,7.06,2.16,7.27,2,7.48,1.85,7.23,1.64,7.07,1.36,7,1.05,7.04,.73,7.17,.43,7.4,.2,7.68,.05,8,0]]},chess_knight:{e:0,p:[[8,1,7.66,1.01,7.32,1.05,6.98,1.1,6.65,1.19,6.33,1.29,6.01,1.41,5.7,1.56,5.4,1.73,5.12,1.92,4.84,2.12,4.59,2.35,4.35,2.59,4.12,2.84,3.92,3.12,3.73,3.4,3.56,3.7,3.41,4.01,3.29,4.33,3.19,4.65,3.1,4.98,3.05,5.32,3.01,5.66,3,6,3,12.5,2,13.5,2,15,12,15,11.98,14.68,11.92,14.37,11.82,14.08,11.68,13.79,11.5,13.53,11.29,13.29,7,9,8,8,10.29,10.29,10.55,10.48,10.84,10.57,11.16,10.57,11.45,10.48,11.71,10.29,13.45,8.55,13.64,8.28,13.73,7.97,13.72,7.64,13.6,7.33,11,3,12,2,12,1],[10,4,10.34,4.06,10.64,4.23,10.87,4.5,10.98,4.83,10.98,5.17,10.87,5.5,10.64,5.77,10.34,5.94,10,6,9.66,5.94,9.36,5.77,9.13,5.5,9.02,5.17,9.02,4.83,9.13,4.5,9.36,4.23,9.66,4.06,10,4]]},chess_pawn:{e:0,p:[[8,1,8.34,1.02,8.67,1.08,8.99,1.17,9.3,1.3,9.6,1.46,9.87,1.65,10.12,1.88,10.35,2.13,10.54,2.4,10.7,2.7,10.83,3.01,10.92,3.33,10.98,3.66,11,4,10.98,4.33,10.93,4.64,10.85,4.94,10.73,5.23,10.59,5.51,10.42,5.76,10.23,6,12,6,12,8,9.6,8,9.67,8.66,9.71,9,9.77,9.33,9.85,9.67,9.95,9.99,10.07,10.31,10.2,10.62,10.36,10.93,10.53,11.22,10.71,11.51,10.91,11.78,11.13,12.05,11.36,12.3,11.6,12.54,11.86,12.76,12.13,12.97,12.41,13.16,12.7,13.34,13,13.5,13,15,3,15,3,13.5,3.3,13.34,3.59,13.16,3.87,12.97,4.14,12.76,4.4,12.54,4.64,12.3,4.87,12.05,5.09,11.78,5.29,11.51,5.47,11.22,5.64,10.93,5.8,10.62,5.93,10.31,6.05,9.99,6.15,9.67,6.23,9.33,6.29,9,6.33,8.66,6.4,8,4,8,4,6,5.77,6,5.57,5.76,5.4,5.49,5.26,5.22,5.15,4.92,5.07,4.62,5.02,4.31,5,4,5.02,3.66,5.08,3.33,5.17,3.01,5.3,2.7,5.46,2.4,5.65,2.13,5.88,1.88,6.13,1.65,6.4,1.46,6.7,1.3,7.01,1.17,7.33,1.08,7.66,1.02,8,1]]},chess_queen:{e:0,p:[[10.5,1,10.85,1.04,11.17,1.16,11.46,1.36,11.7,1.61,11.87,1.91,11.97,2.25,11.99,2.59,11.93,2.94,11.79,3.26,11.58,3.53,11.31,3.76,11,3.91,11,8,13.44,5.56,13.23,5.29,13.08,4.99,13.01,4.65,13.01,4.31,13.09,3.98,13.24,3.67,13.46,3.41,13.74,3.21,14.05,3.07,14.38,3,14.72,3.01,15.05,3.1,15.35,3.26,15.61,3.49,15.81,3.77,15.94,4.08,16,4.42,15.98,4.76,15.88,5.09,15.71,5.38,15.48,5.63,15.2,5.83,14.88,5.95,14.54,6,12,11.5,12,12.5,13,13.5,13,15,3,15,3,13.5,4,12.5,4,11.5,1.46,6,1.13,5.95,.81,5.84,.53,5.66,.3,5.42,.12,5.13,.01,4.81,-.02,4.48,.02,4.15,.14,3.83,.32,3.55,.56,3.31,.85,3.14,1.17,3.03,1.5,3,1.82,3.03,2.12,3.14,2.4,3.3,2.63,3.52,2.82,3.78,2.94,4.08,2.99,4.39,2.98,4.71,2.9,5.02,2.76,5.31,2.56,5.56,5,8,5,3.91,4.71,3.77,4.45,3.57,4.25,3.33,4.1,3.04,4.01,2.73,4,2.41,4.05,2.09,4.18,1.79,4.36,1.52,4.59,1.3,4.87,1.14,5.18,1.03,5.5,1,5.82,1.03,6.12,1.14,6.4,1.3,6.63,1.52,6.82,1.78,6.94,2.08,6.99,2.4,6.98,2.72,6.9,3.03,6.76,3.31,6.56,3.56,6.31,3.76,8,8,9.69,3.76,9.44,3.56,9.24,3.31,9.09,3.03,9.01,2.72,9,2.39,9.06,2.08,9.18,1.78,9.36,1.52,9.6,1.3,9.87,1.13,10.18,1.03,10.5,1]]},chess_rook:{e:0,p:[[12,12.5,13,13.58,13,15,3,15,3,13.58,4,12.5,5,6,4,6,3.69,5.95,3.41,5.81,3.19,5.59,3.05,5.31,3,5,3,1,5,1,5,3,7,3,7,1,9,1,9,3,11,3,11,1,13,1,13,5,12.95,5.31,12.81,5.59,12.59,5.81,12.31,5.95,12,6,11,6]]},circle:{e:0,p:[[8,1,8.35,1.01,8.7,1.03,9.04,1.08,9.39,1.14,9.73,1.22,10.06,1.31,10.39,1.42,10.72,1.55,11.04,1.69,11.35,1.85,11.65,2.03,11.94,2.22,12.23,2.42,12.5,2.64,12.76,2.87,13.01,3.11,13.25,3.37,13.47,3.64,13.68,3.91,13.88,4.2,14.06,4.5,14.23,4.81,14.38,5.12,14.52,5.44,14.64,5.77,14.74,6.1,14.82,6.44,14.89,6.78,14.95,7.13,14.98,7.48,15,7.83,15,8.17,14.98,8.52,14.95,8.87,14.89,9.22,14.82,9.56,14.74,9.9,14.64,10.23,14.52,10.56,14.38,10.88,14.23,11.19,14.06,11.5,13.88,11.8,13.68,12.09,13.47,12.36,13.25,12.63,13.01,12.89,12.76,13.13,12.5,13.36,12.23,13.58,11.94,13.78,11.65,13.97,11.35,14.15,11.04,14.31,10.72,14.45,10.39,14.58,10.06,14.69,9.73,14.78,9.39,14.86,9.04,14.92,8.7,14.97,8.35,14.99,8,15,7.65,14.99,7.3,14.97,6.96,14.92,6.61,14.86,6.27,14.78,5.94,14.69,5.61,14.58,5.28,14.45,4.96,14.31,4.65,14.15,4.35,13.97,4.06,13.78,3.77,13.58,3.5,13.36,3.24,13.13,2.99,12.89,2.75,12.63,2.53,12.36,2.32,12.09,2.12,11.8,1.94,11.5,1.77,11.19,1.62,10.88,1.48,10.56,1.36,10.23,1.26,9.9,1.18,9.56,1.11,9.22,1.05,8.87,1.02,8.52,1,8.17,1,7.83,1.02,7.48,1.05,7.13,1.11,6.78,1.18,6.44,1.26,6.1,1.36,5.77,1.48,5.44,1.62,5.12,1.77,4.81,1.94,4.5,2.12,4.2,2.32,3.91,2.53,3.64,2.75,3.37,2.99,3.11,3.24,2.87,3.5,2.64,3.77,2.42,4.06,2.22,4.35,2.03,4.65,1.85,4.96,1.69,5.28,1.55,5.61,1.42,5.94,1.31,6.27,1.22,6.61,1.14,6.96,1.08,7.3,1.03,7.65,1.01,8,1]]},cloud:{e:0,p:[[8,3,8.35,3.01,8.69,3.06,9.03,3.13,9.36,3.24,9.68,3.37,9.99,3.53,10.28,3.72,10.56,3.93,10.82,4.16,11.05,4.42,11.27,4.69,11.45,4.98,11.62,5.29,11.75,5.61,11.86,5.94,11.94,6.28,11.98,6.62,12,6.97,11.99,7.32,11.95,7.66,11.87,8,12.5,8,12.84,8.02,13.17,8.09,13.5,8.21,13.8,8.36,14.08,8.56,14.33,8.79,14.54,9.06,14.72,9.35,14.86,9.66,14.95,9.99,14.99,10.33,14.99,10.67,14.95,11.01,14.86,11.34,14.72,11.65,14.54,11.94,14.33,12.21,14.08,12.44,13.8,12.64,13.5,12.79,13.17,12.91,12.84,12.98,12.5,13,4.5,13,4.16,12.98,3.82,12.93,3.49,12.85,3.16,12.74,2.85,12.59,2.56,12.42,2.28,12.21,2.03,11.98,1.8,11.73,1.59,11.46,1.41,11.16,1.27,10.85,1.15,10.53,1.06,10.2,1.01,9.86,.99,9.52,1.01,9.18,1.06,8.84,1.14,8.5,1.25,8.18,1.4,7.87,1.57,7.58,1.77,7.3,2,7.04,2.25,6.81,2.53,6.6,2.82,6.43,3.13,6.28,3.45,6.16,3.78,6.07,4.12,6.02,4.21,5.7,4.33,5.39,4.48,5.1,4.65,4.81,4.84,4.54,5.05,4.29,5.29,4.06,5.54,3.84,5.81,3.65,6.09,3.48,6.39,3.34,6.7,3.22,7.02,3.12,7.34,3.05,7.67,3.01,8,3]]},club:{e:0,p:[[8,1,8.34,1.02,8.68,1.08,9.01,1.18,9.33,1.31,9.63,1.48,9.91,1.69,10.16,1.92,10.39,2.18,10.58,2.47,10.74,2.78,10.86,3.1,10.95,3.43,10.99,3.77,11,4.12,10.96,4.46,10.89,4.8,10.78,5.13,10.63,5.44,10.45,5.73,10.23,6,9.99,6.24,9.72,6.46,9.43,6.64,9.71,7.06,9.95,6.81,10.22,6.59,10.51,6.39,10.82,6.24,11.15,6.12,11.49,6.04,11.84,6,12.19,6,12.53,6.05,12.87,6.13,13.2,6.25,13.51,6.41,13.8,6.6,14.07,6.83,14.31,7.08,14.52,7.36,14.69,7.66,14.83,7.99,14.92,8.32,14.98,8.67,15,9.01,14.98,9.36,14.92,9.71,14.81,10.04,14.67,10.36,14.5,10.66,14.29,10.94,14.05,11.19,13.78,11.42,13.48,11.61,13.17,11.76,12.84,11.88,12.5,11.96,12.15,11.99,11.81,11.99,11.46,11.95,11.12,11.87,10.79,11.74,10.48,11.58,10.19,11.39,9.93,11.16,9.69,10.91,9.48,10.63,9.31,10.32,9.17,10,9,10,9,11,9.02,11.34,9.08,11.67,9.17,11.99,9.3,12.3,9.46,12.6,9.65,12.87,9.88,13.12,10.13,13.35,10.4,13.54,10.7,13.7,11.01,13.83,11.33,13.92,11.66,13.98,12,14,12,15,4,15,4,14,4.34,13.98,4.67,13.92,4.99,13.83,5.3,13.7,5.6,13.54,5.87,13.35,6.12,13.12,6.35,12.87,6.54,12.6,6.7,12.3,6.83,11.99,6.92,11.67,6.98,11.34,7,11,7,10,6.83,10,6.7,10.31,6.53,10.6,6.34,10.88,6.11,11.13,5.86,11.35,5.59,11.55,5.29,11.71,4.98,11.84,4.66,11.93,4.33,11.98,3.99,12,3.66,11.98,3.33,11.93,3,11.83,2.69,11.7,2.4,11.54,2.12,11.35,1.87,11.12,1.65,10.87,1.46,10.6,1.29,10.3,1.17,9.99,1.07,9.67,1.02,9.34,1,9,1.02,8.65,1.08,8.31,1.18,7.98,1.32,7.66,1.49,7.35,1.7,7.07,1.94,6.82,2.21,6.6,2.5,6.41,2.81,6.25,3.13,6.13,3.47,6.05,3.82,6.01,4.17,6.01,4.51,6.05,4.85,6.12,5.18,6.24,5.49,6.4,5.78,6.59,6.05,6.81,6.29,7.06,6.57,6.64,6.28,6.46,6.01,6.24,5.76,6,5.55,5.73,5.36,5.44,5.22,5.13,5.11,4.8,5.03,4.46,5,4.12,5.01,3.77,5.05,3.43,5.14,3.1,5.26,2.77,5.42,2.47,5.61,2.18,5.83,1.92,6.09,1.69,6.37,1.48,6.67,1.31,6.98,1.18,7.32,1.08,7.66,1.02,8,1]]},cog:{e:0,p:[[9,3.1,9.32,3.17,9.62,3.27,9.92,3.38,10.21,3.51,10.49,3.66,10.76,3.83,12.24,2.34,13.66,3.75,12.17,5.24,12.34,5.51,12.48,5.79,12.62,6.07,12.73,6.37,12.82,6.68,12.9,6.99,15.01,6.99,15.01,8.99,12.9,8.99,12.83,9.3,12.73,9.61,12.62,9.91,12.49,10.2,12.34,10.48,12.18,10.75,13.67,12.24,12.25,13.65,10.76,12.17,10.49,12.33,10.21,12.48,9.92,12.62,9.62,12.73,9.31,12.82,9,12.9,9,15,7,15,7,12.9,6.69,12.83,6.38,12.73,6.09,12.62,5.79,12.49,5.51,12.34,5.24,12.17,3.76,13.65,2.35,12.24,3.83,10.76,3.66,10.49,3.51,10.2,3.38,9.91,3.27,9.61,3.17,9.31,3.1,9,1,9,1,7,3.1,7,3.18,6.68,3.27,6.37,3.38,6.07,3.52,5.78,3.67,5.51,3.83,5.24,2.35,3.75,3.77,2.34,5.25,3.82,5.52,3.66,5.8,3.51,6.09,3.38,6.39,3.27,6.69,3.17,7,3.1,7,1,9,1],[8,6,7.65,6.03,7.32,6.12,7,6.27,6.71,6.47,6.47,6.71,6.27,7,6.12,7.32,6.03,7.65,6,8,6.03,8.35,6.12,8.68,6.27,9,6.47,9.29,6.71,9.53,7,9.73,7.32,9.88,7.65,9.97,8,10,8.35,9.97,8.68,9.88,9,9.73,9.29,9.53,9.53,9.29,9.73,9,9.88,8.68,9.97,8.35,10,8,9.97,7.65,9.88,7.32,9.73,7,9.53,6.71,9.29,6.47,9,6.27,8.68,6.12,8.35,6.03,8,6]]},coin:{e:0,p:[[8,3,8.35,3.01,8.7,3.05,9.04,3.11,9.38,3.19,9.71,3.3,10.03,3.43,10.35,3.59,10.65,3.76,10.94,3.95,11.21,4.17,11.47,4.4,11.72,4.65,11.94,4.92,12.15,5.2,12.33,5.5,12.49,5.81,12.64,6.13,12.76,6.45,12.85,6.79,12.92,7.13,12.97,7.48,13,7.83,13,8.17,12.97,8.52,12.92,8.87,12.85,9.21,12.76,9.55,12.64,9.87,12.49,10.19,12.33,10.5,12.15,10.8,11.94,11.08,11.72,11.35,11.47,11.6,11.21,11.83,10.94,12.05,10.65,12.24,10.35,12.41,10.03,12.57,9.71,12.7,9.38,12.81,9.04,12.89,8.7,12.95,8.35,12.99,8,13,7.65,12.99,7.3,12.95,6.96,12.89,6.62,12.81,6.29,12.7,5.97,12.57,5.65,12.41,5.35,12.24,5.06,12.05,4.79,11.83,4.53,11.6,4.28,11.35,4.06,11.08,3.85,10.8,3.67,10.5,3.51,10.19,3.36,9.87,3.24,9.55,3.15,9.21,3.08,8.87,3.03,8.52,3,8.17,3,7.83,3.03,7.48,3.08,7.13,3.15,6.79,3.24,6.45,3.36,6.13,3.51,5.81,3.67,5.5,3.85,5.2,4.06,4.92,4.28,4.65,4.53,4.4,4.79,4.17,5.06,3.95,5.35,3.76,5.65,3.59,5.97,3.43,6.29,3.3,6.62,3.19,6.96,3.11,7.3,3.05,7.65,3.01,8,3],[7,5,7,11,9,11,9,5],[8,1,8.35,1.01,8.7,1.03,9.04,1.08,9.39,1.14,9.73,1.22,10.06,1.31,10.39,1.42,10.72,1.55,11.04,1.69,11.35,1.85,11.65,2.03,11.94,2.22,12.23,2.42,12.5,2.64,12.76,2.87,13.01,3.11,13.25,3.37,13.47,3.64,13.68,3.91,13.88,4.2,14.06,4.5,14.23,4.81,14.38,5.12,14.52,5.44,14.64,5.77,14.74,6.1,14.82,6.44,14.89,6.78,14.95,7.13,14.98,7.48,15,7.83,15,8.17,14.98,8.52,14.95,8.87,14.89,9.22,14.82,9.56,14.74,9.9,14.64,10.23,14.52,10.56,14.38,10.88,14.23,11.19,14.06,11.5,13.88,11.8,13.68,12.09,13.47,12.36,13.25,12.63,13.01,12.89,12.76,13.13,12.5,13.36,12.23,13.58,11.94,13.78,11.65,13.97,11.35,14.15,11.04,14.31,10.72,14.45,10.39,14.58,10.06,14.69,9.73,14.78,9.39,14.86,9.04,14.92,8.7,14.97,8.35,14.99,8,15,7.65,14.99,7.3,14.97,6.96,14.92,6.61,14.86,6.27,14.78,5.94,14.69,5.61,14.58,5.28,14.45,4.96,14.31,4.65,14.15,4.35,13.97,4.06,13.78,3.77,13.58,3.5,13.36,3.24,13.13,2.99,12.89,2.75,12.63,2.53,12.36,2.32,12.09,2.12,11.8,1.94,11.5,1.77,11.19,1.62,10.88,1.48,10.56,1.36,10.23,1.26,9.9,1.18,9.56,1.11,9.22,1.05,8.87,1.02,8.52,1,8.17,1,7.83,1.02,7.48,1.05,7.13,1.11,6.78,1.18,6.44,1.26,6.1,1.36,5.77,1.48,5.44,1.62,5.12,1.77,4.81,1.94,4.5,2.12,4.2,2.32,3.91,2.53,3.64,2.75,3.37,2.99,3.11,3.24,2.87,3.5,2.64,3.77,2.42,4.06,2.22,4.35,2.03,4.65,1.85,4.96,1.69,5.28,1.55,5.61,1.42,5.94,1.31,6.27,1.22,6.61,1.14,6.96,1.08,7.3,1.03,7.65,1.01,8,1],[8,2,7.65,2.01,7.3,2.04,6.96,2.09,6.62,2.16,6.28,2.25,5.95,2.36,5.62,2.49,5.31,2.64,5,2.8,4.7,2.99,4.42,3.19,4.14,3.4,3.88,3.64,3.64,3.88,3.4,4.14,3.19,4.42,2.99,4.7,2.8,5,2.64,5.31,2.49,5.62,2.36,5.95,2.25,6.28,2.16,6.62,2.09,6.96,2.04,7.3,2.01,7.65,2,8,2.01,8.35,2.04,8.7,2.09,9.04,2.16,9.38,2.25,9.72,2.36,10.05,2.49,10.38,2.64,10.69,2.8,11,2.99,11.3,3.19,11.58,3.4,11.86,3.64,12.12,3.88,12.36,4.14,12.6,4.42,12.81,4.7,13.01,5,13.2,5.31,13.36,5.62,13.51,5.95,13.64,6.28,13.75,6.62,13.84,6.96,13.91,7.3,13.96,7.65,13.99,8,14,8.35,13.99,8.7,13.96,9.04,13.91,9.38,13.84,9.72,13.75,10.05,13.64,10.38,13.51,10.69,13.36,11,13.2,11.3,13.01,11.58,12.81,11.86,12.6,12.12,12.36,12.36,12.12,12.6,11.86,12.81,11.58,13.01,11.3,13.2,11,13.36,10.69,13.51,10.38,13.64,10.05,13.75,9.72,13.84,9.38,13.91,9.04,13.96,8.7,13.99,8.35,14,8,13.99,7.65,13.96,7.3,13.91,6.96,13.84,6.62,13.75,6.28,13.64,5.95,13.51,5.62,13.36,5.31,13.2,5,13.01,4.7,12.81,4.42,12.6,4.14,12.36,3.88,12.12,3.64,11.86,3.4,11.58,3.19,11.3,2.99,11,2.8,10.69,2.64,10.38,2.49,10.05,2.36,9.72,2.25,9.38,2.16,9.04,2.09,8.7,2.04,8.35,2.01,8,2]]},comet:{e:0,p:[[10,8,13,7,12.99,7.02,12.95,7.09,12.9,7.19,12.82,7.32,12.72,7.5,12.6,7.7,12.46,7.93,12.31,8.18,12.14,8.46,11.95,8.76,11.75,9.07,11.53,9.4,11.3,9.74,11.06,10.1,10.8,10.45,10.54,10.82,10.26,11.18,9.98,11.54,9.69,11.9,9.39,12.25,9.09,12.6,8.78,12.93,8.46,13.25,8.15,13.55,7.83,13.83,7.57,14.06,7.29,14.27,7,14.45,6.69,14.61,6.37,14.74,6.04,14.84,5.7,14.91,5.36,14.96,5.01,14.97,4.66,14.95,4.32,14.9,3.98,14.83,3.65,14.72,3.33,14.59,3.02,14.43,2.73,14.24,2.46,14.03,2.2,13.8,1.97,13.54,1.76,13.27,1.57,12.98,1.41,12.67,1.28,12.35,1.17,12.02,1.1,11.68,1.05,11.34,1.03,10.99,1.04,10.64,1.09,10.3,1.16,9.96,1.26,9.63,1.39,9.31,1.55,9,1.73,8.71,1.94,8.43,2.17,8.17,2.31,8.01,2.51,7.8,2.74,7.57,3,7.33,3.28,7.08,3.59,6.83,3.91,6.57,4.25,6.3,4.6,6.03,4.96,5.77,5.32,5.5,5.69,5.24,6.05,4.99,6.4,4.74,6.75,4.5,7.08,4.27,7.4,4.05,7.7,3.85,7.98,3.67,8.23,3.5,8.45,3.36,8.64,3.23,8.79,3.13,8.9,3.06,8.98,3.02,9,3,8,6,15,1],[5,9,4.65,9.03,4.32,9.12,4,9.27,3.71,9.47,3.47,9.71,3.27,10,3.12,10.32,3.03,10.65,3,11,3.03,11.35,3.12,11.68,3.27,12,3.47,12.29,3.71,12.53,4,12.73,4.32,12.88,4.65,12.97,5,13,5.35,12.97,5.68,12.88,6,12.73,6.29,12.53,6.53,12.29,6.73,12,6.88,11.68,6.97,11.35,7,11,6.97,10.65,6.88,10.32,6.73,10,6.53,9.71,6.29,9.47,6,9.27,5.68,9.12,5.35,9.03,5,9]]},compass:{e:0,p:[[8,7,8.34,7.06,8.64,7.23,8.87,7.5,8.98,7.83,8.98,8.17,8.87,8.5,8.64,8.77,8.34,8.94,8,9,7.66,8.94,7.36,8.77,7.13,8.5,7.02,8.17,7.02,7.83,7.13,7.5,7.36,7.23,7.66,7.06,8,7],[8,1,8.35,1.01,8.7,1.03,9.04,1.08,9.39,1.14,9.73,1.22,10.06,1.31,10.39,1.42,10.72,1.55,11.04,1.69,11.35,1.85,11.65,2.03,11.94,2.22,12.23,2.42,12.5,2.64,12.76,2.87,13.01,3.11,13.25,3.37,13.47,3.64,13.68,3.91,13.88,4.2,14.06,4.5,14.23,4.81,14.38,5.12,14.52,5.44,14.64,5.77,14.74,6.1,14.82,6.44,14.89,6.78,14.95,7.13,14.98,7.48,15,7.83,15,8.17,14.98,8.52,14.95,8.87,14.89,9.22,14.82,9.56,14.74,9.9,14.64,10.23,14.52,10.56,14.38,10.88,14.23,11.19,14.06,11.5,13.88,11.8,13.68,12.09,13.47,12.36,13.25,12.63,13.01,12.89,12.76,13.13,12.5,13.36,12.23,13.58,11.94,13.78,11.65,13.97,11.35,14.15,11.04,14.31,10.72,14.45,10.39,14.58,10.06,14.69,9.73,14.78,9.39,14.86,9.04,14.92,8.7,14.97,8.35,14.99,8,15,7.65,14.99,7.3,14.97,6.96,14.92,6.61,14.86,6.27,14.78,5.94,14.69,5.61,14.58,5.28,14.45,4.96,14.31,4.65,14.15,4.35,13.97,4.06,13.78,3.77,13.58,3.5,13.36,3.24,13.13,2.99,12.89,2.75,12.63,2.53,12.36,2.32,12.09,2.12,11.8,1.94,11.5,1.77,11.19,1.62,10.88,1.48,10.56,1.36,10.23,1.26,9.9,1.18,9.56,1.11,9.22,1.05,8.87,1.02,8.52,1,8.17,1,7.83,1.02,7.48,1.05,7.13,1.11,6.78,1.18,6.44,1.26,6.1,1.36,5.77,1.48,5.44,1.62,5.12,1.77,4.81,1.94,4.5,2.12,4.2,2.32,3.91,2.53,3.64,2.75,3.37,2.99,3.11,3.24,2.87,3.5,2.64,3.77,2.42,4.06,2.22,4.35,2.03,4.65,1.85,4.96,1.69,5.28,1.55,5.61,1.42,5.94,1.31,6.27,1.22,6.61,1.14,6.96,1.08,7.3,1.03,7.65,1.01,8,1],[11.16,4,11,4.01,10.85,4.06,6.4,5.84,6.16,5.97,5.97,6.16,5.84,6.4,4.06,10.85,4,11.17,4.07,11.48,4.25,11.75,4.52,11.93,4.83,12,5.15,11.94,9.6,10.16,9.84,10.03,10.03,9.84,10.16,9.6,11.94,5.15,12,4.83,11.93,4.51,11.75,4.24,11.48,4.06,11.16,4]]},controller:{e:1,p:[[12.26,3,12.6,3.02,12.94,3.08,13.27,3.17,13.58,3.31,13.88,3.47,14.15,3.67,14.41,3.9,14.63,4.16,14.82,4.44,14.98,4.74,15.11,5.06,15.2,5.39,15.25,5.73,15.82,11.99,15.82,12.34,15.75,12.68,15.62,13,15.43,13.3,15.2,13.55,14.91,13.75,14.6,13.9,14.26,13.98,13.91,14,13.57,13.95,13.24,13.84,12.94,13.67,12.67,13.45,12.45,13.18,11,11,5,11,3.55,13.18,3.33,13.45,3.06,13.67,2.76,13.84,2.43,13.95,2.09,14,1.74,13.98,1.4,13.9,1.09,13.75,.81,13.55,.57,13.3,.38,13,.25,12.68,.18,12.34,.18,11.99,.75,5.73,.8,5.39,.89,5.06,1.02,4.74,1.18,4.44,1.37,4.16,1.59,3.9,1.85,3.67,2.12,3.47,2.42,3.31,2.73,3.17,3.06,3.08,3.4,3.02,3.74,3],[12,8,11.66,8.06,11.36,8.23,11.13,8.5,11.02,8.83,11.02,9.17,11.13,9.5,11.36,9.77,11.66,9.94,12,10,12.34,9.94,12.64,9.77,12.87,9.5,12.98,9.17,12.98,8.83,12.87,8.5,12.64,8.23,12.34,8.06,12,8],[4,5,3.65,5.03,3.32,5.12,3,5.27,2.71,5.47,2.47,5.71,2.27,6,2.12,6.32,2.03,6.65,2,7,2.03,7.35,2.12,7.68,2.27,8,2.47,8.29,2.71,8.53,3,8.73,3.32,8.88,3.65,8.97,4,9,4.35,8.97,4.68,8.88,5,8.73,5.29,8.53,5.53,8.29,5.73,8,5.88,7.68,5.97,7.35,6,7,5.97,6.65,5.88,6.32,5.73,6,5.53,5.71,5.29,5.47,5,5.27,4.68,5.12,4.35,5.03,4,5],[10,6,9.66,6.06,9.36,6.23,9.13,6.5,9.02,6.83,9.02,7.17,9.13,7.5,9.36,7.77,9.66,7.94,10,8,10.34,7.94,10.64,7.77,10.87,7.5,10.98,7.17,10.98,6.83,10.87,6.5,10.64,6.23,10.34,6.06,10,6],[14,6,13.66,6.06,13.36,6.23,13.13,6.5,13.02,6.83,13.02,7.17,13.13,7.5,13.36,7.77,13.66,7.94,14,8,14.34,7.94,14.64,7.77,14.87,7.5,14.98,7.17,14.98,6.83,14.87,6.5,14.64,6.23,14.34,6.06,14,6],[12,4,11.66,4.06,11.36,4.23,11.13,4.5,11.02,4.83,11.02,5.17,11.13,5.5,11.36,5.77,11.66,5.94,12,6,12.34,5.94,12.64,5.77,12.87,5.5,12.98,5.17,12.98,4.83,12.87,4.5,12.64,4.23,12.34,4.06,12,4]]},crate:{e:0,p:[[15,14,14.95,14.31,14.81,14.59,14.59,14.81,14.31,14.95,14,15,2,15,1.69,14.95,1.41,14.81,1.19,14.59,1.05,14.31,1,14,1,13,15,13],[3,12,1,12,1,4,3,4],[12,4,12,6,6,12,4,12,4,10,10,4],[15,12,13,12,13,4,15,4],[14,1,14.31,1.05,14.59,1.19,14.81,1.41,14.95,1.69,15,2,15,3,1,3,1,2,1.05,1.69,1.19,1.41,1.41,1.19,1.69,1.05,2,1]]},cube:{e:0,p:[[8,8.3,8,14.73,2.53,11.78,2.31,11.63,2.14,11.42,2.04,11.17,2,10.9,2,5.1,2,5.07],[15,5.1,15,10.9,14.96,11.17,14.86,11.42,14.69,11.62,14.47,11.78,9,14.73,9,8.3,15,5.07,15,5.08,15,5.1],[8.03,1.25,8.34,1.15,8.66,1.15,8.97,1.25,14.47,4.22,8.5,7.43,2.53,4.22]]},cup:{e:0,p:[[14.33,12,14.59,12.05,14.8,12.2,14.95,12.41,15,12.67,14.96,12.97,14.86,13.25,14.71,13.5,14.5,13.71,14.25,13.86,13.97,13.96,13.67,14,2,14,1.66,13.94,1.36,13.77,1.13,13.5,1.02,13.17,1.02,12.83,1.13,12.5,1.36,12.23,1.66,12.06,2,12],[11,2,11.31,2.05,11.59,2.19,11.81,2.41,11.95,2.69,12,3,12,4,13,4,13.34,4.03,13.66,4.11,13.97,4.25,14.25,4.44,14.5,4.67,14.7,4.94,14.85,5.24,14.96,5.56,15,5.9,14.99,6.24,14.92,6.57,14.8,6.88,14.63,7.17,14.41,7.43,14.15,7.64,13.85,7.81,13.54,7.93,13.2,7.99,13,8,11.87,8,11.77,8.33,11.64,8.66,11.48,8.97,11.29,9.26,11.08,9.54,10.85,9.8,10.59,10.04,10.32,10.25,10.02,10.44,9.71,10.61,9.39,10.74,9.06,10.85,8.72,10.93,8.37,10.97,8.02,10.99,7.67,10.98,7.32,10.93,6.98,10.86,6.65,10.75,6.33,10.62,6.02,10.46,5.72,10.28,5.44,10.06,5.18,9.83,4.95,9.57,4.73,9.3,4.54,9,4.38,8.69,4.25,8.37,4.14,8.04,4.06,7.7,4.02,7.35,4,7,4,3,4.05,2.69,4.19,2.41,4.41,2.19,4.69,2.05,5,2],[12,7,13,7,13.34,6.94,13.64,6.77,13.87,6.5,13.98,6.17,13.98,5.83,13.87,5.5,13.64,5.23,13.34,5.06,13,5,12,5]]},cutlass:{e:0,p:[[2.71,8,2.98,8.05,3.21,8.21,7.79,12.79,7.97,13.07,7.99,13.4,7.87,13.71,7.61,13.92,7.29,14,7.2,13.99,7.1,13.97,6.99,14.28,6.83,14.58,6.63,14.85,6.39,15.08,6.11,15.27,5.81,15.42,5.5,15.53,5.17,15.58,4.83,15.58,4.5,15.54,4.18,15.44,3.88,15.29,3.6,15.11,2.88,14.53,2.71,14.71,2.45,14.9,2.15,15,1.84,15,1.54,14.9,1.28,14.72,1.1,14.46,1,14.16,1,13.85,1.1,13.55,1.29,13.29,3.79,10.79,2.21,9.21,2.03,8.93,2.01,8.6,2.13,8.29,2.39,8.08,2.71,8],[3.59,13.82,4.23,14.32,4.51,14.49,4.82,14.58,5.14,14.58,5.46,14.49,5.73,14.32,5.96,14.09,6.11,13.8,6.18,13.48,6.16,13.16,5.21,12.21],[15,2.58,14.99,2.92,14.97,3.25,14.93,3.59,14.88,3.92,14.81,4.24,14.72,4.56,14.62,4.87,14.5,5.18,14.36,5.47,14.2,5.76,14.02,6.03,13.83,6.3,13.61,6.55,13.37,6.79,13.15,6.99,12.92,7.2,12.68,7.4,12.44,7.61,12.18,7.82,11.92,8.03,11.66,8.24,11.38,8.45,11.11,8.66,10.83,8.86,10.54,9.06,10.25,9.26,9.96,9.45,9.66,9.64,9.37,9.82,9.07,9.99,8.77,10.16,8.48,10.32,8.18,10.48,7.88,10.62,7.59,10.76,7.29,10.88,5.27,8.85,5.44,8.74,5.61,8.6,5.78,8.45,5.95,8.27,6.12,8.09,6.3,7.88,6.47,7.66,6.65,7.43,6.82,7.18,7,6.92,7.18,6.65,7.37,6.36,7.55,6.07,7.74,5.77,7.93,5.45,8.12,5.13,8.32,4.8,8.51,4.47,8.72,4.13,8.92,3.78,9.13,3.43,9.34,3.08,9.56,2.72,9.78,2.36,10,2,15,1]]},dagger:{e:0,p:[[8.5,12.5,7.5,13.5,6,12,2.96,13.73,3,14.06,2.93,14.38,2.75,14.66,2.5,14.86,2.2,14.98,1.87,14.99,1.56,14.9,1.29,14.71,1.1,14.44,1.01,14.13,1.02,13.8,1.13,13.5,1.34,13.25,1.62,13.07,1.94,13,2.26,13.04,4,10,2.5,8.5,3.5,7.5],[15,1,15,1.01,15,1.03,15,1.07,14.99,1.12,14.98,1.18,14.97,1.26,14.95,1.35,14.92,1.45,14.89,1.57,14.85,1.7,14.8,1.85,14.74,2.01,14.67,2.19,14.59,2.38,14.49,2.59,14.39,2.82,14.27,3.05,14.13,3.31,13.98,3.58,13.82,3.87,13.63,4.17,13.43,4.49,13.21,4.83,12.97,5.18,12.7,5.55,12.42,5.94,12.11,6.34,11.78,6.76,11.43,7.2,11.05,7.66,10.64,8.14,10.21,8.63,9.75,9.14,9.26,9.67,8.75,10.22,8.2,10.79,7.06,9.65,11.85,4.85,11.99,4.58,11.95,4.27,11.73,4.05,11.42,4.01,11.15,4.15,6.35,8.94,5.21,7.8,5.78,7.25,6.33,6.73,6.87,6.24,7.38,5.78,7.88,5.34,8.36,4.94,8.82,4.56,9.26,4.2,9.68,3.87,10.09,3.56,10.48,3.28,10.85,3.02,11.2,2.77,11.54,2.55,11.86,2.35,12.16,2.17,12.45,2,12.72,1.85,12.98,1.72,13.21,1.6,13.44,1.49,13.64,1.4,13.84,1.32,14.01,1.25,14.17,1.19,14.32,1.15,14.45,1.11,14.57,1.07,14.67,1.05,14.76,1.03,14.83,1.02,14.89,1.01,14.94,1,14.97,1,14.99,1,15,1]]},diamond:{e:0,p:[[14,8,8,15,2,8,8,1]]},diamond_shape:{e:0,p:[[6.59,1.41,6.85,1.19,7.15,1.02,7.48,.9,7.83,.84,8.17,.84,8.52,.9,8.85,1.02,9.15,1.19,9.41,1.41,14.59,6.59,14.81,6.85,14.98,7.15,15.1,7.48,15.16,7.83,15.16,8.17,15.1,8.52,14.98,8.85,14.81,9.15,14.59,9.41,9.41,14.59,9.15,14.81,8.85,14.98,8.52,15.1,8.17,15.16,7.83,15.16,7.48,15.1,7.15,14.98,6.85,14.81,6.59,14.59,1.41,9.41,1.19,9.15,1.02,8.85,.9,8.52,.84,8.17,.84,7.83,.9,7.48,1.02,7.15,1.19,6.85,1.41,6.59]]},die:{e:0,p:[[13,1,13.35,1.03,13.68,1.12,14,1.27,14.29,1.47,14.53,1.71,14.73,2,14.88,2.32,14.97,2.65,15,3,15,13,14.97,13.35,14.88,13.68,14.73,14,14.53,14.29,14.29,14.53,14,14.73,13.68,14.88,13.35,14.97,13,15,3,15,2.65,14.97,2.32,14.88,2,14.73,1.71,14.53,1.47,14.29,1.27,14,1.12,13.68,1.03,13.35,1,13,1,3,1.03,2.65,1.12,2.32,1.27,2,1.47,1.71,1.71,1.47,2,1.27,2.32,1.12,2.65,1.03,3,1],[4.5,10,4.17,10.04,3.85,10.15,3.56,10.33,3.33,10.56,3.15,10.85,3.04,11.17,3,11.5,3.04,11.83,3.15,12.15,3.33,12.44,3.56,12.67,3.85,12.85,4.17,12.96,4.5,13,4.83,12.96,5.15,12.85,5.44,12.67,5.67,12.44,5.85,12.15,5.96,11.83,6,11.5,5.96,11.17,5.85,10.85,5.67,10.56,5.44,10.33,5.15,10.15,4.83,10.04,4.5,10],[8,6.5,7.67,6.54,7.35,6.65,7.06,6.83,6.83,7.06,6.65,7.35,6.54,7.67,6.5,8,6.54,8.33,6.65,8.65,6.83,8.94,7.06,9.17,7.35,9.35,7.67,9.46,8,9.5,8.33,9.46,8.65,9.35,8.94,9.17,9.17,8.94,9.35,8.65,9.46,8.33,9.5,8,9.46,7.67,9.35,7.35,9.17,7.06,8.94,6.83,8.65,6.65,8.33,6.54,8,6.5],[11.5,3,11.17,3.04,10.85,3.15,10.56,3.33,10.33,3.56,10.15,3.85,10.04,4.17,10,4.5,10.04,4.83,10.15,5.15,10.33,5.44,10.56,5.67,10.85,5.85,11.17,5.96,11.5,6,11.83,5.96,12.15,5.85,12.44,5.67,12.67,5.44,12.85,5.15,12.96,4.83,13,4.5,12.96,4.17,12.85,3.85,12.67,3.56,12.44,3.33,12.15,3.15,11.83,3.04,11.5,3]]},dinosaur:{e:1,p:[[4.5,1,4.84,1.02,5.17,1.09,5.49,1.2,5.78,1.35,6.05,1.54,6.29,1.76,12.42,2.63,12.75,2.7,13.06,2.8,13.36,2.93,13.65,3.09,13.91,3.29,14.15,3.51,14.37,3.76,14.56,4.03,14.71,4.32,14.84,4.63,14.93,4.95,14.98,5.27,15,5.6,15,9,13,7,11,9,9,7,7,9,5,7,3.16,8.85,3.01,9.14,3.06,9.46,3.29,9.69,3.61,9.74,3.91,9.6,5,8.5,7,10.5,9,9,11,11.5,13,9.5,14.5,11.5,14.37,11.8,14.19,12.08,13.96,12.32,13.7,12.51,13.4,12.66,13.09,12.75,12.76,12.79,12.44,12.78,7,12,7,15,1,15,1,5.61,1.02,5.26,1.06,4.92,1.13,4.59,1.23,4.27,1.36,3.96,1.5,3.66,1.68,3.39,1.87,3.12,2.08,2.88,2.18,2.56,2.33,2.27,2.51,1.99,2.72,1.74,2.97,1.52,3.24,1.34,3.54,1.19,3.85,1.09,4.17,1.02,4.5,1],[4.44,2.44,4.22,2.7,4.06,3.01,3.98,3.34,3.97,3.68,4.04,4.02,4.19,4.33,4.4,4.6,4.67,4.81,4.98,4.96,5.32,5.03,5.66,5.02,5.99,4.94,6.3,4.78,6.56,4.56]]},dragon:{e:0,p:[[6.52,1,6.85,1.01,7.19,1.04,7.53,1.09,7.86,1.15,8.18,1.24,8.5,1.34,8.81,1.46,9.12,1.59,9.41,1.75,9.7,1.92,9.98,2.1,10.25,2.31,10.51,2.52,10.76,2.76,14.79,6.79,14.98,7.05,15.07,7.34,15.07,7.66,14.98,7.95,14.79,8.21,14,9,14,8,12,8,12,6,9,6,9,7,11,7,11,9,13,9,13,10,12.21,10.79,11.95,10.98,11.66,11.07,11.34,11.07,11.05,10.98,10.79,10.79,8,8,7,9,9.59,11.59,9.82,11.84,10.04,12.11,10.23,12.39,10.41,12.69,10.56,12.99,10.7,13.31,10.8,13.64,10.89,13.97,10.95,14.31,10.99,14.66,11,15,1,15,1.19,14.98,1.39,14.91,1.6,14.81,1.8,14.66,1.99,14.49,2.18,14.29,2.35,14.06,2.5,13.81,2.63,13.55,2.73,13.27,2.8,12.98,2.83,12.68,2.82,12.38,2.76,12.08,2.66,11.79,2.5,11.5,2.32,11.23,2.16,10.94,2.04,10.64,1.95,10.32,1.89,10,1.86,9.68,1.86,9.35,1.9,9.03,1.97,8.71,2.07,8.4,2.21,8.1,2.37,7.81,2.56,7.55,3,7,1,5,1,4,4,4,2,2,2,1],[7.44,2.44,7.22,2.7,7.07,3.01,6.99,3.34,6.99,3.68,7.06,4.01,7.21,4.31,7.42,4.58,7.69,4.79,7.99,4.94,8.33,5.01,8.67,5.01,9,4.93,9.3,4.78,9.56,4.56]]},droplet:{e:0,p:[[7.29,1.34,7.53,1.12,7.84,1.01,8.16,1.01,8.47,1.12,8.71,1.34,8.86,1.52,9.02,1.72,9.18,1.93,9.36,2.15,9.54,2.39,9.72,2.64,9.92,2.91,10.11,3.18,10.31,3.46,10.5,3.75,10.7,4.05,10.9,4.36,11.09,4.67,11.28,4.99,11.47,5.32,11.65,5.65,11.82,5.98,11.99,6.32,12.14,6.66,12.29,7,12.43,7.34,12.55,7.68,12.67,8.02,12.76,8.36,12.85,8.7,12.91,9.03,12.96,9.36,12.99,9.68,13,10,12.99,10.35,12.95,10.7,12.89,11.04,12.81,11.38,12.7,11.71,12.57,12.03,12.41,12.35,12.24,12.65,12.05,12.94,11.83,13.21,11.6,13.47,11.35,13.72,11.08,13.94,10.8,14.15,10.5,14.33,10.19,14.49,9.87,14.64,9.55,14.76,9.21,14.85,8.87,14.92,8.52,14.97,8.17,15,7.83,15,7.48,14.97,7.13,14.92,6.79,14.85,6.45,14.76,6.13,14.64,5.81,14.49,5.5,14.33,5.2,14.15,4.92,13.94,4.65,13.72,4.4,13.47,4.17,13.21,3.95,12.94,3.76,12.65,3.59,12.35,3.43,12.03,3.3,11.71,3.19,11.38,3.11,11.04,3.05,10.7,3.01,10.35,3,10,3.01,9.68,3.04,9.36,3.09,9.03,3.15,8.7,3.24,8.36,3.33,8.02,3.45,7.68,3.57,7.34,3.71,7,3.86,6.66,4.01,6.32,4.18,5.98,4.35,5.65,4.53,5.32,4.72,4.99,4.91,4.67,5.11,4.36,5.3,4.05,5.5,3.75,5.7,3.46,5.89,3.18,6.09,2.91,6.28,2.64,6.46,2.39,6.64,2.15,6.82,1.93,6.98,1.72,7.14,1.52,7.29,1.34]]},egg:{e:0,p:[[8,1,8.26,1.01,8.51,1.04,8.77,1.09,9.02,1.16,9.28,1.24,9.53,1.34,9.78,1.46,10.02,1.6,10.26,1.75,10.5,1.91,10.74,2.09,10.96,2.28,11.19,2.49,11.41,2.7,11.62,2.93,11.83,3.17,12.03,3.42,12.22,3.68,12.41,3.95,12.58,4.23,12.75,4.51,12.91,4.81,13.06,5.11,13.2,5.41,13.34,5.72,13.46,6.04,13.57,6.36,13.66,6.68,13.75,7.01,13.83,7.34,13.89,7.67,13.94,8,13.97,8.34,13.99,8.67,14,9,13.99,9.37,13.97,9.73,13.93,10.07,13.87,10.41,13.8,10.73,13.71,11.05,13.61,11.35,13.5,11.64,13.37,11.92,13.23,12.19,13.08,12.44,12.91,12.69,12.73,12.92,12.55,13.14,12.35,13.35,12.14,13.55,11.92,13.73,11.69,13.9,11.45,14.06,11.2,14.21,10.94,14.35,10.68,14.47,10.4,14.58,10.13,14.68,9.84,14.76,9.55,14.84,9.25,14.89,8.94,14.94,8.63,14.97,8.32,14.99,8,15,7.69,14.99,7.38,14.97,7.28,14.96,7.02,14.93,6.76,14.89,6.68,14.88,6.56,14.86,6.45,14.83,6.41,14.82,6.28,14.79,6.15,14.76,6.13,14.75,5.83,14.66,5.54,14.56,5.26,14.44,4.98,14.31,4.72,14.16,4.46,14,4.21,13.83,3.98,13.64,3.75,13.44,3.54,13.23,3.34,13,3.15,12.76,2.97,12.51,2.81,12.25,2.66,11.97,2.52,11.68,2.4,11.38,2.29,11.06,2.2,10.73,2.13,10.39,2.07,10.04,2.03,9.68,2.01,9.3,2,9.15,2,9,2.01,8.67,2.03,8.34,2.06,8,2.11,7.67,2.17,7.34,2.25,7.01,2.34,6.68,2.43,6.36,2.54,6.04,2.66,5.72,2.8,5.41,2.94,5.11,3.09,4.81,3.25,4.51,3.42,4.23,3.59,3.95,3.78,3.68,3.97,3.42,4.17,3.17,4.38,2.93,4.59,2.7,4.81,2.49,5.04,2.28,5.26,2.09,5.5,1.91,5.74,1.75,5.98,1.6,6.22,1.46,6.47,1.34,6.72,1.24,6.98,1.16,7.23,1.09,7.49,1.04,7.74,1.01,8,1],[7.7,10.38,7.6,10.06,7.48,9.75,7.33,9.46,7.17,9.19,6.98,8.94,6.78,8.71,6.56,8.49,6.33,8.3,6.09,8.14,5.84,8,5.57,7.88,5.3,7.79,5.03,7.73,4.75,7.69,4.46,7.69,4.18,7.72,3.9,7.78,3.6,7.88,3.31,8.01,3.05,8.18,3.02,8.45,3.01,8.73,3,9,3.01,9.38,3.04,9.75,3.09,10.1,3.16,10.43,3.24,10.74,3.34,11.05,3.46,11.33,3.59,11.6,3.73,11.86,3.89,12.09,4.06,12.32,4.25,12.53,4.44,12.72,4.69,12.93,4.95,13.13,5.23,13.3,5.52,13.46,5.83,13.6,6.16,13.72,6.5,13.82,6.85,13.89,7.05,13.68,7.23,13.45,7.39,13.2,7.53,12.93,7.64,12.64,7.73,12.34,7.79,12.04,7.83,11.72,7.84,11.39,7.82,11.06,7.78,10.72,7.7,10.38],[12.09,5.4,11.77,5.35,11.45,5.39,11.2,5.49,10.98,5.65,10.79,5.85,10.64,6.09,10.53,6.37,10.45,6.68,10.43,7.01,10.45,7.36,10.52,7.71,10.63,8.05,10.79,8.36,10.98,8.63,11.19,8.86,11.43,9.05,11.68,9.18,11.95,9.27,12.22,9.29,12.48,9.25,12.76,9.14,13,8.96,12.99,8.63,12.96,8.3,12.92,7.97,12.86,7.64,12.79,7.31,12.71,6.98,12.61,6.66,12.5,6.34,12.38,6.02,12.24,5.71,12.09,5.4],[9.49,2.45,9.17,2.41,8.87,2.5,8.69,2.65,8.56,2.85,8.49,3.1,8.47,3.38,8.51,3.68,8.6,3.99,8.75,4.3,8.94,4.58,9.17,4.82,9.41,5,9.66,5.13,9.91,5.19,10.15,5.18,10.37,5.1,10.54,4.95,10.67,4.75,10.74,4.5,10.76,4.22,10.72,3.92,10.63,3.61,10.48,3.3,10.39,3.15,10.29,3.02,10.04,2.81,9.77,2.62,9.49,2.45]]},eight_ball:{e:0,p:[[8,3,8.34,3.03,8.68,3.12,8.99,3.26,9.27,3.46,9.52,3.7,9.72,3.98,9.87,4.29,9.96,4.63,10,4.97,9.97,5.31,9.89,5.65,9.75,5.96,9.56,6.25,9.32,6.5,9.55,6.74,9.74,7.01,9.88,7.31,9.96,7.63,10,7.96,9.98,8.29,9.9,8.61,9.78,8.91,9.6,9.2,9.38,9.44,9.13,9.65,8.84,9.81,8.53,9.93,8.21,9.99,8,10,7,10,6.8,9.99,6.47,9.93,6.16,9.82,5.87,9.65,5.62,9.44,5.4,9.2,5.22,8.92,5.1,8.61,5.02,8.29,5,7.96,5.04,7.63,5.12,7.31,5.26,7.01,5.45,6.74,5.68,6.5,5.44,6.25,5.25,5.96,5.11,5.65,5.03,5.31,5,4.97,5.04,4.63,5.13,4.29,5.28,3.98,5.48,3.7,5.73,3.46,6.01,3.26,6.32,3.12,6.66,3.03,7,3],[7,9,8,9,8,7,7,7],[7,6,8,6,8,4,7,4],[8,1,8.35,1.01,8.7,1.03,9.04,1.08,9.39,1.14,9.73,1.22,10.06,1.31,10.39,1.42,10.72,1.55,11.04,1.69,11.35,1.85,11.65,2.03,11.94,2.22,12.23,2.42,12.5,2.64,12.76,2.87,13.01,3.11,13.25,3.37,13.47,3.64,13.68,3.91,13.88,4.2,14.06,4.5,14.23,4.81,14.38,5.12,14.52,5.44,14.64,5.77,14.74,6.1,14.82,6.44,14.89,6.78,14.95,7.13,14.98,7.48,15,7.83,15,8.17,14.98,8.52,14.95,8.87,14.89,9.22,14.82,9.56,14.74,9.9,14.64,10.23,14.52,10.56,14.38,10.88,14.23,11.19,14.06,11.5,13.88,11.8,13.68,12.09,13.47,12.36,13.25,12.63,13.01,12.89,12.76,13.13,12.5,13.36,12.23,13.58,11.94,13.78,11.65,13.97,11.35,14.15,11.04,14.31,10.72,14.45,10.39,14.58,10.06,14.69,9.73,14.78,9.39,14.86,9.04,14.92,8.7,14.97,8.35,14.99,8,15,7.65,14.99,7.3,14.97,6.96,14.92,6.61,14.86,6.27,14.78,5.94,14.69,5.61,14.58,5.28,14.45,4.96,14.31,4.65,14.15,4.35,13.97,4.06,13.78,3.77,13.58,3.5,13.36,3.24,13.13,2.99,12.89,2.75,12.63,2.53,12.36,2.32,12.09,2.12,11.8,1.94,11.5,1.77,11.19,1.62,10.88,1.48,10.56,1.36,10.23,1.26,9.9,1.18,9.56,1.11,9.22,1.05,8.87,1.02,8.52,1,8.17,1,7.83,1.02,7.48,1.05,7.13,1.11,6.78,1.18,6.44,1.26,6.1,1.36,5.77,1.48,5.44,1.62,5.12,1.77,4.81,1.94,4.5,2.12,4.2,2.32,3.91,2.53,3.64,2.75,3.37,2.99,3.11,3.24,2.87,3.5,2.64,3.77,2.42,4.06,2.22,4.35,2.03,4.65,1.85,4.96,1.69,5.28,1.55,5.61,1.42,5.94,1.31,6.27,1.22,6.61,1.14,6.96,1.08,7.3,1.03,7.65,1.01,8,1],[7.5,2,7.16,2.01,6.81,2.05,6.47,2.12,6.14,2.21,5.82,2.33,5.5,2.47,5.2,2.63,4.91,2.82,4.64,3.03,4.38,3.26,4.14,3.51,3.92,3.77,3.72,4.05,3.55,4.35,3.39,4.66,3.26,4.98,3.16,5.31,3.08,5.64,3.03,5.98,3,6.33,3,6.67,3.03,7.02,3.08,7.36,3.16,7.69,3.26,8.02,3.39,8.34,3.55,8.65,3.72,8.95,3.92,9.23,4.14,9.49,4.38,9.74,4.64,9.97,4.91,10.18,5.2,10.37,5.5,10.53,5.82,10.67,6.14,10.79,6.47,10.88,6.81,10.95,7.16,10.99,7.5,11,7.84,10.99,8.19,10.95,8.53,10.88,8.86,10.79,9.18,10.67,9.5,10.53,9.8,10.37,10.09,10.18,10.36,9.97,10.62,9.74,10.86,9.49,11.08,9.23,11.28,8.95,11.45,8.65,11.61,8.34,11.74,8.02,11.84,7.69,11.92,7.36,11.97,7.02,12,6.67,12,6.33,11.97,5.98,11.92,5.64,11.84,5.31,11.74,4.98,11.61,4.66,11.45,4.35,11.28,4.05,11.08,3.77,10.86,3.51,10.62,3.26,10.36,3.03,10.09,2.82,9.8,2.63,9.5,2.47,9.18,2.33,8.86,2.21,8.53,2.12,8.19,2.05,7.84,2.01,7.5,2]]},explosion:{e:0,p:[[14.5,14,14.79,14.1,14.98,14.35,14.98,14.65,14.79,14.9,14.5,15,1.5,15,1.21,14.9,1.02,14.65,1.02,14.35,1.21,14.1,1.5,14],[8,2.01,8.28,2.08,8.49,2.25,8.62,2.5,10,8,14.87,4.11,15.18,4.01,15.47,4.12,15.63,4.4,15.58,4.72,12.5,10,15,10,15.24,10.07,15.38,10.26,15.41,10.49,15.29,10.71,13,13,11,13,10.98,12.65,10.92,12.31,10.82,11.97,10.68,11.65,10.51,11.35,10.3,11.07,10.06,10.82,9.79,10.59,9.5,10.4,9.19,10.25,8.86,10.13,8.52,10.05,8.17,10.01,7.83,10.01,7.48,10.05,7.14,10.13,6.81,10.25,6.5,10.4,6.21,10.59,5.94,10.82,5.7,11.07,5.49,11.35,5.32,11.65,5.18,11.97,5.08,12.31,5.02,12.65,5,13,3,13,.71,10.71,.59,10.41,.71,10.12,1,10,4,10,2.38,6.75,2.33,6.42,2.5,6.13,2.81,6,3.13,6.09,6,8,7.38,2.5,7.5,2.25,7.73,2.07,8,2.01],[4.2,3.1,4.46,3,4.72,3.05,4.93,3.24,5,3.5,5,4.5,4.93,4.76,4.72,4.95,4.46,5,4.2,4.9,3.53,4.4,3.36,4.15,3.36,3.85,3.53,3.6],[11,1.69,11.1,1.4,11.35,1.22,11.66,1.22,13.23,1.74,13.49,1.95,13.57,2.27,13.43,2.57,11.85,4.15,11.6,4.28,11.31,4.25,11.08,4.07,11,3.79]]},eye:{e:0,p:[[8,3,8.37,3.01,8.73,3.06,9.09,3.12,9.44,3.21,9.78,3.32,10.11,3.45,10.44,3.6,10.76,3.77,11.07,3.95,11.37,4.14,11.66,4.34,11.94,4.56,12.21,4.78,12.47,5,12.72,5.23,12.96,5.46,13.19,5.69,13.41,5.92,13.61,6.15,13.8,6.37,13.98,6.59,14.15,6.8,14.3,6.99,14.44,7.18,14.56,7.35,14.67,7.5,14.79,7.74,14.83,8,14.79,8.26,14.67,8.5,14.56,8.65,14.44,8.82,14.3,9.01,14.15,9.2,13.98,9.41,13.8,9.63,13.61,9.85,13.41,10.08,13.19,10.31,12.96,10.54,12.72,10.77,12.47,11,12.21,11.22,11.94,11.44,11.66,11.66,11.37,11.86,11.07,12.05,10.76,12.23,10.44,12.4,10.11,12.55,9.78,12.68,9.44,12.79,9.09,12.88,8.73,12.94,8.37,12.99,8,13,7.63,12.99,7.27,12.94,6.91,12.88,6.56,12.79,6.22,12.68,5.89,12.55,5.56,12.4,5.24,12.23,4.93,12.05,4.63,11.86,4.34,11.66,4.06,11.44,3.79,11.22,3.53,11,3.28,10.77,3.04,10.54,2.81,10.31,2.59,10.08,2.39,9.85,2.2,9.63,2.02,9.41,1.85,9.2,1.7,9.01,1.56,8.82,1.44,8.65,1.33,8.5,1.21,8.26,1.17,8,1.21,7.74,1.33,7.5,1.44,7.35,1.56,7.18,1.7,6.99,1.85,6.8,2.02,6.59,2.2,6.37,2.39,6.15,2.59,5.92,2.81,5.69,3.04,5.46,3.28,5.23,3.53,5,3.79,4.78,4.06,4.56,4.34,4.34,4.63,4.14,4.93,3.95,5.24,3.77,5.56,3.6,5.89,3.45,6.22,3.32,6.56,3.21,6.91,3.12,7.27,3.06,7.63,3.01,8,3],[8,5,7.65,5.02,7.31,5.08,6.97,5.18,6.65,5.32,6.35,5.49,6.07,5.7,5.82,5.94,5.59,6.21,5.4,6.5,5.24,6.81,5.13,7.14,5.04,7.48,5,7.83,5,8.17,5.04,8.52,5.13,8.86,5.24,9.19,5.4,9.5,5.59,9.79,5.82,10.06,6.07,10.3,6.35,10.51,6.65,10.68,6.97,10.82,7.31,10.92,7.65,10.98,8,11,8.35,10.98,8.69,10.92,9.03,10.82,9.35,10.68,9.65,10.51,9.93,10.3,10.18,10.06,10.41,9.79,10.6,9.5,10.75,9.19,10.87,8.86,10.95,8.52,10.99,8.17,10.99,7.83,10.95,7.48,10.87,7.14,10.75,6.81,10.6,6.5,10.41,6.21,10.18,5.94,9.93,5.7,9.65,5.49,9.35,5.32,9.03,5.18,8.69,5.08,8.35,5.02,8,5]]},feather:{e:0,p:[[11.47,1,11.81,1.02,12.15,1.07,12.48,1.15,12.81,1.27,13.12,1.41,13.42,1.59,13.7,1.79,13.95,2.03,14.18,2.28,14.39,2.56,14.57,2.85,14.72,3.16,14.84,3.48,14.92,3.82,14.98,4.16,15,4.5,14.98,4.85,14.94,5.19,14.86,5.52,14.74,5.85,14.6,6.16,14.43,6.46,14.23,6.74,14,7,11,7,12.5,8.5,11,10,8,10,9.5,11.5,8.88,12.12,8.63,12.35,8.35,12.54,8.06,12.7,7.75,12.83,7.43,12.92,7.09,12.98,6.76,13,4,13,2.21,14.79,1.94,14.94,1.64,14.97,1.35,14.86,1.14,14.65,1.03,14.36,1.06,14.06,1.21,13.79,3,12,3,11.99,10.63,4.35,10.77,4.08,10.73,3.77,10.51,3.55,10.2,3.51,9.93,3.65,3,10.57,3,9.24,3.02,8.91,3.08,8.58,3.17,8.25,3.3,7.94,3.46,7.65,3.65,7.37,3.88,7.12,8.97,2.04,9.22,1.8,9.5,1.6,9.8,1.42,10.11,1.27,10.44,1.15,10.78,1.07,11.12,1.02,11.46,1]]},fingerprint:{e:0,p:[[8,7,8.31,7.05,8.59,7.19,8.81,7.41,8.95,7.69,9,8,9,10,8.99,10.33,8.97,10.67,8.93,11,8.87,11.33,8.8,11.65,8.72,11.98,8.62,12.29,8.5,12.61,8.38,12.91,8.23,13.21,8.07,13.51,7.9,13.8,7.72,14.07,7.52,14.34,7.38,14.52,7.22,14.69,7.21,14.71,6.97,14.47,6.74,14.24,6.5,14,7.21,14.71,6.95,14.9,6.65,15,6.34,15,6.04,14.9,5.78,14.72,5.6,14.46,5.5,14.16,5.5,13.84,5.6,13.54,5.79,13.29,5.82,13.26,5.87,13.2,5.95,13.11,6.14,12.84,6.32,12.55,6.48,12.26,6.61,11.95,6.73,11.64,6.83,11.32,6.9,11,6.96,10.67,6.99,10.33,7,10,7,8,7.05,7.69,7.19,7.41,7.41,7.19,7.69,7.05,8,7],[10.11,11.55,10.31,11.27,10.6,11.08,10.94,11,11.29,11.04,11.6,11.2,11.84,11.45,11.97,11.77,11.99,12.11,11.9,12.45,11.4,13.45,11.19,13.73,10.9,13.92,10.56,14,10.21,13.96,9.9,13.8,9.66,13.55,9.53,13.23,9.51,12.89,9.61,12.55],[8,4,8.35,4.02,8.69,4.06,9.04,4.14,9.37,4.24,9.69,4.37,10,4.54,10.29,4.72,10.57,4.94,10.83,5.17,11.06,5.43,11.28,5.71,11.46,6,11.63,6.31,11.76,6.63,11.86,6.96,11.94,7.31,11.98,7.65,12,8,12,9,11.94,9.34,11.77,9.64,11.5,9.87,11.17,9.98,10.83,9.98,10.5,9.87,10.23,9.64,10.06,9.34,10,9,10,8,9.97,7.65,9.88,7.32,9.73,7,9.53,6.71,9.29,6.47,9,6.27,8.68,6.12,8.35,6.03,8,6,7.65,6.03,7.32,6.12,7,6.27,6.71,6.47,6.47,6.71,6.27,7,6.12,7.32,6.03,7.65,6,8,6,9,5.99,9.29,5.97,9.59,5.92,9.88,5.86,10.18,5.79,10.48,5.69,10.77,5.58,11.06,5.45,11.35,5.31,11.63,5.15,11.9,4.97,12.17,4.77,12.43,4.56,12.68,4.33,12.92,4.09,13.14,3.82,13.35,3.55,13.55,3.25,13.73,2.94,13.9,2.61,13.98,2.27,13.95,1.96,13.81,1.72,13.57,1.57,13.27,1.53,12.93,1.61,12.59,1.79,12.31,2.06,12.1,2.37,11.93,2.65,11.74,2.9,11.52,3.13,11.28,3.33,11.02,3.51,10.75,3.66,10.47,3.78,10.18,3.88,9.89,3.94,9.59,3.99,9.29,4,9,4,8,4.02,7.65,4.06,7.31,4.14,6.96,4.24,6.63,4.37,6.31,4.54,6,4.72,5.71,4.94,5.43,5.17,5.17,5.43,4.94,5.71,4.72,6,4.54,6.31,4.37,6.63,4.24,6.96,4.14,7.31,4.06,7.65,4.02,8,4],[5.32,1.53,5.64,1.41,5.97,1.3,6.3,1.21,6.63,1.13,6.97,1.08,7.31,1.03,7.66,1.01,8,1,8.34,1.01,8.69,1.03,9.03,1.07,9.37,1.13,9.7,1.21,10.03,1.3,10.36,1.41,10.68,1.53,10.99,1.67,11.3,1.83,11.6,1.99,11.89,2.18,12.17,2.38,12.44,2.59,12.7,2.81,12.95,3.05,13.15,3.33,13.23,3.67,13.2,4.01,13.05,4.32,12.81,4.57,12.5,4.71,12.15,4.74,11.82,4.66,11.54,4.46,11.29,4.23,11.02,4.02,10.75,3.82,10.46,3.64,10.15,3.49,9.84,3.35,9.52,3.24,9.2,3.15,8.86,3.08,8.53,3.03,8.19,3,7.85,3,7.51,3.02,7.17,3.07,6.84,3.14,6.51,3.23,6.19,3.34,5.88,3.47,5.58,3.63,5.29,3.8,5.01,3.99,4.74,4.21,4.49,4.44,4.26,4.68,4.04,4.95,3.84,5.22,3.67,5.5,3.52,5.79,3.38,6.09,3.27,6.39,3.17,6.71,3.1,7.02,3.04,7.35,3.01,7.67,3,8,2.94,8.34,2.77,8.64,2.5,8.87,2.17,8.98,1.83,8.98,1.5,8.87,1.23,8.64,1.06,8.34,1,8,1.01,7.66,1.03,7.31,1.08,6.97,1.13,6.63,1.21,6.3,1.3,5.97,1.41,5.64,1.53,5.32,1.67,5.01,1.83,4.7,2,4.4,2.18,4.11,2.38,3.83,2.59,3.56,2.81,3.3,3.05,3.05,3.3,2.81,3.56,2.59,3.83,2.38,4.11,2.18,4.4,2,4.7,1.83,5.01,1.67,5.32,1.53],[13.54,5.48,13.85,5.45,14.15,5.51,14.43,5.67,14.63,5.9,14.76,6.19,14.83,6.48,14.89,6.78,14.94,7.09,14.97,7.39,14.99,7.69,15,8,14.94,8.34,14.77,8.64,14.5,8.87,14.17,8.98,13.83,8.98,13.5,8.87,13.23,8.64,13.06,8.34,13,8,12.99,7.67,12.96,7.35,12.9,7.02,12.83,6.71,12.8,6.39,12.86,6.09,13.02,5.82,13.25,5.61,13.54,5.48]]},fish:{e:0,p:[[9,4,9.39,4.01,9.78,4.05,10.16,4.11,10.53,4.19,10.9,4.29,11.25,4.41,11.59,4.54,11.92,4.69,12.24,4.85,12.54,5.02,12.83,5.21,13.11,5.4,13.37,5.6,13.62,5.81,13.84,6.02,14.05,6.23,14.24,6.44,14.41,6.65,14.56,6.87,14.69,7.07,14.8,7.27,14.89,7.47,14.95,7.66,14.99,7.83,15,8,14.99,8.17,14.95,8.34,14.89,8.53,14.8,8.73,14.69,8.93,14.56,9.13,14.41,9.35,14.24,9.56,14.05,9.77,13.84,9.98,13.62,10.19,13.37,10.4,13.11,10.6,12.83,10.79,12.54,10.98,12.24,11.15,11.92,11.31,11.59,11.46,11.25,11.59,10.9,11.71,10.53,11.81,10.16,11.89,9.78,11.95,9.39,11.99,9,12,8.63,11.99,8.27,11.96,7.92,11.91,7.57,11.84,7.23,11.75,6.9,11.65,6.58,11.53,6.26,11.4,5.96,11.25,5.67,11.1,5.39,10.93,5.12,10.76,4.87,10.58,4.63,10.4,4.4,10.2,4.19,10.01,3.99,9.81,3.81,9.61,3.64,9.42,3.48,9.69,3.28,9.95,3.06,10.18,2.81,10.39,2.54,10.57,2.25,10.72,1.95,10.84,1.64,10.93,1.32,10.98,1,11,1,5,1.32,5.02,1.64,5.07,1.95,5.16,2.25,5.27,2.54,5.43,2.81,5.61,3.06,5.81,3.28,6.05,3.48,6.31,3.64,6.58,3.81,6.38,3.99,6.19,4.19,5.99,4.4,5.79,4.63,5.6,4.87,5.42,5.12,5.24,5.39,5.06,5.67,4.9,5.96,4.75,6.26,4.6,6.58,4.47,6.9,4.35,7.23,4.25,7.57,4.16,7.92,4.09,8.27,4.04,8.63,4.01,9,4],[12,7,11.66,7.06,11.36,7.23,11.13,7.5,11.02,7.83,11.02,8.17,11.13,8.5,11.36,8.77,11.66,8.94,12,9,12.34,8.94,12.64,8.77,12.87,8.5,12.98,8.17,12.98,7.83,12.87,7.5,12.64,7.23,12.34,7.06,12,7]]},fist:{e:0,p:[[6,6,6.34,6.06,6.64,6.23,6.87,6.5,6.98,6.83,6.98,7.17,6.87,7.5,6.64,7.77,6.34,7.94,6,8,4.5,8,4.21,8.1,4.02,8.35,4.02,8.65,4.21,8.9,4.5,9,6,9,6.35,8.97,6.68,8.88,7,8.73,7.29,8.53,7.53,8.29,7.73,8,7.88,7.68,7.97,7.35,8,7,8,6.92,7.99,6.85,8.07,6.81,8.15,6.77,8.31,7.07,8.51,7.33,8.76,7.57,9.04,7.75,9.35,7.89,9.67,7.97,10.01,8,10.34,7.97,10.67,7.88,10.98,7.74,11.26,7.55,11.5,7.32,11.75,7.56,12.03,7.75,12.34,7.89,12.68,7.97,13.02,8,13.36,7.97,13.69,7.88,14,7.73,14,8.34,14,8.36,14,8.36,14,9,13.99,9.34,13.94,9.67,13.88,9.99,13.78,10.3,13.67,10.6,13.53,10.89,13.36,11.16,13.18,11.42,12.98,11.67,12.76,11.89,12.52,12.1,12.27,12.29,12,12.46,12,15,5,15,5,12.9,4.74,12.8,4.5,12.66,3.34,11.89,3.07,11.69,2.83,11.47,2.62,11.22,2.44,10.95,2.28,10.66,2.16,10.36,2.07,10.04,2.02,9.72,2,9.4,2,8,2.03,7.65,2.12,7.32,2.27,7,2.47,6.71,2.71,6.47,3,6.27,3.32,6.12,3.65,6.03,4,6],[10,2,10.31,2.05,10.59,2.19,10.81,2.41,10.95,2.69,11,3,11,6,10.94,6.34,10.77,6.64,10.5,6.87,10.17,6.98,9.83,6.98,9.5,6.87,9.23,6.64,9.06,6.34,9,6,9,3,9.05,2.69,9.19,2.41,9.41,2.19,9.69,2.05,10,2],[13,4,13.31,4.05,13.59,4.19,13.81,4.41,13.95,4.69,14,5,14,6,13.94,6.33,13.78,6.63,13.53,6.85,13.22,6.98,12.88,7,12.56,6.9,12.29,6.7,12.09,6.43,12.01,6.1,12,6,12,5,12.05,4.69,12.19,4.41,12.41,4.19,12.69,4.05,13,4],[7,1,7.31,1.05,7.59,1.19,7.81,1.41,7.95,1.69,8,2,8,5,7.95,5.31,7.81,5.58,7.6,5.8,7.39,5.57,7.16,5.37,6.89,5.21,6.61,5.1,6.31,5.02,6,5,6,2,6.05,1.69,6.19,1.41,6.41,1.19,6.69,1.05,7,1],[4,3,4.31,3.05,4.59,3.19,4.81,3.41,4.95,3.69,5,4,5,5,3,5,3,4,3.05,3.69,3.19,3.41,3.41,3.19,3.69,3.05,4,3]]},flag_checkered:{e:0,p:[[3,0,3.35,.03,3.68,.12,4,.27,4.28,.47,4.53,.72,4.73,1,4.88,1.32,4.97,1.65,5,2,4.97,2.35,4.88,2.68,4.73,3,4.53,3.28,4.28,3.53,4,3.73,4,15,2,15,2,3.73,1.72,3.53,1.47,3.28,1.27,3,1.12,2.68,1.03,2.35,1,2,1.03,1.65,1.12,1.32,1.27,1,1.47,.72,1.72,.47,2,.27,2.32,.12,2.65,.03,3,0],[9,5,11,5,11,3,13,3,13,5,11,5,11,7,13,7,13,5,15,5,15,7,13,7,13,9,11,9,11,11,9,11,9,9,7,9,7,11,5,11,5,9,7,9,7,7,5,7,5,5,7,5,7,3,9,3],[9,9,11,9,11,7,9,7],[7,7,9,7,9,5,7,5],[15,9,15,10,14.95,10.31,14.81,10.59,14.59,10.81,14.31,10.95,14,11,13,11,13,9]]},flag_triangular:{e:0,p:[[4,0,4.35,.03,4.68,.12,5,.27,5.28,.47,5.53,.72,5.73,1,5.88,1.32,5.97,1.65,6,2,5.97,2.35,5.88,2.68,5.73,3,5.53,3.28,5.28,3.53,5,3.73,5,15,3,15,3,3.73,2.72,3.53,2.47,3.28,2.27,3,2.12,2.68,2.03,2.35,2,2,2.03,1.65,2.12,1.32,2.27,1,2.47,.72,2.72,.47,3,.27,3.32,.12,3.65,.03,4,0],[14.41,6.54,14.63,6.72,14.71,7,14.63,7.28,14.41,7.46,6,11,6,3]]},football:{e:0,p:[[10.26,11.5,12.03,13.72,11.76,13.9,11.48,14.08,11.19,14.23,10.89,14.38,10.58,14.51,10.27,14.62,9.96,14.72,9.64,14.81,9.32,14.88,8.99,14.93,8.66,14.97,8.33,14.99,8,15,7.67,14.99,7.34,14.97,7.01,14.93,6.68,14.88,6.36,14.81,6.04,14.72,5.73,14.62,5.42,14.51,5.11,14.38,4.81,14.23,4.52,14.08,4.24,13.9,3.97,13.72,5.74,11.5],[1.31,5.96,3.6,6.88,4.94,10.9,3.19,13.08,2.95,12.85,2.73,12.6,2.51,12.34,2.31,12.08,2.12,11.8,1.95,11.52,1.78,11.22,1.64,10.92,1.51,10.61,1.39,10.3,1.29,9.98,1.2,9.66,1.13,9.33,1.07,9,1.03,8.67,1.01,8.33,1,8,1.01,7.65,1.03,7.3,1.08,6.96,1.14,6.62,1.21,6.29,1.3,5.96],[14.7,5.96,14.79,6.28,14.86,6.61,14.92,6.95,14.96,7.28,14.99,7.62,15,7.95,14.99,8.29,14.97,8.63,14.93,8.96,14.88,9.3,14.81,9.63,14.72,9.95,14.62,10.27,14.5,10.59,14.37,10.9,14.22,11.2,14.06,11.5,13.88,11.79,13.69,12.07,13.49,12.34,13.28,12.6,13.05,12.85,12.81,13.08,11.06,10.9,12.4,6.88,14.68,5.96],[11.41,6.68,10.14,10.5,5.86,10.5,4.59,6.68,8,4.13],[7.5,3.25,3.92,5.93,1.69,5.04,1.66,5.03,1.81,4.72,1.98,4.43,2.16,4.14,2.35,3.87,2.56,3.6,2.77,3.34,3,3.1,3.25,2.86,3.5,2.64,3.76,2.43,4.04,2.23,4.32,2.05,4.61,1.88,4.91,1.72,5.22,1.58,5.53,1.45,5.85,1.34,6.17,1.24,6.5,1.16,6.83,1.1,7.16,1.05,7.5,1.02],[8.5,1.02,8.84,1.05,9.17,1.1,9.5,1.16,9.83,1.24,10.15,1.34,10.47,1.45,10.78,1.58,11.09,1.72,11.39,1.88,11.68,2.05,11.96,2.23,12.24,2.43,12.5,2.64,12.75,2.86,12.99,3.1,13.23,3.34,13.44,3.6,13.65,3.87,13.84,4.14,14.02,4.43,14.19,4.72,14.34,5.03,14.32,5.04,12.08,5.93,8.5,3.25]]},forest:{e:0,p:[[3.65,6.35,3.87,6.22,4.13,6.22,4.35,6.35,7.15,9.15,7.28,9.4,7.25,9.69,7.07,9.92,6.79,10,5,10,7.15,12.15,7.28,12.4,7.25,12.69,7.07,12.92,6.79,13,5,13,5,15,3,15,3,13,1.21,13,.93,12.92,.75,12.69,.72,12.4,.85,12.15,3,10,1.21,10,.93,9.92,.75,9.69,.72,9.4,.85,9.15],[11.65,6.35,11.87,6.22,12.13,6.22,12.35,6.35,15.15,9.15,15.28,9.4,15.25,9.69,15.07,9.92,14.79,10,13,10,15.15,12.15,15.28,12.4,15.25,12.69,15.07,12.92,14.79,13,13,13,13,15,11,15,11,13,9.21,13,8.93,12.92,8.75,12.69,8.72,12.4,8.85,12.15,11,10,9.21,10,8.93,9.92,8.75,9.69,8.72,9.4,8.85,9.15],[7.65,.35,7.87,.22,8.13,.22,8.35,.35,11.15,3.15,11.28,3.4,11.25,3.69,11.07,3.92,10.79,4,9,4,10.79,5.79,9.59,7,9,7,9,7.59,8.15,8.44,8.07,8.52,8,8.61,7.94,8.53,7.85,8.44,7,7.59,7,7,6.41,7,5.21,5.79,7,4,5.21,4,4.93,3.92,4.75,3.69,4.72,3.4,4.85,3.15]]},gears:{e:1,p:[[14.88,9.04,14.29,10.06,14.45,10.27,14.6,10.5,14.72,10.74,14.82,11,16,11,16,13,14.83,13,14.72,13.25,14.6,13.5,14.45,13.73,14.28,13.95,14.87,14.97,13.14,15.97,12.55,14.95,12.28,14.99,12.01,15,11.73,14.99,11.46,14.95,10.88,15.97,9.14,14.97,9.73,13.95,9.56,13.74,9.41,13.5,9.28,13.26,9.17,13,8.01,13,8.01,11,9.18,11,9.28,10.74,9.41,10.5,9.55,10.27,9.72,10.05,9.14,9.04,10.87,8.04,11.45,9.05,11.73,9.01,12,9,12.28,9.01,12.56,9.05,13.14,8.04],[12,11,11.66,11.06,11.36,11.23,11.13,11.5,11.02,11.83,11.02,12.17,11.13,12.5,11.36,12.77,11.66,12.94,12,13,12.34,12.94,12.64,12.77,12.87,12.5,12.98,12.17,12.98,11.83,12.87,11.5,12.64,11.23,12.34,11.06,12,11],[8.37,1.17,7.8,2.15,8.01,2.37,8.2,2.61,8.38,2.86,8.53,3.13,8.67,3.4,8.78,3.69,8.87,4,10.01,4,10.01,6,8.88,6,8.79,6.29,8.68,6.58,8.54,6.86,8.39,7.13,8.21,7.38,8.02,7.62,7.81,7.85,8.38,8.83,6.64,9.83,6.08,8.85,5.78,8.92,5.47,8.97,5.16,9,4.85,9,4.54,8.97,4.23,8.93,3.93,8.85,3.37,9.83,1.64,8.83,2.2,7.85,1.98,7.63,1.79,7.39,1.61,7.13,1.46,6.86,1.33,6.58,1.21,6.29,1.13,6,.01,6,.01,4,1.13,4,1.22,3.7,1.33,3.41,1.46,3.13,1.62,2.86,1.8,2.61,1.99,2.37,2.21,2.14,1.64,1.17,3.38,.17,3.94,1.14,4.24,1.07,4.54,1.03,4.85,1,5.16,1,5.46,1.03,5.77,1.08,6.07,1.15,6.63,.17],[5,3,4.65,3.03,4.32,3.12,4,3.27,3.71,3.47,3.47,3.71,3.27,4,3.12,4.32,3.03,4.65,3,5,3.03,5.35,3.12,5.68,3.27,6,3.47,6.29,3.71,6.53,4,6.73,4.32,6.88,4.65,6.97,5,7,5.35,6.97,5.68,6.88,6,6.73,6.29,6.53,6.53,6.29,6.73,6,6.88,5.68,6.97,5.35,7,5,6.97,4.65,6.88,4.32,6.73,4,6.53,3.71,6.29,3.47,6,3.27,5.68,3.12,5.35,3.03,5,3]]},gem_emerald:{e:0,p:[[8,12.18,8,14.73,3.5,12.27,5.6,10.87],[13.5,12.27,9,14.73,9,12.18,11.4,10.87],[5,5.93,5,10.07,3,11.4,3,4.6],[14,11.4,12,10.07,12,5.93,14,4.6],[11,6.05,11,9.95,8.5,11.32,6,9.95,6,6.05,8.5,4.69],[8,3.82,5.6,5.13,3.5,3.73,8,1.27],[13.5,3.73,11.4,5.13,9,3.82,9,1.27]]},gift:{e:0,p:[[7,15,3,15,2.69,14.95,2.41,14.81,2.19,14.59,2.05,14.31,2,14,2,9,7,9],[14,14,13.95,14.31,13.81,14.59,13.59,14.81,13.31,14.95,13,15,9,15,9,9,14,9],[7,8,1,8,1,6,1.05,5.69,1.19,5.41,1.41,5.19,1.69,5.05,2,5,7,5],[14,5,14.31,5.05,14.59,5.19,14.81,5.41,14.95,5.69,15,6,15,8,9,8,9,5],[4.28,1.31,4.59,1.15,4.92,1.05,5.27,1.01,5.61,1.04,5.95,1.14,6.25,1.31,6.52,1.52,8,3,9.24,1.65,9.48,1.43,9.75,1.26,10.05,1.14,10.36,1.07,10.67,1.06,10.99,1.11,11.29,1.21,11.58,1.36,11.64,1.4,11.9,1.61,12.11,1.86,12.27,2.15,12.38,2.46,12.42,2.78,12.4,3.11,12.33,3.43,12.19,3.73,12,4,4,4,3.81,3.78,3.67,3.53,3.57,3.27,3.51,3,3.5,2.73,3.53,2.46,3.6,2.19,3.71,1.94,3.86,1.71,4.05,1.49,4.28,1.31]]},glasses:{e:0,p:[[5,2,5.34,2.06,5.64,2.23,5.87,2.5,5.98,2.83,5.98,3.17,5.87,3.5,5.64,3.77,5.34,3.94,5,4,4.72,4,3.72,7,12.28,7,11.28,4,11,4,10.66,3.94,10.36,3.77,10.13,3.5,10.02,3.17,10.02,2.83,10.13,2.5,10.36,2.23,10.66,2.06,11,2,12,2,12.31,2.05,12.58,2.19,12.81,2.41,12.95,2.68,14.64,7.76,14.74,8.07,14.82,8.38,14.88,8.7,14.93,9.02,14.97,9.34,14.99,9.66,15,9.98,14.99,10.31,14.95,10.63,14.88,10.94,14.8,11.24,14.69,11.54,14.56,11.82,14.4,12.09,14.23,12.35,14.04,12.59,13.83,12.82,13.61,13.03,13.37,13.22,13.11,13.39,12.84,13.55,12.56,13.68,12.27,13.79,11.96,13.88,11.65,13.95,11.33,13.99,11,14,10.66,13.99,10.32,13.94,9.99,13.87,9.67,13.77,9.35,13.65,9.05,13.49,8.76,13.32,8.49,13.11,8.23,12.89,8,12.64,7.77,12.89,7.51,13.11,7.24,13.32,6.95,13.49,6.65,13.65,6.33,13.77,6.01,13.87,5.68,13.94,5.34,13.99,5,14,4.6,14,4.26,13.98,3.94,13.94,3.61,13.86,3.3,13.76,2.99,13.62,2.7,13.46,2.43,13.27,2.17,13.06,1.94,12.83,1.73,12.57,1.54,12.3,1.38,12.01,1.24,11.7,1.14,11.39,1.06,11.06,1.02,10.74,1,10.4,1.01,10.06,1.02,9.71,1.06,9.37,1.1,9.03,1.15,8.69,1.22,8.35,1.3,8.01,1.39,7.68,1.5,7.35,3.05,2.68,3.11,2.54,3.27,2.32,3.48,2.14,3.73,2.04,4,2],[3.13,9,3.09,9.28,3.05,9.56,3.02,9.84,3.01,10.12,3,10.4,3.03,10.73,3.13,11.03,3.27,11.3,3.47,11.53,3.7,11.73,3.97,11.87,4.27,11.97,4.6,12,5,12,5.35,11.97,5.68,11.88,6,11.73,6.29,11.53,6.53,11.29,6.73,11,6.88,10.68,6.97,10.35,7,10,7,9],[9,9,9,10,9.03,10.35,9.12,10.68,9.27,11,9.47,11.29,9.71,11.53,10,11.73,10.32,11.88,10.65,11.97,11,12,11.32,11.97,11.63,11.9,11.92,11.77,12.18,11.61,12.41,11.41,12.61,11.17,12.78,10.91,12.9,10.62,12.97,10.31,13,9.98,12.99,9.65,12.96,9.32,12.9,9]]},grass:{e:0,p:[[11,1.06,10.18,12.46,10.27,12.79,10.55,12.98,10.89,12.96,11.14,12.72,14.98,5.05,14.99,5.04,15,5.05,14,14.99,14,15,13.99,15,1.02,15,1.01,14.99,1.01,14.99,4.98,8.03,4.99,8.03,5,8.04,5,12.48,5.08,12.75,5.28,12.94,5.55,13,5.81,12.9,5.99,12.69,10.98,1.05,10.99,1.05,11,1.06]]},grenade:{e:0,p:[[11,6,11.27,6.22,11.52,6.45,11.76,6.71,11.98,6.98,12.18,7.26,12.36,7.55,12.52,7.86,12.66,8.18,12.77,8.51,12.86,8.84,12.93,9.18,12.98,9.53,13,9.87,13,10.22,12.97,10.57,12.92,10.91,12.84,11.25,12.74,11.58,12.62,11.91,12.48,12.22,12.31,12.53,12.13,12.82,11.92,13.1,11.7,13.36,11.46,13.61,11.2,13.84,10.92,14.06,10.64,14.25,10.33,14.42,10.02,14.57,9.7,14.7,9.37,14.81,9.03,14.89,8.69,14.95,8.35,14.99,8,15,7.65,14.99,7.31,14.95,6.97,14.89,6.63,14.81,6.3,14.7,5.98,14.57,5.67,14.42,5.36,14.25,5.08,14.06,4.8,13.84,4.54,13.61,4.3,13.36,4.08,13.1,3.87,12.82,3.69,12.53,3.52,12.22,3.38,11.91,3.26,11.58,3.16,11.25,3.08,10.91,3.03,10.57,3,10.22,3,9.87,3.02,9.53,3.07,9.18,3.14,8.84,3.23,8.51,3.34,8.18,3.48,7.86,3.64,7.55,3.82,7.26,4.02,6.98,4.24,6.71,4.48,6.45,4.73,6.22,5,6],[9,1,9.31,1.05,9.59,1.19,9.81,1.41,9.95,1.69,10,2,10,2.5,10.34,2.51,10.68,2.55,11.02,2.6,11.35,2.69,11.67,2.79,11.99,2.91,12.3,3.06,12.6,3.23,12.88,3.42,13.16,3.62,13.41,3.85,13.65,4.09,13.88,4.34,14.08,4.62,14.27,4.9,14.44,5.2,14.59,5.51,14.71,5.83,14.81,6.15,14.9,6.48,14.95,6.82,14.99,7.16,15,7.5,15,10,14.9,10.29,14.65,10.48,14.35,10.48,14.1,10.29,14,10,14,9.03,13.99,8.68,13.95,8.34,13.88,8,13.79,7.66,13.67,7.33,13.53,7.02,13.37,6.71,13.18,6.42,12.97,6.14,12.74,5.88,12.49,5.64,12.22,5.42,11.94,5.21,11.64,5.03,11.33,4.88,11.01,4.75,10.68,4.64,10.34,4.56,10,4.5,10,5,6,5,6,2,6.05,1.69,6.19,1.41,6.41,1.19,6.69,1.05,7,1],[3.5,1,3.84,1.02,4.17,1.09,4.5,1.21,4.8,1.36,5.08,1.56,5.33,1.79,5.54,2.06,5.72,2.35,5.86,2.66,5.95,2.99,5.99,3.33,5.99,3.67,5.95,4.01,5.86,4.34,5.72,4.65,5.54,4.94,5.33,5.21,5.08,5.44,4.8,5.64,4.5,5.79,4.17,5.91,3.84,5.98,3.5,6,3.16,5.98,2.83,5.91,2.5,5.79,2.2,5.64,1.92,5.44,1.67,5.21,1.46,4.94,1.28,4.65,1.14,4.34,1.05,4.01,1.01,3.67,1.01,3.33,1.05,2.99,1.14,2.66,1.28,2.35,1.46,2.06,1.67,1.79,1.92,1.56,2.2,1.36,2.5,1.21,2.83,1.09,3.16,1.02,3.5,1],[3.5,2,3.17,2.04,2.85,2.15,2.56,2.33,2.33,2.56,2.15,2.85,2.04,3.17,2,3.5,2.04,3.83,2.15,4.15,2.33,4.44,2.56,4.67,2.85,4.85,3.17,4.96,3.5,5,3.83,4.96,4.15,4.85,4.44,4.67,4.67,4.44,4.85,4.15,4.96,3.83,5,3.5,4.96,3.17,4.85,2.85,4.67,2.56,4.44,2.33,4.15,2.15,3.83,2.04,3.5,2]]},hammer:{e:0,p:[[9,7.41,2.71,13.71,2.45,13.9,2.15,14,1.84,14,1.54,13.9,1.28,13.72,1.1,13.46,1,13.16,1,12.85,1.1,12.55,1.29,12.29,7.59,6],[8.34,1,8.66,1.01,8.97,1.05,9.28,1.11,9.58,1.2,9.87,1.3,10.16,1.44,10.43,1.59,10.69,1.76,10.94,1.96,11.17,2.17,13,4,13,4.29,13.03,4.63,13.13,4.95,13.29,5.24,13.5,5.5,14.5,4.5,16,6,12,10,10.5,8.5,11.5,7.5,11.24,7.29,10.95,7.13,10.63,7.03,10.29,7,10,7,7.71,4.71,7.52,4.45,7.43,4.16,7.43,3.84,7.52,3.55,7.71,3.29,8,3,5.4,2.13,5.13,1.95,5.01,1.65,5.06,1.33,5.27,1.09,5.58,1]]},hand:{e:0,p:[[11,0,11.31,.05,11.59,.19,11.81,.41,11.95,.69,12,1,12,6.5,12.1,6.79,12.35,6.98,12.65,6.98,12.9,6.79,13,6.5,13,3,13.06,2.66,13.23,2.36,13.5,2.13,13.83,2.02,14.17,2.02,14.5,2.13,14.77,2.36,14.94,2.66,15,3,15,11,14.98,11.35,14.94,11.69,14.86,12.04,14.76,12.37,14.63,12.69,14.46,13,14.28,13.29,14.06,13.57,13.83,13.83,13.57,14.06,13.29,14.28,13,14.46,12.69,14.63,12.37,14.76,12.04,14.86,11.69,14.94,11.35,14.98,11,15,5.87,15,5.79,14.99,5.71,14.97,5.42,14.88,5.17,14.75,4.94,14.56,1.44,11.06,1.22,10.8,1.07,10.49,.99,10.16,.99,9.82,1.06,9.49,1.21,9.19,1.42,8.92,1.69,8.71,1.99,8.56,2.33,8.49,2.67,8.49,3,8.57,3.3,8.72,3.56,8.94,4,9.38,4,2,4.06,1.66,4.23,1.36,4.5,1.13,4.83,1.02,5.17,1.02,5.5,1.13,5.77,1.36,5.94,1.66,6,2,6,5.5,6.1,5.79,6.35,5.98,6.65,5.98,6.9,5.79,7,5.5,7,1,7.06,.66,7.23,.36,7.5,.13,7.83,.02,8.17,.02,8.5,.13,8.77,.36,8.94,.66,9,1,9,5.5,9.1,5.79,9.35,5.98,9.65,5.98,9.9,5.79,10,5.5,10,1,10.05,.69,10.19,.41,10.41,.19,10.69,.05,11,0]]},headphones:{e:0,p:[[8,1,8.34,1.01,8.69,1.03,9.03,1.08,9.37,1.13,9.7,1.21,10.03,1.3,10.36,1.41,10.68,1.53,10.99,1.67,11.3,1.83,11.6,2,11.89,2.18,12.17,2.38,12.44,2.59,12.7,2.81,12.95,3.05,13.19,3.3,13.41,3.56,13.62,3.83,13.82,4.11,14,4.4,14.17,4.7,14.33,5.01,14.47,5.32,14.59,5.64,14.7,5.97,14.79,6.3,14.87,6.63,14.92,6.97,14.97,7.31,14.99,7.66,15,8,15,13,14.97,13.35,14.88,13.68,14.73,14,14.53,14.29,14.29,14.53,14,14.73,13.68,14.88,13.35,14.97,13,15,11,15,10.69,14.95,10.41,14.81,10.19,14.59,10.05,14.31,10,14,10,10,10.05,9.69,10.19,9.41,10.41,9.19,10.69,9.05,11,9,13,9,13,8,12.99,7.65,12.95,7.3,12.89,6.96,12.81,6.62,12.7,6.29,12.57,5.97,12.41,5.65,12.24,5.35,12.05,5.06,11.83,4.79,11.6,4.53,11.35,4.28,11.08,4.06,10.8,3.85,10.5,3.67,10.19,3.51,9.87,3.36,9.55,3.24,9.21,3.15,8.87,3.08,8.52,3.03,8.17,3,7.83,3,7.48,3.03,7.13,3.08,6.79,3.15,6.45,3.24,6.13,3.36,5.81,3.51,5.5,3.67,5.2,3.85,4.92,4.06,4.65,4.28,4.4,4.53,4.17,4.79,3.95,5.06,3.76,5.35,3.59,5.65,3.43,5.97,3.3,6.29,3.19,6.62,3.11,6.96,3.05,7.3,3.01,7.65,3,8,3,9,5,9,5.31,9.05,5.59,9.19,5.81,9.41,5.95,9.69,6,10,6,14,5.95,14.31,5.81,14.59,5.59,14.81,5.31,14.95,5,15,3,15,2.65,14.97,2.32,14.88,2,14.73,1.71,14.53,1.47,14.29,1.27,14,1.12,13.68,1.03,13.35,1,13,1,8,1.01,7.66,1.03,7.31,1.08,6.97,1.13,6.63,1.21,6.3,1.3,5.97,1.41,5.64,1.53,5.32,1.67,5.01,1.83,4.7,2,4.4,2.18,4.11,2.38,3.83,2.59,3.56,2.81,3.3,3.05,3.05,3.3,2.81,3.56,2.59,3.83,2.38,4.11,2.18,4.4,2,4.7,1.83,5.01,1.67,5.32,1.53,5.64,1.41,5.97,1.3,6.3,1.21,6.63,1.13,6.97,1.08,7.31,1.03,7.66,1.01,8,1]]},heart:{e:0,p:[[11.62,2,11.95,2.02,12.28,2.06,12.6,2.15,12.92,2.26,13.21,2.4,13.5,2.57,13.77,2.77,14.01,2.99,14.23,3.23,14.43,3.5,14.6,3.79,14.74,4.08,14.85,4.4,14.94,4.72,14.98,5.05,15,5.38,15,5.64,14.99,5.96,14.94,6.29,14.87,6.6,14.77,6.91,14.64,7.21,14.49,7.5,14.31,7.77,14.1,8.03,8,15,1.9,8.03,1.7,7.77,1.52,7.5,1.36,7.21,1.23,6.91,1.13,6.6,1.06,6.28,1.01,5.96,1,5.64,1,5.38,1.02,5.03,1.07,4.69,1.16,4.35,1.28,4.03,1.44,3.72,1.62,3.42,1.84,3.15,2.08,2.9,2.34,2.68,2.63,2.49,2.94,2.32,3.26,2.19,3.59,2.09,3.93,2.03,4.28,2,4.63,2.01,4.97,2.05,5.31,2.13,5.64,2.24,5.95,2.39,6.25,2.57,6.53,2.77,6.78,3.01,7.01,3.27,8,4.5,8.99,3.27,9.21,3.02,9.46,2.79,9.72,2.59,10.01,2.41,10.31,2.26,10.63,2.15,10.96,2.07,11.29,2.02,11.62,2]]},heart_broken:{e:0,p:[[4.38,2,4.72,2.02,5.05,2.07,5.37,2.15,5.69,2.27,5.99,2.41,6.27,2.58,6.54,2.78,6.79,3.01,7.01,3.27,7.21,3.52,6.51,7.41,6.4,8,9.81,8,7.62,14.56,1.9,8.03,1.7,7.77,1.52,7.5,1.36,7.21,1.23,6.91,1.13,6.6,1.06,6.28,1.01,5.96,1,5.63,1,5.38,1.02,5.05,1.06,4.72,1.15,4.4,1.26,4.08,1.4,3.79,1.57,3.5,1.77,3.23,1.99,2.99,2.23,2.77,2.5,2.57,2.79,2.4,3.08,2.26,3.4,2.15,3.72,2.06,4.05,2.02,4.38,2],[11.62,2,11.95,2.02,12.28,2.06,12.6,2.15,12.92,2.26,13.21,2.4,13.5,2.57,13.77,2.77,14.01,2.99,14.23,3.23,14.43,3.5,14.6,3.79,14.74,4.08,14.85,4.4,14.94,4.72,14.98,5.05,15,5.38,15,5.64,14.99,5.96,14.94,6.29,14.87,6.6,14.77,6.91,14.64,7.21,14.49,7.5,14.31,7.77,14.1,8.03,8.85,14.02,11.19,7,7.6,7,8.07,4.41,8.99,3.27,9.21,3.02,9.46,2.79,9.72,2.59,10.01,2.41,10.31,2.26,10.63,2.15,10.96,2.07,11.29,2.02,11.62,2]]},hexagon:{e:0,p:[[6.99,1.59,7.26,1.46,7.55,1.37,7.85,1.32,8.15,1.32,8.45,1.37,8.74,1.46,9.01,1.59,13.01,3.92,13.29,4.12,13.54,4.37,13.73,4.65,13.88,4.97,13.97,5.3,14,5.65,14,10.35,13.97,10.7,13.88,11.03,13.73,11.35,13.54,11.63,13.29,11.88,13.01,12.08,9.01,14.41,8.74,14.54,8.45,14.63,8.15,14.68,7.85,14.68,7.55,14.63,7.26,14.54,6.99,14.41,2.99,12.08,2.71,11.88,2.46,11.63,2.27,11.35,2.12,11.03,2.03,10.7,2,10.35,2,5.65,2.03,5.3,2.12,4.97,2.27,4.65,2.46,4.37,2.71,4.12,2.99,3.92]]},hook:{e:0,p:[[10,1,10.34,1.02,10.67,1.07,10.99,1.17,11.3,1.3,11.59,1.46,11.87,1.65,12.12,1.88,12.34,2.13,12.54,2.4,12.7,2.69,12.83,3,12.92,3.33,12.98,3.66,13,3.99,12.98,4.33,12.93,4.66,12.83,4.98,12.71,5.29,12.54,5.59,12.35,5.86,12.13,6.11,11.88,6.34,11.6,6.53,11.31,6.7,11,6.83,11,11,10.98,11.35,10.94,11.69,10.86,12.04,10.76,12.37,10.63,12.69,10.46,13,10.28,13.29,10.06,13.57,9.83,13.83,9.57,14.06,9.29,14.28,9,14.46,8.69,14.63,8.37,14.76,8.04,14.86,7.69,14.94,7.35,14.98,7,15,6.65,14.98,6.31,14.94,5.96,14.86,5.63,14.76,5.31,14.63,5,14.46,4.71,14.28,4.43,14.06,4.17,13.83,3.94,13.57,3.72,13.29,3.54,13,3.37,12.69,3.24,12.37,3.14,12.04,3.06,11.69,3.02,11.35,3,11,3,6,7,10,5,10,5,11,5.03,11.35,5.12,11.68,5.27,12,5.47,12.29,5.71,12.53,6,12.73,6.32,12.88,6.65,12.97,7,13,7.35,12.97,7.68,12.88,8,12.73,8.29,12.53,8.53,12.29,8.73,12,8.88,11.68,8.97,11.35,9,11,9,6.83,8.69,6.7,8.4,6.53,8.12,6.34,7.87,6.11,7.65,5.86,7.46,5.59,7.29,5.29,7.17,4.98,7.07,4.66,7.02,4.33,7,3.99,7.02,3.66,7.08,3.33,7.17,3,7.3,2.69,7.46,2.4,7.66,2.13,7.88,1.88,8.13,1.65,8.41,1.46,8.7,1.3,9.01,1.17,9.33,1.07,9.66,1.02,10,1],[10,3,9.66,3.06,9.36,3.23,9.13,3.5,9.02,3.83,9.02,4.17,9.13,4.5,9.36,4.77,9.66,4.94,10,5,10.34,4.94,10.64,4.77,10.87,4.5,10.98,4.17,10.98,3.83,10.87,3.5,10.64,3.23,10.34,3.06,10,3]]},hourglass:{e:0,p:[[13.5,14,13.79,14.1,13.98,14.35,13.98,14.65,13.79,14.9,13.5,15,2.5,15,2.21,14.9,2.02,14.65,2.02,14.35,2.21,14.1,2.5,14],[13,3,9.43,8,13,13,3,13,6.57,8,3,3],[13.5,1,13.79,1.1,13.98,1.35,13.98,1.65,13.79,1.9,13.5,2,2.5,2,2.21,1.9,2.02,1.65,2.02,1.35,2.21,1.1,2.5,1]]},house:{e:0,p:[[7.32,1.14,7.56,.97,7.85,.88,8.15,.88,8.44,.97,8.68,1.14,15.08,7.14,15.22,7.39,15.2,7.68,15.02,7.91,14.74,8,13,8,13,15,10,15,10,12,9.97,11.65,9.88,11.32,9.73,11,9.53,10.71,9.29,10.47,9,10.27,8.68,10.12,8.35,10.03,8,10,7.65,10.03,7.32,10.12,7,10.27,6.71,10.47,6.47,10.71,6.27,11,6.12,11.32,6.03,11.65,6,12,6,15,3,15,3,8,1.26,8,.98,7.91,.8,7.68,.78,7.39,.92,7.14]]},jellyfish:{e:0,p:[[9,9.18,9.01,9.51,9.04,9.84,9.1,10.16,9.17,10.48,9.26,10.79,9.38,11.09,9.51,11.39,9.67,11.68,9.84,11.96,10.83,13.44,10.97,13.76,10.99,14.11,10.9,14.44,10.69,14.72,10.4,14.92,10.06,15,9.72,14.96,9.41,14.81,9.17,14.55,8.18,13.07,7.99,12.78,7.82,12.48,7.67,12.17,7.53,11.86,7.41,11.54,7.3,11.21,7.21,10.88,7.13,10.55,7.08,10.21,7.03,9.87,7.01,9.53,7,9.18,7,8,9,8],[6,9.88,6.02,10.23,6.06,10.57,6.14,10.91,6.25,11.24,6.4,11.55,6.49,11.89,6.47,12.23,6.34,12.55,6.1,12.8,5.79,12.96,5.44,13,5.1,12.92,4.81,12.73,4.61,12.45,4.47,12.15,4.34,11.84,4.24,11.52,4.15,11.2,4.09,10.87,4.04,10.55,4.01,10.21,4,9.88,4,8,6,8],[12,8.76,12.02,9.09,12.08,9.41,12.18,9.71,12.31,10,12.48,10.27,12.68,10.52,12.91,10.75,13.16,10.94,13.45,11.11,13.72,11.31,13.91,11.6,13.99,11.94,13.95,12.28,13.8,12.59,13.55,12.83,13.23,12.97,12.88,12.99,12.55,12.89,12.25,12.73,11.97,12.55,11.7,12.34,11.44,12.12,11.2,11.87,10.98,11.61,10.78,11.34,10.6,11.05,10.45,10.74,10.31,10.43,10.2,10.11,10.11,9.78,10.05,9.44,10.01,9.1,10,8.76,10,8,12,8],[8,1,8.34,1.01,8.67,1.04,9.01,1.08,9.34,1.15,9.66,1.24,9.98,1.34,10.3,1.46,10.61,1.6,10.91,1.75,11.2,1.92,11.48,2.11,11.74,2.31,12,2.53,12.25,2.76,12.48,3.01,12.7,3.26,12.9,3.53,13.08,3.81,13.26,4.1,13.41,4.4,13.55,4.71,13.67,5.03,13.77,5.35,13.85,5.67,13.92,6.01,13.91,6.32,13.79,6.59,13.59,6.81,13.32,6.95,13,7,3,7,2.68,6.95,2.41,6.81,2.21,6.59,2.09,6.32,2.08,6.01,2.15,5.67,2.23,5.35,2.33,5.03,2.45,4.71,2.59,4.4,2.74,4.1,2.92,3.81,3.1,3.53,3.3,3.26,3.52,3.01,3.75,2.76,4,2.53,4.26,2.31,4.52,2.11,4.8,1.92,5.09,1.75,5.39,1.6,5.7,1.46,6.02,1.34,6.34,1.24,6.66,1.15,6.99,1.08,7.33,1.04,7.66,1.01,8,1]]},joystick:{e:0,p:[[9,11,11,11,11,10,13,10,13,11,13.35,11.03,13.68,11.12,14,11.27,14.29,11.47,14.53,11.71,14.73,12,14.88,12.32,14.97,12.65,15,13,15,15,1,15,1,13,1.03,12.65,1.12,12.32,1.27,12,1.47,11.71,1.71,11.47,2,11.27,2.32,11.12,2.65,11.03,3,11,7,11,7,7.87,7.33,7.94,7.66,7.99,8,8,8.34,7.99,8.67,7.94,9,7.87],[8,1,8.35,1.02,8.69,1.08,9.03,1.18,9.35,1.32,9.65,1.49,9.93,1.7,10.18,1.94,10.41,2.21,10.6,2.5,10.75,2.81,10.87,3.14,10.95,3.48,10.99,3.83,10.99,4.17,10.95,4.52,10.87,4.86,10.75,5.19,10.6,5.5,10.41,5.79,10.18,6.06,9.93,6.3,9.65,6.51,9.35,6.68,9.03,6.82,8.69,6.92,8.35,6.98,8,7,7.65,6.98,7.31,6.92,6.97,6.82,6.65,6.68,6.35,6.51,6.07,6.3,5.82,6.06,5.59,5.79,5.4,5.5,5.25,5.19,5.13,4.86,5.05,4.52,5.01,4.17,5.01,3.83,5.05,3.48,5.13,3.14,5.25,2.81,5.4,2.5,5.59,2.21,5.82,1.94,6.07,1.7,6.35,1.49,6.65,1.32,6.97,1.18,7.31,1.08,7.65,1.02,8,1]]},key:{e:0,p:[[11,1,11.35,1.02,11.7,1.06,12.04,1.14,12.37,1.24,12.69,1.38,13,1.54,13.3,1.73,13.58,1.94,13.83,2.18,14.07,2.44,14.28,2.71,14.47,3.01,14.63,3.32,14.76,3.64,14.87,3.98,14.94,4.32,14.99,4.67,15,5.02,14.98,5.37,14.94,5.71,14.86,6.05,14.75,6.39,14.62,6.71,14.45,7.02,14.26,7.31,14.05,7.59,13.81,7.85,13.55,8.08,13.27,8.29,12.98,8.48,12.67,8.64,12.34,8.77,12.01,8.87,11.67,8.94,11.32,8.99,10.97,9,10.62,8.98,10.27,8.93,9.93,8.85,9.6,8.75,9.28,8.61,8.97,8.45,5.41,12,6.91,13.5,5.5,14.91,4,13.41,2.5,14.91,1.09,13.5,7.55,7.03,7.4,6.73,7.26,6.43,7.16,6.11,7.08,5.78,7.03,5.45,7,5.11,7.01,4.77,7.04,4.44,7.1,4.11,7.19,3.78,7.3,3.47,7.45,3.16,7.61,2.87,7.8,2.59,8.02,2.33,8.25,2.09,8.51,1.87,8.78,1.67,9.07,1.5,9.37,1.35,9.68,1.22,10,1.13,10.33,1.06,10.66,1.01,11,1],[11,3,10.65,3.03,10.32,3.12,10,3.27,9.71,3.47,9.47,3.71,9.27,4,9.12,4.32,9.03,4.65,9,5,9.03,5.35,9.12,5.68,9.27,6,9.47,6.29,9.71,6.53,10,6.73,10.32,6.88,10.65,6.97,11,7,11.35,6.97,11.68,6.88,12,6.73,12.29,6.53,12.53,6.29,12.73,6,12.88,5.68,12.97,5.35,13,5,12.97,4.65,12.88,4.32,12.73,4,12.53,3.71,12.29,3.47,12,3.27,11.68,3.12,11.35,3.03,11,3]]},knife:{e:0,p:[[7.3,10.7,4,14,3.73,14.21,3.42,14.35,3.09,14.41,2.75,14.39,2.42,14.29,2.13,14.11,1.89,13.87,1.71,13.58,1.61,13.25,1.59,12.91,1.65,12.58,1.79,12.27,2,12,5.3,8.7],[13.47,1.47,13.7,1.71,13.91,1.98,14.11,2.26,14.29,2.55,14.44,2.85,14.58,3.17,14.69,3.49,14.79,3.82,14.86,4.15,14.9,4.49,14.93,4.83,14.93,5.17,14.9,5.51,14.86,5.85,14.79,6.18,14.69,6.51,14.58,6.83,14.44,7.15,14.29,7.45,14.11,7.74,13.91,8.02,13.7,8.29,13.47,8.54,10.71,11.29,10.45,11.48,10.16,11.57,9.84,11.57,9.55,11.48,9.29,11.29,6,8,13,1]]},ladder:{e:0,p:[[4,3,12,3,12,1,14,1,14,15,12,15,12,13,4,13,4,15,2,15,2,1,4,1],[4,11,12,11,12,9,4,9],[4,5,4,7,12,7,12,5]]},leaf:{e:0,p:[[2.79,1.02,3.12,1.04,3.44,1.06,3.77,1.09,4.1,1.13,4.42,1.17,4.75,1.22,5.07,1.28,5.39,1.34,5.72,1.41,6.04,1.49,6.36,1.57,6.68,1.66,7,1.76,7.32,1.86,7.64,1.98,7.95,2.09,8.27,2.22,8.58,2.35,8.89,2.49,9.2,2.64,9.5,2.8,9.81,2.96,10.11,3.13,10.41,3.31,10.7,3.5,11,3.69,11.29,3.9,11.58,4.11,11.86,4.32,12.14,4.55,12.42,4.79,12.66,5.01,12.88,5.26,13.08,5.51,13.26,5.78,13.42,6.07,13.56,6.36,13.68,6.66,13.78,6.98,13.86,7.29,13.92,7.62,13.96,7.95,13.99,8.28,14,8.61,13.99,8.95,13.96,9.3,13.9,9.64,13.83,9.97,13.73,10.3,13.61,10.63,13.47,10.94,13.31,11.25,13.13,11.54,12.93,11.83,13.87,13.52,13.99,13.84,13.98,14.19,13.85,14.51,13.63,14.77,13.32,14.94,12.98,15,12.64,14.93,12.34,14.75,12.12,14.49,11.42,13.21,11.14,13.37,10.85,13.51,10.55,13.64,10.25,13.75,9.93,13.84,9.61,13.91,9.28,13.96,8.95,13.99,8.61,14,8.37,14,8.03,13.99,7.7,13.96,7.38,13.91,7.07,13.85,6.76,13.77,6.47,13.67,6.18,13.55,5.9,13.42,5.63,13.27,5.37,13.1,5.12,12.93,4.89,12.74,4.67,12.53,4.45,12.31,4.26,12.09,4.07,11.84,3.91,11.59,3.75,11.33,3.61,11.06,3.49,10.78,3.39,10.48,3.3,10.18,3.23,9.88,3.17,9.56,3.14,9.24,3.13,8.91,3.13,8.58,3.15,8.25,3.16,7.92,3.17,7.59,3.18,7.27,3.18,6.94,3.18,6.61,3.17,6.28,3.16,5.96,3.14,5.63,3.12,5.31,3.09,4.98,3.05,4.65,3,4.33,2.95,4,2.89,3.68,2.82,3.35,2.74,3.03,2.65,2.7,2.55,2.38,2.44,2.05,2.32,1.73,2.28,1.47,2.37,1.24,2.54,1.07,2.79,1.02],[4.7,2.54,4.39,2.51,4.12,2.67,4,2.95,4.07,3.26,4.3,3.46,4.59,3.59,4.87,3.74,5.16,3.9,5.43,4.07,5.71,4.26,5.98,4.46,6.25,4.67,6.51,4.89,6.77,5.12,7.03,5.36,7.28,5.61,7.52,5.87,7.76,6.13,8,6.4,8.22,6.67,8.45,6.95,8.66,7.24,8.9,7.56,9.12,7.88,9.34,8.21,9.54,8.53,9.74,8.85,9.92,9.17,10.09,9.48,10.25,9.78,10.4,10.08,10.54,10.37,10.66,10.65,10.77,10.91,10.87,11.17,10.95,11.41,11.02,11.64,11.2,11.88,11.48,11.97,11.77,11.89,11.96,11.66,11.98,11.36,11.91,11.12,11.82,10.87,11.72,10.61,11.61,10.34,11.49,10.06,11.36,9.77,11.21,9.47,11.06,9.17,10.89,8.86,10.72,8.54,10.53,8.23,10.34,7.91,10.13,7.59,9.92,7.27,9.69,6.95,9.46,6.64,9.26,6.37,9.05,6.11,8.84,5.85,8.62,5.59,8.39,5.34,8.16,5.09,7.93,4.84,7.68,4.61,7.43,4.37,7.18,4.15,6.92,3.93,6.66,3.72,6.39,3.52,6.12,3.33,5.84,3.15,5.56,2.98,5.28,2.82,4.99,2.67,4.7,2.54]]},lightbulb:{e:0,p:[[10,14,9.95,14.31,9.81,14.59,9.59,14.81,9.31,14.95,9,15,7,15,6.69,14.95,6.41,14.81,6.19,14.59,6.05,14.31,6,14,6,13,10,13],[8,1,8.35,1.01,8.7,1.05,9.04,1.11,9.38,1.19,9.71,1.3,10.04,1.43,10.35,1.59,10.65,1.76,10.94,1.96,11.22,2.17,11.48,2.41,11.72,2.66,11.95,2.93,12.15,3.21,12.34,3.51,12.5,3.82,12.64,4.14,12.76,4.47,12.85,4.8,12.93,5.15,12.97,5.49,13,5.84,13,6.19,12.97,6.54,12.92,6.89,12.85,7.23,12.75,7.56,12.63,7.89,12.48,8.21,12.32,8.52,12.13,8.82,11.92,9.1,11.7,9.36,11.45,9.61,11.19,9.85,10.95,10.06,10.73,10.29,10.53,10.54,10.35,10.8,10.2,11.08,10.09,11.37,10.02,11.68,10,11.99,10,12,9.99,12,6.01,12,6,12,6,11.99,5.98,11.68,5.91,11.37,5.8,11.08,5.65,10.8,5.47,10.54,5.27,10.29,5.05,10.06,4.81,9.85,4.55,9.61,4.3,9.36,4.08,9.1,3.87,8.82,3.68,8.52,3.52,8.21,3.37,7.89,3.25,7.56,3.15,7.23,3.08,6.89,3.03,6.54,3,6.19,3,5.84,3.03,5.49,3.07,5.15,3.15,4.8,3.24,4.47,3.36,4.14,3.5,3.82,3.66,3.51,3.85,3.21,4.05,2.93,4.28,2.66,4.52,2.41,4.78,2.17,5.06,1.96,5.35,1.76,5.65,1.59,5.96,1.43,6.29,1.3,6.62,1.19,6.96,1.11,7.3,1.05,7.65,1.01,8,1],[8,8,7.69,8.05,7.41,8.19,7.19,8.41,7.05,8.69,7,9,7,11,9,11,9,9,8.95,8.69,8.81,8.41,8.59,8.19,8.31,8.05,8,8]]},lightning_bolt:{e:0,p:[[9,7,11.9,7,12.17,7.08,12.35,7.29,12.39,7.57,12.27,7.83,6,15,7,9,4.1,9,3.83,8.92,3.65,8.71,3.61,8.43,3.73,8.17,10,1]]},locate:{e:1,p:[[8,6,8.35,6.03,8.68,6.12,9,6.27,9.29,6.47,9.53,6.71,9.73,7,9.88,7.32,9.97,7.65,10,8,9.97,8.35,9.88,8.68,9.73,9,9.53,9.29,9.29,9.53,9,9.73,8.68,9.88,8.35,9.97,8,10,7.65,9.97,7.32,9.88,7,9.73,6.71,9.53,6.47,9.29,6.27,9,6.12,8.68,6.03,8.35,6,8,6.03,7.65,6.12,7.32,6.27,7,6.47,6.71,6.71,6.47,7,6.27,7.32,6.12,7.65,6.03,8,6],[8,0,8.31,.05,8.59,.19,8.81,.41,8.95,.69,9,1,9,2.08,9.33,2.15,9.66,2.23,9.98,2.34,10.29,2.46,10.6,2.59,10.9,2.75,11.19,2.92,11.47,3.11,11.74,3.31,12,3.52,12.24,3.76,12.47,4,12.69,4.26,12.89,4.53,13.08,4.81,13.25,5.1,13.4,5.4,13.54,5.7,13.66,6.02,13.76,6.34,13.85,6.66,13.91,7,15,6.99,15.35,7.06,15.65,7.23,15.87,7.49,15.99,7.82,15.99,8.17,15.87,8.49,15.65,8.76,15.35,8.93,15,8.99,13.92,8.99,13.85,9.33,13.77,9.65,13.66,9.97,13.55,10.29,13.41,10.6,13.25,10.9,13.08,11.19,12.9,11.47,12.69,11.74,12.48,11.99,12.24,12.24,12,12.47,11.74,12.69,11.47,12.89,11.19,13.08,10.9,13.25,10.6,13.41,10.29,13.54,9.98,13.66,9.66,13.77,9.33,13.85,9,13.92,9,15,8.94,15.34,8.77,15.64,8.5,15.87,8.17,15.98,7.83,15.98,7.5,15.87,7.23,15.64,7.06,15.34,7,15,7,13.92,6.67,13.85,6.34,13.77,6.02,13.66,5.71,13.54,5.4,13.41,5.1,13.25,4.81,13.08,4.53,12.89,4.26,12.69,4,12.47,3.76,12.24,3.52,11.99,3.31,11.74,3.1,11.47,2.92,11.19,2.75,10.9,2.59,10.6,2.45,10.29,2.34,9.97,2.23,9.65,2.15,9.33,2.08,8.99,1,8.99,.66,8.93,.36,8.76,.14,8.49,.02,8.17,.02,7.82,.14,7.49,.36,7.23,.66,7.06,1,6.99,2.09,6.99,2.15,6.66,2.24,6.34,2.34,6.02,2.46,5.7,2.6,5.4,2.75,5.1,2.92,4.81,3.11,4.53,3.31,4.26,3.53,4,3.76,3.76,4,3.52,4.26,3.31,4.53,3.11,4.81,2.92,5.1,2.75,5.4,2.59,5.71,2.46,6.02,2.34,6.34,2.23,6.67,2.15,7,2.08,7,1,7.05,.69,7.19,.41,7.41,.19,7.69,.05,8,0],[8,4,7.66,4.01,7.31,4.06,6.98,4.13,6.65,4.24,6.33,4.37,6.02,4.52,5.73,4.71,5.45,4.92,5.2,5.15,4.96,5.4,4.75,5.67,4.56,5.96,4.4,6.26,4.26,6.58,4.15,6.91,4.07,7.24,4.02,7.58,4,7.93,4,7.96,4,8,4,8.03,4,8.07,4.02,8.41,4.07,8.76,4.15,9.09,4.26,9.42,4.4,9.74,4.57,10.05,4.76,10.34,4.97,10.61,5.21,10.87,5.47,11.1,5.75,11.31,6.04,11.49,6.35,11.65,6.68,11.78,7.01,11.88,7.35,11.95,7.7,11.99,8.04,12,8.39,11.98,8.74,11.93,9.07,11.85,9.4,11.75,9.72,11.61,10.03,11.45,10.32,11.26,10.6,11.04,10.85,10.81,11.08,10.55,11.29,10.27,11.48,9.97,11.64,9.67,11.77,9.34,11.87,9.01,11.94,8.67,11.99,8.33,12,7.98,11.98,7.63,11.94,7.29,11.86,6.95,11.75,6.62,11.62,6.3,11.46,5.99,11.27,5.69,11.06,5.42,10.82,5.16,10.56,4.93,10.29,4.72,9.99,4.53,9.69,4.37,9.36,4.24,9.03,4.14,8.69,4.06,8.35,4.02,8,4]]},lock:{e:0,p:[[8,1,8.35,1.02,8.69,1.06,9.04,1.14,9.37,1.24,9.69,1.37,10,1.54,10.29,1.72,10.57,1.94,10.83,2.17,11.06,2.43,11.28,2.71,11.46,3,11.63,3.31,11.76,3.63,11.86,3.96,11.94,4.31,11.98,4.65,12,5,12,7,12.2,7.01,12.52,7.07,12.83,7.18,13.12,7.34,13.37,7.54,13.59,7.79,13.77,8.06,13.89,8.36,13.97,8.68,14,9,14,13,13.97,13.35,13.88,13.68,13.73,14,13.53,14.29,13.29,14.53,13,14.73,12.68,14.88,12.35,14.97,12,15,4,15,3.65,14.97,3.32,14.88,3,14.73,2.71,14.53,2.47,14.29,2.27,14,2.12,13.68,2.03,13.35,2,13,2,9,2.03,8.65,2.12,8.32,2.27,8,2.47,7.71,2.71,7.47,3,7.27,3.32,7.12,3.65,7.03,4,7,4,5,4.02,4.65,4.06,4.31,4.14,3.96,4.24,3.63,4.37,3.31,4.54,3,4.72,2.71,4.94,2.43,5.17,2.17,5.43,1.94,5.71,1.72,6,1.54,6.31,1.37,6.63,1.24,6.96,1.14,7.31,1.06,7.65,1.02,8,1],[8,9,7.69,9.05,7.41,9.19,7.19,9.41,7.05,9.69,7,10,7,12,7.06,12.34,7.23,12.64,7.5,12.87,7.83,12.98,8.17,12.98,8.5,12.87,8.77,12.64,8.94,12.34,9,12,9,10,8.95,9.69,8.81,9.41,8.59,9.19,8.31,9.05,8,9],[8,3,7.65,3.03,7.32,3.12,7,3.27,6.71,3.47,6.47,3.71,6.27,4,6.12,4.32,6.03,4.65,6,5,6,7,10,7,10,5,9.97,4.65,9.88,4.32,9.73,4,9.53,3.71,9.29,3.47,9,3.27,8.68,3.12,8.35,3.03,8,3]]},magic_wand:{e:0,p:[[11.65,6.35,3,15,1,13,9.65,4.35],[13.27,10.31,15,11,13.27,11.69,12.5,14,11.73,11.69,10,11,11.73,10.31,12.5,8],[4,5,5,5,5,6,4,6,4,7,3,7,3,6,2,6,2,5,3,5,3,4,4,4],[15,3,12.35,5.65,10.35,3.65,13,1],[7,2,8,2,8,3,7,3,7,4,6,4,6,3,5,3,5,2,6,2,6,1,7,1]]},magnet:{e:0,p:[[14,9,13.99,9.35,13.96,9.7,13.91,10.04,13.84,10.38,13.75,10.72,13.64,11.05,13.51,11.38,13.36,11.69,13.2,12,13.01,12.3,12.81,12.58,12.6,12.86,12.36,13.12,12.12,13.36,11.86,13.6,11.58,13.81,11.3,14.01,11,14.2,10.69,14.36,10.38,14.51,10.05,14.64,9.72,14.75,9.38,14.84,9.04,14.91,8.7,14.96,8.35,14.99,8,15,7.65,14.99,7.3,14.96,6.96,14.91,6.62,14.84,6.28,14.75,5.95,14.64,5.62,14.51,5.31,14.36,5,14.2,4.7,14.01,4.42,13.81,4.14,13.6,3.88,13.36,3.64,13.12,3.4,12.86,3.19,12.58,2.99,12.3,2.8,12,2.64,11.69,2.49,11.38,2.36,11.05,2.25,10.72,2.16,10.38,2.09,10.04,2.04,9.7,2.01,9.35,2,9,2,5,6,5,6,9,6.03,9.35,6.12,9.68,6.27,10,6.47,10.29,6.71,10.53,7,10.73,7.32,10.88,7.65,10.97,8,11,8.35,10.97,8.68,10.88,9,10.73,9.29,10.53,9.53,10.29,9.73,10,9.88,9.68,9.97,9.35,10,9,10,5,14,5],[5,1,5.31,1.05,5.59,1.19,5.81,1.41,5.95,1.69,6,2,6,4,2,4,2,2,2.05,1.69,2.19,1.41,2.41,1.19,2.69,1.05,3,1],[13,1,13.31,1.05,13.59,1.19,13.81,1.41,13.95,1.69,14,2,14,4,10,4,10,2,10.05,1.69,10.19,1.41,10.41,1.19,10.69,1.05,11,1]]},meat:{e:0,p:[[5.04,9.46,5.2,9.72,5.38,9.97,5.58,10.2,5.8,10.42,6.03,10.62,6.28,10.8,6.54,10.96,5,12.5,5,14,4.94,14.34,4.77,14.64,4.5,14.87,4.17,14.98,3.83,14.98,3.5,14.87,3.23,14.64,3.06,14.34,3,14,3,13,2,13,1.66,12.94,1.36,12.77,1.13,12.5,1.02,12.17,1.02,11.83,1.13,11.5,1.36,11.23,1.66,11.06,2,11,3.5,11],[8.61,.87,8.8,.84,9,.82,9.23,.81,9.48,.8,9.74,.81,10.01,.83,10.3,.86,10.6,.91,10.91,.98,11.22,1.08,11.54,1.19,11.87,1.33,12.19,1.5,12.52,1.7,12.85,1.93,13.18,2.2,13.5,2.5,13.8,2.82,14.07,3.15,14.3,3.48,14.5,3.8,14.67,4.13,14.81,4.46,14.92,4.78,15.02,5.09,15.09,5.4,15.14,5.7,15.17,5.99,15.19,6.26,15.2,6.52,15.19,6.77,15.18,6.99,15.16,7.2,15.13,7.39,15.05,7.68,14.92,7.94,14.73,8.17,14.5,8.38,13.62,9.04,13.34,9.24,13.05,9.42,12.76,9.59,12.45,9.75,12.14,9.89,11.83,10.02,11.5,10.14,11.18,10.24,10.85,10.32,10.51,10.39,10.17,10.44,9.83,10.47,9.49,10.5,9.15,10.5,8.81,10.49,8.47,10.46,8.13,10.42,7.79,10.36,7.48,10.28,7.18,10.16,6.9,10.01,6.63,9.82,6.39,9.61,6.18,9.37,5.99,9.1,5.84,8.82,5.72,8.52,5.64,8.21,5.58,7.87,5.54,7.53,5.51,7.19,5.5,6.85,5.5,6.51,5.53,6.17,5.56,5.83,5.61,5.49,5.68,5.15,5.76,4.82,5.86,4.5,5.98,4.17,6.11,3.86,6.25,3.55,6.41,3.24,6.58,2.95,6.76,2.66,6.96,2.38,7.63,1.5,7.82,1.27,8.06,1.08,8.32,.95,8.61,.87],[12.83,3.41,12.53,3.14,12.22,2.92,11.92,2.74,11.62,2.62,11.34,2.55,11.09,2.54,10.88,2.59,10.71,2.71,10.59,2.88,10.54,3.09,10.55,3.34,10.62,3.62,10.74,3.92,10.92,4.22,11.14,4.53,11.41,4.83,11.71,5.1,12.02,5.32,12.32,5.5,12.62,5.62,12.9,5.69,13.15,5.7,13.36,5.65,13.54,5.54,13.65,5.36,13.7,5.15,13.69,4.9,13.62,4.62,13.5,4.33,13.32,4.02,13.1,3.71,12.83,3.41]]},medal:{e:0,p:[[8,7,8.35,7.02,8.69,7.06,9.04,7.14,9.37,7.24,9.69,7.37,10,7.54,10.29,7.72,10.57,7.94,10.83,8.17,11.06,8.43,11.28,8.71,11.46,9,11.63,9.31,11.76,9.63,11.86,9.96,11.94,10.31,11.98,10.65,12,11,11.98,11.35,11.94,11.69,11.86,12.04,11.76,12.37,11.63,12.69,11.46,13,11.28,13.29,11.06,13.57,10.83,13.83,10.57,14.06,10.29,14.28,10,14.46,9.69,14.63,9.37,14.76,9.04,14.86,8.69,14.94,8.35,14.98,8,15,7.65,14.98,7.31,14.94,6.96,14.86,6.63,14.76,6.31,14.63,6,14.46,5.71,14.28,5.43,14.06,5.17,13.83,4.94,13.57,4.72,13.29,4.54,13,4.37,12.69,4.24,12.37,4.14,12.04,4.06,11.69,4.02,11.35,4,11,4.02,10.65,4.06,10.31,4.14,9.96,4.24,9.63,4.37,9.31,4.54,9,4.72,8.71,4.94,8.43,5.17,8.17,5.43,7.94,5.71,7.72,6,7.54,6.31,7.37,6.63,7.24,6.96,7.14,7.31,7.06,7.65,7.02,8,7],[14,3,10.39,6.61,10.1,6.46,9.79,6.33,9.48,6.22,9.16,6.13,8.84,6.07,8.51,6.02,8.18,6,7.85,6,7.52,6.02,7.19,6.06,6.87,6.13,12,1],[7.29,4.29,5.29,6.29,2,3,4,1],[8.59,3,7.41,3,5.41,1,10.59,1]]},megaphone:{e:0,p:[[5,13,4.94,13.34,4.77,13.64,4.5,13.87,4.17,13.98,3.83,13.98,3.5,13.87,3.23,13.64,3.06,13.34,3,13,3,11,2.65,10.97,2.32,10.88,2,10.73,1.71,10.53,1.47,10.29,1.27,10,1.12,9.68,1.03,9.35,1,9,1,7,1.03,6.65,1.12,6.32,1.27,6,1.47,5.71,1.71,5.47,2,5.27,2.32,5.12,2.65,5.03,3,5,5,5],[11.28,2.36,11.61,2.32,11.89,2.5,12,2.81,12,13.19,11.89,13.5,11.61,13.68,11.28,13.64,6,11,6,5],[14.45,6.72,14.67,6.88,14.85,7.09,14.96,7.34,15,7.62,15,8.38,14.96,8.66,14.85,8.91,14.67,9.12,14.45,9.28,13,10,13,6]]},microphone:{e:0,p:[[13,5,13.31,5.05,13.59,5.19,13.81,5.41,13.95,5.69,14,6,13.99,6.34,13.96,6.67,13.91,7.01,13.85,7.34,13.76,7.66,13.66,7.98,13.54,8.3,13.4,8.61,13.25,8.9,13.08,9.19,12.89,9.47,12.69,9.74,12.47,10,12.24,10.25,11.99,10.48,11.74,10.69,11.47,10.9,11.19,11.08,10.9,11.25,10.6,11.41,10.29,11.54,9.97,11.66,9.65,11.77,9.33,11.85,9,11.92,9,11.96,9,12,9,13,10,13,10.34,13.06,10.64,13.23,10.87,13.5,10.98,13.83,10.98,14.17,10.87,14.5,10.64,14.77,10.34,14.94,10,15,6,15,5.66,14.94,5.36,14.77,5.13,14.5,5.02,14.17,5.02,13.83,5.13,13.5,5.36,13.23,5.66,13.06,6,13,7,13,7,12,7,11.96,7,11.92,6.67,11.85,6.35,11.77,6.03,11.66,5.71,11.54,5.4,11.41,5.1,11.25,4.81,11.08,4.53,10.9,4.26,10.69,4.01,10.48,3.76,10.25,3.53,10,3.31,9.74,3.11,9.47,2.92,9.19,2.75,8.9,2.6,8.61,2.46,8.3,2.34,7.98,2.24,7.66,2.15,7.34,2.09,7.01,2.04,6.67,2.01,6.34,2,6,2.06,5.66,2.23,5.36,2.5,5.13,2.83,5.02,3.17,5.02,3.5,5.13,3.77,5.36,3.94,5.66,4,6,4.02,6.35,4.06,6.69,4.14,7.04,4.24,7.37,4.37,7.69,4.54,8,4.72,8.29,4.94,8.57,5.17,8.83,5.43,9.06,5.71,9.28,6,9.46,6.31,9.63,6.63,9.76,6.96,9.86,7.31,9.94,7.65,9.98,8,10,8.35,9.98,8.69,9.94,9.04,9.86,9.37,9.76,9.69,9.63,10,9.46,10.29,9.28,10.57,9.06,10.83,8.83,11.06,8.57,11.28,8.29,11.46,8,11.63,7.69,11.76,7.37,11.86,7.04,11.94,6.69,11.98,6.35,12,6,12.05,5.69,12.19,5.41,12.41,5.19,12.69,5.05,13,5],[8,1,8.34,1.02,8.67,1.08,8.99,1.17,9.3,1.3,9.6,1.46,9.87,1.65,10.12,1.88,10.35,2.13,10.54,2.4,10.7,2.7,10.83,3.01,10.92,3.33,10.98,3.66,11,4,11,6,10.98,6.35,10.92,6.69,10.82,7.03,10.68,7.35,10.51,7.65,10.3,7.93,10.06,8.18,9.79,8.41,9.5,8.6,9.19,8.75,8.86,8.87,8.52,8.95,8.17,8.99,7.83,8.99,7.48,8.95,7.14,8.87,6.81,8.75,6.5,8.6,6.21,8.41,5.94,8.18,5.7,7.93,5.49,7.65,5.32,7.35,5.18,7.03,5.08,6.69,5.02,6.35,5,6,5,4,5.02,3.66,5.08,3.33,5.17,3.01,5.3,2.7,5.46,2.4,5.65,2.13,5.88,1.88,6.13,1.65,6.4,1.46,6.7,1.3,7.01,1.17,7.33,1.08,7.66,1.02,8,1]]},missile:{e:0,p:[[13.97,8.97,14.19,9.22,14.39,9.5,14.56,9.8,14.71,10.11,14.82,10.44,14.9,10.77,14.95,11.11,14.96,11.45,14.94,11.8,14.89,12.14,14.8,12.47,14.69,12.79,14.54,13.1,14.36,13.39,14.16,13.67,13.92,13.92,13.67,14.16,13.39,14.36,13.1,14.54,12.79,14.69,12.47,14.8,12.14,14.89,11.8,14.94,11.45,14.96,11.11,14.95,10.77,14.9,10.44,14.82,10.11,14.71,9.8,14.56,9.5,14.39,9.22,14.19,8.97,13.97,8.85,13.85,13.85,8.85],[7,3,7,5.35,7.31,5.22,7.63,5.12,7.96,5.05,8.29,5.01,8.63,5,8.96,5.03,9.29,5.08,9.62,5.17,9.93,5.29,10.23,5.43,10.52,5.61,10.79,5.81,11.04,6.04,13.15,8.15,8.15,13.15,6.04,11.04,5.81,10.79,5.61,10.52,5.43,10.23,5.29,9.93,5.17,9.62,5.08,9.29,5.03,8.96,5,8.63,5.01,8.29,5.05,7.96,5.12,7.63,5.22,7.31,5.35,7,3,7,0,4,4,4,4,0]]},moon:{e:0,p:[[9.57,1.18,9.91,1.27,10.24,1.37,10.56,1.49,10.88,1.62,11.2,1.77,11.5,1.94,11.8,2.12,12.08,2.31,12.36,2.52,12.63,2.75,12.88,2.98,13.12,3.23,13.35,3.49,13.57,3.76,13.77,4.04,13.96,4.33,14.14,4.63,14.3,4.94,14.44,5.25,14.57,5.58,14.68,5.9,14.78,6.24,14.86,6.57,14.92,6.92,14.96,7.26,14.99,7.6,15,7.95,15,8.3,14.97,8.64,14.93,8.99,14.88,9.33,14.8,9.67,14.71,10,14.6,10.33,14.48,10.66,14.34,10.97,14.19,11.28,14.02,11.59,13.83,11.88,13.63,12.16,13.42,12.44,13.19,12.7,12.95,12.95,12.7,13.19,12.44,13.42,12.17,13.63,11.88,13.83,11.59,14.01,11.29,14.18,10.98,14.34,10.66,14.48,10.33,14.6,10,14.71,9.67,14.8,9.33,14.87,8.99,14.93,8.65,14.97,8.3,15,7.95,15,7.61,14.99,7.26,14.96,6.92,14.92,6.58,14.86,6.24,14.78,5.9,14.68,5.58,14.57,5.25,14.44,4.94,14.3,4.63,14.14,4.33,13.96,4.04,13.77,3.76,13.57,3.49,13.35,3.23,13.12,2.98,12.88,2.75,12.63,2.52,12.36,2.32,12.08,2.12,11.8,1.94,11.5,1.77,11.2,1.62,10.88,1.49,10.56,1.37,10.24,1.27,9.91,1.18,9.57,1.4,9.85,1.63,10.11,1.87,10.36,2.14,10.59,2.41,10.81,2.69,11.01,2.99,11.2,3.3,11.36,3.62,11.51,3.94,11.64,4.27,11.75,4.61,11.84,4.95,11.92,5.3,11.97,5.65,12,6,12.01,6.35,12,6.7,11.97,7.04,11.92,7.39,11.85,7.72,11.76,8.06,11.65,8.38,11.52,8.7,11.37,9.01,11.21,9.3,11.02,9.59,10.82,9.87,10.61,10.13,10.37,10.37,10.13,10.61,9.87,10.82,9.59,11.02,9.3,11.21,9.01,11.37,8.7,11.52,8.38,11.65,8.06,11.76,7.72,11.85,7.39,11.92,7.04,11.97,6.7,12,6.35,12.01,6,12,5.65,11.97,5.3,11.92,4.95,11.84,4.61,11.75,4.27,11.64,3.94,11.51,3.62,11.36,3.3,11.2,2.99,11.01,2.69,10.81,2.41,10.59,2.14,10.36,1.87,10.11,1.63,9.85,1.4,9.57,1.18]]},mountains:{e:0,p:[[7.55,3.45,7.73,3.24,8,3.16,8.27,3.24,8.45,3.45,11.89,10.68,13.03,7.71,13.22,7.48,13.5,7.39,13.78,7.48,13.97,7.71,16,13,0,13,3.04,5.62,3.22,5.4,3.5,5.31,3.78,5.4,3.96,5.62,5.15,8.5]]},no_symbol:{e:0,p:[[8,1,8.35,1.01,8.7,1.03,9.04,1.08,9.39,1.14,9.73,1.22,10.06,1.31,10.39,1.42,10.72,1.55,11.04,1.69,11.35,1.85,11.65,2.03,11.94,2.22,12.23,2.42,12.5,2.64,12.76,2.87,13.01,3.11,13.25,3.37,13.47,3.64,13.68,3.91,13.88,4.2,14.06,4.5,14.23,4.81,14.38,5.12,14.52,5.44,14.64,5.77,14.74,6.1,14.82,6.44,14.89,6.78,14.95,7.13,14.98,7.48,15,7.83,15,8.17,14.98,8.52,14.95,8.87,14.89,9.22,14.82,9.56,14.74,9.9,14.64,10.23,14.52,10.56,14.38,10.88,14.23,11.19,14.06,11.5,13.88,11.8,13.68,12.09,13.47,12.36,13.25,12.63,13.01,12.89,12.76,13.13,12.5,13.36,12.23,13.58,11.94,13.78,11.65,13.97,11.35,14.15,11.04,14.31,10.72,14.45,10.39,14.58,10.06,14.69,9.73,14.78,9.39,14.86,9.04,14.92,8.7,14.97,8.35,14.99,8,15,7.65,14.99,7.3,14.97,6.96,14.92,6.61,14.86,6.27,14.78,5.94,14.69,5.61,14.58,5.28,14.45,4.96,14.31,4.65,14.15,4.35,13.97,4.06,13.78,3.77,13.58,3.5,13.36,3.24,13.13,2.99,12.89,2.75,12.63,2.53,12.36,2.32,12.09,2.12,11.8,1.94,11.5,1.77,11.19,1.62,10.88,1.48,10.56,1.36,10.23,1.26,9.9,1.18,9.56,1.11,9.22,1.05,8.87,1.02,8.52,1,8.17,1,7.83,1.02,7.48,1.05,7.13,1.11,6.78,1.18,6.44,1.26,6.1,1.36,5.77,1.48,5.44,1.62,5.12,1.77,4.81,1.94,4.5,2.12,4.2,2.32,3.91,2.53,3.64,2.75,3.37,2.99,3.11,3.24,2.87,3.5,2.64,3.77,2.42,4.06,2.22,4.35,2.03,4.65,1.85,4.96,1.69,5.28,1.55,5.61,1.42,5.94,1.31,6.27,1.22,6.61,1.14,6.96,1.08,7.3,1.03,7.65,1.01,8,1],[3.83,5.24,3.65,5.53,3.49,5.84,3.35,6.15,3.24,6.47,3.14,6.8,3.07,7.14,3.03,7.48,3,7.82,3,8.16,3.02,8.5,3.07,8.84,3.14,9.18,3.23,9.51,3.34,9.83,3.48,10.14,3.64,10.45,3.82,10.74,4.01,11.02,4.23,11.29,4.46,11.54,4.71,11.77,4.98,11.99,5.26,12.18,5.55,12.36,5.85,12.52,6.17,12.65,6.49,12.77,6.82,12.86,7.16,12.93,7.5,12.98,7.84,13,8.18,13,8.52,12.97,8.86,12.93,9.2,12.86,9.53,12.76,9.85,12.65,10.16,12.51,10.47,12.35,10.76,12.17],[8,3,7.66,3.01,7.33,3.04,7.01,3.1,6.69,3.17,6.38,3.27,6.08,3.38,5.79,3.51,5.51,3.66,5.24,3.83,12.17,10.76,12.35,10.46,12.51,10.15,12.65,9.83,12.77,9.51,12.86,9.17,12.93,8.83,12.98,8.49,13,8.14,13,7.79,12.97,7.45,12.92,7.1,12.84,6.76,12.75,6.43,12.63,6.1,12.48,5.79,12.32,5.48,12.13,5.19,11.93,4.91,11.7,4.64,11.46,4.39,11.2,4.16,10.93,3.95,10.64,3.75,10.34,3.58,10.03,3.43,9.7,3.3,9.37,3.19,9.04,3.11,8.69,3.05,8.35,3.01,8,3]]},note:{e:0,p:[[11.88,1.51,12.19,1.51,12.49,1.61,12.75,1.81,12.93,2.07,13.02,2.37,13,2.69,12.89,2.99,12.7,3.24,12.43,3.41,12.12,3.49,9,3.88,9,12,8.98,12.34,8.92,12.68,8.82,13.01,8.69,13.33,8.52,13.63,8.32,13.91,8.08,14.16,7.82,14.39,7.54,14.58,7.23,14.74,6.91,14.86,6.58,14.95,6.24,14.99,5.89,15,5.55,14.97,5.21,14.9,4.89,14.79,4.57,14.64,4.28,14.46,4.01,14.25,3.77,14,3.55,13.74,3.37,13.44,3.22,13.13,3.11,12.81,3.04,12.47,3,12.13,3.01,11.78,3.05,11.44,3.14,11.11,3.26,10.79,3.42,10.48,3.61,10.19,3.83,9.93,4.08,9.7,4.36,9.49,4.66,9.32,4.97,9.18,5.3,9.08,5.64,9.02,5.99,9,6.33,9.02,6.67,9.08,7,9.17,7,3,7.04,2.71,7.16,2.45,7.35,2.24,7.6,2.08,7.88,2.01]]},note_double:{e:0,p:[[13.88,1.01,14.21,1.02,14.53,1.15,14.78,1.37,14.94,1.67,15,2,15,11,15,11.15,14.96,11.5,14.88,11.84,14.76,12.17,14.61,12.48,14.42,12.78,14.2,13.04,13.95,13.29,13.67,13.5,13.37,13.67,13.05,13.81,12.72,13.92,12.37,13.98,12.02,14,11.68,13.98,11.33,13.93,11,13.83,10.68,13.69,10.37,13.52,10.09,13.32,9.83,13.08,9.61,12.81,9.41,12.52,9.26,12.21,9.13,11.89,9.05,11.55,9.01,11.2,9,10.85,9.04,10.51,9.12,10.17,9.23,9.84,9.39,9.53,9.58,9.23,9.8,8.96,10.05,8.72,10.33,8.51,10.63,8.33,10.95,8.19,11.28,8.09,11.62,8.03,11.97,8,12.32,8.02,12.66,8.08,13,8.17,13,3.13,7,3.88,7,12,6.98,12.34,6.92,12.68,6.82,13.01,6.69,13.33,6.52,13.63,6.32,13.91,6.08,14.16,5.82,14.39,5.54,14.58,5.23,14.74,4.91,14.86,4.58,14.95,4.24,14.99,3.89,15,3.55,14.97,3.21,14.9,2.89,14.79,2.57,14.64,2.28,14.46,2.01,14.25,1.77,14,1.55,13.74,1.37,13.44,1.22,13.13,1.11,12.81,1.04,12.47,1,12.13,1.01,11.78,1.05,11.44,1.14,11.11,1.26,10.79,1.42,10.48,1.61,10.19,1.83,9.93,2.08,9.7,2.36,9.49,2.66,9.32,2.97,9.18,3.3,9.08,3.64,9.02,3.99,9,4.33,9.02,4.67,9.08,5,9.17,5,3,5.04,2.71,5.16,2.45,5.35,2.24,5.6,2.08,5.88,2.01]]},octagon:{e:0,p:[[10.16,1,10.47,1.03,10.78,1.1,11.08,1.23,11.35,1.39,11.59,1.6,14.43,4.52,14.63,4.76,14.79,5.02,14.91,5.31,14.98,5.61,15,5.91,15,10.17,14.98,10.48,14.9,10.79,14.78,11.08,14.62,11.35,14.41,11.59,11.59,14.41,11.35,14.62,11.08,14.78,10.79,14.9,10.48,14.98,10.17,15,5.83,15,5.52,14.98,5.21,14.9,4.92,14.78,4.65,14.62,4.41,14.41,1.59,11.59,1.38,11.35,1.22,11.08,1.1,10.79,1.02,10.48,1,10.17,1,5.91,1.02,5.61,1.09,5.31,1.21,5.02,1.37,4.76,1.57,4.52,4.41,1.6,4.65,1.39,4.92,1.23,5.22,1.1,5.53,1.03,5.84,1]]},palette:{e:0,p:[[4.5,1.94,4.8,1.77,5.11,1.62,5.43,1.49,5.75,1.37,6.08,1.27,6.41,1.18,6.75,1.11,7.09,1.06,7.43,1.02,7.77,1,8.11,1,8.46,1.02,8.8,1.05,9.14,1.09,9.48,1.16,9.81,1.24,10.14,1.34,10.47,1.45,10.78,1.58,11.1,1.72,11.4,1.88,11.7,2.06,11.98,2.24,12.26,2.45,12.53,2.66,12.79,2.89,13.03,3.13,13.26,3.39,13.48,3.65,13.69,3.92,13.88,4.21,14.06,4.5,14.23,4.8,14.38,5.11,14.51,5.43,14.63,5.75,14.73,6.08,14.82,6.41,14.89,6.75,14.94,7.09,14.98,7.47,15,7.84,15,8.18,14.97,8.51,14.93,8.81,14.87,9.09,14.78,9.36,14.68,9.6,14.57,9.82,14.44,10.03,14.29,10.22,14.13,10.39,13.95,10.54,13.76,10.67,13.56,10.79,13.34,10.89,13.12,10.98,12.89,11.05,12.64,11.1,12.39,11.13,12.13,11.16,11.86,11.16,11.59,11.16,11.31,11.14,11.03,11.1,10.74,11.05,10.45,10.99,10.16,10.92,9.86,10.83,9.57,10.73,9.29,10.67,9.02,10.67,8.75,10.73,8.51,10.85,8.31,11.01,8.14,11.21,8.04,11.46,8,11.73,8,14,7.95,14.32,7.81,14.59,7.59,14.79,7.32,14.91,7,14.93,6.67,14.87,6.34,14.8,6.01,14.71,5.68,14.61,5.37,14.48,5.05,14.35,4.75,14.2,4.45,14.03,4.16,13.85,3.88,13.66,3.61,13.45,3.35,13.23,3.1,13,2.87,12.76,2.64,12.5,2.43,12.24,2.23,11.96,2.04,11.68,1.87,11.39,1.72,11.08,1.57,10.77,1.45,10.46,1.33,10.14,1.24,9.81,1.16,9.48,1.09,9.15,1.05,8.81,1.02,8.47,1,8.14,1,7.8,1.02,7.46,1.06,7.12,1.11,6.78,1.17,6.45,1.26,6.12,1.35,5.8,1.47,5.48,1.6,5.17,1.74,4.86,1.9,4.56,2.08,4.27,2.27,3.99,2.47,3.71,2.68,3.45,2.91,3.2,3.15,2.96,3.4,2.73,3.66,2.51,3.93,2.31,4.21,2.11,4.5,1.94],[4,7,3.66,7.06,3.36,7.23,3.13,7.5,3.02,7.83,3.02,8.17,3.13,8.5,3.36,8.77,3.66,8.94,4,9,4.34,8.94,4.64,8.77,4.87,8.5,4.98,8.17,4.98,7.83,4.87,7.5,4.64,7.23,4.34,7.06,4,7],[5,4,4.66,4.06,4.36,4.23,4.13,4.5,4.02,4.83,4.02,5.17,4.13,5.5,4.36,5.77,4.66,5.94,5,6,5.34,5.94,5.64,5.77,5.87,5.5,5.98,5.17,5.98,4.83,5.87,4.5,5.64,4.23,5.34,4.06,5,4],[11,4,10.66,4.06,10.36,4.23,10.13,4.5,10.02,4.83,10.02,5.17,10.13,5.5,10.36,5.77,10.66,5.94,11,6,11.34,5.94,11.64,5.77,11.87,5.5,11.98,5.17,11.98,4.83,11.87,4.5,11.64,4.23,11.34,4.06,11,4],[8,3,7.66,3.06,7.36,3.23,7.13,3.5,7.02,3.83,7.02,4.17,7.13,4.5,7.36,4.77,7.66,4.94,8,5,8.34,4.94,8.64,4.77,8.87,4.5,8.98,4.17,8.98,3.83,8.87,3.5,8.64,3.23,8.34,3.06,8,3]]},paw_print:{e:0,p:[[9.42,11.69,9.71,11.54,10.02,11.43,10.34,11.38,10.66,11.38,10.98,11.43,11.29,11.54,11.58,11.69,12.29,12.14,12.54,12.35,12.75,12.61,12.9,12.91,12.98,13.23,12.99,13.56,12.93,13.88,12.81,14.19,12.62,14.46,12.38,14.69,12.09,14.86,11.78,14.96,11.45,15,9.55,15,9.22,14.96,8.91,14.86,8.62,14.69,8.38,14.46,8.19,14.19,8.06,13.88,8,13.56,8.02,13.23,8.1,12.91,8.25,12.61,8.46,12.35,8.71,12.14],[7.5,9,7.83,9.04,8.15,9.15,8.44,9.33,8.67,9.56,8.85,9.85,8.96,10.17,9,10.5,8.96,10.83,8.85,11.15,8.67,11.44,8.44,11.67,8.15,11.85,7.83,11.96,7.5,12,7.17,11.96,6.85,11.85,6.56,11.67,6.33,11.44,6.15,11.15,6.04,10.83,6,10.5,6.04,10.17,6.15,9.85,6.33,9.56,6.56,9.33,6.85,9.15,7.17,9.04,7.5,9],[13.5,9,13.83,9.04,14.15,9.15,14.44,9.33,14.67,9.56,14.85,9.85,14.96,10.17,15,10.5,14.96,10.83,14.85,11.15,14.67,11.44,14.44,11.67,14.15,11.85,13.83,11.96,13.5,12,13.17,11.96,12.85,11.85,12.56,11.67,12.33,11.44,12.15,11.15,12.04,10.83,12,10.5,12.04,10.17,12.15,9.85,12.33,9.56,12.56,9.33,12.85,9.15,13.17,9.04,13.5,9],[10.5,7,10.83,7.04,11.15,7.15,11.44,7.33,11.67,7.56,11.85,7.85,11.96,8.17,12,8.5,11.96,8.83,11.85,9.15,11.67,9.44,11.44,9.67,11.15,9.85,10.83,9.96,10.5,10,10.17,9.96,9.85,9.85,9.56,9.67,9.33,9.44,9.15,9.15,9.04,8.83,9,8.5,9.04,8.17,9.15,7.85,9.33,7.56,9.56,7.33,9.85,7.15,10.17,7.04,10.5,7],[4.42,4.69,4.71,4.54,5.02,4.43,5.34,4.38,5.66,4.38,5.98,4.43,6.29,4.54,6.58,4.69,7.28,5.14,7.54,5.35,7.75,5.61,7.9,5.91,7.98,6.23,7.99,6.56,7.93,6.88,7.81,7.19,7.62,7.46,7.38,7.69,7.09,7.86,6.78,7.96,6.45,8,4.55,8,4.22,7.96,3.91,7.86,3.62,7.69,3.38,7.46,3.19,7.19,3.06,6.88,3,6.56,3.02,6.23,3.1,5.91,3.25,5.61,3.46,5.35,3.72,5.14],[2.5,2,2.83,2.04,3.15,2.15,3.44,2.33,3.67,2.56,3.85,2.85,3.96,3.17,4,3.5,3.96,3.83,3.85,4.15,3.67,4.44,3.44,4.67,3.15,4.85,2.83,4.96,2.5,5,2.17,4.96,1.85,4.85,1.56,4.67,1.33,4.44,1.15,4.15,1.04,3.83,1,3.5,1.04,3.17,1.15,2.85,1.33,2.56,1.56,2.33,1.85,2.15,2.17,2.04,2.5,2],[8.5,2,8.83,2.04,9.15,2.15,9.44,2.33,9.67,2.56,9.85,2.85,9.96,3.17,10,3.5,9.96,3.83,9.85,4.15,9.67,4.44,9.44,4.67,9.15,4.85,8.83,4.96,8.5,5,8.17,4.96,7.85,4.85,7.56,4.67,7.33,4.44,7.15,4.15,7.04,3.83,7,3.5,7.04,3.17,7.15,2.85,7.33,2.56,7.56,2.33,7.85,2.15,8.17,2.04,8.5,2],[5.5,0,5.83,.04,6.15,.15,6.44,.33,6.67,.56,6.85,.85,6.96,1.17,7,1.5,6.96,1.83,6.85,2.15,6.67,2.44,6.44,2.67,6.15,2.85,5.83,2.96,5.5,3,5.17,2.96,4.85,2.85,4.56,2.67,4.33,2.44,4.15,2.15,4.04,1.83,4,1.5,4.04,1.17,4.15,.85,4.33,.56,4.56,.33,4.85,.15,5.17,.04,5.5,0]]},pencil:{e:0,p:[[12.15,7.85,6.21,13.79,5.98,13.96,5.7,14.06,2.47,14.71,2.15,14.72,1.83,14.62,1.57,14.43,1.38,14.17,1.28,13.85,1.3,13.53,1.94,10.3,2.04,10.02,2.21,9.79,8.15,3.85],[10.79,1.21,11.05,1.02,11.34,.93,11.66,.93,11.95,1.02,12.21,1.21,14.79,3.79,14.98,4.05,15.07,4.34,15.07,4.66,14.98,4.95,14.79,5.21,12.85,7.15,8.85,3.15]]},piano:{e:0,p:[[2,12,3,12,3,14,1,14,1,10,2,10],[6,14,4,14,4,12,5,12,5,10,6,10],[8,12,9,12,9,14,7,14,7,10,8,10],[12,14,10,14,10,12,12,12],[15,14,13,14,13,12,14,12,14,10,15,10],[13,2,13.35,2.03,13.68,2.12,14,2.27,14.29,2.47,14.53,2.71,14.73,3,14.88,3.32,14.97,3.65,15,4,15,9,1,9,1,7,1.03,6.65,1.12,6.32,1.27,6,1.47,5.71,1.71,5.47,2,5.27,2.32,5.12,2.65,5.03,3,5,6.93,5,7.26,4.97,7.57,4.89,7.87,4.76,8.15,4.59,8.39,4.37,8.59,4.11,9.41,2.89,9.61,2.63,9.85,2.41,10.13,2.24,10.43,2.11,10.74,2.03,11.07,2]]},pickaxe:{e:0,p:[[9.33,5.25,9.58,5.47,9.83,5.7,10.07,5.93,10.3,6.17,10.53,6.41,10.75,6.67,2.71,14.71,2.45,14.9,2.15,15,1.84,15,1.54,14.9,1.28,14.72,1.1,14.46,1,14.16,1,13.85,1.1,13.55,1.29,13.29],[6.47,1,6.8,1.01,7.14,1.03,7.48,1.06,7.81,1.11,8.14,1.17,8.47,1.24,8.79,1.32,9.11,1.42,9.42,1.53,9.74,1.65,10.04,1.79,10.34,1.93,10.64,2.09,10.92,2.26,11.21,2.44,11.48,2.63,11.75,2.84,12.29,2.29,12.58,2.1,12.91,2.02,13.25,2.05,13.56,2.19,13.81,2.44,13.95,2.75,13.98,3.09,13.9,3.42,13.71,3.71,13.16,4.25,13.37,4.52,13.56,4.79,13.74,5.07,13.91,5.36,14.07,5.66,14.21,5.96,14.35,6.27,14.47,6.58,14.58,6.9,14.68,7.22,14.76,7.54,14.84,7.87,14.89,8.2,14.94,8.53,14.97,8.87,14.99,9.2,15,9.54,15,11,14,11,13.83,10.41,13.73,10.08,13.62,9.75,13.5,9.42,13.37,9.1,13.23,8.78,13.09,8.46,12.93,8.15,12.76,7.85,12.59,7.55,12.41,7.25,12.22,6.96,12.02,6.68,11.81,6.4,11.59,6.12,11.37,5.86,11.14,5.6,10.9,5.35,10.65,5.1,10.4,4.86,10.14,4.63,9.88,4.41,9.6,4.19,9.32,3.98,9.04,3.78,8.75,3.59,8.45,3.41,8.15,3.24,7.85,3.07,7.54,2.91,7.22,2.77,6.9,2.63,6.58,2.5,6.25,2.38,5.92,2.27,5.59,2.17,5,2,5,1]]},planet:{e:1,p:[[8,3,8.33,3.01,8.66,3.04,8.99,3.1,9.3,3.17,9.61,3.26,9.91,3.38,10.2,3.51,10.47,3.66,10.91,3.54,11.32,3.44,11.73,3.35,12.11,3.29,12.48,3.25,12.83,3.23,13.16,3.23,13.47,3.25,13.76,3.3,14.02,3.36,14.26,3.44,14.47,3.55,14.65,3.68,14.81,3.83,14.93,4,15.02,4.19,15.07,4.4,15.09,4.62,15.08,4.86,15.03,5.1,14.95,5.36,14.85,5.63,14.71,5.91,14.54,6.2,14.35,6.49,14.13,6.79,13.89,7.1,13.61,7.4,13.32,7.72,13,8.03,12.99,8.38,12.95,8.72,12.89,9.06,12.8,9.4,12.69,9.73,12.56,10.05,12.41,10.36,12.23,10.66,12.04,10.95,11.82,11.22,11.59,11.48,11.34,11.72,11.07,11.94,10.79,12.14,10.5,12.33,10.19,12.49,9.88,12.63,9.55,12.75,9.22,12.85,8.88,12.92,8.53,12.97,8.19,12.99,7.84,13,7.5,12.97,7.15,12.93,6.81,12.86,6.48,12.76,6.15,12.64,5.83,12.51,5.53,12.34,5.1,12.46,4.68,12.56,4.28,12.64,3.89,12.71,3.52,12.75,3.17,12.77,2.84,12.77,2.53,12.75,2.24,12.7,1.98,12.64,1.74,12.56,1.53,12.45,1.35,12.32,1.19,12.17,1.07,12,.98,11.81,.93,11.6,.91,11.38,.92,11.14,.97,10.9,1.05,10.64,1.15,10.37,1.29,10.09,1.45,9.8,1.65,9.51,1.87,9.21,2.11,8.9,2.39,8.59,2.68,8.28,3,7.97,3.01,7.63,3.05,7.29,3.11,6.96,3.19,6.63,3.3,6.3,3.42,5.99,3.57,5.68,3.74,5.38,3.93,5.1,4.13,4.83,4.36,4.58,4.6,4.34,4.85,4.11,5.13,3.91,5.41,3.72,5.71,3.56,6.02,3.41,6.33,3.29,6.66,3.18,6.99,3.1,7.32,3.05,7.66,3.01,8,3],[12.7,4.13,12.55,3.96,12.35,3.83,12.1,3.74,11.8,3.69,11.46,3.67,11.07,3.7,10.64,3.76,10.88,3.92,11.11,4.09,11.33,4.28,11.54,4.47,11.74,4.69,11.73,4.71,11.7,4.77,11.64,4.87,11.56,5,11.44,5.16,11.3,5.35,11.12,5.57,10.89,5.81,10.63,6.08,10.32,6.36,9.96,6.66,9.56,6.98,9.1,7.31,8.58,7.65,8,8,7.41,8.33,6.85,8.61,6.34,8.84,5.86,9.03,5.42,9.19,5.02,9.32,4.66,9.41,4.34,9.48,4.06,9.53,3.82,9.56,3.62,9.58,3.47,9.59,3.35,9.59,3.28,9.59,3.26,9.58,3.17,9.31,3.11,9.03,3.05,8.74,3.02,8.46,3,8.17,2.74,8.51,2.52,8.83,2.36,9.14,2.26,9.42,2.21,9.69,2.23,9.92,2.3,10.13,2.4,10.26,2.52,10.37,2.67,10.45,2.85,10.52,3.05,10.56,3.27,10.59,3.52,10.6,3.79,10.59,4.07,10.56,4.37,10.51,4.7,10.44,5.03,10.36,5.38,10.26,5.74,10.14,6.11,10.01,6.49,9.86,6.88,9.69,7.28,9.51,7.68,9.31,8.09,9.1,8.5,8.87,8.9,8.63,9.29,8.38,9.66,8.13,10.02,7.88,10.36,7.63,10.68,7.37,10.98,7.12,11.27,6.86,11.53,6.61,11.77,6.36,11.99,6.12,12.18,5.88,12.35,5.64,12.49,5.42,12.61,5.2,12.7,4.99,12.76,4.8,12.79,4.61,12.79,4.44,12.76,4.28,12.7,4.13]]},playing_card:{e:1,p:[[11,1,11.35,1.03,11.68,1.12,12,1.27,12.29,1.47,12.53,1.71,12.73,2,12.88,2.32,12.97,2.65,13,3,13,13,12.97,13.35,12.88,13.68,12.73,14,12.53,14.29,12.29,14.53,12,14.73,11.68,14.88,11.35,14.97,11,15,5,15,4.65,14.97,4.32,14.88,4,14.73,3.71,14.53,3.47,14.29,3.27,14,3.12,13.68,3.03,13.35,3,13,3,3,3.03,2.65,3.12,2.32,3.27,2,3.47,1.71,3.71,1.47,4,1.27,4.32,1.12,4.65,1.03,5,1],[11,12,11,14,12,14,12,12],[9.59,6,9.31,6.03,9.04,6.11,8.8,6.24,8.59,6.41,8,7,7.41,6.41,7.14,6.22,6.84,6.09,6.51,6.03,6.17,6.06,5.86,6.16,5.57,6.34,5.34,6.57,5.16,6.86,5.06,7.17,5.03,7.51,5.09,7.84,5.22,8.14,5.41,8.41,8,11,10.59,8.41,10.79,8.15,10.93,7.85,11,7.52,10.98,7.19,10.89,6.87,10.73,6.58,10.5,6.34,10.23,6.15,9.92,6.04,9.59,6],[4,4,5,4,5,2,4,2]]},potion:{e:0,p:[[10,5.42,10.31,5.57,10.61,5.74,10.9,5.93,11.18,6.14,11.43,6.36,11.68,6.61,11.9,6.87,12.11,7.15,12.3,7.44,12.46,7.74,12.61,8.06,12.73,8.38,12.83,8.71,12.91,9.05,12.96,9.39,12.99,9.73,13,10.08,12.98,10.42,12.94,10.77,12.88,11.11,12.79,11.44,12.68,11.77,12.55,12.09,12.39,12.39,12.21,12.69,12.02,12.98,11.8,13.25,11.57,13.5,11.32,13.74,11.05,13.96,10.77,14.16,10.48,14.34,10.17,14.5,9.86,14.64,9.53,14.76,9.2,14.86,8.86,14.93,8.52,14.97,8.17,15,7.83,15,7.48,14.97,7.14,14.93,6.8,14.86,6.47,14.76,6.14,14.64,5.83,14.5,5.52,14.34,5.23,14.16,4.95,13.96,4.68,13.74,4.43,13.5,4.2,13.25,3.98,12.98,3.79,12.69,3.61,12.39,3.45,12.09,3.32,11.77,3.21,11.44,3.12,11.11,3.06,10.77,3.02,10.42,3,10.08,3.01,9.73,3.04,9.39,3.09,9.05,3.17,8.71,3.27,8.38,3.39,8.06,3.54,7.74,3.7,7.44,3.89,7.15,4.1,6.87,4.32,6.61,4.57,6.36,4.82,6.14,5.1,5.93,5.39,5.74,5.69,5.57,6,5.42,6,4,5.5,4,5.21,3.9,5.02,3.65,5.02,3.35,5.21,3.1,5.5,3,10.5,3,10.79,3.1,10.98,3.35,10.98,3.65,10.79,3.9,10.5,4,10,4],[10,2,6,2,6,1,10,1]]},poultry:{e:0,p:[[5.62,8.88,5.79,9.14,5.97,9.38,6.17,9.61,6.39,9.83,6.62,10.03,6.86,10.21,7.12,10.38,5,12.5,5,14,4.94,14.34,4.77,14.64,4.5,14.87,4.17,14.98,3.83,14.98,3.5,14.87,3.23,14.64,3.06,14.34,3,14,3,13,2,13,1.66,12.94,1.36,12.77,1.13,12.5,1.02,12.17,1.02,11.83,1.13,11.5,1.36,11.23,1.66,11.06,2,11,3.5,11],[10.83,1,11.17,1.01,11.52,1.06,11.86,1.13,12.2,1.23,12.52,1.36,12.84,1.51,13.13,1.7,13.42,1.9,13.68,2.13,13.93,2.38,14.15,2.65,14.35,2.93,14.52,3.23,14.67,3.55,14.79,3.88,14.89,4.21,14.96,4.56,14.99,4.9,15,5.25,14.98,5.6,14.93,5.95,14.85,6.29,14.74,6.62,14.61,6.94,14.45,7.25,14.26,7.55,14.05,7.83,13.82,8.09,13.56,8.33,13.29,8.54,13,8.74,12.69,8.91,12.38,9.05,10.6,9.76,10.28,9.87,9.95,9.95,9.61,9.99,9.27,10,8.93,9.97,8.6,9.91,8.27,9.82,7.95,9.7,7.65,9.54,7.37,9.35,7.1,9.14,6.86,8.9,6.65,8.63,6.46,8.35,6.3,8.05,6.18,7.73,6.09,7.4,6.03,7.07,6,6.73,6.01,6.39,6.05,6.05,6.13,5.72,6.24,5.4,6.95,3.62,7.09,3.32,7.24,3.03,7.42,2.75,7.63,2.49,7.85,2.25,8.09,2.02,8.35,1.81,8.62,1.63,8.91,1.46,9.21,1.32,9.52,1.21,9.84,1.12,10.17,1.05,10.5,1.01,10.83,1]]},rabbit:{e:1,p:[[9.68,.04,10.01,0,10.34,.04,10.66,.15,10.94,.33,11.18,.57,11.35,.86,11.46,1.18,12.33,5.08,12.66,5.02,13,5,13.34,5.02,13.67,5.08,13.99,5.17,14.3,5.3,14.6,5.46,14.87,5.65,15.12,5.88,15.35,6.13,15.54,6.4,15.7,6.7,15.83,7.01,15.92,7.33,15.98,7.66,16,8,16,9,15.97,9.35,15.88,9.68,15.73,10,15.53,10.29,15.29,10.53,15,10.73,14.68,10.88,14.35,10.97,14,11,12.8,11,12.16,14.2,12.04,14.51,11.81,14.77,11.52,14.94,11.18,15,11,15,10.69,14.95,10.41,14.81,10.19,14.59,10.05,14.31,10,14,10,12.83,9.67,12.92,9.34,12.98,9,13,6,13,6.34,13.06,6.64,13.23,6.87,13.5,6.98,13.83,6.98,14.17,6.87,14.5,6.64,14.77,6.34,14.94,6,15,3,15,2.69,14.95,2.41,14.81,2.19,14.59,2.05,14.31,2,14,2,13.47,2.01,13.23,2.06,13,2.03,13,2,13,1.65,12.97,1.32,12.88,1,12.73,.71,12.53,.47,12.29,.27,12,.12,11.68,.03,11.35,0,11,.03,10.65,.12,10.32,.27,10,.47,9.71,.71,9.47,1,9.27,1.32,9.12,1.65,9.03,2,9,2.03,9,2.1,8.67,2.19,8.35,2.32,8.04,2.47,7.75,2.65,7.47,2.85,7.21,3.08,6.97,3.34,6.75,3.61,6.55,3.9,6.39,4.2,6.25,4.51,6.14,4.84,6.06,5.17,6.02,5.5,6,9.46,6,8.54,1.83,8.5,1.49,8.54,1.16,8.65,.84,8.83,.56,9.07,.32,9.36,.15,9.67,.04],[13,7,12.66,7.06,12.36,7.23,12.13,7.5,12.02,7.83,12.02,8.17,12.13,8.5,12.36,8.77,12.66,8.94,13,9,13.34,8.94,13.64,8.77,13.87,8.5,13.98,8.17,13.98,7.83,13.87,7.5,13.64,7.23,13.34,7.06,13,7]]},racket:{e:0,p:[[7.69,2.69,7.95,2.45,8.21,2.22,8.49,2.01,8.77,1.83,9.06,1.66,9.35,1.51,9.65,1.38,9.95,1.26,10.25,1.17,10.55,1.1,10.85,1.05,11.15,1.01,11.44,1,11.73,1.01,12.02,1.03,12.3,1.08,12.58,1.15,12.84,1.24,13.1,1.34,13.34,1.47,13.58,1.62,13.8,1.79,14.01,1.99,14.2,2.2,14.38,2.42,14.53,2.65,14.65,2.9,14.76,3.16,14.85,3.42,14.92,3.7,14.97,3.98,14.99,4.27,15,4.56,14.99,4.85,14.95,5.15,14.9,5.45,14.83,5.75,14.73,6.05,14.62,6.35,14.49,6.65,14.34,6.94,14.17,7.23,13.99,7.51,13.78,7.78,13.55,8.05,13.31,8.31,13.06,8.54,12.81,8.76,12.55,8.96,12.28,9.14,12,9.31,11.72,9.46,11.44,9.59,11.15,9.7,10.87,9.79,10.58,9.87,10.29,9.93,9.98,9.98,9.66,10.03,9.34,10.08,9.02,10.13,8.69,10.18,8.37,10.23,8.05,10.3,7.73,10.37,7.42,10.45,7.12,10.54,6.82,10.65,6.53,10.78,6.26,10.92,6,11.08,5.75,11.27,5.52,11.48,5.25,11.75,5.5,12,2.5,15,1,13.5,4,10.5,4.25,10.75,4.52,10.48,4.73,10.25,4.92,10,5.08,9.74,5.22,9.46,5.35,9.18,5.46,8.88,5.55,8.58,5.63,8.26,5.7,7.95,5.77,7.63,5.82,7.3,5.87,6.98,5.92,6.66,5.97,6.33,6.02,6.02,6.07,5.71,6.13,5.41,6.21,5.12,6.31,4.82,6.42,4.53,6.56,4.24,6.71,3.95,6.89,3.67,7.08,3.4,7.29,3.13,7.51,2.87],[9,8,9,8.95,9.32,8.99,9.65,8.99,10,8.96,10,8],[11,8,11,8.69,11.26,8.57,11.52,8.44,11.76,8.29,12,8.12,12,8],[7.44,8,7.6,8.21,7.79,8.4,8,8.56,8,8],[7.04,6,7.01,6.35,7.01,6.68,7.05,7,8,7,8,6],[9,7,10,7,10,6,9,6],[11,7,12,7,12,6,11,6],[13,7,13.12,7,13.29,6.75,13.45,6.5,13.58,6.25,13.69,6,13,6],[7.88,4,7.71,4.24,7.56,4.48,7.43,4.74,7.31,5,8,5,8,4],[9,5,10,5,10,4,9,4],[11,5,12,5,12,4,11,4],[13,5,13.96,5,13.99,4.66,13.99,4.32,13.95,4,13,4],[10,2.31,9.74,2.43,9.48,2.56,9.24,2.71,9,2.88,9,3,10,3],[12,2.05,11.67,2.01,11.33,2.01,11,2.03,11,3,12,3],[13,3,13.56,3,13.4,2.79,13.21,2.6,13,2.44]]},radioactive_symbol:{e:0,p:[[11.5,14.06,11.19,14.23,10.88,14.38,10.56,14.52,10.23,14.64,9.9,14.74,9.56,14.83,9.22,14.89,8.87,14.95,8.52,14.98,8.17,15,7.83,15,7.48,14.98,7.13,14.95,6.78,14.89,6.44,14.83,6.1,14.74,5.77,14.64,5.44,14.52,5.12,14.38,4.81,14.23,4.5,14.06,6.5,10.6,6.81,10.75,7.14,10.87,7.48,10.95,7.83,11,8.17,11,8.52,10.95,8.86,10.87,9.19,10.75,9.5,10.6],[8,6,8.35,6.03,8.68,6.12,9,6.27,9.29,6.47,9.53,6.71,9.73,7,9.88,7.32,9.97,7.65,10,8,9.97,8.35,9.88,8.68,9.73,9,9.53,9.29,9.29,9.53,9,9.73,8.68,9.88,8.35,9.97,8,10,7.65,9.97,7.32,9.88,7,9.73,6.71,9.53,6.47,9.29,6.27,9,6.12,8.68,6.03,8.35,6,8,6.03,7.65,6.12,7.32,6.27,7,6.47,6.71,6.71,6.47,7,6.27,7.32,6.12,7.65,6.03,8,6],[6.5,5.4,6.21,5.59,5.94,5.82,5.7,6.07,5.49,6.35,5.32,6.65,5.18,6.97,5.08,7.31,5.02,7.65,5,8,1,8,1.01,7.65,1.03,7.3,1.08,6.96,1.14,6.61,1.22,6.27,1.31,5.94,1.42,5.61,1.55,5.28,1.69,4.96,1.85,4.65,2.03,4.35,2.22,4.06,2.42,3.77,2.64,3.5,2.87,3.24,3.11,2.99,3.37,2.75,3.64,2.53,3.91,2.32,4.2,2.12,4.5,1.94],[11.5,1.94,11.8,2.12,12.09,2.32,12.36,2.53,12.63,2.75,12.89,2.99,13.13,3.24,13.36,3.5,13.58,3.77,13.78,4.06,13.97,4.35,14.15,4.65,14.31,4.96,14.45,5.28,14.58,5.61,14.69,5.94,14.78,6.27,14.86,6.61,14.92,6.96,14.97,7.3,14.99,7.65,15,8,11,8,10.98,7.67,10.93,7.35,10.85,7.05,10.73,6.76,10.59,6.48,10.41,6.22,10.22,5.98,10,5.77,9.76,5.57,9.5,5.4]]},rainbow:{e:0,p:[[15,3,14.65,3.01,14.3,3.02,13.95,3.05,13.61,3.08,13.26,3.13,12.92,3.18,12.57,3.25,12.23,3.32,11.89,3.41,11.56,3.5,11.23,3.61,10.9,3.72,10.57,3.85,10.25,3.98,9.93,4.12,9.61,4.28,9.3,4.44,9,4.61,8.7,4.79,8.41,4.97,8.12,5.17,7.83,5.37,7.56,5.59,7.29,5.81,7.02,6.04,6.77,6.27,6.51,6.51,6.27,6.77,6.04,7.02,5.81,7.29,5.59,7.56,5.37,7.83,5.17,8.12,4.97,8.41,4.79,8.7,4.61,9,4.44,9.3,4.28,9.61,4.12,9.93,3.98,10.25,3.85,10.57,3.72,10.9,3.61,11.23,3.5,11.56,3.41,11.89,3.32,12.23,3.25,12.57,3.18,12.92,3.13,13.26,3.08,13.61,3.05,13.95,3.02,14.3,3.01,14.65,3,15,1,15,1,14.65,1.02,14.3,1.04,13.95,1.07,13.61,1.11,13.26,1.16,12.91,1.21,12.57,1.28,12.23,1.35,11.88,1.43,11.55,1.52,11.21,1.62,10.87,1.73,10.54,1.84,10.21,1.97,9.89,2.1,9.56,2.24,9.24,2.39,8.93,2.54,8.61,2.7,8.3,2.88,8,3.05,7.7,3.24,7.4,3.43,7.11,3.63,6.83,3.84,6.55,4.05,6.27,4.28,6,4.5,5.74,4.74,5.48,4.98,5.22,5.22,4.98,5.48,4.74,5.74,4.5,6,4.28,6.27,4.05,6.55,3.84,6.83,3.63,7.11,3.43,7.4,3.24,7.7,3.05,8,2.88,8.3,2.7,8.61,2.54,8.93,2.39,9.24,2.24,9.56,2.1,9.89,1.97,10.21,1.84,10.54,1.73,10.87,1.62,11.21,1.52,11.55,1.43,11.88,1.35,12.23,1.28,12.57,1.21,12.91,1.16,13.26,1.11,13.61,1.07,13.95,1.04,14.3,1.02,14.65,1,15,1],[15,6,14.66,6.01,14.31,6.03,13.97,6.06,13.63,6.11,13.29,6.16,12.95,6.24,12.62,6.32,12.28,6.42,11.96,6.53,11.64,6.65,11.32,6.79,11.01,6.93,10.7,7.09,10.4,7.26,10.11,7.45,9.82,7.64,9.54,7.84,9.27,8.06,9.01,8.28,8.76,8.52,8.52,8.76,8.28,9.01,8.06,9.27,7.84,9.54,7.64,9.82,7.45,10.11,7.26,10.4,7.09,10.7,6.93,11.01,6.79,11.32,6.65,11.64,6.53,11.96,6.42,12.28,6.32,12.62,6.24,12.95,6.16,13.29,6.11,13.63,6.06,13.97,6.03,14.31,6.01,14.66,6,15,4,15,4.01,14.66,4.02,14.32,4.05,13.98,4.08,13.64,4.13,13.3,4.19,12.97,4.26,12.63,4.34,12.3,4.43,11.97,4.52,11.64,4.63,11.32,4.75,11,4.88,10.69,5.02,10.37,5.17,10.07,5.33,9.76,5.49,9.47,5.67,9.18,5.85,8.89,6.05,8.61,6.25,8.33,6.46,8.07,6.68,7.8,6.91,7.55,7.14,7.3,7.38,7.06,7.63,6.83,7.89,6.61,8.15,6.39,8.42,6.18,8.7,5.98,8.98,5.79,9.27,5.61,9.57,5.44,9.86,5.27,10.17,5.12,10.48,4.97,10.79,4.84,11.1,4.71,11.41,4.6,11.73,4.5,12.05,4.4,12.37,4.32,12.69,4.24,13.02,4.18,13.34,4.13,13.67,4.08,14,4.05,14.34,4.02,14.67,4,15,4],[15,9,14.65,9.01,14.3,9.04,13.96,9.09,13.62,9.16,13.28,9.25,12.95,9.36,12.62,9.49,12.31,9.64,12,9.8,11.7,9.99,11.42,10.19,11.14,10.4,10.88,10.64,10.64,10.88,10.4,11.14,10.19,11.42,9.99,11.7,9.8,12,9.64,12.31,9.49,12.62,9.36,12.95,9.25,13.28,9.16,13.62,9.09,13.96,9.04,14.3,9.01,14.65,9,15,7,15,7.01,14.65,7.03,14.3,7.07,13.96,7.12,13.61,7.19,13.27,7.27,12.93,7.37,12.59,7.48,12.26,7.61,11.94,7.75,11.62,7.9,11.31,8.07,11,8.25,10.7,8.45,10.41,8.65,10.13,8.87,9.86,9.1,9.6,9.34,9.34,9.6,9.1,9.86,8.87,10.13,8.65,10.41,8.45,10.7,8.25,11,8.07,11.31,7.9,11.62,7.75,11.94,7.61,12.26,7.48,12.59,7.37,12.93,7.27,13.27,7.19,13.61,7.12,13.96,7.07,14.3,7.03,14.65,7.01,15,7]]},reticle:{e:0,p:[[8,7,8.34,7.06,8.64,7.23,8.87,7.5,8.98,7.83,8.98,8.17,8.87,8.5,8.64,8.77,8.34,8.94,8,9,7.66,8.94,7.36,8.77,7.13,8.5,7.02,8.17,7.02,7.83,7.13,7.5,7.36,7.23,7.66,7.06,8,7],[8,1,8.35,1.01,8.7,1.03,9.04,1.08,9.39,1.14,9.73,1.22,10.06,1.31,10.39,1.42,10.72,1.55,11.04,1.69,11.35,1.85,11.65,2.03,11.94,2.22,12.23,2.42,12.5,2.64,12.76,2.87,13.01,3.11,13.25,3.37,13.47,3.64,13.68,3.91,13.88,4.2,14.06,4.5,14.23,4.81,14.38,5.12,14.52,5.44,14.64,5.77,14.74,6.1,14.82,6.44,14.89,6.78,14.95,7.13,14.98,7.48,15,7.83,15,8.17,14.98,8.52,14.95,8.87,14.89,9.22,14.82,9.56,14.74,9.9,14.64,10.23,14.52,10.56,14.38,10.88,14.23,11.19,14.06,11.5,13.88,11.8,13.68,12.09,13.47,12.36,13.25,12.63,13.01,12.89,12.76,13.13,12.5,13.36,12.23,13.58,11.94,13.78,11.65,13.97,11.35,14.15,11.04,14.31,10.72,14.45,10.39,14.58,10.06,14.69,9.73,14.78,9.39,14.86,9.04,14.92,8.7,14.97,8.35,14.99,8,15,7.65,14.99,7.3,14.97,6.96,14.92,6.61,14.86,6.27,14.78,5.94,14.69,5.61,14.58,5.28,14.45,4.96,14.31,4.65,14.15,4.35,13.97,4.06,13.78,3.77,13.58,3.5,13.36,3.24,13.13,2.99,12.89,2.75,12.63,2.53,12.36,2.32,12.09,2.12,11.8,1.94,11.5,1.77,11.19,1.62,10.88,1.48,10.56,1.36,10.23,1.26,9.9,1.18,9.56,1.11,9.22,1.05,8.87,1.02,8.52,1,8.17,1,7.83,1.02,7.48,1.05,7.13,1.11,6.78,1.18,6.44,1.26,6.1,1.36,5.77,1.48,5.44,1.62,5.12,1.77,4.81,1.94,4.5,2.12,4.2,2.32,3.91,2.53,3.64,2.75,3.37,2.99,3.11,3.24,2.87,3.5,2.64,3.77,2.42,4.06,2.22,4.35,2.03,4.65,1.85,4.96,1.69,5.28,1.55,5.61,1.42,5.94,1.31,6.27,1.22,6.61,1.14,6.96,1.08,7.3,1.03,7.65,1.01,8,1],[9,4,8.94,4.34,8.77,4.64,8.5,4.87,8.17,4.98,7.83,4.98,7.5,4.87,7.23,4.64,7.06,4.34,7,4,7,3.1,6.67,3.18,6.34,3.28,6.02,3.41,5.71,3.56,5.41,3.72,5.12,3.91,4.85,4.12,4.59,4.35,4.35,4.59,4.12,4.85,3.91,5.12,3.72,5.41,3.56,5.71,3.41,6.02,3.28,6.34,3.18,6.67,3.1,7,4,7,4.34,7.06,4.64,7.23,4.87,7.5,4.98,7.83,4.98,8.17,4.87,8.5,4.64,8.77,4.34,8.94,4,9,3.1,9,3.18,9.33,3.28,9.66,3.41,9.98,3.56,10.29,3.72,10.59,3.91,10.88,4.12,11.15,4.34,11.41,4.59,11.66,4.85,11.88,5.12,12.09,5.41,12.28,5.71,12.44,6.02,12.59,6.34,12.72,6.67,12.82,7,12.9,7,12,7.06,11.66,7.23,11.36,7.5,11.13,7.83,11.02,8.17,11.02,8.5,11.13,8.77,11.36,8.94,11.66,9,12,9,12.9,9.33,12.82,9.66,12.72,9.98,12.59,10.29,12.44,10.59,12.28,10.88,12.09,11.15,11.88,11.41,11.66,11.66,11.41,11.88,11.15,12.09,10.88,12.28,10.59,12.44,10.29,12.59,9.98,12.72,9.66,12.82,9.33,12.9,9,12,9,11.66,8.94,11.36,8.77,11.13,8.5,11.02,8.17,11.02,7.83,11.13,7.5,11.36,7.23,11.66,7.06,12,7,12.9,7,12.82,6.67,12.72,6.34,12.59,6.02,12.44,5.71,12.28,5.41,12.09,5.12,11.88,4.85,11.65,4.59,11.41,4.35,11.15,4.12,10.88,3.91,10.59,3.72,10.29,3.56,9.98,3.41,9.66,3.28,9.33,3.18,9,3.1]]},ring:{e:0,p:[[15,10,14.99,10.24,14.95,10.47,14.9,10.69,14.82,10.92,14.71,11.14,14.59,11.35,14.45,11.56,14.29,11.76,14.11,11.96,13.91,12.14,13.69,12.33,13.46,12.5,13.21,12.67,12.95,12.83,12.67,12.98,12.38,13.12,12.07,13.25,11.75,13.38,11.42,13.49,11.08,13.59,10.72,13.69,10.36,13.77,9.99,13.84,9.61,13.89,9.21,13.94,8.82,13.97,8.41,13.99,8,14,7.59,13.99,7.18,13.97,6.79,13.94,6.39,13.89,6.01,13.84,5.64,13.77,5.28,13.69,4.92,13.59,4.58,13.49,4.25,13.38,3.93,13.25,3.62,13.12,3.33,12.98,3.05,12.83,2.79,12.67,2.54,12.5,2.31,12.33,2.09,12.14,1.89,11.96,1.71,11.76,1.55,11.56,1.41,11.35,1.29,11.14,1.18,10.92,1.1,10.69,1.05,10.47,1.01,10.24,1,10,1,8.46,1.22,8.7,1.46,8.92,1.72,9.13,1.99,9.33,2.26,9.52,2.55,9.7,2.81,9.84,3.08,9.97,3.36,10.1,3.65,10.22,3.94,10.33,4.25,10.43,4.56,10.53,4.88,10.62,5.2,10.7,5.54,10.77,5.87,10.83,6.22,10.88,6.56,10.92,6.92,10.96,7.27,10.98,7.64,11,8,11,8.36,11,8.73,10.98,9.08,10.96,9.44,10.92,9.78,10.88,10.13,10.83,10.46,10.77,10.8,10.7,11.12,10.62,11.44,10.53,11.75,10.43,12.06,10.33,12.35,10.22,12.64,10.1,12.92,9.97,13.19,9.84,13.45,9.7,13.73,9.53,14.01,9.34,14.27,9.14,14.53,8.93,14.77,8.7,15,8.46],[8,2,8.41,2.01,8.82,2.03,9.21,2.06,9.61,2.11,9.99,2.16,10.36,2.23,10.72,2.31,11.08,2.41,11.42,2.51,11.75,2.62,12.07,2.75,12.38,2.88,12.67,3.02,12.95,3.17,13.21,3.33,13.46,3.5,13.69,3.67,13.91,3.86,14.11,4.04,14.29,4.24,14.45,4.44,14.59,4.65,14.71,4.86,14.82,5.08,14.9,5.31,14.95,5.53,14.99,5.76,15,6,14.99,6.24,14.95,6.47,14.9,6.69,14.82,6.92,14.71,7.14,14.59,7.35,14.45,7.56,14.29,7.76,14.11,7.96,13.91,8.14,13.69,8.33,13.46,8.5,13.21,8.67,12.95,8.83,12.67,8.98,12.38,9.12,12.07,9.25,11.75,9.38,11.42,9.49,11.08,9.59,10.72,9.69,10.36,9.77,9.99,9.84,9.61,9.89,9.21,9.94,8.82,9.97,8.41,9.99,8,10,7.59,9.99,7.18,9.97,6.79,9.94,6.39,9.89,6.01,9.84,5.64,9.77,5.28,9.69,4.92,9.59,4.58,9.49,4.25,9.38,3.93,9.25,3.62,9.12,3.33,8.98,3.05,8.83,2.79,8.67,2.54,8.5,2.31,8.33,2.09,8.14,1.89,7.96,1.71,7.76,1.55,7.56,1.41,7.35,1.29,7.14,1.18,6.92,1.1,6.69,1.05,6.47,1.01,6.24,1,6,1.01,5.76,1.05,5.53,1.1,5.31,1.18,5.08,1.29,4.86,1.41,4.65,1.55,4.44,1.71,4.24,1.89,4.04,2.09,3.86,2.31,3.67,2.54,3.5,2.79,3.33,3.05,3.17,3.33,3.02,3.62,2.88,3.93,2.75,4.25,2.62,4.58,2.51,4.92,2.41,5.28,2.31,5.64,2.23,6.01,2.16,6.39,2.11,6.79,2.06,7.18,2.03,7.59,2.01,8,2],[8,4,7.59,4.01,7.19,4.04,6.81,4.09,6.44,4.16,6.09,4.24,5.76,4.34,5.46,4.46,5.17,4.59,4.91,4.73,4.68,4.88,4.48,5.05,4.31,5.22,4.18,5.41,4.08,5.6,4.02,5.8,4,6,4.02,6.2,4.08,6.4,4.18,6.59,4.31,6.78,4.48,6.95,4.68,7.12,4.91,7.27,5.17,7.41,5.46,7.54,5.76,7.66,6.09,7.76,6.44,7.84,6.81,7.91,7.19,7.96,7.59,7.99,8,8,8.41,7.99,8.81,7.96,9.19,7.91,9.56,7.84,9.91,7.76,10.24,7.66,10.54,7.54,10.83,7.41,11.09,7.27,11.32,7.12,11.52,6.95,11.69,6.78,11.82,6.59,11.92,6.4,11.98,6.2,12,6,11.98,5.8,11.92,5.6,11.82,5.41,11.69,5.22,11.52,5.05,11.32,4.88,11.09,4.73,10.83,4.59,10.54,4.46,10.24,4.34,9.91,4.24,9.56,4.16,9.19,4.09,8.81,4.04,8.41,4.01,8,4]]},ring_with_gem:{e:0,p:[[10.65,5.76,10.94,5.96,11.21,6.17,11.47,6.41,11.72,6.66,11.94,6.92,12.15,7.21,12.33,7.5,12.49,7.81,12.64,8.13,12.75,8.46,12.85,8.79,12.92,9.13,12.97,9.48,13,9.83,13,10.18,12.97,10.52,12.92,10.87,12.85,11.21,12.75,11.55,12.63,11.87,12.49,12.19,12.33,12.5,12.14,12.8,11.94,13.08,11.71,13.35,11.47,13.6,11.21,13.83,10.94,14.05,10.65,14.24,10.35,14.42,10.03,14.57,9.71,14.7,9.38,14.81,9.04,14.89,8.69,14.95,8.35,14.99,8,15,7.65,14.99,7.3,14.95,6.96,14.89,6.62,14.81,6.29,14.7,5.97,14.57,5.65,14.42,5.35,14.24,5.06,14.05,4.79,13.83,4.53,13.6,4.28,13.35,4.06,13.08,3.85,12.8,3.67,12.5,3.51,12.19,3.36,11.87,3.24,11.55,3.15,11.21,3.08,10.87,3.03,10.52,3,10.18,3,9.83,3.03,9.48,3.07,9.13,3.15,8.79,3.24,8.46,3.36,8.13,3.5,7.81,3.67,7.5,3.85,7.21,4.06,6.92,4.28,6.66,4.52,6.41,4.78,6.17,5.06,5.96,5.35,5.76,6.82,7.24,6.52,7.39,6.23,7.58,5.97,7.79,5.73,8.04,5.52,8.31,5.35,8.6,5.2,8.92,5.1,9.24,5.03,9.58,5,9.92,5.01,10.26,5.06,10.6,5.15,10.93,5.28,11.25,5.44,11.55,5.63,11.83,5.85,12.09,6.1,12.32,6.38,12.52,6.68,12.69,6.99,12.82,7.32,12.92,7.66,12.98,8,13,8.34,12.98,8.68,12.92,9.01,12.83,9.32,12.69,9.62,12.53,9.9,12.32,10.15,12.09,10.38,11.83,10.57,11.55,10.73,11.25,10.86,10.93,10.94,10.6,10.99,10.26,11,9.92,10.97,9.58,10.91,9.24,10.8,8.91,10.66,8.6,10.48,8.31,10.27,8.04,10.04,7.79,9.77,7.58,9.48,7.39,9.18,7.24],[9.79,1,9.98,1.04,10.15,1.15,12,3,8,7,4,3,5.85,1.15,6.02,1.04,6.21,1]]},rocketship:{e:0,p:[[3,11,3.28,10.93,3.56,10.92,3.83,10.95,4.08,11.03,4.31,11.14,4.52,11.29,4.71,11.48,4.86,11.69,4.97,11.92,5.05,12.17,5.08,12.44,5.07,12.72,5,13,4.88,13.27,4.72,13.51,4.51,13.72,4.27,13.88,4,14,1,15,2,12,2.12,11.73,2.28,11.49,2.49,11.28,2.73,11.12,3,11],[14,1,14.31,1.05,14.59,1.19,14.81,1.41,14.95,1.69,15,2,15,2.51,14.99,2.85,14.97,3.19,14.94,3.53,14.9,3.87,14.84,4.2,14.77,4.54,14.69,4.87,14.59,5.19,14.48,5.51,14.36,5.83,14.23,6.15,14.09,6.45,13.94,6.76,13.77,7.05,13.59,7.34,13.4,7.63,13.21,7.9,13,8.17,12.78,8.43,12.55,8.68,12.31,8.93,12.07,9.16,11.81,9.38,11.55,9.6,11.28,9.8,11,10,10.71,10.18,10.42,10.35,10.12,10.51,9.81,10.66,9.5,10.8,9.19,10.93,8.87,11.04,8.96,11.33,9,11.62,9,11.92,8.94,12.21,8.84,12.49,8.68,12.74,8.48,12.98,8.24,13.18,7,14,6,14,6,12,4,10,2,10,2,9,2.82,7.77,3.04,7.5,3.31,7.28,3.61,7.12,3.94,7.02,4.28,6.99,4.63,7.03,4.96,7.13,5.07,6.81,5.2,6.5,5.33,6.19,5.48,5.88,5.65,5.58,5.82,5.29,6,5,6.2,4.72,6.4,4.45,6.61,4.19,6.84,3.93,7.07,3.69,7.32,3.45,7.57,3.22,7.83,3,8.1,2.79,8.37,2.59,8.66,2.41,8.95,2.23,9.24,2.06,9.55,1.91,9.85,1.77,10.17,1.63,10.49,1.51,10.81,1.41,11.13,1.31,11.46,1.23,11.8,1.16,12.13,1.1,12.47,1.06,12.81,1.03,13.15,1.01,13.49,1],[11,3,10.65,3.03,10.32,3.12,10,3.27,9.71,3.47,9.47,3.71,9.27,4,9.12,4.32,9.03,4.65,9,5,9.03,5.35,9.12,5.68,9.27,6,9.47,6.29,9.71,6.53,10,6.73,10.32,6.88,10.65,6.97,11,7,11.35,6.97,11.68,6.88,12,6.73,12.29,6.53,12.53,6.29,12.73,6,12.88,5.68,12.97,5.35,13,5,12.97,4.65,12.88,4.32,12.73,4,12.53,3.71,12.29,3.47,12,3.27,11.68,3.12,11.35,3.03,11,3]]},sailboat:{e:0,p:[[14,12,13.98,12.34,13.92,12.67,13.83,12.99,13.7,13.3,13.54,13.6,13.35,13.87,13.12,14.12,12.87,14.35,12.6,14.54,12.3,14.7,11.99,14.83,11.67,14.92,11.34,14.98,11,15,5,15,4.66,14.98,4.33,14.92,4.01,14.83,3.7,14.7,3.4,14.54,3.13,14.35,2.88,14.12,2.65,13.87,2.46,13.6,2.3,13.3,2.17,12.99,2.08,12.67,2.02,12.34,2,12,7,12,7,1.74,7.06,1.46,7.21,1.25,7.43,1.11,7.68,1.07,7.93,1.12,8.16,1.29,15,8.89,15.15,9.16,15.16,9.46,15.03,9.74,14.8,9.93,14.5,10,9,10,9,12],[6,10,1.45,10,1.15,9.93,.92,9.74,.79,9.47,.8,9.17,.94,8.9,6,3]]},sauropod:{e:1,p:[[12,1,12.34,1.02,12.67,1.08,12.99,1.17,13.3,1.3,13.6,1.46,13.87,1.65,14.12,1.88,14.35,2.13,14.54,2.4,14.7,2.7,14.83,3.01,14.92,3.33,14.98,3.66,15,4,15,9,14.99,9.32,14.95,9.64,14.89,9.95,14.8,10.26,14.68,10.56,14.55,10.85,14.39,11.13,14.2,11.4,14,11.64,14,14,13.95,14.31,13.81,14.59,13.59,14.81,13.31,14.95,13,15,12,15,11.69,14.95,11.41,14.81,11.19,14.59,11.05,14.31,11,14,11,13,8,13,8,14,7.95,14.31,7.81,14.59,7.59,14.81,7.31,14.95,7,15,6,15,5.69,14.95,5.41,14.81,5.19,14.59,5.05,14.31,5,14,5,10.47,4.78,10.68,4.58,10.92,4.43,11.18,4.3,11.46,4.2,11.77,4.09,12.09,3.98,12.4,3.86,12.71,3.75,13.02,3.63,13.33,3.51,13.64,3.39,13.95,3.24,14.26,3.03,14.54,2.77,14.76,2.46,14.93,2.13,15.02,1.93,15.04,1.74,15.04,1.5,15,1.32,14.94,1.17,14.83,1.07,14.68,1.04,14.5,1.07,14.32,1.17,14.17,1.32,14.06,1.5,14,1.74,13.96,1.79,13.94,1.84,13.91,1.98,13.77,2.02,13.58,2.07,13.25,2.12,12.92,2.18,12.59,2.23,12.26,2.29,11.94,2.36,11.61,2.42,11.29,2.49,10.96,2.58,10.64,2.7,10.33,2.84,10.03,3.01,9.74,3.21,9.47,3.42,9.22,3.66,8.99,3.92,8.78,4.2,8.59,4.47,8.44,4.76,8.31,5.05,8.2,5.36,8.11,5.66,8.05,5.98,8.01,6.29,8,13,8,13,5,12.95,4.69,12.81,4.41,12.59,4.19,12.31,4.05,12,4,10.5,4,10.17,3.96,9.85,3.85,9.56,3.67,9.33,3.44,9.15,3.15,9.04,2.83,9,2.5,9.04,2.17,9.15,1.85,9.33,1.56,9.56,1.33,9.85,1.15,10.17,1.04,10.5,1],[11.5,2,11.21,2.1,11.02,2.35,11.02,2.65,11.21,2.9,11.5,3,11.79,2.9,11.98,2.65,11.98,2.35,11.79,2.1,11.5,2]]},scissors:{e:0,p:[[4,1,4.35,1.02,4.69,1.08,5.03,1.18,5.35,1.32,5.65,1.5,5.93,1.7,6.18,1.94,6.41,2.21,6.6,2.51,6.76,2.82,6.87,3.15,6.95,3.49,6.99,3.83,6.99,4.18,6.95,4.53,6.87,4.87,15,13,14.41,13.59,14.15,13.81,13.85,13.98,13.52,14.1,13.17,14.16,12.83,14.16,12.48,14.1,12.15,13.98,11.85,13.81,11.59,13.59,8,10,6.87,11.13,6.95,11.47,6.99,11.82,7,12.17,6.96,12.51,6.88,12.85,6.76,13.18,6.6,13.5,6.41,13.79,6.19,14.06,5.93,14.3,5.65,14.51,5.35,14.68,5.03,14.82,4.69,14.92,4.35,14.98,4,15,3.66,14.98,3.32,14.92,2.99,14.82,2.67,14.69,2.37,14.52,2.1,14.32,1.84,14.09,1.62,13.83,1.43,13.54,1.27,13.24,1.14,12.92,1.06,12.59,1.01,12.25,1,11.9,1.03,11.56,1.1,11.22,1.21,10.9,1.35,10.59,1.53,10.29,1.74,10.02,1.98,9.78,2.25,9.56,2.54,9.38,2.85,9.23,3.18,9.12,3.51,9.04,3.85,9,4.2,9.01,4.54,9.05,4.87,9.13,6,8,4.87,6.87,4.53,6.95,4.18,6.99,3.83,7,3.49,6.96,3.15,6.88,2.82,6.76,2.5,6.6,2.21,6.41,1.94,6.19,1.7,5.93,1.49,5.65,1.32,5.35,1.18,5.03,1.08,4.69,1.02,4.35,1,4,1.02,3.66,1.08,3.33,1.17,3.01,1.3,2.7,1.46,2.4,1.65,2.13,1.88,1.88,2.13,1.65,2.4,1.46,2.7,1.3,3.01,1.17,3.33,1.08,3.66,1.02,4,1],[4,11,3.66,11.06,3.36,11.23,3.13,11.5,3.02,11.83,3.02,12.17,3.13,12.5,3.36,12.77,3.66,12.94,4,13,4.34,12.94,4.64,12.77,4.87,12.5,4.98,12.17,4.98,11.83,4.87,11.5,4.64,11.23,4.34,11.06,4,11],[4,3,3.66,3.06,3.36,3.23,3.13,3.5,3.02,3.83,3.02,4.17,3.13,4.5,3.36,4.77,3.66,4.94,4,5,4.34,4.94,4.64,4.77,4.87,4.5,4.98,4.17,4.98,3.83,4.87,3.5,4.64,3.23,4.34,3.06,4,3],[11.59,2.41,11.85,2.19,12.15,2.02,12.48,1.9,12.83,1.84,13.17,1.84,13.52,1.9,13.85,2.02,14.15,2.19,14.41,2.41,15,3,10.71,7.29,8.71,5.29]]},script:{e:0,p:[[11,1,11.35,1.03,11.68,1.12,12,1.27,12.29,1.47,12.53,1.71,12.73,2,12.88,2.32,12.97,2.65,13,3,13,10,5.5,10,5.25,10.07,5.07,10.25,5,10.5,5,13,5.1,13.29,5.35,13.48,5.65,13.48,5.9,13.29,6,13,6,11,15,11,15,13,14.97,13.35,14.88,13.68,14.73,14,14.53,14.29,14.29,14.53,14,14.73,13.68,14.88,13.35,14.97,13,15,5,15,4.65,14.97,4.32,14.88,4,14.73,3.71,14.53,3.47,14.29,3.27,14,3.12,13.68,3.03,13.35,3,13,3,3.5,2.9,3.21,2.65,3.02,2.35,3.02,2.1,3.21,2,3.5,2,5,1,5,1,3,1.03,2.65,1.12,2.32,1.27,2,1.47,1.71,1.71,1.47,2,1.27,2.32,1.12,2.65,1.03,3,1]]},shield:{e:0,p:[[8,15,7.86,14.97,7.72,14.94,7.58,14.9,7.42,14.85,7.27,14.79,7.11,14.72,6.94,14.65,6.78,14.56,6.61,14.47,6.44,14.37,6.26,14.25,6.09,14.13,5.91,14,5.73,13.85,5.56,13.7,5.38,13.53,5.2,13.35,5.02,13.17,4.85,12.97,4.67,12.76,4.5,12.53,4.33,12.3,4.17,12.05,4,11.79,3.84,11.52,3.69,11.23,3.54,10.93,3.39,10.62,3.25,10.29,3.11,9.95,2.98,9.59,2.86,9.22,2.74,8.84,2.63,8.44,2.53,8.03,2.43,7.6,2.35,7.15,2.27,6.69,2.2,6.21,2.14,5.72,2.09,5.21,2.05,4.68,2.02,4.14,2.01,3.58,2,3,8,1],[15,3,14.99,3.58,14.98,4.14,14.95,4.68,14.91,5.21,14.86,5.72,14.8,6.21,14.73,6.69,14.65,7.15,14.57,7.6,14.47,8.03,14.37,8.44,14.26,8.84,14.14,9.22,14.02,9.59,13.89,9.95,13.75,10.29,13.61,10.62,13.46,10.93,13.31,11.23,13.16,11.52,13,11.79,12.83,12.05,12.67,12.3,12.5,12.53,12.33,12.76,12.15,12.97,11.98,13.17,11.8,13.35,11.62,13.53,11.44,13.7,11.27,13.85,11.09,14,10.91,14.13,10.74,14.25,10.56,14.37,10.39,14.47,10.22,14.56,10.06,14.65,9.89,14.72,9.73,14.79,9.58,14.85,9.42,14.9,9.28,14.94,9.14,14.97,9,15,9,1]]},shovel:{e:0,p:[[7.61,6.97,7.88,7.18,8.13,7.4,8.37,7.63,8.6,7.87,8.82,8.12,9.03,8.39,4.42,13,4.71,13.29,4.9,13.58,4.98,13.91,4.95,14.25,4.81,14.56,4.56,14.81,4.25,14.95,3.91,14.98,3.58,14.9,3.29,14.71,1.29,12.71,1.1,12.45,1,12.15,1,11.84,1.1,11.54,1.28,11.28,1.54,11.1,1.84,11,2.15,11,2.45,11.1,2.71,11.29,3,11.59],[13.05,1,13.39,1.03,13.72,1.12,14.03,1.26,14.3,1.46,14.54,1.7,14.74,1.98,14.88,2.28,14.97,2.61,15,2.95,14.99,3.28,14.96,3.61,14.92,3.93,14.85,4.25,14.77,4.57,14.67,4.89,14.55,5.19,14.42,5.49,14.27,5.78,14.1,6.07,13.92,6.34,13.72,6.6,11.45,9.44,11.2,9.59,10.91,9.55,10.72,9.34,10.57,9.03,10.42,8.72,10.25,8.42,10.06,8.13,9.86,7.84,9.65,7.57,9.43,7.3,9.2,7.04,8.95,6.8,8.7,6.57,8.43,6.34,8.16,6.14,7.87,5.94,7.58,5.75,7.28,5.58,6.97,5.43,6.66,5.28,6.45,5.08,6.41,4.8,6.56,4.55,9.4,2.28,9.66,2.08,9.93,1.9,10.22,1.73,10.51,1.58,10.81,1.45,11.12,1.33,11.43,1.23,11.75,1.15,12.07,1.08,12.39,1.04,12.72,1.01,13.05,1],[13.35,2.65,13.13,2.52,12.87,2.52,12.65,2.65,9.65,5.65,9.51,5.92,9.55,6.23,9.77,6.45,10.08,6.49,10.35,6.35,13.35,3.35,13.48,3.13,13.48,2.87,13.35,2.65]]},siren:{e:1,p:[[12,14,12.31,14.05,12.59,14.19,12.81,14.41,12.95,14.69,13,15,13,16,3,16,3,15,3.05,14.69,3.19,14.41,3.41,14.19,3.69,14.05,4,14],[8,5,8.35,5.02,8.69,5.06,9.04,5.14,9.37,5.24,9.69,5.37,10,5.54,10.29,5.72,10.57,5.94,10.83,6.17,11.06,6.43,11.28,6.71,11.46,7,11.63,7.31,11.76,7.63,11.86,7.96,11.94,8.31,11.98,8.65,12,9,12,13,4,13,4,9,4.02,8.65,4.06,8.31,4.14,7.96,4.24,7.63,4.37,7.31,4.54,7,4.72,6.71,4.94,6.43,5.17,6.17,5.43,5.94,5.71,5.72,6,5.54,6.31,5.37,6.63,5.24,6.96,5.14,7.31,5.06,7.65,5.02,8,5],[8,10,6,8,6,12],[8,10,10,12,10,8],[.29,3.79,.55,3.61,.84,3.51,1.16,3.51,1.45,3.61,1.71,3.79,2.71,4.79,2.9,5.05,3,5.35,3,5.66,2.9,5.96,2.72,6.22,2.46,6.4,2.16,6.5,1.85,6.5,1.55,6.4,1.29,6.21,.29,5.21,.11,4.95,.01,4.66,.01,4.34,.11,4.05,.29,3.79],[14.29,3.79,14.55,3.6,14.85,3.5,15.16,3.5,15.46,3.6,15.72,3.78,15.9,4.04,16,4.34,16,4.65,15.9,4.95,15.71,5.21,14.71,6.21,14.45,6.4,14.15,6.5,13.84,6.5,13.54,6.4,13.28,6.22,13.1,5.96,13,5.66,13,5.35,13.1,5.05,13.29,4.79],[8,0,8.31,.05,8.59,.19,8.81,.41,8.95,.69,9,1,9,2.5,8.94,2.84,8.77,3.14,8.5,3.37,8.17,3.48,7.83,3.48,7.5,3.37,7.23,3.14,7.06,2.84,7,2.5,7,1,7.05,.69,7.19,.41,7.41,.19,7.69,.05,8,0]]},skull:{e:0,p:[[8,1,8.34,1.01,8.69,1.03,9.03,1.08,9.37,1.13,9.7,1.21,10.03,1.3,10.36,1.41,10.68,1.53,10.99,1.67,11.3,1.83,11.6,2,11.89,2.18,12.17,2.38,12.44,2.59,12.7,2.81,12.95,3.05,13.19,3.3,13.41,3.56,13.62,3.83,13.82,4.11,14,4.4,14.17,4.7,14.33,5.01,14.47,5.32,14.59,5.64,14.7,5.97,14.79,6.3,14.87,6.63,14.92,6.97,14.97,7.31,14.99,7.66,15,8,15,11,14.97,11.35,14.88,11.68,14.73,12,14.53,12.29,14.29,12.53,14,12.73,13.68,12.88,13.35,12.97,13,13,12,13,12,15,10,15,10,13,9,13,9,15,7,15,7,13,6,13,6,15,4,15,4,13,3,13,2.65,12.97,2.32,12.88,2,12.73,1.71,12.53,1.47,12.29,1.27,12,1.12,11.68,1.03,11.35,1,11,1,8,1.01,7.66,1.03,7.31,1.08,6.97,1.13,6.63,1.21,6.3,1.3,5.97,1.41,5.64,1.53,5.32,1.67,5.01,1.83,4.7,2,4.4,2.18,4.11,2.38,3.83,2.59,3.56,2.81,3.3,3.05,3.05,3.3,2.81,3.56,2.59,3.83,2.38,4.11,2.18,4.4,2,4.7,1.83,5.01,1.67,5.32,1.53,5.64,1.41,5.97,1.3,6.3,1.21,6.63,1.13,6.97,1.08,7.31,1.03,7.66,1.01,8,1],[8,10,7.66,10.06,7.36,10.23,7.13,10.5,7.02,10.83,7.02,11.17,7.13,11.5,7.36,11.77,7.66,11.94,8,12,8.34,11.94,8.64,11.77,8.87,11.5,8.98,11.17,8.98,10.83,8.87,10.5,8.64,10.23,8.34,10.06,8,10],[5,6,4.65,6.03,4.32,6.12,4,6.27,3.71,6.47,3.47,6.71,3.27,7,3.12,7.32,3.03,7.65,3,8,3.03,8.35,3.12,8.68,3.27,9,3.47,9.29,3.71,9.53,4,9.73,4.32,9.88,4.65,9.97,5,10,5.35,9.97,5.68,9.88,6,9.73,6.29,9.53,6.53,9.29,6.73,9,6.88,8.68,6.97,8.35,7,8,6.97,7.65,6.88,7.32,6.73,7,6.53,6.71,6.29,6.47,6,6.27,5.68,6.12,5.35,6.03,5,6],[11,6,10.65,6.03,10.32,6.12,10,6.27,9.71,6.47,9.47,6.71,9.27,7,9.12,7.32,9.03,7.65,9,8,9.03,8.35,9.12,8.68,9.27,9,9.47,9.29,9.71,9.53,10,9.73,10.32,9.88,10.65,9.97,11,10,11.35,9.97,11.68,9.88,12,9.73,12.29,9.53,12.53,9.29,12.73,9,12.88,8.68,12.97,8.35,13,8,12.97,7.65,12.88,7.32,12.73,7,12.53,6.71,12.29,6.47,12,6.27,11.68,6.12,11.35,6.03,11,6]]},skull_and_crossbones:{e:0,p:[[13.68,10.05,14.02,10.01,14.35,10.09,14.64,10.27,14.85,10.54,14.95,10.86,14.95,11.2,14.83,11.52,14.61,11.78,14.32,11.95,11.16,13,14.32,14.05,14.61,14.22,14.83,14.48,14.95,14.8,14.95,15.14,14.85,15.46,14.64,15.73,14.35,15.91,14.02,15.99,13.68,15.95,8,14.05,2.32,15.95,2,16.01,1.68,15.97,1.39,15.83,1.16,15.61,1.02,15.33,.96,15.01,1.02,14.7,1.16,14.41,1.39,14.19,1.68,14.05,4.84,13,1.68,11.95,1.39,11.81,1.16,11.59,1.02,11.3,.96,10.99,1.02,10.67,1.16,10.39,1.39,10.17,1.68,10.03,2,9.99,2.32,10.05,8,11.95],[8,0,8.34,.01,8.68,.05,9.02,.1,9.35,.19,9.67,.29,9.99,.41,10.3,.56,10.6,.73,10.88,.92,11.16,1.12,11.41,1.35,11.65,1.59,11.88,1.84,12.08,2.12,12.27,2.4,12.44,2.7,12.59,3.01,12.71,3.33,12.81,3.65,12.9,3.98,12.95,4.32,12.99,4.66,13,5,13,6.4,12.97,6.71,12.88,7.02,12.73,7.29,12.52,7.54,12.28,7.74,12,7.88,12,10,10,10,10,8,9,8,9,10,7,10,7,8,6,8,6,10,4,10,4,7.88,3.72,7.74,3.48,7.54,3.28,7.3,3.13,7.03,3.03,6.73,3,6.4,3,5,3.01,4.66,3.05,4.32,3.1,3.98,3.19,3.65,3.29,3.33,3.41,3.01,3.56,2.7,3.73,2.4,3.92,2.12,4.12,1.84,4.35,1.59,4.59,1.35,4.84,1.12,5.12,.92,5.4,.73,5.7,.56,6.01,.41,6.33,.29,6.65,.19,6.98,.1,7.32,.05,7.66,.01,8,0],[5.5,3,5.17,3.04,4.85,3.15,4.56,3.33,4.33,3.56,4.15,3.85,4.04,4.17,4,4.5,4.04,4.83,4.15,5.15,4.33,5.44,4.56,5.67,4.85,5.85,5.17,5.96,5.5,6,5.83,5.96,6.15,5.85,6.44,5.67,6.67,5.44,6.85,5.15,6.96,4.83,7,4.5,6.96,4.17,6.85,3.85,6.67,3.56,6.44,3.33,6.15,3.15,5.83,3.04,5.5,3],[10.5,3,10.17,3.04,9.85,3.15,9.56,3.33,9.33,3.56,9.15,3.85,9.04,4.17,9,4.5,9.04,4.83,9.15,5.15,9.33,5.44,9.56,5.67,9.85,5.85,10.17,5.96,10.5,6,10.83,5.96,11.15,5.85,11.44,5.67,11.67,5.44,11.85,5.15,11.96,4.83,12,4.5,11.96,4.17,11.85,3.85,11.67,3.56,11.44,3.33,11.15,3.15,10.83,3.04,10.5,3]]},sledgehammer:{e:0,p:[[9,8.41,2.71,14.71,2.42,14.9,2.09,14.98,1.75,14.95,1.44,14.81,1.19,14.56,1.05,14.25,1.02,13.91,1.1,13.58,1.29,13.29,7.59,7],[9.29,.71,9.55,.52,9.84,.43,10.16,.43,10.45,.52,10.71,.71,12.29,2.29,12.55,2.1,12.85,2,13.16,2,13.46,2.1,13.72,2.28,13.9,2.54,14,2.84,14,3.15,13.9,3.45,13.71,3.71,15.29,5.29,15.48,5.55,15.57,5.84,15.57,6.16,15.48,6.45,15.29,6.71,12.71,9.29,12.45,9.48,12.16,9.57,11.84,9.57,11.55,9.48,11.29,9.29,6.71,4.71,6.52,4.45,6.43,4.16,6.43,3.84,6.52,3.55,6.71,3.29]]},snail:{e:0,p:[[4.5,1,4.75,1.07,4.93,1.25,5,1.5,5,10.97,5.02,11.24,5.07,11.51,5.17,11.78,5.32,12.04,5.51,12.28,5.75,12.53,6.01,12.75,6.29,12.97,6.58,13.16,6.88,13.34,7.19,13.49,7.51,13.63,7.83,13.74,8.17,13.84,8.51,13.91,8.85,13.96,9.2,13.99,9.54,14,9.89,13.99,10.24,13.95,10.58,13.9,10.92,13.82,11.25,13.72,11.57,13.6,11.89,13.45,12.2,13.29,12.5,13.11,12.78,12.92,13.05,12.7,13.31,12.47,13.55,12.22,13.78,11.95,13.99,11.68,14.18,11.39,14.43,11.61,14.64,11.87,14.81,12.16,14.92,12.47,14.99,12.8,14.99,13.13,14.94,13.46,14.84,13.78,14.68,14.07,14.48,14.34,14.24,14.57,13.96,14.75,13.66,14.89,13.33,14.97,13,15,6,15,5.66,14.99,5.32,14.95,4.98,14.9,4.65,14.81,4.33,14.71,4.01,14.59,3.7,14.44,3.4,14.27,3.12,14.08,2.84,13.88,2.59,13.65,2.35,13.41,2.12,13.16,1.92,12.88,1.73,12.6,1.56,12.3,1.41,11.99,1.29,11.67,1.19,11.35,1.1,11.02,1.05,10.68,1.01,10.34,1,10,1,1.5,1.1,1.21,1.35,1.02,1.65,1.02,1.9,1.21,2,1.5,2,4.27,2.32,4.12,2.65,4.03,3,4,3.35,4.03,3.68,4.12,4,4.27,4,1.5,4.07,1.25,4.25,1.07,4.5,1],[9.5,4,9.85,4.01,10.2,4.05,10.54,4.12,10.87,4.21,11.2,4.33,11.52,4.48,11.83,4.65,12.12,4.84,12.39,5.05,12.65,5.29,12.89,5.54,13.11,5.81,13.31,6.1,13.48,6.4,13.63,6.72,13.76,7.04,13.86,7.38,13.93,7.72,13.98,8.06,14,8.41,13.99,8.76,13.96,9.11,13.9,9.45,13.81,9.79,13.7,10.12,13.56,10.44,13.4,10.75,13.21,11.04,13,11.32,12.78,11.59,12.53,11.83,12.26,12.06,11.98,12.26,11.68,12.44,11.37,12.6,11.04,12.73,10.71,12.83,10.37,12.92,10.03,12.97,9.68,13,9.33,13,8.98,12.97,8.64,12.92,8.3,12.84,7.96,12.73,7.64,12.6,7.33,12.44,7.03,12.26,6.75,12.06,6.48,11.83,6.23,11.59,6,11.33,6,8.5,6.02,8.16,6.09,7.83,6.21,7.5,6.36,7.2,6.56,6.92,6.79,6.67,7.06,6.46,7.35,6.28,7.66,6.14,7.99,6.05,8.33,6.01,8.67,6.01,9.01,6.05,9.34,6.14,9.65,6.28,9.94,6.46,10.21,6.67,10.44,6.92,10.64,7.2,10.79,7.5,10.91,7.83,10.98,8.16,11,8.5,10.96,8.84,10.85,9.16,10.66,9.45,10.41,9.69,10.12,9.87,9.79,9.97,9.45,10,9.11,9.95,8.81,9.98,8.58,10.17,8.51,10.46,8.61,10.74,8.85,10.92,9.17,10.98,9.5,11,9.83,10.98,10.15,10.91,10.46,10.81,10.75,10.67,11.02,10.48,11.27,10.27,11.48,10.02,11.67,9.75,11.81,9.46,11.91,9.15,11.98,8.83,12,8.5,11.98,8.16,11.93,7.82,11.85,7.48,11.73,7.16,11.59,6.85,11.41,6.56,11.21,6.28,10.97,6.02,10.72,5.79,10.44,5.59,10.15,5.41,9.84,5.27,9.52,5.15,9.18,5.07,8.84,5.02,8.5,5,8.16,5.02,7.82,5.07,7.48,5.15,7.16,5.27,6.85,5.41,6.56,5.59,6.28,5.79,6.03,6.03,6,6.05,6,6,6,5.85,5.98,5.69,6.2,5.44,6.44,5.2,6.7,4.98,6.97,4.78,7.25,4.6,7.55,4.44,7.86,4.31,8.17,4.2,8.5,4.11,8.83,4.05,9.16,4.01,9.5,4]]},snowflake:{e:0,p:[[8,1,8.31,1.05,8.59,1.19,8.81,1.41,8.95,1.69,9,2,9,3,9.5,3,9.79,3.1,9.98,3.35,9.98,3.65,9.79,3.9,9.5,4,9,4,9,6.23,10.93,5.08,10.71,4.7,10.65,4.4,10.78,4.12,11.04,3.96,11.35,4,11.58,4.2,11.79,4.56,12.49,4.14,12.81,4.03,13.15,4.02,13.47,4.14,13.74,4.35,13.92,4.65,13.98,4.99,13.93,5.33,13.77,5.63,13.51,5.86,12.79,6.29,13.08,6.8,13.15,7.1,13.02,7.39,12.75,7.54,12.44,7.51,12.21,7.3,11.93,6.81,9.94,8,11.93,9.19,12.21,8.7,12.44,8.5,12.75,8.46,13.02,8.62,13.14,8.9,13.08,9.2,12.79,9.71,13.52,10.14,13.77,10.37,13.93,10.67,13.98,11.01,13.92,11.35,13.74,11.65,13.47,11.86,13.15,11.98,12.81,11.97,12.49,11.86,11.79,11.44,11.58,11.8,11.35,12.01,11.04,12.04,10.77,11.89,10.65,11.6,10.71,11.3,10.93,10.92,9,9.77,9,12,9.5,12,9.79,12.1,9.98,12.35,9.98,12.65,9.79,12.9,9.5,13,9,13,9,14,8.94,14.34,8.77,14.64,8.5,14.87,8.17,14.98,7.83,14.98,7.5,14.87,7.23,14.64,7.06,14.34,7,14,7,13,6.5,13,6.21,12.9,6.02,12.65,6.02,12.35,6.21,12.1,6.5,12,7,12,7,9.77,5.07,10.92,5.29,11.3,5.35,11.6,5.22,11.88,4.96,12.04,4.65,12,4.42,11.8,4.21,11.44,3.52,11.86,3.19,11.97,2.85,11.98,2.53,11.86,2.26,11.65,2.08,11.35,2.02,11.01,2.07,10.67,2.23,10.37,2.49,10.14,3.21,9.71,2.92,9.2,2.86,8.9,2.98,8.62,3.25,8.46,3.56,8.5,3.79,8.7,4.07,9.19,6.06,8,4.07,6.81,3.79,7.3,3.56,7.5,3.25,7.53,2.98,7.38,2.86,7.1,2.92,6.8,3.21,6.29,2.49,5.86,2.23,5.63,2.07,5.33,2.02,4.99,2.08,4.65,2.26,4.35,2.53,4.14,2.85,4.02,3.19,4.03,3.52,4.14,4.21,4.56,4.42,4.2,4.65,3.99,4.96,3.96,5.23,4.11,5.35,4.4,5.29,4.7,5.07,5.08,7,6.23,7,4,6.5,4,6.21,3.9,6.02,3.65,6.02,3.35,6.21,3.1,6.5,3,7,3,7,2,7.05,1.69,7.19,1.41,7.41,1.19,7.69,1.05,8,1]]},spade:{e:0,p:[[13.45,5.67,13.7,5.91,13.94,6.16,14.16,6.44,14.35,6.73,14.52,7.03,14.66,7.35,14.78,7.67,14.88,8.01,14.95,8.35,14.99,8.69,15,9.04,14.98,9.37,14.93,9.7,14.83,10.02,14.71,10.32,14.55,10.61,14.35,10.89,14.13,11.13,13.89,11.35,13.62,11.55,13.32,11.71,13.02,11.83,12.7,11.93,12.37,11.98,12.04,12,11.62,12,11.29,11.98,10.96,11.93,10.64,11.85,10.32,11.74,10.02,11.59,9.74,11.42,9.47,11.22,9.22,11,9,10.75,9,11,9.02,11.34,9.08,11.67,9.17,11.99,9.3,12.3,9.46,12.6,9.65,12.87,9.88,13.12,10.13,13.35,10.4,13.54,10.7,13.7,11.01,13.83,11.33,13.92,11.66,13.98,12,14,12,15,4,15,4,14,4.34,13.98,4.67,13.92,4.99,13.83,5.3,13.7,5.6,13.54,5.87,13.35,6.12,13.12,6.35,12.87,6.54,12.6,6.7,12.3,6.83,11.99,6.92,11.67,6.98,11.34,7,11,7,10.75,6.78,11,6.53,11.22,6.26,11.42,5.98,11.59,5.68,11.74,5.36,11.85,5.04,11.93,4.71,11.98,4.38,12,3.96,12,3.63,11.98,3.3,11.93,2.98,11.83,2.68,11.71,2.38,11.55,2.11,11.35,1.87,11.13,1.65,10.89,1.45,10.62,1.29,10.32,1.17,10.02,1.07,9.7,1.02,9.37,1,9.04,1.01,8.72,1.05,8.4,1.1,8.09,1.18,7.78,1.28,7.48,1.41,7.19,1.55,6.9,1.71,6.63,1.89,6.37,2.09,6.12,2.31,5.89,2.55,5.67,8,1]]},spikes:{e:0,p:[[14,12,14.31,12.05,14.59,12.19,14.81,12.41,14.95,12.69,15,13,15,14,14.95,14.31,14.81,14.59,14.59,14.81,14.31,14.95,14,15,2,15,1.69,14.95,1.41,14.81,1.19,14.59,1.05,14.31,1,14,1,13,1.05,12.69,1.19,12.41,1.41,12.19,1.69,12.05,2,12],[6,11,2,11,4,1],[10,11,6,11,8,1],[14,11,10,11,12,1]]},spiral:{e:0,p:[[8,1,8.34,1.01,8.67,1.03,9.01,1.06,9.34,1.1,9.67,1.16,10,1.23,10.33,1.31,10.65,1.4,10.97,1.51,11.29,1.62,11.6,1.75,11.9,1.89,12.21,2.04,12.5,2.21,12.79,2.38,13.07,2.56,13.34,2.76,13.61,2.96,13.87,3.18,14.12,3.4,14.36,3.64,14.56,3.92,14.64,4.25,14.61,4.6,14.46,4.91,14.22,5.15,13.91,5.3,13.57,5.33,13.23,5.24,12.95,5.05,12.7,4.81,12.44,4.59,12.17,4.38,11.89,4.18,11.6,4,11.3,3.83,10.99,3.67,10.68,3.53,10.36,3.41,10.03,3.3,9.7,3.21,9.37,3.13,9.03,3.08,8.69,3.03,8.34,3.01,8,3,7.65,3.01,7.3,3.05,6.96,3.11,6.62,3.19,6.29,3.3,5.97,3.43,5.65,3.59,5.35,3.76,5.06,3.95,4.79,4.17,4.53,4.4,4.28,4.65,4.06,4.92,3.85,5.2,3.67,5.5,3.51,5.81,3.36,6.13,3.24,6.45,3.15,6.79,3.08,7.13,3.03,7.48,3,7.83,3,8.17,3.03,8.52,3.08,8.87,3.15,9.21,3.24,9.55,3.36,9.87,3.51,10.19,3.67,10.5,3.85,10.8,4.06,11.08,4.28,11.35,4.53,11.6,4.79,11.83,5.06,12.05,5.35,12.24,5.65,12.41,5.97,12.57,6.29,12.7,6.62,12.81,6.96,12.89,7.3,12.95,7.65,12.99,8,13,8.35,12.98,8.69,12.92,9.03,12.82,9.35,12.68,9.65,12.51,9.93,12.3,10.18,12.06,10.41,11.79,10.6,11.5,10.75,11.19,10.87,10.86,10.95,10.52,10.99,10.17,10.99,9.83,10.95,9.48,10.87,9.14,10.75,8.81,10.6,8.5,10.41,8.21,10.18,7.94,9.93,7.7,9.65,7.49,9.35,7.32,9.03,7.18,8.69,7.08,8.35,7.02,8,7,7.66,7.06,7.36,7.23,7.13,7.5,7.02,7.83,7.02,8.17,7.13,8.5,7.36,8.77,7.66,8.94,8,9,8.34,9.06,8.64,9.23,8.87,9.5,8.98,9.83,8.98,10.17,8.87,10.5,8.64,10.77,8.34,10.94,8,11,7.65,10.98,7.31,10.92,6.97,10.82,6.65,10.68,6.35,10.51,6.07,10.3,5.82,10.06,5.59,9.79,5.4,9.5,5.25,9.19,5.13,8.86,5.05,8.52,5.01,8.17,5.01,7.83,5.05,7.48,5.13,7.14,5.25,6.81,5.4,6.5,5.59,6.21,5.82,5.94,6.07,5.7,6.35,5.49,6.65,5.32,6.97,5.18,7.31,5.08,7.65,5.02,8,5,8.35,5.01,8.7,5.05,9.04,5.11,9.38,5.19,9.71,5.3,10.03,5.43,10.35,5.59,10.65,5.76,10.94,5.95,11.21,6.17,11.47,6.4,11.72,6.65,11.94,6.92,12.15,7.2,12.33,7.5,12.49,7.81,12.64,8.13,12.76,8.45,12.85,8.79,12.92,9.13,12.97,9.48,13,9.83,13,10.17,12.97,10.52,12.92,10.87,12.85,11.21,12.76,11.55,12.64,11.87,12.49,12.19,12.33,12.5,12.15,12.8,11.94,13.08,11.72,13.35,11.47,13.6,11.21,13.83,10.94,14.05,10.65,14.24,10.35,14.41,10.03,14.57,9.71,14.7,9.38,14.81,9.04,14.89,8.7,14.95,8.35,14.99,8,15,7.65,14.99,7.3,14.97,6.96,14.92,6.61,14.86,6.27,14.78,5.94,14.69,5.61,14.58,5.28,14.45,4.96,14.31,4.65,14.15,4.35,13.97,4.06,13.78,3.77,13.58,3.5,13.36,3.24,13.13,2.99,12.89,2.75,12.63,2.53,12.36,2.32,12.09,2.12,11.8,1.94,11.5,1.77,11.19,1.62,10.88,1.48,10.56,1.36,10.23,1.26,9.9,1.18,9.56,1.11,9.22,1.05,8.87,1.02,8.52,1,8.17,1,7.83,1.02,7.48,1.05,7.13,1.11,6.78,1.18,6.44,1.26,6.1,1.36,5.77,1.48,5.44,1.62,5.12,1.77,4.81,1.94,4.5,2.12,4.2,2.32,3.91,2.53,3.64,2.75,3.37,2.99,3.11,3.24,2.87,3.5,2.64,3.77,2.42,4.06,2.22,4.35,2.03,4.65,1.85,4.96,1.69,5.28,1.55,5.61,1.42,5.94,1.31,6.27,1.22,6.61,1.14,6.96,1.08,7.3,1.03,7.65,1.01,8,1]]},sprout:{e:0,p:[[3,2,3.34,2.01,3.68,2.05,4.02,2.1,4.35,2.19,4.68,2.29,5,2.42,5.31,2.56,5.6,2.73,5.89,2.92,6.16,3.13,6.42,3.35,6.66,3.59,6.89,3.85,7.09,4.13,7.28,4.41,7.45,4.71,7.59,5.02,7.72,5.34,7.82,5.67,7.9,6,8,6,8.02,5.65,8.06,5.31,8.14,4.96,8.24,4.63,8.37,4.31,8.54,4,8.72,3.71,8.94,3.43,9.17,3.17,9.43,2.94,9.71,2.72,10,2.54,10.31,2.37,10.63,2.24,10.96,2.14,11.31,2.06,11.65,2.02,12,2,15,2,14.99,2.34,14.95,2.68,14.9,3.02,14.81,3.35,14.71,3.67,14.59,3.99,14.44,4.3,14.27,4.6,14.08,4.88,13.88,5.16,13.65,5.41,13.41,5.65,13.16,5.88,12.88,6.08,12.6,6.27,12.3,6.44,11.99,6.59,11.67,6.71,11.35,6.81,11.02,6.9,10.68,6.95,10.34,6.99,10,7,9,7,9,14,7,14,7,7,5,7,4.65,6.98,4.31,6.94,3.96,6.86,3.63,6.76,3.31,6.63,3,6.46,2.71,6.28,2.43,6.06,2.17,5.83,1.94,5.57,1.72,5.29,1.54,5,1.37,4.69,1.24,4.37,1.14,4.04,1.06,3.69,1.02,3.35,1,3,1,2]]},square:{e:0,p:[[13,1,13.35,1.03,13.68,1.12,14,1.27,14.29,1.47,14.53,1.71,14.73,2,14.88,2.32,14.97,2.65,15,3,15,13,14.97,13.35,14.88,13.68,14.73,14,14.53,14.29,14.29,14.53,14,14.73,13.68,14.88,13.35,14.97,13,15,3,15,2.65,14.97,2.32,14.88,2,14.73,1.71,14.53,1.47,14.29,1.27,14,1.12,13.68,1.03,13.35,1,13,1,3,1.03,2.65,1.12,2.32,1.27,2,1.47,1.71,1.71,1.47,2,1.27,2.32,1.12,2.65,1.03,3,1]]},star:{e:0,p:[[7.54,1.16,7.72,.93,8,.85,8.28,.93,8.46,1.16,9.9,4.74,10.05,4.94,10.28,5.05,14.74,5.79,15.01,5.92,15.15,6.18,15.12,6.47,14.94,6.7,11.61,8.9,11.42,9.12,11.4,9.41,12.24,13.69,12.21,13.98,12.01,14.21,11.72,14.28,11.44,14.18,8.31,11.74,8,11.63,7.69,11.74,4.56,14.18,4.28,14.28,3.99,14.21,3.79,13.98,3.76,13.69,4.61,9.41,4.58,9.12,4.39,8.9,1.06,6.7,.88,6.47,.85,6.18,.99,5.92,1.26,5.79,5.72,5.05,5.95,4.94,6.11,4.74]]},stars:{e:0,p:[[6.5,8.75,9,10,6.5,11.25,5,15,3.5,11.25,1,10,3.5,8.75,5,5],[10,12,10.34,12.06,10.64,12.23,10.87,12.5,10.98,12.83,10.98,13.17,10.87,13.5,10.64,13.77,10.34,13.94,10,14,9.66,13.94,9.36,13.77,9.13,13.5,9.02,13.17,9.02,12.83,9.13,12.5,9.36,12.23,9.66,12.06,10,12],[13,9,13.34,9.06,13.64,9.23,13.87,9.5,13.98,9.83,13.98,10.17,13.87,10.5,13.64,10.77,13.34,10.94,13,11,12.66,10.94,12.36,10.77,12.13,10.5,12.02,10.17,12.02,9.83,12.13,9.5,12.36,9.23,12.66,9.06,13,9],[13.27,3.31,15,4,13.27,4.69,12.5,7,11.73,4.69,10,4,11.73,3.31,12.5,1],[3,2,3.34,2.06,3.64,2.23,3.87,2.5,3.98,2.83,3.98,3.17,3.87,3.5,3.64,3.77,3.34,3.94,3,4,2.66,3.94,2.36,3.77,2.13,3.5,2.02,3.17,2.02,2.83,2.13,2.5,2.36,2.23,2.66,2.06,3,2]]},steering_wheel:{e:0,p:[[8,1,8.35,1.01,8.7,1.03,9.04,1.08,9.39,1.14,9.73,1.22,10.06,1.31,10.39,1.42,10.72,1.55,11.04,1.69,11.35,1.85,11.65,2.03,11.94,2.22,12.23,2.42,12.5,2.64,12.76,2.87,13.01,3.11,13.25,3.37,13.47,3.64,13.68,3.91,13.88,4.2,14.06,4.5,14.23,4.81,14.38,5.12,14.52,5.44,14.64,5.77,14.74,6.1,14.82,6.44,14.89,6.78,14.95,7.13,14.98,7.48,15,7.83,15,8.17,14.98,8.52,14.95,8.87,14.89,9.22,14.82,9.56,14.74,9.9,14.64,10.23,14.52,10.56,14.38,10.88,14.23,11.19,14.06,11.5,13.88,11.8,13.68,12.09,13.47,12.36,13.25,12.63,13.01,12.89,12.76,13.13,12.5,13.36,12.23,13.58,11.94,13.78,11.65,13.97,11.35,14.15,11.04,14.31,10.72,14.45,10.39,14.58,10.06,14.69,9.73,14.78,9.39,14.86,9.04,14.92,8.7,14.97,8.35,14.99,8,15,7.65,14.99,7.3,14.97,6.96,14.92,6.61,14.86,6.27,14.78,5.94,14.69,5.61,14.58,5.28,14.45,4.96,14.31,4.65,14.15,4.35,13.97,4.06,13.78,3.77,13.58,3.5,13.36,3.24,13.13,2.99,12.89,2.75,12.63,2.53,12.36,2.32,12.09,2.12,11.8,1.94,11.5,1.77,11.19,1.62,10.88,1.48,10.56,1.36,10.23,1.26,9.9,1.18,9.56,1.11,9.22,1.05,8.87,1.02,8.52,1,8.17,1,7.83,1.02,7.48,1.05,7.13,1.11,6.78,1.18,6.44,1.26,6.1,1.36,5.77,1.48,5.44,1.62,5.12,1.77,4.81,1.94,4.5,2.12,4.2,2.32,3.91,2.53,3.64,2.75,3.37,2.99,3.11,3.24,2.87,3.5,2.64,3.77,2.42,4.06,2.22,4.35,2.03,4.65,1.85,4.96,1.69,5.28,1.55,5.61,1.42,5.94,1.31,6.27,1.22,6.61,1.14,6.96,1.08,7.3,1.03,7.65,1.01,8,1],[3,8,3.01,8.34,3.05,8.68,3.1,9.02,3.19,9.35,3.29,9.68,3.42,10,3.56,10.31,3.73,10.6,3.92,10.89,4.13,11.16,4.35,11.42,4.59,11.66,4.85,11.89,5.13,12.09,5.41,12.28,5.71,12.45,6.02,12.59,6.34,12.72,6.67,12.82,7,12.9,7,11,6.98,10.66,6.92,10.33,6.83,10.01,6.7,9.7,6.54,9.4,6.35,9.13,6.12,8.88,5.87,8.65,5.6,8.46,5.3,8.3,4.99,8.17,4.67,8.08,4.34,8.02,4,8],[12,8,11.66,8.02,11.33,8.08,11.01,8.17,10.7,8.3,10.4,8.46,10.13,8.65,9.88,8.88,9.65,9.13,9.46,9.4,9.3,9.7,9.17,10.01,9.08,10.33,9.02,10.66,9,11,9,12.9,9.31,12.83,9.61,12.74,9.9,12.63,10.18,12.5,10.45,12.36,10.72,12.2,10.97,12.02,11.21,11.83,11.44,11.63,11.65,11.41,11.86,11.18,12.04,10.94,12.22,10.69,12.37,10.42,12.52,10.15,12.64,9.87,12.75,9.57,12.84,9.27,12.91,8.96,12.96,8.65,12.99,8.33,13,8],[8,7,7.66,7.06,7.36,7.23,7.13,7.5,7.02,7.83,7.02,8.17,7.13,8.5,7.36,8.77,7.66,8.94,8,9,8.34,8.94,8.64,8.77,8.87,8.5,8.98,8.17,8.98,7.83,8.87,7.5,8.64,7.23,8.34,7.06,8,7],[8,3,7.66,3.01,7.32,3.05,6.98,3.1,6.65,3.18,6.33,3.29,6.01,3.41,5.7,3.56,5.41,3.73,5.12,3.91,4.85,4.12,4.59,4.34,4.35,4.58,4.13,4.84,3.92,5.11,3.73,5.4,3.56,5.69,3.42,6,12.58,6,12.44,5.69,12.27,5.4,12.08,5.11,11.87,4.84,11.65,4.58,11.41,4.34,11.15,4.12,10.88,3.91,10.59,3.73,10.3,3.56,9.99,3.41,9.67,3.29,9.35,3.18,9.02,3.1,8.68,3.05,8.34,3.01,8,3]]},sun:{e:0,p:[[8,4,8.35,4.02,8.69,4.06,9.04,4.14,9.37,4.24,9.69,4.37,10,4.54,10.29,4.72,10.57,4.94,10.83,5.17,11.06,5.43,11.28,5.71,11.46,6,11.63,6.31,11.76,6.63,11.86,6.96,11.94,7.31,11.98,7.65,12,8,11.98,8.35,11.94,8.69,11.86,9.04,11.76,9.37,11.63,9.69,11.46,10,11.28,10.29,11.06,10.57,10.83,10.83,10.57,11.06,10.29,11.28,10,11.46,9.69,11.63,9.37,11.76,9.04,11.86,8.69,11.94,8.35,11.98,8,12,7.65,11.98,7.31,11.94,6.96,11.86,6.63,11.76,6.31,11.63,6,11.46,5.71,11.28,5.43,11.06,5.17,10.83,4.94,10.57,4.72,10.29,4.54,10,4.37,9.69,4.24,9.37,4.14,9.04,4.06,8.69,4.02,8.35,4,8,4.02,7.65,4.06,7.31,4.14,6.96,4.24,6.63,4.37,6.31,4.54,6,4.72,5.71,4.94,5.43,5.17,5.17,5.43,4.94,5.71,4.72,6,4.54,6.31,4.37,6.63,4.24,6.96,4.14,7.31,4.06,7.65,4.02,8,4],[10,3,13,3,13,6,15,8,13,10,13,13,10,13,8,15,6,13,3,13,3,10,1,8,3,6,3,3,6,3,8,1],[8,3,7.65,3.01,7.3,3.05,6.96,3.11,6.62,3.19,6.29,3.3,5.97,3.43,5.65,3.59,5.35,3.76,5.06,3.95,4.79,4.17,4.53,4.4,4.28,4.65,4.06,4.92,3.85,5.2,3.67,5.5,3.51,5.81,3.36,6.13,3.24,6.45,3.15,6.79,3.08,7.13,3.03,7.48,3,7.83,3,8.17,3.03,8.52,3.08,8.87,3.15,9.21,3.24,9.55,3.36,9.87,3.51,10.19,3.67,10.5,3.85,10.8,4.06,11.08,4.28,11.35,4.53,11.6,4.79,11.83,5.06,12.05,5.35,12.24,5.65,12.41,5.97,12.57,6.29,12.7,6.62,12.81,6.96,12.89,7.3,12.95,7.65,12.99,8,13,8.35,12.99,8.7,12.95,9.04,12.89,9.38,12.81,9.71,12.7,10.03,12.57,10.35,12.41,10.65,12.24,10.94,12.05,11.21,11.83,11.47,11.6,11.72,11.35,11.94,11.08,12.15,10.8,12.33,10.5,12.49,10.19,12.64,9.87,12.76,9.55,12.85,9.21,12.92,8.87,12.97,8.52,13,8.17,13,7.83,12.97,7.48,12.92,7.13,12.85,6.79,12.76,6.45,12.64,6.13,12.49,5.81,12.33,5.5,12.15,5.2,11.94,4.92,11.72,4.65,11.47,4.4,11.21,4.17,10.94,3.95,10.65,3.76,10.35,3.59,10.03,3.43,9.71,3.3,9.38,3.19,9.04,3.11,8.7,3.05,8.35,3.01,8,3]]},sword:{e:0,p:[[7.5,13.5,6.5,14.5,4.5,12.5,2.21,14.79,1.94,14.94,1.64,14.97,1.35,14.86,1.14,14.65,1.03,14.36,1.06,14.06,1.21,13.79,3.5,11.5,1.5,9.5,2.5,8.5],[15,5,7.25,11.84,6.06,10.65,12.85,3.85,12.99,3.58,12.95,3.27,12.73,3.05,12.42,3.01,12.15,3.15,5.35,9.94,4.16,8.75,11,1,15,1]]},swords:{e:0,p:[[7.5,13.5,6.5,14.5,4.5,12.5,2.21,14.79,1.94,14.94,1.64,14.97,1.35,14.86,1.14,14.65,1.03,14.36,1.06,14.06,1.21,13.79,3.5,11.5,1.5,9.5,2.5,8.5],[14.5,9.5,12.5,11.5,14.79,13.79,14.94,14.06,14.97,14.36,14.86,14.65,14.65,14.86,14.36,14.97,14.06,14.94,13.79,14.79,11.5,12.5,9.5,14.5,8.5,13.5,13.5,8.5],[15,4,6.74,11.34,6.06,10.65,12.85,3.85,12.99,3.58,12.95,3.27,12.73,3.05,12.42,3.01,12.15,3.15,5.35,9.94,4.66,9.26,12,1,15,1],[9.94,10.65,9.26,11.34,8.75,10.89,9.51,10.22],[11.34,9.26,10.65,9.94,10.26,9.55,11.01,8.88],[7.33,4.75,6.45,5.74,3.85,3.15,3.58,3.01,3.27,3.05,3.05,3.27,3.01,3.58,3.15,3.85,5.78,6.49,4.91,7.47,1,4,1,1,4,1]]},tank:{e:0,p:[[11.5,9,11.84,9.02,12.17,9.09,12.5,9.21,12.8,9.36,13.08,9.56,13.33,9.79,13.54,10.06,13.72,10.35,13.86,10.66,13.95,10.99,13.99,11.33,13.99,11.67,13.95,12.01,13.86,12.34,13.72,12.65,13.54,12.94,13.33,13.21,13.08,13.44,12.8,13.64,12.5,13.79,12.17,13.91,11.84,13.98,11.5,14,3.5,14,3.16,13.98,2.83,13.91,2.5,13.79,2.2,13.64,1.92,13.44,1.67,13.21,1.46,12.94,1.28,12.65,1.14,12.34,1.05,12.01,1.01,11.67,1.01,11.33,1.05,10.99,1.14,10.66,1.28,10.35,1.46,10.06,1.67,9.79,1.92,9.56,2.2,9.36,2.5,9.21,2.83,9.09,3.16,9.02,3.5,9],[3.5,10,3.17,10.04,2.85,10.15,2.56,10.33,2.33,10.56,2.15,10.85,2.04,11.17,2,11.5,2.04,11.83,2.15,12.15,2.33,12.44,2.56,12.67,2.85,12.85,3.17,12.96,3.5,13,3.83,12.96,4.15,12.85,4.44,12.67,4.67,12.44,4.85,12.15,4.96,11.83,5,11.5,4.96,11.17,4.85,10.85,4.67,10.56,4.44,10.33,4.15,10.15,3.83,10.04,3.5,10],[7.5,10,7.17,10.04,6.85,10.15,6.56,10.33,6.33,10.56,6.15,10.85,6.04,11.17,6,11.5,6.04,11.83,6.15,12.15,6.33,12.44,6.56,12.67,6.85,12.85,7.17,12.96,7.5,13,7.83,12.96,8.15,12.85,8.44,12.67,8.67,12.44,8.85,12.15,8.96,11.83,9,11.5,8.96,11.17,8.85,10.85,8.67,10.56,8.44,10.33,8.15,10.15,7.83,10.04,7.5,10],[11.5,10,11.17,10.04,10.85,10.15,10.56,10.33,10.33,10.56,10.15,10.85,10.04,11.17,10,11.5,10.04,11.83,10.15,12.15,10.33,12.44,10.56,12.67,10.85,12.85,11.17,12.96,11.5,13,11.83,12.96,12.15,12.85,12.44,12.67,12.67,12.44,12.85,12.15,12.96,11.83,13,11.5,12.96,11.17,12.85,10.85,12.67,10.56,12.44,10.33,12.15,10.15,11.83,10.04,11.5,10],[12,6,12.31,6.05,12.59,6.19,12.81,6.41,12.95,6.69,13,7,13,8,2,8,2,7,2.05,6.69,2.19,6.41,2.41,6.19,2.69,6.05,3,6,3.81,2.76,3.91,2.51,4.07,2.3,4.27,2.14,4.51,2.04,4.78,2,8.22,2,8.49,2.04,8.73,2.14,8.93,2.3,9.09,2.51,9.19,2.76,9.25,3,15,3,15,5,9.75,5,10,6]]},target:{e:0,p:[[8,5,8.35,5.02,8.69,5.08,9.03,5.18,9.35,5.32,9.65,5.49,9.93,5.7,10.18,5.94,10.41,6.21,10.6,6.5,10.75,6.81,10.87,7.14,10.95,7.48,10.99,7.83,10.99,8.17,10.95,8.52,10.87,8.86,10.75,9.19,10.6,9.5,10.41,9.79,10.18,10.06,9.93,10.3,9.65,10.51,9.35,10.68,9.03,10.82,8.69,10.92,8.35,10.98,8,11,7.65,10.98,7.31,10.92,6.97,10.82,6.65,10.68,6.35,10.51,6.07,10.3,5.82,10.06,5.59,9.79,5.4,9.5,5.25,9.19,5.13,8.86,5.05,8.52,5.01,8.17,5.01,7.83,5.05,7.48,5.13,7.14,5.25,6.81,5.4,6.5,5.59,6.21,5.82,5.94,6.07,5.7,6.35,5.49,6.65,5.32,6.97,5.18,7.31,5.08,7.65,5.02,8,5],[8,7,7.66,7.06,7.36,7.23,7.13,7.5,7.02,7.83,7.02,8.17,7.13,8.5,7.36,8.77,7.66,8.94,8,9,8.34,8.94,8.64,8.77,8.87,8.5,8.98,8.17,8.98,7.83,8.87,7.5,8.64,7.23,8.34,7.06,8,7],[8,1,8.35,1.01,8.7,1.03,9.04,1.08,9.39,1.14,9.73,1.22,10.06,1.31,10.39,1.42,10.72,1.55,11.04,1.69,11.35,1.85,11.65,2.03,11.94,2.22,12.23,2.42,12.5,2.64,12.76,2.87,13.01,3.11,13.25,3.37,13.47,3.64,13.68,3.91,13.88,4.2,14.06,4.5,14.23,4.81,14.38,5.12,14.52,5.44,14.64,5.77,14.74,6.1,14.82,6.44,14.89,6.78,14.95,7.13,14.98,7.48,15,7.83,15,8.17,14.98,8.52,14.95,8.87,14.89,9.22,14.82,9.56,14.74,9.9,14.64,10.23,14.52,10.56,14.38,10.88,14.23,11.19,14.06,11.5,13.88,11.8,13.68,12.09,13.47,12.36,13.25,12.63,13.01,12.89,12.76,13.13,12.5,13.36,12.23,13.58,11.94,13.78,11.65,13.97,11.35,14.15,11.04,14.31,10.72,14.45,10.39,14.58,10.06,14.69,9.73,14.78,9.39,14.86,9.04,14.92,8.7,14.97,8.35,14.99,8,15,7.65,14.99,7.3,14.97,6.96,14.92,6.61,14.86,6.27,14.78,5.94,14.69,5.61,14.58,5.28,14.45,4.96,14.31,4.65,14.15,4.35,13.97,4.06,13.78,3.77,13.58,3.5,13.36,3.24,13.13,2.99,12.89,2.75,12.63,2.53,12.36,2.32,12.09,2.12,11.8,1.94,11.5,1.77,11.19,1.62,10.88,1.48,10.56,1.36,10.23,1.26,9.9,1.18,9.56,1.11,9.22,1.05,8.87,1.02,8.52,1,8.17,1,7.83,1.02,7.48,1.05,7.13,1.11,6.78,1.18,6.44,1.26,6.1,1.36,5.77,1.48,5.44,1.62,5.12,1.77,4.81,1.94,4.5,2.12,4.2,2.32,3.91,2.53,3.64,2.75,3.37,2.99,3.11,3.24,2.87,3.5,2.64,3.77,2.42,4.06,2.22,4.35,2.03,4.65,1.85,4.96,1.69,5.28,1.55,5.61,1.42,5.94,1.31,6.27,1.22,6.61,1.14,6.96,1.08,7.3,1.03,7.65,1.01,8,1],[8,3,7.65,3.01,7.3,3.05,6.96,3.11,6.62,3.19,6.29,3.3,5.97,3.43,5.65,3.59,5.35,3.76,5.06,3.95,4.79,4.17,4.53,4.4,4.28,4.65,4.06,4.92,3.85,5.2,3.67,5.5,3.51,5.81,3.36,6.13,3.24,6.45,3.15,6.79,3.08,7.13,3.03,7.48,3,7.83,3,8.17,3.03,8.52,3.08,8.87,3.15,9.21,3.24,9.55,3.36,9.87,3.51,10.19,3.67,10.5,3.85,10.8,4.06,11.08,4.28,11.35,4.53,11.6,4.79,11.83,5.06,12.05,5.35,12.24,5.65,12.41,5.97,12.57,6.29,12.7,6.62,12.81,6.96,12.89,7.3,12.95,7.65,12.99,8,13,8.35,12.99,8.7,12.95,9.04,12.89,9.38,12.81,9.71,12.7,10.03,12.57,10.35,12.41,10.65,12.24,10.94,12.05,11.21,11.83,11.47,11.6,11.72,11.35,11.94,11.08,12.15,10.8,12.33,10.5,12.49,10.19,12.64,9.87,12.76,9.55,12.85,9.21,12.92,8.87,12.97,8.52,13,8.17,13,7.83,12.97,7.48,12.92,7.13,12.85,6.79,12.76,6.45,12.64,6.13,12.49,5.81,12.33,5.5,12.15,5.2,11.94,4.92,11.72,4.65,11.47,4.4,11.21,4.17,10.94,3.95,10.65,3.76,10.35,3.59,10.03,3.43,9.71,3.3,9.38,3.19,9.04,3.11,8.7,3.05,8.35,3.01,8,3]]},tennis_ball:{e:0,p:[[5,8,4.99,8.35,4.96,8.7,4.91,9.03,4.84,9.37,4.76,9.69,4.65,10.01,4.53,10.32,4.4,10.62,4.24,10.92,4.08,11.2,3.89,11.47,3.7,11.73,3.49,11.98,3.26,12.22,3.03,12.45,2.78,12.66,2.56,12.4,2.35,12.13,2.16,11.85,1.97,11.56,1.81,11.27,1.66,10.96,1.52,10.65,1.4,10.33,1.29,10.01,1.2,9.68,1.13,9.35,1.07,9.02,1.03,8.68,1.01,8.34,1,8,1.01,7.64,1.04,7.29,1.08,6.95,1.14,6.61,1.22,6.27,1.31,5.94,1.42,5.62,1.54,5.31,1.67,5,1.83,4.7,1.99,4.41,2.17,4.13,2.36,3.85,2.56,3.59,2.78,3.34,3.03,3.56,3.27,3.79,3.5,4.03,3.71,4.29,3.91,4.55,4.1,4.83,4.27,5.12,4.42,5.42,4.55,5.72,4.67,6.03,4.77,6.35,4.85,6.68,4.92,7,4.96,7.33,4.99,7.67,5,8],[12.5,13.36,12.23,13.58,11.94,13.78,11.65,13.97,11.35,14.15,11.04,14.31,10.72,14.45,10.4,14.58,10.06,14.69,9.73,14.78,9.39,14.86,9.04,14.92,8.7,14.97,8.35,14.99,8,15,7.65,14.99,7.3,14.97,6.96,14.92,6.61,14.86,6.27,14.78,5.94,14.69,5.6,14.58,5.28,14.45,4.96,14.31,4.65,14.15,4.35,13.97,4.06,13.78,3.77,13.58,3.5,13.36,3.75,13.14,4,12.9,4.23,12.65,4.45,12.39,4.66,12.12,4.85,11.85,5.03,11.56,5.19,11.26,5.35,10.96,5.48,10.65,5.6,10.33,5.71,10.01,5.8,9.68,5.87,9.35,5.93,9.01,5.97,8.68,5.99,8.34,6,8,5.99,7.66,5.97,7.32,5.93,6.99,5.87,6.65,5.8,6.32,5.71,5.99,5.6,5.67,5.48,5.35,5.35,5.04,5.2,4.74,5.03,4.44,4.85,4.15,4.66,3.87,4.45,3.61,4.23,3.35,4,3.1,3.75,2.86,3.5,2.64,3.77,2.42,4.06,2.22,4.35,2.03,4.65,1.85,4.96,1.69,5.28,1.55,5.6,1.42,5.94,1.31,6.27,1.22,6.61,1.14,6.96,1.08,7.3,1.03,7.65,1.01,8,1,8.34,1.01,8.68,1.03,9.01,1.07,9.34,1.13,9.66,1.2,9.97,1.28,10.28,1.38,10.59,1.49,10.88,1.62,11.17,1.76,11.46,1.91,11.73,2.08,11.99,2.25,12.25,2.44,12.5,2.64,12.25,2.86,12,3.1,11.77,3.35,11.55,3.61,11.34,3.88,11.15,4.15,10.97,4.44,10.81,4.74,10.65,5.04,10.52,5.35,10.4,5.67,10.29,5.99,10.2,6.32,10.13,6.65,10.07,6.99,10.03,7.32,10.01,7.66,10,8,10.01,8.34,10.03,8.67,10.07,9,10.13,9.32,10.19,9.64,10.28,9.96,10.37,10.27,10.49,10.57,10.61,10.86,10.75,11.15,10.9,11.43,11.06,11.7,11.23,11.97,11.42,12.22,11.61,12.47,11.82,12.71,12.04,12.93,12.26,13.15,12.5,13.36],[15,8,14.99,8.36,14.96,8.71,14.92,9.05,14.86,9.39,14.78,9.73,14.69,10.06,14.59,10.38,14.46,10.69,14.33,11,14.17,11.3,14.01,11.59,13.83,11.87,13.64,12.14,13.44,12.41,13.22,12.66,12.97,12.44,12.73,12.21,12.5,11.97,12.29,11.71,12.09,11.45,11.9,11.17,11.74,10.88,11.58,10.58,11.45,10.28,11.33,9.96,11.23,9.65,11.15,9.32,11.08,9,11.04,8.67,11.01,8.33,11,8,11.01,7.65,11.04,7.3,11.09,6.97,11.16,6.63,11.24,6.31,11.35,5.99,11.47,5.68,11.6,5.38,11.76,5.08,11.92,4.8,12.11,4.53,12.3,4.27,12.51,4.02,12.74,3.78,12.97,3.55,13.22,3.34,13.44,3.6,13.65,3.87,13.85,4.15,14.03,4.43,14.19,4.73,14.34,5.04,14.48,5.35,14.6,5.66,14.71,5.99,14.8,6.32,14.87,6.65,14.93,6.98,14.97,7.32,14.99,7.66,15,8]]},thumbs_up:{e:0,p:[[4,14,2,14,1.69,13.95,1.41,13.81,1.19,13.59,1.05,13.31,1,13,1,9,1.05,8.69,1.19,8.41,1.41,8.19,1.69,8.05,2,8,4,8],[7.21,2.32,7.41,2.06,7.67,1.86,7.97,1.72,8.3,1.65,8.63,1.67,8.95,1.77,9.24,1.93,9.48,2.16,9.65,2.45,9.76,2.76,9.79,3.09,9.74,3.42,9,6,13.11,6,13.43,6.03,13.75,6.1,14.04,6.23,14.31,6.4,14.55,6.61,14.76,6.86,14.92,7.14,15.03,7.44,15.1,7.75,15.11,8.07,15.07,8.39,14.99,8.7,13.49,12.7,13.34,13.01,13.14,13.3,12.89,13.54,12.61,13.74,12.29,13.88,11.96,13.97,11.61,14,5,14,5,7.66,5.01,7.34,5.04,7.01,5.08,6.69,5.14,6.38,5.22,6.06,5.31,5.75,5.42,5.45,5.55,5.15,5.7,4.86,5.86,4.57]]},thunderstorm:{e:0,p:[[8,9,11,9,6,15,7,11,4,11,9,5],[8,1,8.35,1.02,8.69,1.06,9.04,1.14,9.37,1.24,9.69,1.37,10,1.54,10.29,1.72,10.57,1.94,10.83,2.17,11.06,2.43,11.28,2.71,11.46,3,11.63,3.31,11.76,3.63,11.86,3.96,11.94,4.31,11.98,4.65,12,5,12,6,12.5,6,12.84,6.02,13.17,6.09,13.5,6.21,13.8,6.36,14.08,6.56,14.33,6.79,14.54,7.06,14.72,7.35,14.86,7.66,14.95,7.99,14.99,8.33,14.99,8.67,14.95,9.01,14.86,9.34,14.72,9.65,14.54,9.94,14.33,10.21,14.08,10.44,13.8,10.64,13.5,10.79,13.17,10.91,12.84,10.98,12.5,11,10.64,11,11.77,9.64,11.93,9.36,12,9.05,11.96,8.73,11.83,8.44,11.6,8.2,11.32,8.05,11,8,9.28,8,9.97,5.24,10,4.91,9.91,4.58,9.72,4.31,9.45,4.11,9.13,4.01,8.8,4.02,8.48,4.14,8.23,4.36,3.23,10.36,3.06,10.66,3,11,3,10.66,2.69,10.5,2.4,10.3,2.14,10.08,1.89,9.83,1.67,9.56,1.48,9.27,1.32,8.96,1.19,8.64,1.09,8.3,1.03,7.96,1,7.61,1.01,7.26,1.05,6.92,1.12,6.58,1.23,6.25,1.37,5.93,1.54,5.62,1.75,5.34,1.97,5.08,2.23,4.84,2.5,4.63,2.8,4.44,3.11,4.29,3.44,4.16,3.78,4.08,4.12,4.02,4.21,3.7,4.33,3.4,4.48,3.1,4.65,2.81,4.84,2.54,5.05,2.29,5.29,2.06,5.54,1.84,5.81,1.65,6.09,1.48,6.39,1.34,6.7,1.22,7.02,1.12,7.34,1.05,7.67,1.01,8,1]]},toilet:{e:0,p:[[4,1,4.31,1.05,4.59,1.19,4.81,1.41,4.95,1.69,5,2,5,9,14,9,13.99,9.34,13.96,9.67,13.92,10,13.85,10.33,13.77,10.66,13.66,10.98,13.54,11.29,13.41,11.6,13.25,11.9,13.08,12.19,12.89,12.47,12.69,12.74,12.48,12.99,12.24,13.24,12,13.47,12,15,4,15,4,13.47,3.76,13.24,3.53,13,3.31,12.74,3.11,12.48,2.93,12.2,2.76,11.91,2.6,11.62,2.46,11.31,2.34,11,2,11,1.69,10.95,1.41,10.81,1.19,10.59,1.05,10.31,1,10,1,2,1.05,1.69,1.19,1.41,1.41,1.19,1.69,1.05,2,1],[14,6,14.34,6.06,14.64,6.23,14.87,6.5,14.98,6.83,14.98,7.17,14.87,7.5,14.64,7.77,14.34,7.94,14,8,7,8,6.66,7.94,6.36,7.77,6.13,7.5,6.02,7.17,6.02,6.83,6.13,6.5,6.36,6.23,6.66,6.06,7,6]]},torch:{e:0,p:[[11,5,11.31,5.05,11.59,5.19,11.81,5.41,11.95,5.69,12,6,12,7.7,11.96,7.99,11.83,8.25,10.34,10.5,10.19,10.75,10.09,11.03,10.02,11.31,10,11.61,10,15,6,15,6,11.61,5.98,11.31,5.91,11.03,5.81,10.75,5.66,10.5,4.17,8.25,4.04,7.99,4,7.7,4,6,4.05,5.69,4.19,5.41,4.41,5.19,4.69,5.05,5,5],[8,9,7.66,9.06,7.36,9.23,7.13,9.5,7.02,9.83,7.02,10.17,7.13,10.5,7.36,10.77,7.66,10.94,8,11,8.34,10.94,8.64,10.77,8.87,10.5,8.98,10.17,8.98,9.83,8.87,9.5,8.64,9.23,8.34,9.06,8,9],[3.29,1.29,3.55,1.11,3.84,1.01,4.16,1.01,4.45,1.11,4.71,1.29,5.71,2.29,5.9,2.58,5.98,2.91,5.95,3.25,5.81,3.56,5.56,3.81,5.25,3.95,4.91,3.98,4.58,3.9,4.29,3.71,3.29,2.71,3.11,2.45,3.01,2.16,3.01,1.84,3.11,1.55,3.29,1.29],[11.29,1.29,11.55,1.1,11.85,1,12.16,1,12.46,1.1,12.72,1.28,12.9,1.54,13,1.84,13,2.15,12.9,2.45,12.71,2.71,11.71,3.71,11.45,3.9,11.15,4,10.84,4,10.54,3.9,10.28,3.72,10.1,3.46,10,3.16,10,2.85,10.1,2.55,10.29,2.29],[8,0,8.31,.05,8.59,.19,8.81,.41,8.95,.69,9,1,9,2.5,8.94,2.84,8.77,3.14,8.5,3.37,8.17,3.48,7.83,3.48,7.5,3.37,7.23,3.14,7.06,2.84,7,2.5,7,1,7.05,.69,7.19,.41,7.41,.19,7.69,.05,8,0]]},tortoise:{e:1,p:[[14.16,4.01,14.49,4.06,14.81,4.17,15.11,4.34,15.38,4.55,15.6,4.8,15.78,5.09,15.91,5.41,15.98,5.74,16,6.08,15.96,6.42,15.86,6.74,15.7,7.05,15.5,7.32,15.26,7.55,14.98,7.75,14.67,7.89,14.34,7.97,14,8,13.97,8,13.92,8.32,13.85,8.64,13.76,8.95,13.64,9.26,13.5,9.55,13.34,9.84,13.16,10.11,12.97,10.37,12.75,10.61,12.51,10.84,12.26,11.05,12,11.24,12,13,11.95,13.31,11.81,13.59,11.59,13.81,11.31,13.95,11,14,10,14,9.69,13.95,9.41,13.81,9.19,13.59,9.05,13.31,9,13,9,12,5,12,5,13,4.95,13.31,4.81,13.59,4.59,13.81,4.31,13.95,4,14,3,14,2.69,13.95,2.41,13.81,2.19,13.59,2.05,13.31,2,13,2,12.08,10.52,9.79,10.82,9.68,11.11,9.52,11.37,9.32,11.59,9.08,11.76,8.8,11.89,8.5,11.97,8.19,12,7.86,12,6.5,12,6.38,12.01,6.24,12,6.11,12,6,12,4.29,12,4.27,12.31,4.12,12.65,4.03,13,4,14,4,14.08,4,14.16,4.01],[13.5,5,13.25,5.07,13.07,5.25,13,5.5,13,6.5,13.1,6.79,13.35,6.98,13.65,6.98,13.9,6.79,14,6.5,14,5.5,13.93,5.25,13.75,5.07,13.5,5],[5.05,2.46,5.39,2.38,5.73,2.31,6.08,2.27,6.42,2.24,6.77,2.24,7.12,2.25,7.46,2.28,7.8,2.33,8.14,2.39,8.48,2.48,8.81,2.58,9.14,2.7,9.46,2.83,9.77,2.99,10.07,3.16,10.36,3.34,10.65,3.54,10.84,3.75,10.96,4.01,11,4.29,11,6,11,6.08,11.01,6.17,11.01,6.24,11.01,6.32,11,6.41,11,6.5,11,7.86,10.95,8.18,10.79,8.47,10.56,8.69,10.26,8.83,1.68,11.13,1.37,11.16,1.07,11.09,.79,10.94,.59,10.7,.46,10.42,.38,10.09,.32,9.75,.27,9.42,.24,9.08,.24,8.74,.24,8.4,.27,8.06,.32,7.72,.38,7.38,.46,7.05,.55,6.73,.67,6.41,.8,6.09,.94,5.79,1.11,5.49,1.28,5.2,1.48,4.92,1.68,4.65,1.91,4.39,2.14,4.14,2.39,3.91,2.65,3.68,2.92,3.48,3.2,3.28,3.49,3.11,3.79,2.94,4.09,2.8,4.41,2.67,4.73,2.55,5.05,2.46],[1.37,9.93,1.42,10.16,1.39,10.03,1.36,9.9]]},tower:{e:0,p:[[13,15,10,15,10,12,9.97,11.65,9.88,11.32,9.73,11,9.53,10.71,9.29,10.47,9,10.27,8.68,10.12,8.35,10.03,8,10,7.65,10.03,7.32,10.12,7,10.27,6.71,10.47,6.47,10.71,6.27,11,6.12,11.32,6.03,11.65,6,12,6,15,3,15,4,6,12,6],[5,1,5,3,7,3,7,1,9,1,9,3,11,3,11,1,12,1,12.31,1.05,12.59,1.19,12.81,1.41,12.95,1.69,13,2,13,4,12.95,4.31,12.81,4.59,12.59,4.81,12.31,4.95,12,5,4,5,3.69,4.95,3.41,4.81,3.19,4.59,3.05,4.31,3,4,3,2,3.05,1.69,3.19,1.41,3.41,1.19,3.69,1.05,4,1]]},traffic_cone:{e:0,p:[[14,12,14.31,12.05,14.59,12.19,14.81,12.41,14.95,12.69,15,13,15,14,14.95,14.31,14.81,14.59,14.59,14.81,14.31,14.95,14,15,2,15,1.69,14.95,1.41,14.81,1.19,14.59,1.05,14.31,1,14,1,13,1.05,12.69,1.19,12.41,1.41,12.19,1.69,12.05,2,12],[13,11,3,11,4.5,6,11.5,6],[9.26,1,9.57,1.05,9.85,1.2,10.08,1.43,10.21,1.71,10.6,3,5.4,3,5.79,1.71,5.92,1.43,6.15,1.2,6.43,1.05,6.74,1]]},tree:{e:0,p:[[8,1,8.35,1.02,8.69,1.06,9.04,1.14,9.37,1.24,9.69,1.37,10,1.54,10.29,1.72,10.57,1.94,10.83,2.17,11.06,2.43,11.28,2.71,11.46,3,11.63,3.31,11.76,3.63,11.86,3.96,11.94,4.31,11.98,4.65,12,5,12,5.04,12.33,5.1,12.66,5.19,12.97,5.32,13.27,5.48,13.55,5.66,13.82,5.87,14.06,6.11,14.28,6.37,14.47,6.65,14.64,6.94,14.78,7.25,14.88,7.58,14.95,7.91,15,8.24,15,8.58,14.98,8.92,14.92,9.25,14.83,9.58,14.71,9.9,14.56,10.2,14.39,10.49,14.18,10.76,13.95,11.01,13.7,11.23,13.42,11.43,13.13,11.6,12.82,11.74,12.5,11.85,12.17,11.94,11.84,11.98,11.5,12,9,12,9,15,7,15,7,12,4.5,12,4.16,11.98,3.83,11.94,3.5,11.86,3.18,11.74,2.87,11.6,2.58,11.43,2.3,11.23,2.05,11.01,1.82,10.76,1.61,10.49,1.43,10.2,1.28,9.9,1.16,9.58,1.08,9.25,1.02,8.92,.99,8.58,1,8.24,1.04,7.91,1.12,7.58,1.22,7.25,1.36,6.94,1.52,6.65,1.72,6.37,1.94,6.11,2.18,5.87,2.44,5.66,2.73,5.48,3.03,5.32,3.34,5.19,3.67,5.1,4,5.04,4,5,4.02,4.65,4.06,4.31,4.14,3.96,4.24,3.63,4.37,3.31,4.54,3,4.72,2.71,4.94,2.43,5.17,2.17,5.43,1.94,5.71,1.72,6,1.54,6.31,1.37,6.63,1.24,6.96,1.14,7.31,1.06,7.65,1.02,8,1]]},tree_evergreen:{e:0,p:[[7.62,1.44,7.86,1.29,8.14,1.29,8.38,1.44,13.29,7.18,13.41,7.43,13.37,7.71,13.18,7.92,12.91,8,10.57,8,13.29,11.18,13.41,11.43,13.37,11.71,13.18,11.92,12.91,12,9,12,9,15,7,15,7,12,3.09,12,2.82,11.92,2.63,11.71,2.59,11.43,2.71,11.18,5.43,8,3.09,8,2.82,7.92,2.63,7.71,2.59,7.43,2.71,7.18]]},triangle:{e:0,p:[[7.13,2.5,7.36,2.23,7.66,2.06,8,2,8.34,2.06,8.64,2.23,8.87,2.5,14.93,13,15.05,13.33,15.05,13.67,14.93,14,14.7,14.27,14.4,14.44,14.06,14.5,1.94,14.5,1.6,14.44,1.3,14.27,1.07,14,.95,13.67,.95,13.33,1.07,13]]},trophy:{e:0,p:[[12.91,2,15,2,15.31,2.05,15.59,2.19,15.81,2.41,15.95,2.69,16,3,16,5,15.98,5.34,15.92,5.67,15.83,5.99,15.7,6.3,15.54,6.6,15.35,6.87,15.12,7.12,14.87,7.35,14.6,7.54,14.3,7.7,13.99,7.83,13.67,7.92,13.34,7.98,13,8,12.36,8,12.36,8.02,12.32,8.36,12.25,8.69,12.15,9.02,12.03,9.34,11.88,9.65,11.71,9.94,11.52,10.23,11.31,10.49,11.07,10.74,10.82,10.97,10.55,11.18,10.26,11.37,9.96,11.54,9.65,11.68,9.33,11.79,9,11.88,9,13,11,13,12,14,12,15,4,15,4,14,5,13,7,13,7,11.88,6.67,11.79,6.35,11.68,6.04,11.54,5.74,11.37,5.45,11.18,5.18,10.97,4.93,10.74,4.69,10.49,4.48,10.23,4.29,9.94,4.12,9.65,3.97,9.34,3.85,9.02,3.75,8.69,3.68,8.36,3.64,8.02,3.64,8,3,8,2.85,8,2.52,7.96,2.2,7.89,1.9,7.79,1.6,7.65,1.32,7.49,1.06,7.29,.82,7.07,.61,6.82,.43,6.55,.28,6.26,.16,5.96,.07,5.65,.02,5.32,0,5,0,3,.04,2.71,.17,2.45,.36,2.23,.61,2.08,.9,2.01,1,2,3.09,2,3,1,13,1],[2,5,2.05,5.31,2.19,5.59,2.41,5.81,2.69,5.95,3,6,3.45,6,3.27,4,2,4],[12.55,6,13,6,13.31,5.95,13.59,5.81,13.81,5.59,13.95,5.31,14,5,14,4,12.73,4]]},ufo:{e:0,p:[[6.79,8.04,10.73,9.09,13,15,1,15,6.5,8],[13.44,5.68,13.61,5.83,13.84,6.06,14.05,6.31,14.23,6.58,14.39,6.87,14.51,7.17,14.61,7.48,14.67,7.8,14.7,8.12,14.69,8.45,14.66,8.77,14.59,9.09,3,5.99,3.1,5.68,3.23,5.38,3.39,5.09,3.58,4.83,3.79,4.58,4.03,4.36,4.29,4.16,4.56,3.99,4.86,3.85,5.16,3.73,5.48,3.65,5.71,3.61],[6.93,2.9,7.04,2.57,7.19,2.25,7.37,1.95,7.59,1.68,7.84,1.43,8.11,1.22,8.41,1.03,8.72,.89,9.05,.78,9.4,.71,9.74,.68,10.09,.69,10.44,.74,10.77,.83,11.1,.96,11.41,1.12,11.69,1.32,11.95,1.55,12.18,1.81,12.38,2.1,12.55,2.41,12.68,2.73,12.77,3.07,12.82,3.41,12.83,3.76,12.8,4.11,12.73,4.45]]},umbrella:{e:0,p:[[9,12.5,8.98,12.84,8.91,13.17,8.79,13.5,8.64,13.8,8.44,14.08,8.21,14.33,7.94,14.54,7.65,14.72,7.34,14.86,7.01,14.95,6.67,14.99,6.33,14.99,5.99,14.95,5.66,14.86,5.35,14.72,5.06,14.54,4.79,14.33,4.56,14.08,4.36,13.8,4.21,13.5,4.09,13.17,4.02,12.84,4,12.5,4,12,4.06,11.66,4.23,11.36,4.5,11.13,4.83,11.02,5.17,11.02,5.5,11.13,5.77,11.36,5.94,11.66,6,12,6,12.5,6.1,12.79,6.35,12.98,6.65,12.98,6.9,12.79,7,12.5,7,9,9,9],[8,1,8.31,1.05,8.59,1.19,8.81,1.41,8.95,1.69,9,2,9,2.07,9.34,2.13,9.68,2.2,10.01,2.29,10.34,2.4,10.66,2.52,10.97,2.66,11.28,2.82,11.58,2.99,11.87,3.17,12.16,3.37,12.43,3.58,12.69,3.8,12.94,4.04,13.18,4.29,13.4,4.55,13.62,4.82,13.81,5.1,14,5.39,14.17,5.69,14.32,6,14.46,6.31,14.59,6.64,14.7,6.96,14.79,7.29,14.86,7.63,14.92,7.97,14.97,8.31,14.99,8.66,15,9,14.69,9,14.51,8.78,14.32,8.59,14.08,8.41,13.83,8.27,13.56,8.15,13.27,8.07,12.97,8.02,12.67,8,12.36,8.02,12.06,8.07,11.77,8.15,11.5,8.27,11.25,8.41,11.02,8.59,10.82,8.78,10.65,9,10.02,9,9.85,8.78,9.65,8.59,9.42,8.41,9.16,8.27,8.89,8.15,8.6,8.07,8.3,8.02,8,8,7.7,8.02,7.4,8.07,7.11,8.15,6.83,8.27,6.58,8.41,6.35,8.59,6.15,8.78,5.98,9,5.35,9,5.18,8.78,4.98,8.59,4.75,8.41,4.5,8.27,4.23,8.15,3.93,8.07,3.64,8.02,3.33,8,3.03,8.02,2.73,8.07,2.44,8.15,2.17,8.27,1.91,8.41,1.68,8.59,1.48,8.78,1.32,9,1,9,1.01,8.66,1.03,8.31,1.08,7.97,1.14,7.63,1.21,7.29,1.3,6.96,1.41,6.64,1.54,6.31,1.68,6,1.83,5.69,2,5.39,2.19,5.1,2.38,4.82,2.6,4.55,2.82,4.29,3.06,4.04,3.31,3.8,3.57,3.58,3.84,3.37,4.13,3.17,4.42,2.99,4.72,2.82,5.03,2.66,5.34,2.52,5.66,2.4,5.99,2.29,6.32,2.2,6.66,2.13,7,2.07,7,2,7.05,1.69,7.19,1.41,7.41,1.19,7.69,1.05,8,1]]},vortex:{e:0,p:[[10,1,10.34,1.06,10.64,1.23,10.87,1.5,10.98,1.83,10.98,2.17,10.87,2.5,10.64,2.77,10.34,2.94,10,3,9.69,3.01,9.39,3.04,9.08,3.09,9.42,3.15,9.75,3.22,10.08,3.32,10.4,3.43,10.72,3.55,11.03,3.69,11.34,3.85,11.63,4.02,11.92,4.2,12.2,4.4,12.47,4.61,12.73,4.84,12.97,5.07,13.21,5.32,13.43,5.58,13.64,5.85,13.83,6.13,14.01,6.42,14.18,6.72,14.34,7.02,14.47,7.34,14.6,7.65,14.7,7.98,14.79,8.31,14.87,8.64,14.92,8.98,14.97,9.32,14.99,9.66,15,10,14.94,10.34,14.77,10.64,14.5,10.87,14.17,10.98,13.83,10.98,13.5,10.87,13.23,10.64,13.06,10.34,13,10,12.99,9.69,12.96,9.39,12.91,9.08,12.85,9.42,12.78,9.75,12.68,10.08,12.57,10.4,12.45,10.72,12.31,11.03,12.15,11.34,11.98,11.63,11.8,11.92,11.6,12.2,11.39,12.47,11.16,12.72,10.93,12.97,10.68,13.21,10.42,13.43,10.15,13.64,9.87,13.83,9.58,14.01,9.28,14.18,8.98,14.33,8.66,14.47,8.34,14.59,8.02,14.7,7.69,14.79,7.36,14.87,7.02,14.92,6.68,14.97,6.34,14.99,6,15,5.66,14.94,5.36,14.77,5.13,14.5,5.02,14.17,5.02,13.83,5.13,13.5,5.36,13.23,5.66,13.06,6,13,6.31,12.99,6.61,12.96,6.92,12.91,6.58,12.85,6.25,12.78,5.92,12.68,5.6,12.57,5.28,12.45,4.97,12.31,4.66,12.15,4.37,11.98,4.08,11.8,3.8,11.6,3.53,11.39,3.27,11.16,3.03,10.93,2.79,10.68,2.57,10.42,2.36,10.15,2.17,9.87,1.99,9.58,1.82,9.28,1.66,8.98,1.53,8.66,1.4,8.34,1.3,8.02,1.21,7.69,1.13,7.36,1.08,7.02,1.03,6.68,1.01,6.34,1,6,1.06,5.66,1.23,5.36,1.5,5.13,1.83,5.02,2.17,5.02,2.5,5.13,2.77,5.36,2.94,5.66,3,6,3.01,6.31,3.04,6.61,3.09,6.92,3.15,6.58,3.22,6.25,3.32,5.92,3.43,5.6,3.55,5.28,3.69,4.97,3.85,4.66,4.02,4.37,4.2,4.08,4.4,3.8,4.61,3.53,4.84,3.27,5.07,3.03,5.32,2.79,5.58,2.57,5.85,2.36,6.13,2.17,6.42,1.98,6.72,1.82,7.02,1.66,7.34,1.53,7.66,1.4,7.98,1.3,8.31,1.21,8.64,1.13,8.98,1.07,9.32,1.03,9.66,1.01,10,1],[8,5,7.65,5.02,7.31,5.08,6.97,5.18,6.65,5.32,6.35,5.49,6.07,5.7,5.82,5.94,5.59,6.21,5.4,6.5,5.25,6.81,5.13,7.14,5.05,7.48,5.01,7.83,5.01,8.17,5.05,8.52,5.13,8.86,5.25,9.19,5.4,9.5,5.59,9.79,5.82,10.06,6.07,10.3,6.35,10.51,6.65,10.68,6.97,10.82,7.31,10.92,7.65,10.98,8,11,8.35,10.98,8.69,10.92,9.03,10.82,9.35,10.68,9.65,10.51,9.93,10.3,10.18,10.06,10.41,9.79,10.6,9.5,10.75,9.19,10.87,8.86,10.95,8.52,10.99,8.17,10.99,7.83,10.95,7.48,10.87,7.14,10.75,6.81,10.6,6.5,10.41,6.21,10.18,5.94,9.93,5.7,9.65,5.49,9.35,5.32,9.03,5.18,8.69,5.08,8.35,5.02,8,5]]},wheel:{e:0,p:[[9.07,4.15,9.39,4.25,9.7,4.38,10,4.54,10.28,4.72,10.55,4.92,10.8,5.15,9.87,6.77,9.79,6.87,9.71,6.97,9.73,7,9.75,7.03,9.87,7.01,10,7,11.87,7,11.94,7.33,11.99,7.66,12,8,11.99,8.34,11.94,8.67,11.87,9,10,9,9.87,8.99,9.75,8.97,9.73,9,9.71,9.03,9.79,9.13,9.87,9.23,10.8,10.85,10.55,11.08,10.28,11.28,10,11.46,9.7,11.62,9.39,11.75,9.07,11.85,8.13,10.23,8.08,10.12,8.04,10,8,10,7.96,10,7.92,10.12,7.87,10.23,6.93,11.85,6.61,11.75,6.3,11.62,6,11.46,5.72,11.28,5.45,11.08,5.2,10.85,6.13,9.23,6.21,9.13,6.29,9.03,6.27,9,6.25,8.97,6.13,8.99,6,9,4.13,9,4.06,8.67,4.01,8.34,4,8,4.01,7.66,4.06,7.33,4.13,7,6,7,6.13,7.01,6.25,7.03,6.29,6.97,6.2,6.87,6.13,6.77,5.2,5.15,5.45,4.92,5.72,4.72,6,4.54,6.3,4.38,6.61,4.25,6.93,4.15,7.87,5.77,7.92,5.88,7.96,6,8,6,8.04,6,8.08,5.88,8.13,5.77],[8,7,7.66,7.06,7.36,7.23,7.13,7.5,7.02,7.83,7.02,8.17,7.13,8.5,7.36,8.77,7.66,8.94,8,9,8.34,8.94,8.64,8.77,8.87,8.5,8.98,8.17,8.98,7.83,8.87,7.5,8.64,7.23,8.34,7.06,8,7],[8,1,8.35,1.01,8.7,1.03,9.04,1.08,9.39,1.14,9.73,1.22,10.06,1.31,10.39,1.42,10.72,1.55,11.04,1.69,11.35,1.85,11.65,2.03,11.94,2.22,12.23,2.42,12.5,2.64,12.76,2.87,13.01,3.11,13.25,3.37,13.47,3.64,13.68,3.91,13.88,4.2,14.06,4.5,14.23,4.81,14.38,5.12,14.52,5.44,14.64,5.77,14.74,6.1,14.82,6.44,14.89,6.78,14.95,7.13,14.98,7.48,15,7.83,15,8.17,14.98,8.52,14.95,8.87,14.89,9.22,14.82,9.56,14.74,9.9,14.64,10.23,14.52,10.56,14.38,10.88,14.23,11.19,14.06,11.5,13.88,11.8,13.68,12.09,13.47,12.36,13.25,12.63,13.01,12.89,12.76,13.13,12.5,13.36,12.23,13.58,11.94,13.78,11.65,13.97,11.35,14.15,11.04,14.31,10.72,14.45,10.39,14.58,10.06,14.69,9.73,14.78,9.39,14.86,9.04,14.92,8.7,14.97,8.35,14.99,8,15,7.65,14.99,7.3,14.97,6.96,14.92,6.61,14.86,6.27,14.78,5.94,14.69,5.61,14.58,5.28,14.45,4.96,14.31,4.65,14.15,4.35,13.97,4.06,13.78,3.77,13.58,3.5,13.36,3.24,13.13,2.99,12.89,2.75,12.63,2.53,12.36,2.32,12.09,2.12,11.8,1.94,11.5,1.77,11.19,1.62,10.88,1.48,10.56,1.36,10.23,1.26,9.9,1.18,9.56,1.11,9.22,1.05,8.87,1.02,8.52,1,8.17,1,7.83,1.02,7.48,1.05,7.13,1.11,6.78,1.18,6.44,1.26,6.1,1.36,5.77,1.48,5.44,1.62,5.12,1.77,4.81,1.94,4.5,2.12,4.2,2.32,3.91,2.53,3.64,2.75,3.37,2.99,3.11,3.24,2.87,3.5,2.64,3.77,2.42,4.06,2.22,4.35,2.03,4.65,1.85,4.96,1.69,5.28,1.55,5.61,1.42,5.94,1.31,6.27,1.22,6.61,1.14,6.96,1.08,7.3,1.03,7.65,1.01,8,1],[8,3,7.65,3.01,7.3,3.05,6.96,3.11,6.62,3.19,6.29,3.3,5.97,3.43,5.65,3.59,5.35,3.76,5.06,3.95,4.79,4.17,4.53,4.4,4.28,4.65,4.06,4.92,3.85,5.2,3.67,5.5,3.51,5.81,3.36,6.13,3.24,6.45,3.15,6.79,3.08,7.13,3.03,7.48,3,7.83,3,8.17,3.03,8.52,3.08,8.87,3.15,9.21,3.24,9.55,3.36,9.87,3.51,10.19,3.67,10.5,3.85,10.8,4.06,11.08,4.28,11.35,4.53,11.6,4.79,11.83,5.06,12.05,5.35,12.24,5.65,12.41,5.97,12.57,6.29,12.7,6.62,12.81,6.96,12.89,7.3,12.95,7.65,12.99,8,13,8.35,12.99,8.7,12.95,9.04,12.89,9.38,12.81,9.71,12.7,10.03,12.57,10.35,12.41,10.65,12.24,10.94,12.05,11.21,11.83,11.47,11.6,11.72,11.35,11.94,11.08,12.15,10.8,12.33,10.5,12.49,10.19,12.64,9.87,12.76,9.55,12.85,9.21,12.92,8.87,12.97,8.52,13,8.17,13,7.83,12.97,7.48,12.92,7.13,12.85,6.79,12.76,6.45,12.64,6.13,12.49,5.81,12.33,5.5,12.15,5.2,11.94,4.92,11.72,4.65,11.47,4.4,11.21,4.17,10.94,3.95,10.65,3.76,10.35,3.59,10.03,3.43,9.71,3.3,9.38,3.19,9.04,3.11,8.7,3.05,8.35,3.01,8,3]]},wind:{e:0,p:[[9,9,9.35,9.02,9.69,9.08,10.02,9.18,10.34,9.32,10.65,9.49,10.92,9.7,11.18,9.94,11.4,10.2,11.59,10.49,11.75,10.81,11.87,11.13,11.95,11.47,11.99,11.82,12,12.16,11.96,12.51,11.88,12.85,11.76,13.18,11.6,13.49,11.41,13.78,11.19,14.05,10.94,14.29,10.66,14.5,10.36,14.67,10.04,14.81,9.71,14.91,9.37,14.98,9.02,15,8.67,14.98,8.33,14.92,7.99,14.83,7.67,14.69,7.37,14.52,7.09,14.31,6.83,14.08,6.61,13.81,6.42,13.52,6.29,13.2,6.29,12.85,6.41,12.52,6.63,12.25,6.93,12.08,7.27,12.02,7.61,12.07,7.91,12.24,8.14,12.51,8.36,12.77,8.67,12.94,9.01,13,9.35,12.94,9.65,12.76,9.87,12.5,9.99,12.17,9.98,11.82,9.87,11.5,9.64,11.23,9.34,11.06,9,11,2,11,1.66,10.94,1.36,10.77,1.13,10.5,1.02,10.17,1.02,9.83,1.13,9.5,1.36,9.23,1.66,9.06,2,9],[10.64,1.11,10.98,1.04,11.33,1,11.68,1,12.03,1.04,12.37,1.11,12.7,1.21,13.02,1.35,13.33,1.51,13.62,1.71,13.88,1.94,14.13,2.19,14.34,2.46,14.53,2.75,14.69,3.06,14.82,3.39,14.91,3.72,14.97,4.07,15,4.41,14.99,4.76,14.95,5.11,14.87,5.45,14.76,5.78,14.61,6.1,14.44,6.4,14.24,6.68,14,6.94,13.75,7.18,13.47,7.39,13.17,7.57,12.86,7.73,12.53,7.84,12.19,7.93,11.85,7.98,11.5,8,2,8,1.66,7.94,1.36,7.77,1.13,7.5,1.02,7.17,1.02,6.83,1.13,6.5,1.36,6.23,1.66,6.06,2,6,11.5,6,11.84,5.96,12.15,5.85,12.44,5.67,12.68,5.43,12.86,5.14,12.96,4.82,13,4.48,12.96,4.15,12.84,3.83,12.66,3.55,12.41,3.31,12.12,3.14,11.8,3.03,11.47,3,11.13,3.05,10.81,3.17,10.53,3.35,10.3,3.6,10.13,3.89,10.03,4.21,9.9,4.54,9.67,4.8,9.37,4.97,9.03,5.02,8.69,4.95,8.39,4.78,8.17,4.5,8.06,4.18,8.06,3.83,8.14,3.51,8.25,3.2,8.39,2.9,8.55,2.61,8.74,2.34,8.96,2.09,9.19,1.87,9.45,1.66,9.73,1.48,10.02,1.33,10.33,1.2,10.64,1.11]]},wing:{e:0,p:[[14.99,2.72,14.98,2.45,14.9,2.21,14.75,2,14.55,1.84,14.32,1.74,14.06,1.69,13.79,1.7,13.53,1.79,13.27,1.91,13.01,2.03,12.74,2.15,12.45,2.27,12.15,2.4,11.84,2.52,11.53,2.65,11.21,2.77,10.89,2.88,10.56,2.99,10.22,3.1,9.89,3.2,9.55,3.29,9.22,3.37,8.89,3.44,8.56,3.5,8.26,3.55,7.96,3.59,7.65,3.63,7.34,3.67,7.02,3.7,6.7,3.74,6.38,3.77,6.05,3.79,5.72,3.83,5.4,3.89,5.09,3.96,4.78,4.05,4.48,4.16,4.18,4.28,3.9,4.42,3.62,4.58,3.36,4.75,3.1,4.93,2.86,5.13,2.63,5.34,2.41,5.56,2.21,5.79,2.02,6.04,1.85,6.3,1.69,6.56,1.55,6.84,1.42,7.13,1.31,7.42,1.22,7.72,1.15,8.03,1.1,8.35,1.07,8.67,1.06,9,1.06,9.5,1.07,9.98,1.1,10.43,1.14,10.85,1.21,11.24,1.3,11.6,1.4,11.92,1.52,12.22,1.65,12.49,1.8,12.74,1.97,12.96,2.15,13.16,2.34,13.33,2.54,13.48,2.76,13.61,2.99,13.72,3.23,13.81,3.47,13.88,3.73,13.93,4,13.97,4.27,13.99,4.56,14,4.9,13.98,5.24,13.94,5.56,13.87,5.86,13.77,6.16,13.64,6.43,13.49,6.69,13.31,6.93,13.12,7.15,12.9,7.35,12.66,7.53,12.4,7.68,12.13,7.81,11.84,7.92,11.53,5.14,11.99,4.83,11.95,4.61,11.73,4.56,11.43,4.7,11.15,4.97,11.01,7.97,10.51,8.01,10.5,8.06,10.5,8.5,10.42,8.91,10.32,9.3,10.2,9.65,10.07,9.98,9.93,10.28,9.77,10.55,9.6,10.8,9.42,11.02,9.22,11.22,9.02,11.4,8.8,11.55,8.57,11.68,8.33,11.79,8.07,11.88,7.81,11.95,7.54,8.18,8.49,7.88,8.45,7.66,8.25,7.59,7.96,7.69,7.69,7.94,7.52,11.94,6.52,12,6.5,12.06,6.5,12.45,6.36,12.8,6.19,13.12,6.01,13.41,5.82,13.67,5.61,13.9,5.39,14.1,5.16,14.28,4.92,14.43,4.66,14.57,4.4,14.68,4.13,14.77,3.86,14.85,3.58,14.91,3.3,14.96,3.01,14.99,2.72]]},wrench:{e:0,p:[[11,1,11.33,1.01,11.66,1.06,11.98,1.12,12.29,1.21,10,3.5,10.5,5.5,12.5,6,14.79,3.71,14.88,4.04,14.95,4.37,14.99,4.71,15,5.05,14.98,5.4,14.93,5.73,14.85,6.07,14.75,6.39,14.62,6.7,14.46,7.01,14.27,7.29,14.07,7.57,13.84,7.82,13.59,8.05,13.32,8.26,13.03,8.44,12.73,8.6,12.42,8.74,12.09,8.85,11.76,8.93,11.42,8.98,11.08,9,10.74,8.99,10.4,8.95,10.07,8.89,9.74,8.8,9.42,8.68,4.6,14.3,4.35,14.54,4.07,14.74,3.76,14.88,3.42,14.97,3.08,15,3,15,2.65,14.97,2.32,14.88,2,14.73,1.71,14.53,1.47,14.29,1.27,14,1.12,13.68,1.03,13.35,1,13,1,12.92,1.03,12.58,1.12,12.24,1.26,11.93,1.46,11.65,1.7,11.4,7.32,6.58,7.2,6.26,7.11,5.93,7.04,5.59,7.01,5.25,7,4.9,7.02,4.56,7.08,4.22,7.16,3.89,7.27,3.56,7.4,3.25,7.57,2.94,7.76,2.66,7.97,2.39,8.21,2.14,8.46,1.91,8.74,1.7,9.03,1.52,9.33,1.36,9.65,1.23,9.98,1.13,10.32,1.06,10.66,1.01,11,1],[3,12,2.66,12.06,2.36,12.23,2.13,12.5,2.02,12.83,2.02,13.17,2.13,13.5,2.36,13.77,2.66,13.94,3,14,3.34,13.94,3.64,13.77,3.87,13.5,3.98,13.17,3.98,12.83,3.87,12.5,3.64,12.23,3.34,12.06,3,12]]}};function Po(n){let e=2166136261;n=String(n);for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e^=e>>>16,e=Math.imul(e,2246822507),e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16,e>>>0}var ys=class n{constructor(e){let t=typeof e=="number"?e>>>0:Po(e);this.seed=t;let i=()=>{t=t+2654435769|0;let s=t^t>>>16;return s=Math.imul(s,569420461),s^=s>>>15,s=Math.imul(s,1935289751),(s^s>>>15)>>>0};this.a=i(),this.b=i(),this.c=i(),this.d=i();for(let s=0;s<8;s++)this.u32()}u32(){this.a|=0,this.b|=0,this.c|=0,this.d|=0;let e=(this.a+this.b|0)+this.d|0;return this.d=this.d+1|0,this.a=this.b^this.b>>>9,this.b=this.c+(this.c<<3)|0,this.c=this.c<<21|this.c>>>11,this.c=this.c+e|0,e>>>0}f(){return this.u32()/4294967296}range(e,t){return e+(t-e)*this.f()}int(e,t){return e+Math.floor(this.f()*(t-e+1))}chance(e){return this.f()<e}sign(){return this.f()<.5?-1:1}pick(e){return e[Math.floor(this.f()*e.length)]}weighted(e){let t=0;for(let s of e)t+=s[1];let i=this.f()*t;for(let s of e)if((i-=s[1])<0)return s[0];return e[0][0]}gauss(){return Math.sqrt(-2*Math.log(1-this.f()))*Math.cos(6.283185307179586*this.f())}shuffle(e){for(let t=e.length-1;t>0;t--){let i=Math.floor(this.f()*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e}fork(e){return new n(Po(this.seed+":"+e))}};var{abs:Xe,min:je,max:rt,sqrt:Ai,sin:ri,cos:Ms,floor:Rt,round:si,hypot:vt,PI:Rn}=Math,Zt=(n,e=0,t=1)=>n<e?e:n>t?t:n,Do=(n,e,t)=>{let i=Zt((t-n)/(e-n));return i*i*(3-2*i)},vs=(n,e,t)=>n+(e-n)*t,Gn=n=>n-Rt(n),cn=(n,e,t)=>{let i=Math.imul(n+101,2654435761)^Math.imul(e+211,2246822519)^Math.imul(t+7,3266489917);return i=Math.imul(i^i>>>15,739982445),i^=i>>>13,i=Math.imul(i,695872825),((i^i>>>16)>>>0)/4294967296},At=(n,e,t)=>{let i=Rt(n),s=Rt(e),r=n-i,a=e-s,o=r*r*(3-2*r),l=a*a*(3-2*a);return vs(vs(cn(i,s,t),cn(i+1,s,t),o),vs(cn(i,s+1,t),cn(i+1,s+1,t),o),l)},No={flat:{name:"Flat",h:n=>.62,band:[.14,.86]},round:{name:"Round",h:n=>.25+.75*Ai(rt(0,1-(2*n-1)**2)),band:[.22,.78]},scoop:{name:"Scoop",h:n=>n<.16?.9+.1*ri(n/.16*Rn):n>.88?.42:.9-.62*ri((n-.16)/.72*Rn*.62),band:[.26,.82]},steps:{name:"Steps",h:n=>[1,.76,.52,.3][je(3,Rt(n*4))],band:[.04,.46]},ridge:{name:"Ridge",h:n=>n<.5?.3+1.3*n:.95-1.3*(n-.5),band:[.2,.8]},slope:{name:"Slope",h:n=>1-.75*n,band:[.16,.84]},wave:{name:"Wave",h:n=>.56+.4*ri(n*Rn*2-.3)*(1-.25*n),band:[.08,.5]},double:{name:"Double",h:n=>n<.3?.3+.7*Ai(rt(0,1-((n-.15)/.15)**2)):n>.74?.3+.6*Ai(rt(0,1-((n-.87)/.13)**2)):.34,band:[.32,.72]},box:{name:"Box",h:n=>n<.14?1:n>.88?.8:.36,band:[.18,.84]},boards:{name:"Boards",h:n=>.6,band:[.12,.88],butt:!0},logs:{name:"Logs",h:n=>.2+.8*Ai(rt(0,1-(2*n-1)**2)),band:[.24,.76],butt:!0}},X3=(n,e,t)=>{let i=At(n*.22,e*1.1,t)*3,s=At(n*.35+i,e*5.5,t+3),r=At(n*.9,e*13,t+5);return[(s-.5)*.3+(r>.74?-.13:0),(s-.5)*.05]},ai={wood:{name:"Wood",at:X3,kinds:["wood"]},planks:{name:"Planks",at:(n,e,t)=>{let s=Rt(n/11),r=je(Gn(n/11),1-Gn(n/11))*11,[a,o]=X3(n+s*40,e,t+s);return[a+(cn(s,1,t)-.5)*.22-(r<.3?.3:0),o-(r<.35?.12:0)]},kinds:["wood"]},bark:{name:"Bark",at:(n,e,t)=>{let i=Xe(At(n*.4,e*2.6+At(n*.8,1,t)*2,t)-.5)*2,s=Do(0,.3,i);return[(s-.75)*.5,(s-1)*.22]},kinds:["wood"],rough:.3},metal:{name:"Metal",at:(n,e,t)=>[(At(n*1.7,e*1.7,t)-.5)*.12,0],shine:1,kinds:["metal"]},hammered:{name:"Hammered",at:(n,e,t)=>{let i=Lo(n*.8,e*.8,t);return[(i[1]-.5)*.1,-.1*(1-je(1,i[0]*1.6))]},shine:.8,kinds:["metal"]},stone:{name:"Stone",at:(n,e,t)=>{let i=At(n*1.1,e*1.1,t),s=At(n*4.1,e*4.1,t+2);return[(i-.5)*.28+(s-.5)*.26+(s>.82?-.12:0),(i-.5)*.12]},kinds:["stone"]},marble:{name:"Marble",at:(n,e,t)=>{let i=Xe(At(n*.28+At(n*.7,e*.7,t)*2.4,e*.5,t+4)-.5);return[i<.045?-.3*(1-i/.045):(At(n*.4,e*.4,t)-.5)*.12,0]},shine:.35,kinds:["stone","paint"]},bricks:{bold:1,name:"Bricks",at:(n,e,t,i)=>{let s=i/rt(1,si(i/1.7)),r=Rt(e/s),a=n/3.6+r%2*.5,o=Rt(a),l=je(Gn(a),1-Gn(a))*3.6,c=je(Gn(e/s),1-Gn(e/s))*s,h=je(l,c);return h<.16?[-.32,-.2]:[(cn(o,r,t)-.5)*.4+(At(n*3,e*3,t)-.5)*.14,Do(.16,.5,h)*.08]},kinds:["stone","paint"]},smooth:{name:"Lacquer",at:()=>[0,0],shine:.5,kinds:["paint","leather"]},crystal:{bold:1,name:"Crystal",at:(n,e,t)=>{let i=Lo(n*.42,e*.42,t);return[(i[1]-.5)*.55+(i[2]<.09?.28:0),(i[1]-.5)*.1]},shine:.8,kinds:["gem"]},glow:{bold:1,name:"Lava",at:(n,e,t)=>{let i=Lo(n*.5,e*.5,t),s=1-Do(.02,.24,i[2]);return[-.5+s*.95+(At(n,e,t)-.5)*.1,-s*.2]},light:1,kinds:["paint","gem"]},candy:{bold:1,name:"Candy",at:(n,e,t)=>[Gn((n+e)/5)<.5?.3:-.14,0],shine:.6,kinds:["paint"]},scales:{name:"Scales",at:(n,e,t)=>{let i=-9,s=0;for(let r=0;r<2;r++)for(let a=0;a<2;a++){let o=Rt(e/.9)+r,l=Rt(n/1.8+o%2*.5)+a,c=n-(l-o%2*.5)*1.8,h=e-o*.9+.9,d=vt(c,h);d<1.15&&o>i&&(i=o,s=d/1.15)}return[s>.8?-.26:.08-s*.1,(1-s)*.16]},shine:.4,kinds:["gem","metal","leather"]},leather:{name:"Leather",at:(n,e,t)=>{let i=Lo(n*1.3,e*1.3,t);return[(At(n*.5,e*.5,t)-.5)*.25-(i[2]<.12?.1:0),0]},kinds:["leather"]}};function Lo(n,e,t){let i=9,s=9,r=0,a=Rt(n),o=Rt(e);for(let l=-1;l<2;l++)for(let c=-1;c<2;c++){let h=vt(a+c+cn(a+c,o+l,t)-n,o+l+cn(a+c,o+l,t+9)-e);h<i?(s=i,i=h,r=cn(a+c,o+l,t+17)):h<s&&(s=h)}return[i,r,s-i]}var xn=(n,e)=>n>=e?0:Ai(1-(n/e)**2),or=(n,e=.22)=>Zt(-n/e),c9=(n,e)=>{if(n=Xe(n),e=-e+.28,e+n>1)return vt(n-.25,e-.75)-Ai(2)/4;let t=vt(n,e-1),i=.5*rt(n+e,0);return je(t,vt(n-i,e-i))*Math.sign(n-e)},h9=(n,e,t=5,i=.45)=>{let s=Rn/t,r=(Math.atan2(n,-e)%(2*s)+2*s)%(2*s)-s,a=vt(n,e),o=a*Ms(r),l=Xe(a*ri(r)),c=[1*Ms(s),0],h=[i,0],d=Ms(s),u=ri(s),f=d-h[0],g=u,x=vt(f,g);return((o-h[0])*g-l*f)/x};var Uo={none:{name:"None"},beads:{name:"Beads",len:1.9,at:(n,e,t)=>xn(vt(n,e),je(t,1)*.96)},ovals:{name:"Eggs",len:2.6,at:(n,e,t)=>rt(xn(vt(n/(t*.66),e/.95),1),.55*xn(Xe(Xe(n)-t),t*.2)*(Xe(e)<.9?1:0))},rope:{name:"Rope",len:1.7,at:(n,e,t)=>{let i=Gn((n+e*t*.9)/(2*t));return Ai(rt(0,1-e*e))*(.45+.55*ri(i*Rn))}},braid:{name:"Braid",len:3.2,at:(n,e,t)=>{let i=0;for(let s of[0,1]){let r=n/t*Rn+s*Rn,a=ri(r)*.5,o=.5+.5*Ms(r),l=Xe(e-a);i=rt(i,xn(l,.46)*(.55+.45*o))}return i}},blocks:{name:"Teeth",len:1.7,at:(n,e,t)=>or(rt(Xe(n)-t*.62,Xe(e)-.92),.16)},key:{name:"Greek key",len:3.4,at:(n,e,t)=>{let i=n/t*4+4,s=e*3.5+3.5,r=je(7,Rt(i)),a=je(6,Rt(s));return["########","#.......","#.#####.","#.#...#.","#.###.#.","#.....#.","#######."][a]?.[r]==="#"?1:0}},zigzag:{name:"Zigzag",len:2,at:(n,e,t)=>{let i=Xe(n)/t*1.5-.75;return or(Xe(e-i)-.34,.2)}},ribs:{name:"Ribs",len:1.1,at:(n,e,t)=>xn(Xe(n),t*.8)*(Xe(e)<.94?1:0)},waves:{name:"Waves",len:2.8,at:(n,e,t)=>{let i=n/t,s=0;for(let r of[-2,0,2]){let a=vt((i+r-.15)*1.15,e-.1),o=Math.atan2(e-.1,(i+r-.15)*1.15),l=.78-(o+Rn)/(2*Rn)*.5;s=rt(s,xn(Xe(a-l),.2),a<.16?.7:0)}return rt(s,e>.72?.6:0)}},leaves:{name:"Leaves",len:2.4,at:(n,e,t,i)=>{let s=n/t,r=0;for(let a of[-1.6,0,1.6]){let o=(s+a)/1.25,l=.95*(1-o*o)*(.75+.25*o);if(Xe(o)<1){let c=Xe(e)/rt(.01,l);c<1&&(r=rt(r,(1-c*c)*.55+.45*(1-(o+1)/2)-(Xe(e)<.09?.22:0)-(Gn((o*2-Xe(e)*1.4)*1.6)<.22?.14:0)))}}return Zt(r)}},vine:{name:"Vine",len:4.2,at:(n,e,t)=>{let i=n/t,s=ri(i*Rn)*.42,r=xn(Xe(e-s),.15)*.7;for(let[a,o,l]of[[-.5,.38,-1],[.5,-.38,1]]){let c=(i-a)*t,h=e-o,d=.9,u=vt(c*.62+h*.3*l,h*1.05-c*.3*l);r=rt(r,xn(u,.5*d)*.95)}return r}},flowers:{name:"Flowers",len:2.5,at:(n,e,t)=>{let i=vt(n,e)/je(1,t),s=Math.atan2(e,n);return i<.26?1:.8*or(i-(.7+.26*Ms(s*5+Rn/2)),.25)}},hearts:{name:"Hearts",len:2.3,at:(n,e,t)=>or(c9(n/je(t,1.05)*.66,e*.66),.16)},stars:{name:"Stars",len:2.4,at:(n,e,t)=>or(h9(n/je(t,1),e+.06),.3)},diamonds:{name:"Diamonds",len:2.2,at:(n,e,t)=>{let i=Xe(n)/(t*.9)+Xe(e)/.95;return i<1?.35+.65*(1-i):0}},studs:{name:"Nails",len:4.4,at:(n,e,t)=>xn(vt(n,e),.52),own:!0},runes:{name:"Runes",len:2.6,at:(n,e,t,i)=>{let s=[[[0,-.9,0,.9],[0,-.9,.5,-.4],[0,-.1,.5,.3]],[[-.4,-.9,-.4,.9],[.4,-.9,.4,.9],[-.4,-.4,.4,.4]],[[0,-.9,0,.9],[0,-.9,-.5,-.3],[0,-.9,.5,-.3]],[[-.4,-.9,.4,-.9],[.4,-.9,-.4,0],[-.4,0,.4,.9]],[[-.4,.9,0,-.9],[0,-.9,.4,.9],[-.3,.1,.3,.1]],[[-.4,-.9,.4,.9],[.4,-.9,-.4,.9]]][i%6],r=9;for(let[a,o,l,c]of s){let h=l-a,d=c-o,u=Zt(((n-a)*h+(e-o)*d)/(h*h+d*d));r=je(r,vt(n-a-h*u,e-o-d*u))}return or(r-.17,.12)},cut:!0}},zc=n=>n>0?null:Zt(-n/.18)*.22+1,o1={none:{name:"None"},block:{name:"Square",at:(n,e)=>zc(rt(Xe(n),Xe(e))-.98)},round:{name:"Round",at:(n,e)=>zc(vt(n,e)-.98)},knob:{name:"Knob",at:(n,e)=>{let t=vt(n,e);return t>.92?null:1+.5*Ai(1-(t/.92)**2)}},diamond:{name:"Diamond",at:(n,e)=>zc((Xe(n)+Xe(e))*.8-.98)},petals:{name:"Petals",at:(n,e)=>{let t=vt(n,e),i=Math.atan2(e,n),s=.78+.2*Ms(i*8);return t>s?null:t<.3?1.35:1+.3*(1-Xe(t/s-.62)/.62)-(Xe(ri(i*4+0))<.18?.12:0)}},shell:{name:"Shell",at:(n,e)=>{let t=vt(n,e-.7),i=Math.atan2(n,.7-e);return t>1.6||Xe(i)>1.1||e>.8?t<.3?1.3:null:1+.3*Xe(Ms(i*7))*Zt(t)+.1}},strap:{name:"Strap",corner:!0,at:(n,e)=>{let t=rt(Xe(n),Xe(e))-.98;return t>0?null:1.02+Zt(-t/.1)*.06+.3*rt(xn(vt(n-.5,e-.5),.2),xn(vt(n+.5,e+.5),.2),xn(vt(n-.5,e+.5),.2),xn(vt(n+.5,e-.5),.2))}}},q3=new Map;function Y3(n){let e=q3.get(n);if(e)return e;let t=48,i=ar[n],s=new Float32Array(t*t);for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=(a+.5)/t*16,l=(r+.5)/t*16,c=0,h=0;for(let d of i.p)for(let u=0,f=d.length-2;u<d.length;f=u,u+=2){let[g,x,m,_]=[d[f],d[f+1],d[u],d[u+1]];x>l!=_>l&&o<(m-g)*(l-x)/(_-x)+g&&(h^=1,c+=_>x?1:-1)}s[r*t+a]=(i.e?h:c!==0)?1:0}for(let r=0;r<2;r++){let a=s.slice();for(let o=1;o<t-1;o++)for(let l=1;l<t-1;l++){let c=o*t+l;s[c]=(a[c]*2+a[c-1]+a[c+1]+a[c-t]+a[c+t])/6}}return e=(r,a)=>{let o=Rt((r+1)/2*t),l=Rt((a+1)/2*t);return o<0||l<0||o>=t||l>=t?0:s[l*t+o]},q3.set(n,e),e}var u9=(n,e,t)=>je([1,1.5,2,2.75,3.5][t-1]*(1+.3*(je(n,e)-1)),je(n,e)*16*.24);function Oo(n,e,t,i,s=""){let r=n*t,a=e*t,o=new Uint8ClampedArray(r*a*4);if(!i||i.shape==="none")return{w:r,h:a,px:o,open:[0,0,r,a]};let l=Po(s+"|frame")%1e6,c=new ys(l),h=t<=8?8:t<=16?4:t<=32?3:t<=64?2:1,d=t*h/16,u=No[i.shape]||No.flat,f=ai[i.surface]||ai.wood,g=Uo[i.carving]||Uo.none,x=rt(1,si(u9(n,e,i.width)*t/16)),m=i.lip&&x>1?rt(1,si(i.lip*x*.13)):0,_=i.mat?rt(1,si(i.mat*t/16*(.55+.25*je(n,e)))):0,S=rt(1,x-m),E=r*h,w=a*h,T=x*h,M=S*h,p=(x+_)*h,b=new Float32Array(E*w),I=new Uint8Array(E*w),R=new Float32Array(E*w),U=M*.34*(i.deep??1),G=f.bold?1:t<=8?.35:t<=16?.55:t<=32?.85:1,[N,B]=u.band,H=rt((B-N)/2*M,M>=2*h?je(M/2,h*1.05):0),Q=(N+B)/2*M,z=g.len?rt(3,2*si(g.len*H/h/2)+(t<=16,0))*h/2:1,ee=H/h>=1,J=i.corners!=="none"?je(T*1.22,je(E,w)*.3):0,te=i.middles!=="none"?je(T*1.3,je(E,w)*.3):0,_e=i.cornerIcon!=="none"&&Y3(i.cornerIcon),Se=i.middleIcon!=="none"&&Y3(i.middleIcon),ze=o1[i.corners],j=o1[i.middles],me=w>=E*.74;for(let K=0;K<w;K++)for(let be=0;be<E;be++){let ye=be+.5,Ae=K+.5,A=ye,y=E-ye,O=Ae,Z=w-Ae,W=je(A,y),re=je(O,Z),oe=je(W,re);if(oe>=p){be=E-p-1;continue}let q=K*E+be;if(oe>=T){I[q]=2,b[q]=0,R[q]=(At(ye/d*2.2,Ae/d*2.2,l+60)-.5)*.06+(_&&oe>p-h?.22:0);continue}let Y=u.butt?re<T?0:1:W<re?1:0,ae=Y?W:re,ve=Y?Ae-w/2:ye-E/2,C=(Y?w:E)/2,$=Y?A<y:O>Z,ie=Y?A<y?0:1:O<Z?2:3,se,ce=0,he=0;if(ae>=M){let ne=(ae-M)/rt(1,T-M);I[q]=1,se=.34+.3*ri(Zt(ne)*Rn)}else{let ne=ae/M;se=u.h(ne);let[De,Me]=f.at((ve+ie*977)/d,ae/d,l+ie*13,M/d);if(ce=De*G,se+=Me*.7*G,g.at&&ee&&Xe(ae-Q)<H){let le=si(ve/(2*z)),Fe=ve-le*2*z,dt=(ae-Q)/H*($?-1:1)*(Y?-1:1);if(C-Xe(le)*2*z-z>(u.butt?0:ae*.9)-1){let Ls=g.at(Fe/H*1,dt,z/H,Rt(cn(le+50,ie,l)*60));Ls>0&&(se+=(g.cut?-.5:.5)*Ls,Ls>.12&&(he=g.cut?4:3))}}if(u.butt&&(Y?Ae:ye)!==0){let le=Y?re-T:9;le>=0&&le<h&&(ce-=.25)}}let Le=(ne,De,Me)=>{if(se=ne,he=5,ce=0,De){let le=De(...Me);se+=le*.4,le>.5&&(he=6)}};if(J&&W<J&&re<J){let ne=J/2,De=(W-ne)/ne*(A<y?1:-1),Me=(re-ne)/ne*(O<Z?1:-1),le=ze.at((ze.corner,De),i.corners==="shell"?-Xe(Me)*0+Me*(O<Z?1:-1)*-1:Me);le!==null&&Le(le,_e,[De*1.45,Me*1.45])}if(te)for(let[ne,De,Me]of[[!0,ye-E/2,(re-te/2)*(O<Z?1:-1)],[me&&w>te*5,(W-te/2)*(A<y?1:-1),Ae-w/2]]){let le=De/(te/2),Fe=Me/(te/2);if(ne&&Xe(le)<1.1&&Xe(Fe)<1.1){let dt=j.at(le,Fe);dt!==null&&Le(dt,Se,[le*1.45,Fe*1.45])}}he&&(I[q]=he,he!==5&&he!==6&&(ce*=.5)),b[q]=se,R[q]=ce}let we=-.42,Pe=-.62,fe=.663,ke=[i.color,i.lipColor,i.matColor,i.carveColor==="same"?i.color:i.carveColor,i.carveColor==="same"?i.color:i.carveColor,i.pieceColor,i.iconColor].map(K=>wi(_n[K]?K:"oak").C),wt=[f.shine||0,.8,0,0,0,.5,.7].map((K,be)=>be&&be!==2?_n[[i.color,i.lipColor,0,i.carveColor==="same"?i.color:i.carveColor,i.carveColor==="same"?i.color:i.carveColor,i.pieceColor,i.iconColor][be]]?.kind==="metal"?1:be<5?(f.shine||0)*.7:.4:K),Re=(K,be)=>{K=K<0?0:K>=E?E-1:K,be=be<0?0:be>=w?w-1:be;let ye=je(K,E-1-K),Ae=je(be,w-1-be);return je(ye,Ae)>=T?-.1:b[be*E+K]},Je=[0,.5,1,1.7][i.wear||0]*(t<=16?.6:1),ct=t<=16?.57:t<=32?.54:.5,Ve=new Float32Array(r*a),Et=new Uint8Array(r*a),nt=rt(1,si(h/2)),Ft=new Uint16Array(8),it=rt(2,si(M*.22));for(let K=0;K<a;K++)for(let be=0;be<r;be++){let ye=je(be,K,r-1-be,a-1-K);if(ye>=x+_){be=r-x-_-1;continue}Ft.fill(0);let Ae=0;for(let y=0;y<h;y++)for(let O=0;O<h;O++){let Z=be*h+O,W=K*h+y,re=W*E+Z,oe=I[re];Ft[oe]++;let q;if(oe===2)q=.62+R[re]-.3*(1-Do(0,x*.5,ye-x+1))*(Z<E/2&&Z<(x+_)*h||W<w/2&&W<(x+_)*h?1:.25);else{let Y=(Re(Z+nt,W)-Re(Z-nt,W))*U/(2*nt),ae=(Re(Z,W+nt)-Re(Z,W-nt))*U/(2*nt),ve=1/Ai(Y*Y+ae*ae+1),C=(-Y*we-ae*Pe+fe)*ve,$=b[re]-(Re(Z-it,W)+Re(Z+it,W)+Re(Z,W-it)+Re(Z,W+it))/4;q=ct+(C-fe)*.78+Zt($,-.6,.5)*.34+R[re]+(b[re]-.6)*.12;let ie=wt[oe];if(ie){let se=Zt((C-.8)/.2);q+=ie*se*se*.34+ie*(At(Z/E*5+W/w*5,2,l)-.5)*.14}if(f.light&&!oe&&(q=vs(q,.62+R[re],.8)),Je){let se=At(Z/d*.9,W/d*.9,l+30),ce=Zt((b[re]-.55)*2);se*(.6+ce*.6)>1-Je*.19&&(q+=oe===3||oe===5||wt[oe]?-.3:.16),At(Z/d*.35,W/d*.35,l+31)>.92-Je*.06&&(q-=.1*Je)}}Ae+=q}let A=0;for(let y=1;y<7;y++)Ft[y]>Ft[A]&&(A=y);Et[K*r+be]=A,Ve[K*r+be]=Ae/(h*h)}let Gt=i.weather&&i.weather!=="none"?Gc[i.weather]:null,Pt=Gt&&wi(Gt.color).C,Vt=t<=32?1:t<=64?2:4,jt=(K,be,ye)=>{let Ae=Zt(ye)*8,A=si(Ae*Vt)/Vt,y=Rt(A),O=A-y,Z=be[y],W=be[je(8,y+1)];o[K]=vs(Z[0],W[0],O),o[K+1]=vs(Z[1],W[1],O),o[K+2]=vs(Z[2],W[2],O),o[K+3]=255};for(let K=0;K<a;K++)for(let be=0;be<r;be++){let ye=je(be,K,r-1-be,a-1-K);if(ye>=x+_){be=r-x-_-1;continue}let Ae=Ve[K*r+be],A=(K*r+be)*4,y=Et[K*r+be];ye===0&&(Ae-=t>=32?.1:.06);let O=Gt&&y!==2?Gt.at(be*16/t,K*16/t,r*16/t,a*16/t,x*16/t,l,Ae):null;O!=null?jt(A,Pt,O):jt(A,ke[y],Ae)}let[Qt,D,Ht,at]=[x+_,x+_,r-2*(x+_),a-2*(x+_)],st=rt(1,(_?.5:1.1)*t/16*(.8+.2*je(n,e))*(.6+.2*i.width));for(let K=0;K<at;K++)for(let be=0;be<Ht;be++){let ye=rt(Zt(1-(K+.5)/st)*.5,Zt(1-(be+.5)/st)*.4,Zt(1-(at-K-.5)/(st*.5))*.16,Zt(1-(Ht-be-.5)/(st*.5))*.16);ye>0&&(o[((K+D)*r+be+Qt)*4+3]=si(ye*ye*2*(t<=32?200:230)))}return{w:r,h:a,px:o,open:[Qt,D,Ht,at]}}var Gc={none:{name:"None"},moss:{name:"Moss",color:"forest",at:(n,e,t,i,s,r,a)=>At(n*.3,e*.3,r+70)*.8+At(n*1.7,e*1.7,r+71)*.45+(e>i/2?.12:0)>.87?.42+At(n*2.4,e*2.4,r+72)*.4:null},snow:{name:"Snow",color:"white",at:(n,e,t,i,s,r)=>{let a=s*(.35+.4*At(n*.32,3,r+73));return e<a?.92-.2*(e/a):e>i-s&&e<i-s+a*.8&&n>s*.6&&n<t-s*.6?.9-.22*((e-i+s)/a):null}},ivy:{name:"Ivy",color:"green",at:(n,e,t,i,s,r)=>{let a=[0,0,0],o=null,l=1.5,c=Rt(n/l),h=Rt(e/l);for(let d=-1;d<2;d++)for(let u=-1;u<2;u++){let f=c+d,g=h+u,x=(f+.2+.6*cn(f,g,r))*l,m=(g+.2+.6*cn(f,g,r+1))*l;if(vt(x/t-(r%2?1:0),m/i)*1.25+At(x*.3,m*.3,r+74)*.5>.95)continue;let S=vt(n-x,(e-m)*(e<m?1.3:.9)),E=.95;if(S<E){let w=.74-S/E*.4+(cn(f,g,r+2)-.5)*.25;(o===null||w>o)&&(o=w)}}return o}},drips:{name:"Paint drips",color:"white",at:(n,e,t,i,s,r)=>{let a=Rt(n/1.4),o=cn(a,5,r+75);return o>.45&&e<s*(.25+o*.8)&&Xe(Gn(n/1.4)-.5)<.4||e<s*.22?.8-.16*Gn(n/1.4):null}}};var d9=n=>Object.fromEntries(Object.entries(n).map(([e,t])=>[e,t.name||t])),Fo=(n,e,t,i,s,r)=>({id:n,name:e,group:t,kind:"number",min:i,max:s,def:r}),lr=(n,e,t,i,s)=>({id:n,name:e,group:t,kind:"pick",list:Object.keys(i),names:d9(i),def:s}),cr=(n,e,t,i,s)=>({id:n,name:e,group:t,kind:"color",list:[...s?[s]:[],...Object.keys(_n)],def:i}),Bo=["star","heart","skull","moon","sun","chess_queen","chess_rook","spade","club","diamond","droplet","leaf","sprout","tree_evergreen","paw_print","fish","anchor","sword","shield","key","gem_emerald","note","eye","bone","lightning_bolt","snowflake","bell","trophy","house","apple"].filter(n=>ar[n]),Ss=[lr("shape","Shape","frame",{none:{name:"No frame"},...No},"scoop"),Fo("width","Width","frame",1,5,3),lr("surface","Material","frame",ai,"wood"),cr("color","Color","frame","walnut"),lr("carving","Carving","carving",Uo,"none"),cr("carveColor","Carving color","carving","same","same"),Fo("lip","Inner edge","carving",0,2,1),cr("lipColor","Inner edge color","carving","gold"),lr("corners","Corners","corners",o1,"none"),{id:"cornerIcon",name:"On the corners",group:"corners",kind:"badge",list:["none",...Bo],def:"none"},lr("middles","Middles","corners",o1,"none"),{id:"middleIcon",name:"On the middles",group:"corners",kind:"badge",list:["none",...Bo],def:"none"},cr("pieceColor","Color","corners","gold"),cr("iconColor","Badge color","corners","white"),Fo("mat","Card","more",0,3,0),cr("matColor","Card color","more","cream"),Fo("wear","Wear","more",0,3,1),lr("weather","Weather","more",Gc,"none")],ko=Object.fromEntries(Ss.map(n=>[n.id,n])),j3=()=>Object.fromEntries(Ss.map(n=>[n.id,n.def])),zo=n=>Object.fromEntries(Ss.map(e=>{let t=n?.[e.id];return[e.id,e.kind==="number"?typeof t=="number"&&Number.isFinite(t)?Math.min(e.max,Math.max(e.min,Math.round(t))):e.def:e.list.includes(t)?t:e.def]})),Bt=n=>n.shape!=="none",$3={width:Bt,surface:Bt,color:Bt,carving:Bt,lip:Bt,corners:Bt,middles:Bt,wear:Bt,weather:Bt,mat:Bt,carveColor:n=>Bt(n)&&n.carving!=="none",lipColor:n=>Bt(n)&&n.lip>0,cornerIcon:n=>Bt(n)&&n.corners!=="none",middleIcon:n=>Bt(n)&&n.middles!=="none",pieceColor:n=>Bt(n)&&(n.corners!=="none"||n.middles!=="none"),iconColor:n=>Bt(n)&&(n.corners!=="none"&&n.cornerIcon!=="none"||n.middles!=="none"&&n.middleIcon!=="none"),matColor:n=>Bt(n)&&n.mat>0},Xc=(n,e)=>!$3[n]||$3[n](e),ut=(n,e)=>({name:n,params:{...j3(),wear:0,...e}}),l1={museum:ut("Museum",{shape:"scoop",surface:"metal",color:"gold",carving:"leaves",corners:"petals",lipColor:"gold",wear:1}),gallery:ut("Gallery",{shape:"flat",width:1,surface:"smooth",color:"charcoal",lip:0}),oak:ut("Plain oak",{shape:"flat",width:2,surface:"wood",color:"oak",lip:0}),study:ut("Study",{shape:"wave",surface:"wood",color:"walnut",lipColor:"gold"}),parlor:ut("Parlor",{shape:"round",surface:"wood",color:"cherry",carving:"beads",carveColor:"gold",lipColor:"gold"}),poster:ut("White card",{shape:"flat",width:1,surface:"smooth",color:"charcoal",lip:0,mat:2,matColor:"white"}),cabin:ut("Log cabin",{shape:"logs",surface:"bark",color:"oak",lip:0}),barn:ut("Barn",{shape:"boards",surface:"planks",color:"driftwood",carving:"studs",carveColor:"iron",lip:0,wear:2}),castle:ut("Castle",{shape:"box",surface:"bricks",color:"granite",corners:"block",pieceColor:"slate",cornerIcon:"chess_rook",iconColor:"gold",lipColor:"slate"}),ruin:ut("Ruin",{shape:"slope",surface:"stone",color:"granite",lip:0,wear:2,weather:"moss"}),temple:ut("Temple",{shape:"steps",surface:"stone",color:"sandstone",carving:"key",carveColor:"bronze",corners:"block",pieceColor:"sandstone",lipColor:"gold"}),palace:ut("Palace",{shape:"wave",surface:"marble",color:"white",carving:"rope",carveColor:"gold",corners:"shell",middles:"shell",pieceColor:"gold",lipColor:"gold"}),royal:ut("Royal",{shape:"double",surface:"smooth",color:"crimson",carving:"diamonds",carveColor:"gold",corners:"round",pieceColor:"gold",cornerIcon:"chess_queen",iconColor:"crimson",lipColor:"gold"}),amethyst:ut("Amethyst",{shape:"ridge",surface:"crystal",color:"amethyst",corners:"diamond",pieceColor:"silver",lipColor:"silver"}),frost:ut("Frost",{shape:"ridge",surface:"crystal",color:"ice",corners:"round",cornerIcon:"snowflake",pieceColor:"frost",iconColor:"white",lipColor:"frost",weather:"snow"}),lava:ut("Lava",{shape:"flat",surface:"glow",color:"lava",corners:"knob",pieceColor:"obsidian",lipColor:"obsidian"}),crypt:ut("Crypt",{shape:"slope",surface:"stone",color:"slate",carving:"runes",carveColor:"turquoise",corners:"strap",pieceColor:"iron",middles:"round",middleIcon:"skull",iconColor:"bone",lipColor:"iron"}),sweetheart:ut("Sweetheart",{shape:"double",surface:"smooth",color:"pink",carving:"hearts",carveColor:"crimson",corners:"round",cornerIcon:"heart",pieceColor:"white",iconColor:"crimson",lipColor:"white"}),candy:ut("Candy cane",{shape:"round",surface:"candy",color:"red",lipColor:"white"}),garden:ut("Garden",{shape:"round",surface:"wood",color:"birch",carving:"vine",carveColor:"forest",corners:"petals",pieceColor:"pink",lipColor:"forest"}),ivy:ut("Old wall",{shape:"box",surface:"bricks",color:"rust",lip:0,weather:"ivy"}),ship:ut("Ship",{shape:"flat",surface:"planks",color:"walnut",carving:"rope",carveColor:"sand",corners:"round",cornerIcon:"anchor",pieceColor:"navy",iconColor:"white",lipColor:"gold"}),dragon:ut("Dragon",{shape:"round",surface:"scales",color:"emerald",corners:"knob",pieceColor:"gold",lipColor:"gold"}),copper:ut("Copper",{shape:"scoop",surface:"hammered",color:"copper",corners:"strap",pieceColor:"copper",lipColor:"jade",wear:2}),stars:ut("Night sky",{shape:"flat",surface:"smooth",color:"navy",carving:"stars",carveColor:"yellow",lipColor:"gold"}),saddle:ut("Saddle",{shape:"round",surface:"leather",color:"brown",carving:"studs",carveColor:"silver",corners:"strap",pieceColor:"silver",lipColor:"tan"})},bs=n=>Object.hasOwn(l1,n)?zo(l1[n].params):null,hr=n=>Object.keys(_n).filter(e=>_n[e].kind===n&&e!=="rubber"&&e!=="concrete"&&e!=="hivis"),Vc=hr("wood"),J3=hr("metal"),Z3=hr("stone"),Hc=hr("paint"),Wc=hr("gem"),f9=hr("leather"),K3={classic:[6,n=>({shape:n.pick(["scoop","wave","round","double","steps","ridge"]),surface:n.pick(["wood","wood","metal","hammered"]),carving:n.weighted([["leaves",3],["beads",3],["ovals",2],["rope",2],["key",1],["flowers",1],["waves",1],["ribs",1],["none",2]]),corners:n.pick(["none","petals","round","shell","block","diamond"]),middles:n.pick(["none","none","none","shell","petals","knob"])})],rustic:[4,n=>({shape:n.pick(["boards","boards","logs","flat","slope"]),surface:n.pick(["wood","planks","bark"]),carving:n.weighted([["none",4],["studs",3],["ribs",1],["zigzag",1],["vine",1]]),corners:n.pick(["none","none","strap","block","round"]),middles:"none",lip:n.pick([0,0,1]),weather:n.weighted([["none",6],["moss",1.5],["snow",1],["ivy",1]]),wear:n.int(1,3)})],modern:[3,n=>({shape:n.pick(["flat","flat","round","slope","box"]),surface:n.pick(["smooth","smooth","metal","marble"]),carving:n.weighted([["none",6],["ribs",1],["zigzag",1],["diamonds",1]]),corners:"none",middles:"none",width:n.int(1,2),lip:n.int(0,1),mat:n.pick([0,0,1,2]),wear:0})],stone:[3,n=>({shape:n.pick(["box","slope","steps","flat","round"]),surface:n.pick(["stone","bricks","marble"]),carving:n.weighted([["none",4],["runes",2],["key",1.5],["blocks",1.5],["waves",1]]),corners:n.pick(["none","block","block","round","strap"]),middles:n.pick(["none","none","round","block"]),weather:n.weighted([["none",5],["moss",2],["ivy",2],["snow",1]]),wear:n.int(0,2)})],magic:[3,n=>({shape:n.pick(["ridge","round","flat","scoop"]),surface:n.pick(["crystal","crystal","glow","scales"]),carving:n.weighted([["none",6],["runes",2],["diamonds",1],["stars",1]]),corners:n.pick(["diamond","knob","round","petals"]),middles:n.pick(["none","none","diamond","knob"])})],playful:[3,n=>({shape:n.pick(["round","flat","double","wave"]),surface:n.pick(["smooth","candy","smooth","leather"]),carving:n.pick(["hearts","stars","flowers","beads","braid","zigzag","waves","none"]),corners:n.pick(["round","knob","petals","diamond","none"]),middles:"none",weather:n.weighted([["none",8],["drips",1]])})]},p9={wood:Vc,planks:Vc,bark:Vc,metal:J3,hammered:J3,stone:Z3,marble:["white","granite","obsidian","pink","forest","cream","slate"],bricks:[...Z3,"rust","crimson","white","sand"],smooth:Hc,crystal:Wc,glow:["lava","orange","lime","sky","purple","turquoise"],candy:["red","pink","green","sky","purple","orange","mint"],scales:[...Wc,"jade","crimson","frost"],leather:f9};function qc(n,e={}){let[,t]=K3[n.weighted(Object.entries(K3).map(([o,l])=>[o,l[0]]))],i={...j3(),width:n.weighted([[1,1],[2,3],[3,4],[4,2],[5,1]]),lip:n.weighted([[0,2],[1,6],[2,2]]),wear:n.int(0,1),mat:n.weighted([[0,10],[1,1],[2,1]]),...t(n),...e},s=n.pick(["gold","gold","gold","silver","bronze","copper","steel","iron"]),r=n.pick([...Hc,...Wc]),a=(o,l)=>{o in e||(i[o]=l)};return a("color",n.pick(p9[i.surface]||Hc)),a("carveColor",n.weighted([["same",4],[s,4],[r,2]])),i.carving==="runes"&&a("carveColor",n.pick(["turquoise","amber","lava","lime","amethyst","ruby"])),a("lipColor",n.weighted([[s,6],["white",1],[r,1]])),a("pieceColor",n.weighted([[s,6],[r,2],[i.color,1]])),a("iconColor",n.pick(["white","gold","crimson","cream","charcoal",r])),a("matColor",n.pick(["white","cream","charcoal","sand",r])),i.corners!=="none"&&i.corners!=="petals"&&i.corners!=="shell"&&i.corners!=="strap"&&i.corners!=="knob"&&a("cornerIcon",n.chance(.5)?n.pick(Bo):"none"),["round","block","diamond"].includes(i.middles)&&a("middleIcon",i.cornerIcon!=="none"&&n.chance(.5)?i.cornerIcon:n.pick(Bo)),i.iconColor===i.pieceColor&&a("iconColor",i.pieceColor==="white"?"crimson":"white"),zo(i)}var{min:Kt,max:Ti,floor:Jc,ceil:Zc,round:m9}=Math,In=(n,e=0,t=1)=>n<e?e:n>t?t:n,Yc=Float32Array.from({length:256},(n,e)=>(e/=255)<=.04045?e/12.92:((e+.055)/1.055)**2.4),$c=n=>255*(n<=.0031308?n*12.92:1.055*n**(1/2.4)-.055);function ur(n,e,t,i,s={}){let r=In(s.zoom||1,1,12),a=Kt(n/t,e/i)/r,o=t*a,l=i*a,c=In((s.x??.5)*n-o/2,0,n-o),h=In((s.y??.5)*e-l/2,0,e-l);return[c,h,o,l]}function Q3(n,[e,t,i,s],r,a,o){let l=new Float32Array(r*a*3),c=i/r,h=s/a,d=n.px,u=n.w;for(let f=0;f<a;f++)for(let g=0;g<r;g++){let x=e+g*c,m=t+f*h,_=x+c,S=m+h,E=0,w=0,T=0,M=0;for(let b=Jc(m);b<Kt(n.h,Zc(S));b++){let I=Kt(S,b+1)-Ti(m,b);for(let R=Jc(x);R<Kt(u,Zc(_));R++){let U=I*(Kt(_,R+1)-Ti(x,R)),G=(b*u+R)*4,N=d[G+3]/255,B=U*N,H=U*(1-N)*.9;E+=Yc[d[G]]*B+H,w+=Yc[d[G+1]]*B+H,T+=Yc[d[G+2]]*B+H,M+=U}}let p=(f*r+(o?r-1-g:g))*3;l[p]=$c(E/M),l[p+1]=$c(w/M),l[p+2]=$c(T/M)}return l}function g9(n,[e,t,i,s],r,a,o){let l=r*4,c=a*4,h=Q3(n,[e,t,i,s],l,c,o),d=(x,m)=>(Kt(c-1,Ti(0,m))*l+Kt(l-1,Ti(0,x)))*3,u=(x,m,_)=>{let S=new Float32Array(r*_*3),E=new Int32Array(16),w=[0,0,0],T=[0,0,0];for(let M=0;M<_;M++)for(let p=0;p<r;p++){w.fill(0),T.fill(0);let b=0;for(let I=0;I<16;I++){let R=E[I]=d(p*4+(I&3)+x,M*4+(I>>2)+m);for(let U=0;U<3;U++)w[U]+=h[R+U]/16}for(let I of E){let R=.03+Math.hypot(h[I]-w[0],h[I+1]-w[1],h[I+2]-w[2])/255;for(let U=0;U<3;U++)T[U]+=h[I+U]*R;b+=R}for(let I=0;I<3;I++)S[(M*r+p)*3+I]=T[I]/b}return S},f=Zc(a*.6),g=[-1,0,0];for(let x=-2;x<2;x++)for(let m=-2;m<2;m++){let _=u(m,x,f),S=(w,T)=>{let M=(T*r+w)*3;return _[M]*.3+_[M+1]*.59+_[M+2]*.11},E=0;for(let w=1;w<f-1;w++)for(let T=1;T<r-1;T++)E+=(S(T,w)*4-S(T-1,w)-S(T+1,w)-S(T,w-1)-S(T,w+1))**2;E>g[0]&&(g=[E,m,x])}return u(g[1],g[2],a)}var Go={plain:"As it is",bold:"Bold",old:"Old photo",gray:"Gray",warm:"Sunset",cold:"Moonlight"};function _9(n,e,t,i=0){for(let s=0;s<n.length;s+=3){let[r,a,o]=s1([In(n[s],0,255),In(n[s+1],0,255),In(n[s+2],0,255)]);r=In(.52+(r-.52)*(1+i)+t*.045),a*=1+i*1.6,o*=1+i*1.6,e==="bold"?(r=In(.5+(r-.5)*1.18),a*=1.4,o*=1.4):e==="gray"?a=o=0:e==="old"?(a=.012+a*.12,o=.05*(1-Math.abs(r-.6))+o*.12,r=.12+r*.84):e==="warm"?(a=a*.7+.05*(1-r*.5),o=o*.7+.06*r):e==="cold"&&(a=a*.6-.015,o=o*.6-.075*(1-r*.4),r=In(r*.9)),n[s]=r,n[s+1]=a,n[s+2]=o}return n}function x9(n,e,t,i){let s=n.slice();for(let r=0;r<t;r++)for(let a=0;a<e;a++){let o=0,l=0;for(let[h,d]of[[-1,0],[1,0],[0,-1],[0,1]]){let u=a+h,f=r+d;u<0||f<0||u>=e||f>=t||(o+=s[(f*e+u)*3],l++)}let c=(r*e+a)*3;l&&(n[c]=In(s[c]+In((s[c]-o/l)*i,-.12,.12)))}}function y9(n,e){let t=n.length/3,i=[],s=new Float32Array(t).fill(9),r=(h,d)=>{let u=(n[h*3]-d[0])*1.1,f=(n[h*3+1]-d[1])*2,g=(n[h*3+2]-d[2])*2;return u*u+f*f+g*g},a=[0,0,0];for(let h=0;h<n.length;h++)a[h%3]+=n[h]/t;let o=0,l=-1;for(let h=0;h<t;h++){let d=-r(h,a);(l<0&&l===-1||d>l)&&(l=d,o=h)}for(;i.length<e;){let h=[n[o*3],n[o*3+1],n[o*3+2]];i.push(h);let d=0;for(let u=0;u<t;u++){let f=r(u,h);f<s[u]&&(s[u]=f),s[u]>d&&(d=s[u],o=u)}if(d<4e-4)break}let c=new Uint8Array(t);for(let h=0;h<8;h++){let d=i.map(()=>[0,0,0,0]);for(let u=0;u<t;u++){let f=9,g=0;for(let m=0;m<i.length;m++){let _=r(u,i[m]);_<f&&(f=_,g=m)}c[u]=g;let x=d[g];x[0]+=n[u*3],x[1]+=n[u*3+1],x[2]+=n[u*3+2],x[3]++}d.forEach((u,f)=>{u[3]&&(i[f]=[u[0]/u[3],u[1]/u[3],u[2]/u[3]])})}for(let h=0;h<t;h++)n.set(i[c[h]],h*3)}var Vo={few:"Few",some:"Some",all:"All"},v9=(n,e,t)=>n==="all"?0:m9(In((n==="few"?5+e**.5*.16:9+e**.5*.42)*(t<=8?.8:1),6,64));function M9(n,e,t){let i=Kt(n,e)*t,s=n<e?t>8?.94:.76:i<=12?.24:i<=16?.27:i<=32?.36:i<=40?.46:.66,r=Ti(1,e/Ti(n,e)/s),a=e/Ti(n,e)/r;return{x:.5,y:a>.5?.57:.27+a/2,zoom:r}}var ed={me4:[.46,.36,.565],me2:[.39,.39,.56],me3:[.43,.36,1]};function S9(n,e,t,i){let[s,r,a]=ed[n],o=Kt(e,t)*i;n==="me3"&&o<=16&&(s=o<=8?.31:.38,r=.32,a=o<=8?.93:.97),n==="me2"&&e>t&&(s=.44);let l=Kt(1,t/e),c=Kt(l,Ti(s,r*t/e));return{x:.5,y:n==="me3"?a-c/2:Kt(a,1-c/2),zoom:l/c}}var dr=(n,e,t,i)=>n==="me"?M9(e,t,i):ed[n]?S9(n,e,t,i):n==="face"&&Kt(e,t)*i<=32?Kt(e,t)*i<=12?{x:.5,y:.36,zoom:1.75}:Kt(e,t)*i<=24?{x:.5,y:.36,zoom:1.45}:{x:.5,y:.4,zoom:1.25}:{x:.5,y:.5,zoom:1};function td(n,e,t,i,s){let r=s.made?{...s.made,px:s.made.px.slice()}:Oo(e,t,i,s.frame,s.seed),[a,o,l,c]=r.open,h=r.px,d=n?(i<=8&&/^me[234]$/.test(s.kind)?g9:Q3)(n,ur(n.w,n.h,l,c,s.at),l,c,s.flip):Kc(l,c,i);if(_9(d,n?s.look:"plain",n&&s.light||0,n?i<=8?.2:i<=16?.1:.04:0),n){x9(d,l,c,i<=8?.8:.45);let u=v9(s.colors||"some",l*c,i);u&&u<l*c&&y9(d,u)}for(let u=0;u<c;u++)for(let f=0;f<l;f++){let g=(u*l+f)*3,x=((u+o)*r.w+f+a)*4,m=1-h[x+3]/255,_=Io([d[g],d[g+1],d[g+2]]);h[x]=_[0]*m,h[x+1]=_[1]*m,h[x+2]=_[2]*m,h[x+3]=255}return r}function Kc(n,e,t=16){let i=new Float32Array(n*e*3);for(let s=0;s<e;s++)for(let r=0;r<n;r++){let a=Math.sin(r*127.1+s*311.7)*43758.5453,o=(r+s)%2?-5:5,l=Kt(r,s,n-1-r,e-1-s)<Ti(1,t/16)?-16:0,c=o+(a-Jc(a)-.5)*9+l;i.set([236+c,226+c,203+c],(s*n+r)*3)}return i}var Pn={kebab:[1,1,"Kebab","Kebab med tre pepperoni"],aztec:[1,1,"Aztec","de_aztec"],alban:[1,1,"Albanian","Albanian"],aztec2:[1,1,"Aztec 2","de_aztec"],bomb:[1,1,"Target","Target Successfully Bombed"],plant:[1,1,"Plant","Paradisträd"],wasteland:[1,1,"Wasteland","Wasteland"],wanderer:[1,2,"Wanderer","Wanderer"],graham:[1,2,"Graham","Graham"],pool:[2,1,"Pool","The Pool"],courbet:[2,1,"Courbet","Bonjour Monsieur Courbet"],sea:[2,1,"Seaside","Seaside"],sunset:[2,1,"Sunset","sunset_dense"],creebet:[2,1,"Creebet","Creebet"],match:[2,2,"Match","Match"],bust:[2,2,"Bust","Bust"],stage:[2,2,"Stage","The stage is set"],void:[2,2,"Void","The void"],skull_and_roses:[2,2,"Roses","Skull and Roses"],wither:[2,2,"Wither","Wither"],fighters:[4,2,"Fighters","Fighters"],skeleton:[4,3,"Mortal Coil","Mortal Coil"],donkey_kong:[4,3,"Kong","Kong"],pointer:[4,4,"Pointer","Pointer"],pigscene:[4,4,"Pigscene","Pigscene"],burning_skull:[4,4,"Skull","Skull On Fire"]},oi=n=>Pn[n].slice(0,2),jc=n=>Object.keys(Pn).filter(e=>oi(e).join()===oi(n).join()),nd=Object.keys(Pn).reduce((n,e)=>{let[t,i]=oi(e),s=n.find(r=>r[0]===t&&r[1]===i);return s?s[2].push(e):n.push([t,i,[e]]),n},[]),Ho=[8,16,32];var id=["wood","planks","bark","metal","stone","smooth"];function Wo({surface:n,color:e}){let i=new Uint8ClampedArray(1024),s=ai[n],r=wi(e).C;for(let a=0;a<16;a++)for(let o=0;o<16;o++){let l=Math.floor(a/5.34),c=a-Math.round(l*5.34),h=o===0||a===0||o===15||a===15,d=.5+s.at((o+.5)*1+l*31,(a+.5)*.6,7+l,5)[0]*.6+(c===0?.1:0)-(Math.round((l+1)*5.34)-1===a?.2:0)-(h?.08:0);(o===2||o===13)&&c===2&&(d=.92);let u=r[Math.max(0,Math.min(8,Math.round(d*8)))];i.set([...u,255],(a*16+o)*4)}return i}var Xo=(n,e)=>e.map(([t,i,s,r,a,o,l,c])=>[t,{name:i,kind:n,of:s,seed:r,canvas:a,frame:o,tags:l.split(" "),...c?{back:c}:{}}]),Ei=Object.fromEntries([...Xo("face",[["zaria","Lady Zaria","zaria","z","match","museum","devil fantasy","wall"],["durn","Durn at the pawn shop","durn","b","fighters","cabin","orc shop fantasy","place"],["elowen","Elowen","elowen","a","bust","garden","elf fantasy","wall"],["walter","Walter","walter","w","stage","study","everyday","wall"],["pim","Pim outside","pim","c","graham","garden","goblin fantasy","land"],["gorrak","General Gorrak","gorrak","g1","void","crypt","orc knight fantasy","wall"],["nora","Nora on laundry day","nora","n1","sea","gallery","everyday shop","place"],["roland","Sir Roland","roland","r1","skull_and_roses","castle","knight","land"],["vesper","Vesper","vesper","v1","wanderer","royal","devil fantasy","wall"],["hugo","Hugo's good side","hugo","h1","plant","oak","everyday","wall"],["ilyana","Ilyana","ilyana","i1","wither","amethyst","elf fantasy","land"],["june","June at the counter","june","j1","courbet","parlor","everyday shop","place"],["nix","Nix","nix","x1","alban","copper","goblin fantasy","wall"],["shula","Queen Shula","shula","s1","pointer","palace","orc royal fantasy","wall"]]),...Xo("place",[["laundromat","Spin cycle","roomlaundromat","a","pigscene","gallery","shop retro"],["pawnshop","Cash for gold","roompawnshop","p2","skeleton","poster","shop retro"],["cornershop","Corner shop","roomcornershop","c2","donkey_kong","gallery","shop food"],["gameroom","Game night","roomgameroom","g2","fighters","stars","retro home"],["kitchen","The kitchen","roomkitchen","k2","match","poster","home food"],["bathroom","Bath day","roombathroom","z","pool","gallery","home"],["postoffice","Post office","roompostoffice","o2","stage","oak","shop retro"],["treasureroom","The vault","roomtreasureroom","t2","burning_skull","dragon","treasure fantasy"],["readingroom","Reading room","roomreadingroom","r2","bust","study","home books"],["repairshop","Repairs","roomrepairshop","e2","void","barn","shop retro"]]),...Xo("thing",[["toad","Toast toad","monstertoad","a","match","candy","monster funny food"],["snail","Computer snail","monstersnail","sn4","wither","poster","monster funny retro"],["burger","Burger","mburger","k","kebab","sweetheart","food"],["potion","Potion","potion","v","bomb","crypt","magic"],["hoard","The hoard","hoard","q","skull_and_roses","castle","treasure royal"],["supper","Supper","supper","s","stage","parlor","food"],["crown","The crown","crown","c8","aztec","royal","treasure royal"],["globe","Globe","deskglobe","g3","aztec2","study","books"],["sunflower","Sunflower","plsunflower","f3","graham","garden","flowers nature"],["computer","Old computer","computer","o3","bust","gallery","retro"],["teatime","Tea time","tea","t3","creebet","parlor","food home"],["cake","Cake","mcake","k3","wasteland","sweetheart","food"],["fish","Aquarium","aquatank","q3","sea","ship","nature home"],["market","Market day","market","m3","fighters","barn","food"],["snacks","Midnight snacks","snacks","n3","sunset","candy","food funny"],["penguin","Fridge penguin","monsterpenguin","p3","wanderer","frost","monster funny"],["puffer","Disco puffer","monsterpuffer","u3","void","stars","monster funny"],["alchemist","The alchemist","alchemist","l3","match","amethyst","magic treasure"]]),...Xo("land",[["arch","The arch","mesas","c","graham","temple","desert sunset"],["orchard","Late autumn","autumn","e","skeleton","cabin","forest sunset"],["ridge","Snowy ridge","peaks","m","bust","frost","snow"],["night","Pines at night","moonwood","v","fighters","stars","forest night"],["crystals","Crystal hollow","crystals","a","stage","amethyst","magic night"],["valley","The valley","valley","d","pointer","museum","meadow sunset"],["coast","The coast","cliffs","b","sunset","ship","sea sunset"],["lava","Lava field","lava","l4","donkey_kong","lava","night"],["woods","The woods","forest","f4","pigscene","oak","forest"],["mesa","Red rocks","mesas","x4","courbet","saddle","desert"],["bay","The bay","cliffs","y4","burning_skull","ship","sea"],["meadow","Meadow","valley","w4","pool","garden","meadow"]])]);var sd=(n,e)=>typeof n=="string"?n.slice(0,e):"",qo=(n,e,t,i)=>typeof n=="number"&&Number.isFinite(n)?Math.min(t,Math.max(e,n)):i,Qc={own:"Mine",land:"Lands",place:"Places",face:"People",thing:"Things"},c1=["me","me2","me3","me4"],fr=n=>c1.includes(n)?"own":n,b9=n=>typeof n=="string"&&(/^own:[a-z0-9]{6,20}$/.test(n)||n.startsWith("art:")&&Object.hasOwn(Ei,n.slice(4)))?n:null;function Ci(n){let e=n&&n.t==="painting"&&n.params;if(!e||typeof e!="object"||!b9(e.pic))return null;let t=e.at&&typeof e.at=="object"?e.at:null;return{t:"painting",name:sd(n.name,40),params:{pic:e.pic,kind:c1.includes(e.kind)||Object.hasOwn(Qc,e.kind)?e.kind:"own",seed:sd(e.seed,24)||"A1",density:Ho.includes(e.density)?e.density:16,at:t?{x:+qo(t.x,0,1,.5).toFixed(4),y:+qo(t.y,0,1,.5).toFixed(4),zoom:+qo(t.zoom,1,12,1).toFixed(3)}:null,flip:e.flip===!0,look:Object.hasOwn(Go,e.look)?e.look:"plain",light:Math.round(qo(e.light,-3,3,0)),colors:Object.hasOwn(Vo,e.colors)?e.colors:"some",frame:zo(e.frame)}}}var ws=n=>{let e=n&&n.t==="back"&&n.params;return e&&Object.hasOwn(ai,e.surface)&&Object.hasOwn(_n,e.color)?{t:"back",name:"Back and sides",params:{surface:e.surface,color:e.color}}:null},pr=n=>Object.hasOwn(Pn,n),eh=n=>{let e=Ci(n);if(!e)return null;let t=e.params;return JSON.stringify([t.pic,t.seed,t.density,t.at,t.flip,t.look,t.light,t.colors,Ss.map(i=>t.frame[i.id])])},Yo=n=>{let e=Object.hasOwn(Ei,n)&&Ei[n];return e?{canvas:e.canvas,item:Ci({t:"painting",name:e.name,params:{pic:"art:"+n,kind:e.kind,seed:n,density:16,at:null,frame:bs(e.frame)}})}:null};var i_=new Uint32Array(256).map((n,e)=>{for(let t=0;t<8;t++)e=e&1?3988292384^e>>>1:e>>>1;return e>>>0});var w9="grug.paintings.v1",rd=/^[a-z0-9]{6,20}$/,A9=null,h1=new Map,T9=()=>A9||=new Promise((n,e)=>{let t=indexedDB.open(w9,1);t.onupgradeneeded=()=>t.result.createObjectStore("pics",{keyPath:"id"}),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error),t.onblocked=()=>e(new Error("blocked"))}),$o=async(n,e)=>{let t=await T9();return new Promise((i,s)=>{let r=t.transaction("pics",n),a=e(r.objectStore("pics"));r.oncomplete=()=>i(a?.result),r.onerror=r.onabort=()=>s(r.error||new Error("store"))})},ad=n=>n&&rd.test(n.id)&&n.bytes instanceof ArrayBuffer&&n.w>0&&n.h>0&&n.w<=1600&&n.h<=1600&&/^image\/(webp|png|jpeg)$/.test(n.type)?n:null,th=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),n=>(n%36).toString(36)).join("");async function u1(n){try{return await $o("readwrite",e=>e.put(n)),!0}catch{return h1.set(n.id,n),!1}}async function od(n){if(!rd.test(n))return null;try{return ad(await $o("readonly",e=>e.get(n)))||h1.get(n)||null}catch{return h1.get(n)||null}}async function Jo(){let n=[];try{n=(await $o("readonly",e=>e.getAll())).filter(ad)}catch{}return[...n,...[...h1.values()].filter(e=>!n.some(t=>t.id===e.id))].sort((e,t)=>t.at-e.at)}async function Zo(n){h1.delete(n);try{await $o("readwrite",e=>e.delete(n))}catch{}}var E9=[[[255,216,255],"image/jpeg"],[[137,80,78,71],"image/png"],[[71,73,70,56],"image/gif"],[[66,77],"image/bmp"]],li=class extends Error{},d1=(n,e,t)=>String.fromCharCode(...n.subarray(e,e+t)),C9=n=>E9.find(([e])=>e.every((t,i)=>n[i]===t))?.[1]||(d1(n,0,4)==="RIFF"&&d1(n,8,4)==="WEBP"?"image/webp":d1(n,4,4)==="ftyp"?/avi[fs]/.test(d1(n,8,4))?"image/avif":/hei|hev|mif|msf/.test(d1(n,8,4))?"image/heic":"":""),cd="image/png,image/jpeg,image/webp,image/gif,image/avif,image/bmp,image/heic,image/heif";async function R9(n){if(self.createImageBitmap)try{return await createImageBitmap(n,{imageOrientation:"from-image"})}catch{}let e=URL.createObjectURL(n),t=new Image;try{return t.src=e,await t.decode(),t}finally{setTimeout(()=>URL.revokeObjectURL(e),1e3)}}async function hd(n){if(!n||!n.size)throw new li("That isn't a picture.");if(n.size>41943040)throw new li("That picture is too big. Up to 40 MB works.");let e=C9(new Uint8Array(await n.slice(0,16).arrayBuffer()));if(!e)throw new li("That isn't a picture. PNG, JPG and WebP work.");let t;try{t=await R9(new Blob([n],{type:e}))}catch{throw new li(e==="image/heic"?"This browser can't open iPhone HEIC photos. Save it as JPG first.":"That picture won't open. Try another one.")}let i=t.naturalWidth||t.width,s=t.naturalHeight||t.height;if(!i||!s)throw new li("That picture won't open. Try another one.");if(Math.max(i,s)/Math.min(i,s)>20)throw new li("That picture is too long and thin.");let r=Math.min(1,1024/Math.max(i,s)),a=Math.max(1,Math.round(i*r)),o=Math.max(1,Math.round(s*r)),l=t,c=i,h=s;for(;c>a*2&&h>o*2;){c=Math.ceil(c/2),h=Math.ceil(h/2);let f=Object.assign(document.createElement("canvas"),{width:c,height:h}),g=f.getContext("2d");g.imageSmoothingQuality="high",g.drawImage(l,0,0,c,h),l=f}let d=Object.assign(document.createElement("canvas"),{width:a,height:o}),u=d.getContext("2d");return u.imageSmoothingQuality="high",u.fillStyle="#f4f1ea",u.fillRect(0,0,a,o),u.drawImage(l,0,0,a,o),t.close?.(),nh(d)}async function nh(n){let e=await new Promise(t=>n.toBlob(t,"image/webp",.9))||await new Promise(t=>n.toBlob(t,"image/jpeg",.92));return{w:n.width,h:n.height,type:e.type,bytes:await e.arrayBuffer()}}async function ih(n){let e=await createImageBitmap(n),t=e.width,i=e.height,s=typeof document>"u"?new OffscreenCanvas(t,i):Object.assign(document.createElement("canvas"),{width:t,height:i}),r=s.getContext("2d",{willReadFrequently:!0});return r.drawImage(e,0,0),e.close?.(),{w:t,h:i,px:r.getImageData(0,0,t,i).data}}var I9="/static/pack-shack/paintings/art/";async function sh(n){if(n.startsWith("own:")){let t=await od(n.slice(4));return t&&ih(new Blob([t.bytes],{type:t.type}))}let e=await fetch(I9+n.slice(4)+".webp");if(!e.ok)throw new Error("art "+e.status);return ih(await e.blob())}function Ko(n,e,t,i){let{density:s,at:r,kind:a,...o}=n.params,[l,c]=Pn[t];return td(e,l,c,s,{...o,kind:a,made:i,at:r||dr(a,l,c,s)})}var pd="grug.myavatar.v1",hh={me:"My Roblox character",me4:"My Roblox character",me2:"Me and my pet",me3:"My Roblox character"},ud={me4:["pointer","museum"],me2:["pointer","museum"],me3:["pigscene","royal"]},md="/static/pack-shack/paintings/",P9=1280,oh=["woods","crystals","ridge","valley"],dd=n=>{let e=/^data:image\/png;base64,([A-Za-z0-9+/]{100,1400000}={0,2})$/.exec(n);if(!e)return null;let t=Uint8Array.from(atob(e[1]),a=>a.charCodeAt(0)),i=new DataView(t.buffer),s=i.getUint32(16),r=i.getUint32(20);return i.getUint32(0)===2303741511&&s>15&&r>15&&s<=1024&&r<=1024?t:null},rh=["",null];function p1(){let n="";try{n=localStorage.getItem(pd)||""}catch{}if(rh[0]===n)return rh[1];let e=null;try{let t=JSON.parse(n),i=t?.at,s=Number.isInteger(i)&&i>1e12&&i<1e14&&dd(t.png),r=null;try{r=dd(t.face)}catch{}s&&(e={png:s,face:r,at:i,near:!!r&&t.face===t.png})}catch{}return rh=[n,e],e}var f1=n=>typeof n=="string"&&n.length<121?n:"",L9=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return(e>>>0).toString(36).padStart(7,"0").slice(-6)};function D9(){try{let n=JSON.parse(localStorage.getItem("grug.packshack.v1"))?.items||{},e=n["pets/collar"]?.params?.wear,t=f1(n["wolf-armor/wolf_armor"]?.params?.code),i=Object.keys(n).filter(r=>/^pets\/wolf(_[a-z]+)?$/.test(r)&&f1(n[r]?.params?.code)).sort((r,a)=>r==="pets/wolf"?-1:a==="pets/wolf"?1:0).map(r=>({code:n[r].params.code,size:n[r].params.size,wear:Array.isArray(e)?e.slice(0,20).map(f1):["collar"],plate:t})),s=n["pets/cats"]?.params;if(s?.coats){let r="";try{r=JSON.parse(localStorage.getItem("grug.packshack.pets.v1"))?.coat}catch{}let a=f1(Object.hasOwn(s.coats,r)?s.coats[r]:Object.values(s.coats)[0]);a&&i.push({cat:a,size:s.size,collar:f1(s.collar)||"collar"})}return i.filter((r,a)=>i.findIndex(o=>(o.code||o.cat)===(r.code||r.cat))===a).slice(0,4)}catch{return[]}}function m1(){let n=p1();if(!n)return[];let e=D9(),t="own:me"+n.at.toString(36),i=(r,a,o,l)=>({pic:t+a,kind:r,name:hh[r],back:o,pet:l}),s=r=>i("me3",(n.face?"qrst":"uvxy")[r],r);return n.near?oh.map((r,a)=>s(a)):oh.flatMap((r,a)=>{let o=e[a%e.length];return o?[i("me2","w"+L9(JSON.stringify(o))+"abcd"[a],a,o),s(a)]:[s(a),i("me4","mnop"[a],a)]})}var uh=()=>m1().map(n=>n.pic),gd=n=>hh[n]||"",dh=(n=[])=>{let e=p1();return e?[...new Set([...uh(),...n.map(t=>"own:"+t.id).filter(t=>t.startsWith("own:me"+e.at.toString(36)))])]:[]},_d=async n=>{let e=new Image;return e.src=n,await e.decode(),e},g1=(n,e)=>Object.assign(document.createElement("canvas"),{width:n,height:e});function lh(n,e,t,i,s,r,a){let o=g1(n.width,n.height),l=o.getContext("2d");a=Math.max(1,Math.round(a)),l.drawImage(n,0,0),l.globalCompositeOperation="darken";for(let[c,h]of[[-a,0],[a,0],[0,a]])l.drawImage(n,c,h);l.globalCompositeOperation="destination-in",l.drawImage(n,0,0),n.getContext("2d").drawImage(o,e,t,i,r,e,t,i,r)}async function fh(n){let e=URL.createObjectURL(new Blob([n],{type:"image/png"}));try{let t=await _d(e),i=g1(t.naturalWidth,t.naturalHeight),s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(t,0,0);let{width:r,height:a}=i,o=s.getImageData(0,0,r,a).data,l=r,c=-1,h=a,d=-1;for(let u=0;u<a;u++)for(let f=0;f<r;f++)o[(u*r+f)*4+3]>24&&(l=Math.min(l,f),c=Math.max(c,f),h=Math.min(h,u),d=Math.max(d,u));if(c<l)throw new Error("empty");return{c:i,x:l,y:h,w:c-l+1,h:d-h+1}}finally{URL.revokeObjectURL(e)}}var ch=(n,e)=>{let t=Math.max(1,Math.round(n.w*e)),i=Math.max(1,Math.round(n.h*e)),s=g1(t,i),r=s.getContext("2d",{willReadFrequently:!0});r.imageSmoothingQuality="high",r.drawImage(n.c,n.x,n.y,n.w,n.h,0,0,t,i);let a=r.getImageData(0,0,t,i).data,o=new Float32Array(t*i*4);for(let l=0;l<a.length;l+=4){let c=a[l+3]/255;o[l]=a[l]*c,o[l+1]=a[l+1]*c,o[l+2]=a[l+2]*c,o[l+3]=a[l+3]}return{w:t,h:i,px:o}};function N9(n){let e=Math.min(1,200/n.h),{w:t,h:i,px:s}=ch(n,e),r=(f,g)=>s[(g*t+f)*4+3]>120,a=[],o=[];for(let f=Math.floor(i*.86);f<i*.96;f++){let g=-1,x=-1;for(let m=0;m<t;m++)r(m,f)&&(g<0&&(g=m),x=m);x>g&&(a.push(x-g+1),o.push((g+x+1)/2))}let l=f=>f.sort((g,x)=>g-x)[f.length>>1],c=Math.min(a.length?l(a):t*.5,i*.34),h=Math.min(t-1,Math.round(o.length?l(o):t/2)),d=0;for(;d<i*.5;d++){if(!r(h,d))continue;let f=h,g=h;for(;f>0&&r(f-1,d);)f--;for(;g<t-1&&r(g+1,d);)g++;if(g-f+1>c*.5)break}let u=(i-d)*.73;return{x:n.x+(h+.5)/e,chin:n.y+n.h-u/e,unit:u/4/e}}function U9(n,e){let t=Math.min(1,104/n.h),i=ch(n,t),s=i.h,r={e:9},a=(u,f,g,x,m,_)=>{let S=ch(e,u/e.w),E=S.w*S.h,w=[0,0,0,0],T=0;if(S.h>i.h*.72)return;for(let p=0;p<S.px.length;p++)w[p&3]+=S.px[p]/E;for(let p=0;p<S.px.length;p++)T+=(S.px[p]-w[p&3])**2;let M=E>500?2:1;for(let p=x;p<=m;p+=_)for(let b=f;b<=g;b+=_){if(b<-2||p<-2||b+S.w>i.w+2||p+S.h>i.h*.8)continue;let I=0,R=r.e*T/M;for(let U=0;U<S.h&&I<R;U+=M)for(let G=0;G<S.w;G++){let N=(U*S.w+G)*4,B=b+G,H=p+U,Q=B<0||H<0||B>=i.w||H>=i.h?-1:(H*i.w+B)*4;for(let z=0;z<4;z++){let ee=S.px[N+z]-(Q<0?0:i.px[Q+z]);I+=ee*ee}}I=I*M/T,I<r.e&&(r={e:I,x:b,y:p,w:S.w,h:S.h})}};for(let u=14;u<=Math.min(i.w+3,84);u=Math.ceil(u*1.09))a(u,-2,i.w,-2,i.h,2);if(r.w){let u=r;for(let f=u.w-3;f<=u.w+3;f++)f>9&&a(f,u.x-3,u.x+3,u.y-3,u.y+3,1)}if(r.e>.7)return null;let o=r.w/e.w,l=r.y+(e.c.height-e.y)*o,c=e.c.height*o/2,h=((s-l)/3.65+(s-l+c)/4.6)/2,d=l-(.35*h+Math.max(0,c-.6*h))/2;return h>i.h*.07&&h<i.h*.3&&d>0?{x:n.x+(r.x+r.w/2)/t,chin:n.y+d/t,unit:h/t}:null}var xd=async(n,e)=>e.face&&await fh(e.face).then(t=>U9(n,t)).catch(()=>null)||N9(n),O9=async n=>{let e=await fh(n.png),t=await xd(e,n);return e.body=Math.min(e.h,t.unit*5.4),e.mid=t.x,lh(e.c,e.x,e.y,e.w,e.h,Math.max(e.h*.34,t.chin-e.y),e.body*.0085),e},F9=async n=>{let e=await fh(n.png);if(n.near||e.h<e.w*.95)return lh(e.c,e.x,e.y,e.w,e.h,e.h*.62,e.h*.004),{...e,mid:e.x+e.w/2,tall:e.h};let t=await xd(e,n),i=Math.min(e.h,t.chin+t.unit-e.y);return lh(e.c,e.x,e.y,e.w,i,Math.min(i,t.chin-e.y),t.unit*.02),{...e,h:i,mid:t.x,tall:t.unit*2.75}},mr=new Map,fd=(n,e,t)=>{let i=n.at+e+!!n.face;if(!mr.has(i)){mr.size>4&&mr.clear();let s=t(n);mr.set(i,s),s.catch(()=>mr.delete(i))}return mr.get(i)},ah=null,B9=async n=>(ah||=new Promise((e,t)=>{let i=document.createElement("script");i.src=md+"pet.js",i.onload=e,i.onerror=()=>{ah=null,i.remove(),t(new Error("pet"))},document.head.append(i)}),await ah,window.GrugPetPicture.sitting(n));async function yd(n,e){let t=p1(),i=g1(e,e),s=i.getContext("2d"),r=n.kind==="me3",[a,o,l]=await Promise.all([_d(md+"art/"+oh[n.back]+".webp"),r?fd(t,"near",F9):fd(t,"all",O9),n.pet&&B9(n.pet).catch(M=>{if(!window.GrugPetPicture)throw M;return null})]),c=Math.min(a.naturalWidth,a.naturalHeight),h=r?.76:1,d=(M,p,b,I)=>s.drawImage(M.c,M.x,M.y,M.w,M.h,p,b,M.w*I,M.h*I);if(s.imageSmoothingQuality="high",s.drawImage(a,(a.naturalWidth-c*h)/2,(a.naturalHeight-c)/2,c*h,c*h,0,0,e,e),r){let M=e*.4/o.tall;return d(o,e/2-(o.mid-o.x)*M,e-o.h*M,M),i}let u=(M,p,b)=>{s.save(),s.translate(M,p-e*.005),s.scale(1,.2);let I=s.createRadialGradient(0,0,0,0,0,b);I.addColorStop(0,"rgba(20,16,30,.6)"),I.addColorStop(.6,"rgba(20,16,30,.42)"),I.addColorStop(1,"rgba(20,16,30,0)"),s.fillStyle=I,s.fillRect(-b,-b,b*2,b*2),s.restore()};if(n.kind==="me"){let M=Math.min(e*.56/o.h,e*.8/o.w);return u(e/2,e*.847,o.w*M*.62),d(o,(e-o.w*M)/2,e*.85-o.h*M,M),i}let f=o.mid-o.x-o.w/2,g=l?o.body/32*1.1/l.unit:0,x=l?l.w*g:0,m=f+Math.min(o.w/2,o.body*.38)-x*.3,_=-o.w/2,S=Math.max(o.w/2,m+x),E=e*Math.min(.37/o.h,.37/(S-_)),w=e/2-(_+S)/2*E,T=e*.74;if(u(w,T,Math.min(o.w,o.h*.8)*E*.62),d(o,w-o.w*E/2,T-o.h*E,E),l){let M=T+e*.012;u(w+(m+x/2)*E,M,x*E*.62),d(l,w+m*E,M-l.h*g*E,g*E)}return i}var k9=n=>{let e=m1().find(s=>s.pic===n);if(e)return e;let t=p1(),i=t&&n.startsWith("own:me"+t.at.toString(36))&&n.length===7+t.at.toString(36).length?"abcd".indexOf(n.slice(-1)):-1;return i<0?null:{pic:n,kind:"me",name:hh.me,back:i}};async function vd(n){let e=await sh(n);if(e)return e;let t=k9(n);if(!t)return null;let i=p1().at,s=await nh(await yd(t,P9));return await u1({id:n.slice(4),kind:t.kind,name:"",at:i,...s}),sh(n)}var Md=async(n,e=200)=>{let t=await yd(n,640),i=g1(e,e),s=i.getContext("2d");return s.imageSmoothingQuality="high",s.drawImage(t,...ur(640,640,1,1,dr(n.kind,4,4,16)),0,0,e,e),i.toDataURL("image/jpeg",.86)},Sd=(n,e)=>c1.includes(n)?"all":c1.includes(e.kind)?"some":e.colors;function bd(n){let e=m1(),t=n==="me-pet"?e.find(i=>i.kind==="me2"):n==="me"?e.find(i=>i.kind==="me3"):e[0];return t?{canvas:ud[t.kind][0],cell:t,item:Ci({t:"painting",name:t.name,params:{pic:t.pic,kind:t.kind,seed:"me",density:16,at:null,colors:"all",frame:bs(ud[t.kind][1])}})}:null}async function wd(){let n=dh(await Jo());try{localStorage.removeItem(pd)}catch{}for(let e of n)await Zo(e.slice(4))}var Ad=["forest","valley","cliffs","peaks","autumn","mesas","lava","moonwood","crystals"],Td={roomlaundromat:"Laundromat",roompawnshop:"Pawn shop",roompostoffice:"Post office",roomrepairshop:"Repair shop",roomlivingroom:"Living room",roomreadingroom:"Reading room",roomkitchen:"Kitchen",roombathroom:"Bathroom",roomgameroom:"Game room",roomoffice:"Office",roomcornershop:"Corner shop",roomtreasureroom:"Treasure room",roomgallery:"Gallery"},Ed={nora:["humaneveryday","Nora"],walter:["humaneveryday","Walter"],maya:["humaneveryday","Maya"],theo:["humaneveryday","Theo"],june:["humaneveryday","June"],marco:["humaneveryday","Marco"],priya:["humaneveryday","Priya"],otis:["humaneveryday","Otis"],ingrid:["humaneveryday","Ingrid"],kenji:["humaneveryday","Kenji"],dev:["humaneveryday","Dev"],rosa:["humaneveryday","Rosa"],finn:["humaneveryday","Finn"],hugo:["humaneveryday","Hugo"],lena:["humaneveryday","Lena"],ravi:["humaneveryday","Ravi"],edda:["humanmedieval","Edda"],anselm:["humanmedieval","Anselm"],roland:["humanmedieval","Roland"],isolde:["humanmedieval","Isolde"],hild:["humanmedieval","Hild"],tomas:["humanmedieval","Tomas"],elowen:["elf","Elowen"],thalion:["elf","Thalion"],faelar:["elf","Faelar"],ilyana:["elf","Ilyana"],pim:["goblin","Pim"],nix:["goblin","Nix"],odo:["goblin","Odo"],tansy:["goblin","Tansy"],bram:["goblin","Bram"],gorrak:["orc","Gorrak"],morga:["orc","Morga"],durn:["orc","Durn"],shula:["orc","Shula"],karg:["orc","Karg"],zaria:["devil","Zaria"],malik:["devil","Malik"],vesper:["devil","Vesper"],ash:["devil","Ash"]},Cd={monstertoad:"Toast toad",monstersnail:"Computer snail",monsterpuffer:"Disco puffer",monstercrab:"Gramophone crab",monsterpenguin:"Fridge penguin",monsterrooster:"Alarm rooster",monstermouse:"Cheese mouse",monsterhippo:"Bathtub hippo",monstersheep:"Popcorn sheep",potion:"Potion",crown:"Crown",chest:"Treasure chest",trophy:"Trophy",idol:"Idol",goblet:"Goblet",crystal:"Crystal",deskglobe:"Globe",computer:"Old computer",register:"Cash register",mburger:"Burger",mcake:"Cake",mpancakes:"Pancakes",mpizza:"Pizza",msushi:"Sushi",mdonuts:"Donuts",artfruit:"Bowl of fruit",artvase:"Vase of flowers",potteryteapot:"Teapot",fpayphone:"Payphone",sbakerybaguettes:"Baguettes",stoyscar:"Toy car",plsunflower:"Sunflower",plaloe:"Aloe",sdairyeggsmilkjug:"Milk",wpostparcel:"Parcel",sewingmachine:"Sewing machine",aquatank:"Aquarium",kitplane:"Model plane",ftablelamp:"Table lamp",dshake:"Milkshake",sfrozencones:"Ice cream"},Rd={supper:["Supper",["dwinebottle","mcheese","dwine"]],breakfast:["Breakfast",["mbreakfast","sdrinksjuice","potterymug"]],hoard:["The hoard",["chest","crown","coins"]],alchemist:["The alchemist",["potion","crystal","goblet"]],studio:["The studio",["artbrushjar","artpalette","artvase"]],snacks:["Midnight snacks",["dsodabottle","mhotdog","mdonuts"]],desk:["The desk",["deskglobe","ftablelamp","artsketchbook"]],bakery:["The bakery",["sbakerybread","mcake","sbakerycroissants"]],tea:["Tea time",["potteryteapot","potterymug","mcookies"]],market:["Market day",["sproduceapples","sproducecarrots","sproducebananas"]]};var Id=n=>new yt().set(...n,0,0,0,1),Ri=1/16,G9="centroid out vec2 vUv; flat out vec4 vBox; flat out int vT; in vec4 box; in float sheet; out vec3 vN; out vec3 vC; in vec3 tone; uniform bool world; void main() { vUv = uv; vBox = box; vT = int(sheet); vC = tone; mat3 m = mat3(modelMatrix); vN = world ? normalize(m * normal) : normalize(mat3(viewMatrix) * m * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",V9=n=>`if (vT == ${n}) { c = texture(t${n}, vec3(q, f${n}.x)); if (f${n}.z > 0.) c.rgb = mix(c.rgb, texture(t${n}, vec3(q, f${n}.y)).rgb, f${n}.z); }`,H9=`precision highp float; precision highp sampler2DArray; centroid in vec2 vUv; flat in vec4 vBox; flat in int vT; in vec3 vN; in vec3 vC; out vec4 o; uniform sampler2DArray t0, t1, t2, t3; uniform vec3 f0, f1, f2, f3; uniform bool world, tex;
void main() { vec3 n = normalize(vN); vec4 c = vec4(vC, 1.); if (tex) { vec2 q = clamp(vUv, vBox.xy, vBox.zw); ${[0,1,2,3].map(V9).join(" ")} if (c.a < .1) discard; }
float s = world ? min(1., .4 + .6 * (max(0., dot(vec3(.1617, .8085, -.5659), n)) + max(0., dot(vec3(-.1617, .8085, .5659), n)))) : min(1., .72 + .28 * max(0., n.z) + .1 * max(0., n.y)); o = vec4(c.rgb * s, c.a); }`,W9=()=>{let n=new ki(new Uint8Array(4),1,1,1);return n.needsUpdate=!0,n},X9=W9(),gr=(n,e,t,i=1)=>{let s=new ki(n,e,t,i);return s.format=gn,s.type=an,s.magFilter=s.minFilter=mt,s.generateMipmaps=!1,s.needsUpdate=!0,s},_1=(n,e)=>new An({glslVersion:Qr,vertexShader:G9,fragmentShader:H9,transparent:!0,side:ei,uniforms:{...Object.fromEntries([0,1,2,3].flatMap(t=>[["t"+t,{value:n?.[t]||X9}],["f"+t,{value:new V}]])),world:{value:e},tex:{value:!!n}}});function _r(n){let e=[],t=[],i=[],s=[],r=[],a=[],o=[],l=new V,c=new V;n.forEach((d,u)=>{l.fromArray(d.p[1]).sub(c.fromArray(d.p[0]));let f=new V().fromArray(d.p[2]).sub(c);l.cross(f).normalize();let g=d.uv||[[0,0]],x=2e-4,m=g.map(E=>E[0]/16),_=g.map(E=>E[1]/16),S=[Math.min(...m)+x,Math.min(..._)+x,Math.max(...m)-x,Math.max(..._)-x];d.p.forEach((E,w)=>{s.push(...S),a.push(d.sheet||0),e.push(...E),t.push(l.x,l.y,l.z),i.push(...d.uv?d.uv[w].map(T=>T/16):[0,0]),r.push(...(d.color||[255,255,255]).map(T=>T/255))}),o.push(u*4,u*4+1,u*4+2,u*4,u*4+2,u*4+3)});let h=new Qn;for(let[d,u,f]of[["position",e,3],["normal",t,3],["uv",i,2],["box",s,4],["sheet",a,1],["tone",r,3]])h.setAttribute(d,new on(u,f));return h.setIndex(o),h}var ph=Math.PI/180,Pd=(n,e)=>n.map((t,i)=>e[0].map((s,r)=>t.reduce((a,o,l)=>a+n[i][l]*e[l][r],0)));var Ld=([n,e,t])=>{let i=Math.cos,s=Math.sin;return n*=ph,e*=ph,t*=ph,Pd(Pd([[1,0,0],[0,i(n),-s(n)],[0,s(n),i(n)]],[[i(e),0,s(e)],[0,1,0],[-s(e),0,i(e)]]),[[i(t),-s(t),0],[s(t),i(t),0],[0,0,1]])};var q9=()=>[1,0,0,0,0,1,0,0,0,0,1,0],Mt={id:q9,mul:(n,e)=>{let t=new Array(12);for(let i=0;i<3;i++)for(let s=0;s<4;s++)t[i*4+s]=n[i*4]*e[s]+n[i*4+1]*e[4+s]+n[i*4+2]*e[8+s]+(s===3?n[i*4+3]:0);return t},chain:(...n)=>n.reduce(Mt.mul),move:(n,e,t)=>[1,0,0,n,0,1,0,e,0,0,1,t],scale:(n,e=n,t=n)=>[n,0,0,0,0,e,0,0,0,0,t,0],rot:(n,e,t)=>{let i=Ld([n,e,t]);return[...i[0],0,...i[1],0,...i[2],0]},pt:(n,e)=>[n[0]*e[0]+n[1]*e[1]+n[2]*e[2]+n[3],n[4]*e[0]+n[5]*e[1]+n[6]*e[2]+n[7],n[8]*e[0]+n[9]*e[1]+n[10]*e[2]+n[11]]};var Dd=n=>{let e=Math.hypot(...n);return n.map(t=>t/e)},R_=Dd([.2,1,-.7]),I_=Dd([-.2,1,.7]);var{sin:xr,cos:Nd,sqrt:Y9,PI:yr}=Math,x1=180/yr,jo=(n,e,t)=>Mt.chain(Mt.rot(0,0,t*x1),Mt.rot(0,e*x1,0),Mt.rot(n*x1,0,0)),$9=Mt.chain(Mt.scale(.9375),Mt.scale(-1,-1,1),Mt.move(0,-1.501,0)),J9=n=>{let e=n?3:4;return{head:[[-4,-8,-4,8,8,8],[0,0],[32,0],.5],body:[[-4,0,-2,8,12,4],[16,16],[16,32],.25],armR:[[n?-2:-3,-2,-2,e,12,4],[40,16],[40,32],.25],armL:[[-1,-2,-2,e,12,4],[32,48],[48,48],.25],legR:[[-2,0,-2,4,12,4],[0,16],[0,32],.25],legL:[[-2,0,-2,4,12,4],[16,48],[0,48],.25]}};function Z9([n,e,t,i,s,r],[a,o],l=0){let[c,h,d,u,f,g]=[n-l,e-l,t-l,n+i+l,e+s+l,t+r+l],x=(_,S)=>S?[_[0],_[3],_[2],_[1]]:_,m=(_,S,E,w,T,M)=>({p:x(_,M),uv:x([[S,E],[S,E+T],[S+w,E+T],[S+w,E]].map(p=>p.map(b=>b/4)),M)});return[m([[c,h,g],[c,h,d],[u,h,d],[u,h,g]],a+r,o,i,r),m([[c,f,g],[c,f,d],[u,f,d],[u,f,g]],a+r+i,o,i,r,!0),m([[c,h,g],[c,f,g],[c,f,d],[c,h,d]],a,o+r,r,s),m([[c,h,d],[c,f,d],[u,f,d],[u,h,d]],a+r,o+r,i,s),m([[u,h,d],[u,f,d],[u,f,g],[u,h,g]],a+r+i,o+r,r,s),m([[u,h,g],[u,f,g],[c,f,g],[c,h,g]],a+2*r+i,o+r,i,s)]}function K9(n,e,t,i=0,s=!0,r=null){let a=n?2.5:2,o=Nd(e*.09)*.05+.05,l=xr(e*.067)*.05,c=t?xr(Y9(t)*2*yr)*.2:0,h={x:s?-yr/10:0,y:c,z:0},d={x:c,y:c,z:0};if(t){let _=1-(1-t)**4;h.x-=xr(_*yr)*1.2+xr(t*yr)*.7*.75,h.y+=c*2,h.z+=xr(t*yr)*-.4}r!=null&&(d.x-=(18+36*r)/x1,d.y+=30*r/x1),h.z+=o,h.x+=l,d.z-=o,d.x-=l;let u=(_,S,E,w)=>Mt.chain($9,Mt.move(_*Ri,S*Ri,E*Ri),w),f=jo(h.x,h.y,h.z),g=jo(d.x,d.y,d.z),x=-Nd(c)*5,m=xr(c)*5;return{head:u(0,0,0,jo(0,i,0)),body:u(0,0,0,jo(0,c,0)),armR:u(x,a,m,f),armL:u(-x,a,-m,g),legR:u(-1.9,12,0,Mt.id()),legL:u(1.9,12,0,Mt.id()),hand:Mt.chain(u(x+(n?.5:0),a,m,f),Mt.rot(-90,0,0),Mt.rot(0,180,0),Mt.move(Ri,.125,-.625)),off:Mt.chain(u(-x-(n?.5:0),a,-m,g),Mt.rot(-90,0,0),Mt.rot(0,180,0),Mt.move(-Ri,.125,-.625))}}var Qo=class{constructor(){this.group=new yi,this.meshes={},this.slim=!1}wear({px:e,size:t,slim:i}){this.group.clear();for(let o of Object.values(this.meshes).flat())o.geometry.dispose(),o.material.dispose();this.tex?.dispose(),this.meshes={},this.slim=i;let s=t/64,r=new Uint8Array(e),a=Object.entries(J9(i));this.tex=gr(r,t,t);for(let[,[[,,,o,l,c],[h,d]]]of a)for(let u=d*s;u<(d+c+l)*s;u++)for(let f=h*s;f<(h+2*(o+c))*s;f++)r[(u*t+f)*4+3]=255;for(let[o,[l,c,h,d]]of a)this.meshes[o]=[[c,0],[h,d]].map(([u,f],g)=>{let x=new sn(_r(Z9(l,u,f)),_1([this.tex],!0));return x.material.transparent=!!g,g&&(x.material.side=Tn),x.renderOrder=g+1,x.matrixAutoUpdate=!1,x.frustumCulled=!1,this.group.add(x),x})}hold(e,t,i,s,r){let a=K9(this.slim,e,t,i,s,r);this.off=a.off;for(let[o,l]of Object.entries(this.meshes)){let c=Id(Mt.mul(a[o],Mt.scale(Ri)));for(let h of l)h.matrix.copy(c),h.matrixWorldNeedsUpdate=!0}return a.hand}};var mh=Math.tan(14*Math.PI/180),_h={plaster:["smooth","cream",[250,243,228]],wood:["planks","birch"],brick:["bricks","granite"],dark:["stone","slate"]},y1=Object.keys(_h);function Ud(n,e,t,i,s=.6){let a=new Uint8Array(1024),o=ai[n],l=wi(e).C;for(let c=0;c<16;c++)for(let h=0;h<16;h++){let d=h===15||c===15,u=Math.max(0,Math.min(1,(s<.5?.72:.56)+o.at(h+.5,c+.5,t,16)[0]*(i?.2:s))),f=i?i.map(g=>g*(1+(u-.56)*.12)):l[Math.round(u*8)];d&&(f=f.map(g=>g*.9)),a.set([...f.map(g=>Math.min(255,g)),255],(c*16+h)*4)}return gr(a,16,16)}var As=(n,e,t=0)=>({p:n,uv:e,sheet:t}),gh=[[0,0],[0,16],[16,16],[16,0]],el=class{constructor(e){this.r=e,e.outputColorSpace=us,e.toneMapping=En,We.enabled=!1,this.cam=new tn(28,1,.1,200),this.scene=new Nr,this.player=new Qo,this.scene.add(this.player.group),this.player.group.visible=!1;let t=[];for(let i=-20;i<20;i++){for(let s=0;s<14;s++)t.push(As([[i,s+1,0],[i,s,0],[i+1,s,0],[i+1,s+1,0]],gh,0));for(let s=0;s<16;s++)t.push(As([[i,0,s],[i,0,s+1],[i+1,0,s+1],[i+1,0,s]],gh,1))}this.floor=Ud("planks","birch",11,null,.3),this.room=new sn(_r(t),_1([this.floor,this.floor],!0)),this.room.frustumCulled=!1,this.scene.add(this.room),this.mesh=new sn(_r(t.slice(0,1)),_1(null,!0)),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.scene.add(this.mesh);for(let i of[this.room,this.mesh])i.material.uniforms.tex.value=!0,i.material.uniforms.world.value=!1;this.pad=this.top=0,this.age=this.rest=0,this.wall="plaster",this.size="",this.paper("plaster"),this.home()}home(){this.az=-17,this.el=5,this.zoom=1,this.pan=[0,0],this.dirty=!0}paper(e){this.wall=_h[e]?e:"plaster";let[t,i,s]=_h[this.wall],r=this.room.material.uniforms;r.t0.value!==this.floor&&r.t0.value.dispose(),r.t0.value=Ud(t,i,5,s),this.dirty=!0}show({w:e,h:t,px:i},s,r,a){let o=this.mesh.material.uniforms;for(let l of["t0","t1"])o[l].value.dispose();if(o.t0.value=gr(new Uint8Array(i.buffer,i.byteOffset,i.length),e,t),o.t1.value=gr(new Uint8Array(a.buffer),16,16),this.size!==s+"x"+r){this.size=s+"x"+r,this.W=s,this.H=r;let l=-s/2,c=1,h=l+s,d=c+r,u=Ri,f=[As([[l,d,u],[l,c,u],[h,c,u],[h,d,u]],gh)];for(let x=0;x<s;x++)f.push(As([[l+x,d,0],[l+x,d,u],[l+x+1,d,u],[l+x+1,d,0]],[[0,0],[0,1],[16,1],[16,0]],1),As([[l+x,c,u],[l+x,c,0],[l+x+1,c,0],[l+x+1,c,u]],[[0,0],[0,1],[16,1],[16,0]],1));for(let x=0;x<r;x++)f.push(As([[l,c+x+1,0],[l,c+x,0],[l,c+x,u],[l,c+x+1,u]],[[0,0],[0,16],[1,16],[1,0]],1),As([[h,c+x+1,u],[h,c+x,u],[h,c+x,0],[h,c+x+1,0]],[[0,0],[0,16],[1,16],[1,0]],1));let g=this.mesh.geometry;this.mesh.geometry=_r(f),g.dispose()}this.mesh.visible=!0,this.dirty=!0}wear(e){this.player.wear(e),this.player.group.visible=!0,this.dirty=!0}resize(e,t,i){this.w=e,this.h=t,this.r.setPixelRatio(i),this.r.setSize(e,t,!1),this.dirty=!0}drag(e,t){this.az=Math.max(-62,Math.min(62,this.az+e*.3)),this.el=Math.max(-6,Math.min(40,this.el+t*.3)),this.dirty=!0}slide(e,t){this.pan[0]+=e/this.h,this.pan[1]+=t/this.h,this.dirty=!0}near(e){this.zoom=Math.max(.6,Math.min(7,this.zoom*e)),this.dirty=!0}pass(e,t){t||(this.age+=e/50,this.rest+=e,this.rest>40&&(this.rest=0,this.dirty=!0))}render(){let{r:e,w:t,h:i,cam:s,player:r}=this;if(!t||!this.W)return;let a=this.top,o=Math.max(80,i-this.pad-a),l=-this.az*Math.PI/180,c=this.el*Math.PI/180,h=-this.W/2-.35,d=this.W/2+1.35,u=Math.max(2.15,this.H+1.25),f=d-h,g=t/o,x=Math.max((u+.1)/(2*mh),f/(2*mh*g))*1.04/this.zoom+.5,m=new V((h+d)/2,u/2-.05,.2);e.setViewport(0,0,t,i),e.setClearColor(13616562,1),e.clear(),s.fov=28,s.aspect=g,s.setViewOffset(t,o,0,-a,t,i),s.near=.05,s.far=90,s.position.copy(m).add(new V(Math.sin(l)*Math.cos(c),Math.sin(c),Math.cos(l)*Math.cos(c)).multiplyScalar(x)),s.up.set(0,1,0),s.lookAt(m),s.updateMatrixWorld();let _=2*x*mh,S=s.matrixWorld.elements;s.position.addScaledVector(new V(S[0],S[1],S[2]),-this.pan[0]*_).addScaledVector(new V(S[4],S[5],S[6]),this.pan[1]*_),s.position.y=Math.max(.12,s.position.y),s.updateMatrixWorld(),s.updateProjectionMatrix(),r.group.visible&&(r.hold(this.age,0,-.35,!1),r.group.position.set(this.W/2+.8,0,.95),r.group.rotation.y=158*Math.PI/180),e.render(this.scene,s),this.dirty=!1}};var kt=null,$i=n=>{let e=kt;e&&(kt=null,e.box.remove(),e.btn.setAttribute("aria-expanded","false"),n&&e.btn.focus({preventScroll:!0}))};addEventListener("pointerdown",n=>{kt&&!kt.box.contains(n.target)&&!kt.btn.contains(n.target)&&$i()},!0);addEventListener("resize",()=>$i());addEventListener("scroll",n=>{kt&&!kt.box.contains(n.target)&&requestAnimationFrame(j9)},!0);function j9(){if(!kt)return;kt.btn.isConnected||(kt.btn=document.querySelector(`[data-f="${CSS.escape(kt.btn.dataset.f)}"]`)||kt.btn);let n=kt.btn.getBoundingClientRect();Math.abs(n.left-kt.x)+Math.abs(n.top-kt.y)>6&&$i()}function xh(n,e,t){if(kt?.btn===n)return $i(!0);$i(),e.setAttribute("popover","manual"),n.closest(".tm").append(e);try{e.showPopover()}catch{}let i=n.getBoundingClientRect(),s=Math.min(innerWidth-16,Math.max(i.width,e.offsetWidth));e.style.width=s+"px";let r=e.offsetHeight,a=innerHeight-i.bottom<r+16&&i.top>innerHeight-i.bottom;e.style.left=Math.max(8,Math.min(innerWidth-s-8,i.right-s))+"px",e.style.top=Math.max(8,a?i.top-r-8:Math.min(innerHeight-r-8,i.bottom+8))+"px",kt={btn:n,box:e,x:i.left,y:i.top},n.setAttribute("aria-expanded","true"),t.focus({preventScroll:!0}),e.addEventListener("keydown",o=>{o.key==="Escape"&&(o.stopPropagation(),o.preventDefault(),$i(!0))})}function tl(n,e,t,i,s,{cols:r=1,key:a=e}={}){let o=(h,d)=>[...h.pic?[n("i",{class:"tm-m-pic"},h.pic())]:[],n("span",{},h.label,...d&&h.note?[n("small",{},h.note)]:[])],l=n("button",{type:"button",class:"tm-menu","aria-haspopup":"listbox","aria-expanded":"false","aria-label":`${e}: ${t[i]?.label||""}`,"data-f":a,onclick:()=>c(),onkeydown:h=>{(h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),c())}},...o(t[i]||t[0]),n("b",{class:"tm-m-arrow"}));function c(){let h=t.map((x,m)=>n("button",{type:"button",role:"option",class:"tm-m-one",tabindex:"-1","aria-selected":String(m===i),onclick:()=>{$i(!0),s(m)}},...o(x,!0))),d=n("div",{class:"tm-m-box"+(t[0].pic?" has-pics":""),role:"listbox","aria-label":e,style:`--cols:${r}`},...h);xh(l,d,h[i]||h[0]);let u="",f=0,g=x=>h[Math.max(0,Math.min(h.length-1,x))].focus();d.addEventListener("keydown",x=>{let m=h.indexOf(document.activeElement),_={ArrowDown:r,ArrowUp:-r,ArrowRight:1,ArrowLeft:-1}[x.key];if(_)g(m+_);else if(x.key==="Home")g(0);else if(x.key==="End")g(h.length);else{if(x.key==="Tab")return $i(!0);if(x.key.length===1&&x.key!==" "){u=x.timeStamp-f<700?u+x.key:x.key,f=x.timeStamp;let S=t.findIndex(E=>E.label.toLowerCase().startsWith(u.toLowerCase()));S>=0&&g(S)}else return}x.preventDefault()})}return l}var Q9=matchMedia("(prefers-reduced-motion: reduce)").matches,hn={};function Od(n,e,t,i){let s="",r=[],a=null,o=()=>e.clientWidth,l=f=>e.scrollTo({left:Math.max(0,Math.min(r.length-1,f))*o(),behavior:Q9?"instant":"smooth"}),c=()=>{let f=t.querySelector(".sh-turn>b");f&&(f.textContent=`${hn[s]+1} / ${r.length}`),t.querySelectorAll("span button").forEach((g,x)=>g.setAttribute("aria-current",String(x===hn[s])))};e.addEventListener("scroll",()=>{let f=Math.round(e.scrollLeft/Math.max(1,o()));r.length<2||f===hn[s]||f>=r.length||(hn[s]=f,c())},{passive:!0});let h=0;e.addEventListener("wheel",f=>{Math.abs(f.deltaY)<=Math.abs(f.deltaX)||(f.preventDefault(),!(Math.abs(f.deltaY)<8||r.length<2||f.timeStamp-h<300)&&(h=f.timeStamp,l(hn[s]+Math.sign(f.deltaY))))},{passive:!1});function d(f,g,x){s=f,a={k:f,rows:g,beside:x};let m=e.clientHeight,_=o();if(m<40||_<40)return;r=[];let S=(...w)=>{let T=n("div",{class:"sh-page"},...w);return r.push(T),T};if(g.whole)S(g.whole);else if(g.grid){let T=Math.max(4,Math.floor((_-32+6)/(g.size+6))),M=Math.max(1,Math.floor((m-8+6)/(g.size+6))),p=T*M;for(let b=0;b<g.grid.length;b+=p)S(n("div",{class:g.cls,style:`--cols:${T};--lines:${M}`},...g.grid.slice(b,b+p)));hn[f]??=Math.max(0,Math.floor(g.grid.findIndex(b=>b.getAttribute("aria-pressed")==="true")/p))}else{e.replaceChildren(n("div",{class:"sh-page"},...g));let w=g.map(M=>M.getBoundingClientRect().height);split=M=>{let p=[[]],b=0;return g.forEach((I,R)=>{b+w[R]>M&&p.at(-1).length&&(p.push([]),b=0),p.at(-1).push(I),b+=w[R]}),p};let T=split(m+1);for(let M=m-8;M>60;M-=8){let p=split(M);if(p.length>T.length)break;T=p}T.forEach(M=>S(...M))}e.replaceChildren(...r);let E=r.length;hn[f]=Math.max(0,Math.min(E-1,hn[f]||0)),e.scrollTo({left:hn[f]*_,behavior:"instant"}),t.replaceChildren(...x?[x]:[],...E>1?[n("div",{class:"sh-turn"},i("arrow_left","Previous page",()=>l(hn[s]-1)),E>7?n("b",{class:"g-num"},`${hn[f]+1} / ${E}`):n("span",{},...r.map((w,T)=>n("button",{type:"button",tabindex:"-1","aria-label":`Page ${T+1} of ${E}`,"aria-current":String(T===hn[f]),onclick:()=>l(T)}))),i("arrow_right","Next page",()=>l(hn[s]+1)))]:[])}let u="";return new ResizeObserver(()=>{let f=e.clientWidth+"x"+e.clientHeight;f!==u&&(u=f,a&&!e.contains(document.activeElement?.closest(".sh-page input[type=range]"))&&d(a.k,a.rows,a.beside))}).observe(e),{deal:d,first:f=>{delete hn[f]}}}function Fd(n,e){let t=document.querySelector(".ps-more .ps-small");if(!t)return;let i=n("div",{class:"sh-more",role:"dialog","aria-label":"Add more to your pack"},...[...t.children].map(s=>{let r=s.cloneNode(!0);return r.querySelectorAll("img").forEach(a=>a.removeAttribute("loading")),r}));xh(e,i,i.querySelector("a"))}var em="grug.myskin.v1",tm=/^data:image\/png;base64,([A-Za-z0-9+/]{40,4000000}={0,2})$/,nm=()=>{try{return localStorage.getItem(em)}catch{return null}};function im(n){let e=typeof n=="string"&&tm.exec(n);if(!e)return 0;try{let t=atob(e[1].slice(0,32)),i=s=>(t.charCodeAt(s)<<24|t.charCodeAt(s+1)<<16|t.charCodeAt(s+2)<<8|t.charCodeAt(s+3))>>>0;return t.startsWith(`PNG\r

`)&&atob(n.slice(-24)).includes("IEND")&&i(16)===i(20)&&[64,128,256,512,1024].includes(i(16))?i(16):0}catch{return 0}}async function Bd(n,e,t){let i=new Image;i.src=n,await i.decode();let s=i.naturalWidth,r=document.createElement("canvas");r.width=r.height=s;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(i,0,0);let o=a.getImageData(0,0,s,s).data,l=0;for(let c=3;c<o.length;c+=4)o[c]&&l++;if(l<o.length/40)throw new Error("an empty skin");return{px:o,size:s,slim:e,mine:t}}var kd;async function zd(n){let e=nm();if(e===kd)return null;kd=e;let t=null;try{t=JSON.parse(e)}catch{}if(t&&t.v===1&&im(t.png))try{return await Bd(t.png,t.slim===!0,!0)}catch{}return Bd(n,!1,!1)}var dl=document.currentScript.src.replace(/[^/]*$/,""),Ps=window.PackShack,sm=document.querySelector("#bench"),Yd="grug.packshack.paintings.v1",rm=matchMedia("(prefers-reduced-motion: reduce)").matches,{min:S1,max:ji,round:vn,floor:$d}=Math,pe=(n,e={},...t)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(e))s==="class"?i.className=r:s.startsWith("on")?i.addEventListener(s.slice(2),r):r===!0?i.setAttribute(s,""):r!==!1&&r!==void 0&&r!==null&&i.setAttribute(s,r);return i.append(...t),i},Jd=n=>{let e=document.createElement("template");return e.innerHTML=n,e.content.firstChild},It=n=>Jd(window.GRUG.icon(n)),St=(n,e,t,...i)=>pe("button",{type:"button",class:n,onclick:e,...t},...i),di=n=>({"aria-pressed":String(!!n)}),Ln=(n,e,t,i={})=>St("tm-ic",t,{title:e,"aria-label":e,"data-f":e,...i},It(n)),Gd=new Map,br=(n,e,t)=>{let i=pe("canvas",{width:n,height:e});return i.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(t.buffer,t.byteOffset,t.length),n,e),0,0),i},Zd=n=>{if(n==="none")return It("cross");let e=Gd.get(n);if(!e){let t=ar[n];Gd.set(n,e=`<svg class="g-icon" viewBox="0 0 16 16" aria-hidden="true"><path ${t.e?'fill-rule="evenodd" ':""}d="${t.p.map(i=>{let s="";for(let r=0;r<i.length;r+=2)s+=(r?"L":"M")+i[r]+" "+i[r+1];return s+"Z"}).join("")}"/></svg>`)}return Jd(e)},Kd=n=>{let e=wi(n).C,[t,i,s]=e[6];return"rgb("+(t*.3+i*.59+s*.11>165?e[7]:e[5]).map(vn)+")"},Nh=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),n=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[n%32]).join(""),Cs=n=>n==="none"?"None":n==="same"?"As the frame":(e=>e[0].toUpperCase()+e.slice(1))(n.replace(/_/g," ")),am=["Picture","Canvas","Frame","Details","Look"],L={item:null,canvas:"match",every:!1,mine:"",mates:[],was:null,back:null,locks:{},tab:"Picture",kind:"land",which:{},open:null,view:"wall",wall:"plaster",typed:!1},vr=[];try{let n=JSON.parse(localStorage.getItem(Yd));if(n&&typeof n=="object"){let e=typeof n.start=="string"&&(/^me(-pet)?$/.test(n.start)?bd(n.start):Yo(n.start));if(L.item=e?e.item:Ci(n.item),e)L.canvas=e.canvas,[8,16,32].includes(n.density)&&(L.item.params.density=n.density);else{pr(n.canvas)&&(L.canvas=n.canvas),L.mine=n.mine===L.canvas?L.canvas:"",L.every=n.every===!0,L.mine&&Array.isArray(n.mates)&&(L.mates=n.mates.filter(t=>pr(t)&&oi(t).join()===oi(L.canvas).join())),L.typed=n.typed===!0;for(let t in n.locks||{})ko[t]&&(L.locks[t]=1)}L.back=ws({t:"back",params:n.back})?.params||null,n.view==="flat"&&(L.view="flat"),y1.includes(n.wall)&&(L.wall=n.wall)}}catch{}if(!L.item){let n=Yo("valley")||Yo(Object.keys(Ei)[0]);L.item=n.item,L.canvas=n.canvas}L.kind=fr(L.item.params.kind);var Qe=()=>L.item.params,b1=()=>oi(L.canvas)[0],w1=()=>oi(L.canvas)[1],Qi=n=>n.name||"My painting",ol=()=>Qe().at||dr(Qe().kind,b1(),w1(),Qe().density),Pi=()=>{try{localStorage.setItem(Yd,JSON.stringify({item:L.item,canvas:L.canvas,mine:L.mine,mates:L.mates,every:L.every,typed:L.typed,back:L.back,density:Qe().density,locks:L.locks,view:L.view,wall:L.wall}))}catch{}},zt=()=>{vr.push(JSON.stringify([L.item,L.canvas,L.mine,L.back,L.typed])),vr.length>80&&vr.shift()},fi=n=>{L.item={...L.item,params:{...Qe(),...n}}},jd=n=>fi({frame:{...Qe().frame,...n}}),Ii=()=>Ps.items(),es=n=>Ci(Ii()[n]),Ah=()=>L.every?jc(L.canvas):[L.canvas],Uh=(n,e)=>!!n&&eh(n)===eh(e)&&Qi(n)===Qi(e),fl=()=>{L.mine&&!es(L.mine)&&(L.mine=""),L.mine||(L.mates=[])},Qd=n=>es(n)&&n!==L.mine&&!L.mates.includes(n)&&!Uh(es(n),L.item);function om(n){if(n==="back"){let t=ws(Ii().back);return t?(zt(),L.back=t.params,L.tab="Look",L.open=null,Mn(),!0):!1}let e=pr(n)&&es(n);return e?(zt(),L.item=e,L.canvas=L.mine=n,L.mates=[],L.kind=fr(e.params.kind),L.typed=!0,L.was=null,L.every=!1,L.back=ws(Ii().back)?.params||L.back,Mn(),!0):!1}function yh(){let n=Ii(),e={},t={};for(let i of Ah())Qd(i)&&(t[i]=n[i]),e[i]={...L.item,name:Qi(L.item)};L.back?e.back={t:"back",name:"Back and sides",params:L.back}:n.back&&(e.back=null),L.was=Object.keys(t).length?t:null,L.mine=L.canvas,L.mates=Ah(),Ps.put(e,""),Pi(),ns(),L.tab==="Canvas"&&bt(),Oh()}function lm(){let n=L.was;n&&(L.was=null,Ps.put(n,""),L.mates=L.mates.filter(e=>!n[e]),n[L.mine]&&(L.mine=""),Pi(),ns(),L.tab==="Canvas"&&bt(),Oh())}var vh=0;async function Oh(){if(!vh){vh=1;try{for(let[n,e]of Object.entries(Ii())){if(e.pic)continue;let t=null;if(n==="back"){let i=ws(e);i&&(t=Vd(br(16,16,Wo(i.params)),48))}else{let i=Ci(e),s=i&&pr(n)&&await ef(i.params.pic);if(s){let r=Ko(i,s,n,tf(i.params,n));t=Vd(br(r.w,r.h,r.px),96)}}t&&JSON.stringify(Ii()[n]?.params)===JSON.stringify(e.params)&&Ps.picture(n,t.toDataURL("image/png"))}}catch{}vh=0,L.tab==="Canvas"&&!L.open&&bt()}}function Vd(n,e){let t=pe("canvas",{width:e,height:e}),i=t.getContext("2d"),s=e/ji(n.width,n.height),r=vn(n.width*s),a=vn(n.height*s);return i.imageSmoothingEnabled=s<1,i.imageSmoothingQuality="high",i.drawImage(n,vn((e-r)/2),vn((e-a)/2),r,a),t}var Ji=new Map;async function ef(n){if(!Ji.has(n)){let e=vd(n);if(Ji.set(n,e),e.catch(()=>Ji.delete(n)),Ji.size>5){for(let t of Ji.keys())if(t!==n&&t!==Qe().pic){Ji.delete(t);break}}}return Ji.get(n)}var Mh=["",null];function tf(n,e){let[t,i]=oi(e),s=JSON.stringify([t,i,n.density,n.frame,n.seed]);return Mh[0]!==s&&(Mh=[s,Oo(t,i,n.density,n.frame,n.seed)]),Mh[1]}var rl=0,Ts=null,Ut=null,ll=!1;async function Mr(){Pi(),ns();let n=++rl,e=Qe().pic,t=null;if(Ts?.pic===e)t=Ts.s;else{Is(!0);try{t=await ef(e)}catch{t=null,n===rl&&window.GRUG.said("That picture didn't load. Check your connection.",{at:xt(".tm-tl"),bad:!0})}if(n!==rl)return;Is(nf())}Ts={pic:e,s:t},ll!==!t&&(ll=!t,ns()),Fh(),yn.dataset.name=Qi(L.item)}var Th=0,cm=()=>{Th||=requestAnimationFrame(()=>{Th=0,Fh()})};function Fh(){if(Ts){Ut=Ko(L.item,Ts.s,L.canvas,tf(Qe(),L.canvas)),L.view==="wall"&&ot?ot.show(Ut,b1(),w1(),Wo(L.back||{surface:"wood",color:"oak"})):zh();for(let n of[yn,Es])n.setAttribute("aria-label",`${Qi(L.item)}, on the ${Pn[L.canvas][2]} canvas`);if(L.tab==="Canvas"&&!L.open){let n=xt(".pt-now canvas");n&&n.replaceWith(gf(L.canvas,!0))}}}var Es=pe("canvas",{class:"tm-gl",role:"img"}),yn=pe("canvas",{class:"tm-gl pt-flat",role:"img",tabindex:"0"}),Li=pe("div",{class:"tm-stage"},Es,yn,pe("div",{class:"tm-tl"}),pe("div",{class:"tm-tr"}),pe("div",{class:"tm-low"}),pe("div",{class:"tm-busy"})),xt=n=>Di.querySelector(n),Rs=pe("input",{type:"file",accept:cd,"aria-label":"Your picture",tabindex:"-1",hidden:!0,onchange:()=>{let n=Rs.files[0];Rs.value="",n&&E1(n)}}),Di=pe("div",{class:"tm sh pt"},Li,pe("div",{class:"tm-side g-card"},pe("div",{class:"sh-family"}),pe("div",{class:"tm-head"}),pe("div",{class:"tm-tabs",role:"tablist"}),pe("div",{class:"tm-body"}),pe("div",{class:"sh-dots"})),pe("div",{class:"tm-foot"}),Rs),Is=n=>Li.classList.toggle("is-busy",n),ui=Od(pe,xt(".tm-body"),xt(".sh-dots"),Ln),ts=matchMedia("(max-width:860px)");function pl(n,e){let t=n.contains(document.activeElement)?document.activeElement.dataset.f:null;e(),t&&n.querySelector(`[data-f="${CSS.escape(t)}"]`)?.focus({preventScroll:!0})}var Hd=()=>xt("[data-f=mine]"),Sh=0;async function E1(n){let e=++Sh;Is(!0);try{let t=await hd(n);if(e!==Sh)return;let i=th(),s={id:i,kind:"own",name:"",at:Date.now(),...t},r=await u1(s);await ml(),Bh("own:"+i,"own","",!0),r||window.GRUG.said("This browser won't keep it after you close the tab.",{at:Hd(),bad:!0})}catch(t){window.GRUG.said(t instanceof li?t.message:"That picture won't open. Try another one.",{at:Hd(),bad:!0})}finally{e===Sh&&Is(nf())}}addEventListener("dragover",n=>{[...n.dataTransfer.types].includes("Files")&&(n.preventDefault(),n.dataTransfer.dropEffect="copy",Di.classList.add("is-over"))});addEventListener("dragleave",n=>{n.relatedTarget||Di.classList.remove("is-over")});addEventListener("drop",n=>{Di.classList.remove("is-over");let e=n.dataTransfer?.files[0];!n.dataTransfer||![...n.dataTransfer.types].includes("Files")||(n.preventDefault(),e&&E1(e))});addEventListener("paste",n=>{let e=[...n.clipboardData?.files||[]].find(t=>t.type.startsWith("image/"));e&&(n.preventDefault(),E1(e))});function Bh(n,e,t,i){Qe().pic!==n&&(zt(),fi({pic:n,kind:e,at:null,flip:!1,colors:Sd(e,Qe())}),L.item={...L.item,name:L.typed&&L.item.name?L.item.name:t},L.kind=fr(e),i&&(L.view="flat"),Mn())}var M1=[],v1=new Map,ml=async()=>{M1=await Jo();for(let n of M1)v1.has(n.id)||v1.set(n.id,URL.createObjectURL(new Blob([n.bytes],{type:n.type})));for(let[n,e]of v1)M1.some(t=>t.id===n)||(URL.revokeObjectURL(e),v1.delete(n))},hi=null,_t=null,kh=0,hm=0,Eh=!1,nf=()=>!!_t,um=24e4,Ch=()=>{clearTimeout(kh),hi?.f.remove(),hi=null};addEventListener("message",({data:n,source:e,origin:t})=>{if(!(!hi||e!==hi.f.contentWindow||t!==location.origin||!n?.easel)){if(n.ready){hi.ready=!0,_t&&sf();return}!_t||n.id!==_t.id||(n.step!==void 0?(_t.at=n.step,dm()):af(n.err?null:n))}});var sf=()=>hi.f.contentWindow.postMessage({id:_t.id,kind:_t.kind,seed:_t.seed,w:_t.w,h:_t.h,of:_t.of},location.origin);function rf(){if(!ot)return window.GRUG.said("New ones need 3D, and this browser has none.",{at:xt("[data-f=fresh]"),bad:!0});if(_t)return _t=null,Ch(),Is(!1),bt();let[n,e]=[b1(),w1()],t=1024/ji(n,e);clearTimeout(kh),_t={id:++hm,kind:L.kind,seed:Nh(),of:L.which[L.kind]||"",w:vn(n*t),h:vn(e*t),at:0,pic:Qe().pic,turn:rl},_t.time=setTimeout(i=>{_t?.id===i&&(Ch(),af(null))},um,_t.id),Is(!0),hi?hi.ready&&sf():(hi={f:pe("iframe",{src:dl+"easel.html",title:"","aria-hidden":"true",tabindex:"-1",class:"pt-easel"})},document.body.append(hi.f)),bt()}var dm=()=>{let n=xt("[data-f=fresh] span");n&&_t&&(n.textContent=`Making it ${vn(ji(1,_t.at*100))}%`)};async function af(n){let e=_t;if(_t=null,clearTimeout(e.time),kh=setTimeout(Ch,ts.matches?2e4:9e4),Is(!1),n?.blob){Eh||=e.kind==="place";try{let t=await createImageBitmap(n.blob),i=th();return await u1({id:i,kind:e.kind,name:String(n.name||"").slice(0,40),w:t.width,h:t.height,type:n.blob.type,bytes:await n.blob.arrayBuffer(),at:Date.now()}),t.close?.(),await ml(),ui.first("pic"+e.kind),Qe().pic===e.pic?Bh("own:"+i,e.kind,n.name||""):bt()}catch{}}bt(),window.GRUG.said("That one didn't work. Try again.",{at:xt("[data-f=fresh]")||xt(".sh-dots"),bad:!0})}var Zi=new Map,ot=null,Wd=0,of=!0,lf=!1,ci=null,cl=1,hl=!0;try{ot=new el(new To({canvas:Es,antialias:!0,powerPreference:"high-performance"})),ot.paper(L.wall)}catch{L.view="flat",Li.classList.add("is-nogl")}var cf=()=>{let n=Li.getBoundingClientRect(),e=S1(3,devicePixelRatio||1);ot?.resize(ji(1,n.width),ji(1,n.height),e),L.view==="flat"&&zh()};function zh(){if(!Ut)return;let n=Li.getBoundingClientRect(),e=S1(3,devicePixelRatio||1),t=vn(n.width*e),i=vn(n.height*e),s=(xt(".tm-low").offsetHeight+28)*e,r=(ts.matches?56:28)*e;if(!t||!i)return;(yn.width!==t||yn.height!==i)&&(yn.width=t,yn.height=i);let a=yn.getContext("2d"),o=S1((t-32*e)/Ut.w,(i-s-r)/Ut.h),l=o>=1?$d(o):o;cl=l/e,a.imageSmoothingEnabled=!1,a.clearRect(0,0,t,i),a.drawImage(br(Ut.w,Ut.h,Ut.px),vn((t-Ut.w*l)/2),vn(r+(i-s-r-Ut.h*l)/2),Ut.w*l,Ut.h*l)}var hf=n=>{if(!Di.isConnected)return;let e=S1(100,n-Wd);Wd=n,of&&ot&&L.view==="wall"&&(ot.pass(e,rm),ot.dirty&&ot.render()),requestAnimationFrame(hf)},Xd=()=>{let[n,e]=[...Zi.values()];return{d:Math.hypot(n.x-e.x,n.y-e.y)||1,x:(n.x+e.x)/2,y:(n.y+e.y)/2}};function Sr(n,e,t=1){if(!Ts?.s||!Ut)return;hl&&(zt(),hl=!1);let[,,i,s]=Ut.open,r=ol(),a=Ts.s,o=S1(12,ji(1,(r.zoom||1)*t)),[l,c,h,d]=ur(a.w,a.h,i,s,{...r,zoom:o}),u=h/i/cl,[f,g]=ur(a.w,a.h,i,s,{x:(l+h/2-n*u*(Qe().flip?-1:1))/a.w,y:(c+d/2-e*u)/a.h,zoom:o});fi({at:{x:(f+h/2)/a.w,y:(g+d/2)/a.h,zoom:o}}),cm()}var A1=()=>{if(hl)return;hl=!0,Pi(),ns(),Vn();let n=xt("[data-f=zoom]");n&&(n.value=Math.log2(ol().zoom),T1(n))},ul=0;for(let n of[Es,yn]){n.addEventListener("pointerdown",e=>{try{n.setPointerCapture(e.pointerId)}catch{}Zi.set(e.pointerId,{x:e.clientX,y:e.clientY,pan:e.button>0||e.shiftKey}),ci=Zi.size===2?Xd():null}),n.addEventListener("pointermove",e=>{let t=Zi.get(e.pointerId);if(!t)return;let i=e.clientX-t.x,s=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,Zi.size===2){let r=Xd();ci&&(n===Es?(ot.near(r.d/ci.d),ot.slide(r.x-ci.x,r.y-ci.y)):Sr(r.x-ci.x,r.y-ci.y,r.d/ci.d)),ci=r}else Zi.size===1&&(n===yn?(i||s)&&Sr(i,s):t.pan?ot.slide(i,s):ot.drag(i,s))});for(let e of["pointerup","pointercancel"])n.addEventListener(e,t=>{Zi.delete(t.pointerId),ci=null,n===yn&&!Zi.size&&A1()});n.addEventListener("contextmenu",e=>e.preventDefault()),n.addEventListener("wheel",e=>{e.preventDefault();let t=Math.exp(-e.deltaY*(e.deltaMode?.05:.0014));n===Es?ot.near(t):(Sr(0,0,t),clearTimeout(ul),ul=setTimeout(A1,300))},{passive:!1})}yn.addEventListener("keydown",n=>{let e={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],"+":[0,0,1.12],"=":[0,0,1.12],"-":[0,0,.8928571428571428]}[n.key];e&&(n.preventDefault(),Sr(e[0]*cl,e[1]*cl,e[2]),clearTimeout(ul),ul=setTimeout(A1,500))});var Rh=()=>zd(dl+"player.png").then(n=>{n&&(ot.wear(n),lf=n.mine,Gh())},()=>{});function fm(n){L.view!==n&&(L.view=n,Pi(),Gh(),Fh(),n==="flat"&&zh())}function Gh(){pl(Li,()=>{let n=L.view==="wall",e=Qe().density;Es.hidden=!n,yn.hidden=n,xt(".tm-tl").replaceChildren(pe("div",{class:"tm-pill sh-px",role:"group","aria-label":"Pixels to a block"},...Ho.map(i=>St("",()=>{Qe().density!==i&&(zt(),fi({density:i}),Mn())},{...di(e===i),"data-f":"x"+i},"x"+i)))),xt(".tm-tr").replaceChildren(...n?[Ln("expand","Reset view",()=>ot.home()),Ln("brick_wall","Another wall",()=>{L.wall=y1[(y1.indexOf(L.wall)+1)%y1.length],ot.paper(L.wall),Pi()})]:[Ln("expand","Put the picture back in the middle",()=>{zt(),fi({at:null}),Mn()})]);let t=pe("input",{type:"range",class:"g-range",min:0,max:3.58,step:.02,value:Math.log2(ol().zoom||1),"aria-label":"Zoom","data-f":"zoom",oninput:()=>{T1(t),Sr(0,0,2**t.value/ol().zoom)},onchange:A1});T1(t),xt(".tm-low").replaceChildren(...n&&!lf?[pe("a",{class:"tm-fx tm-own",href:"/skins/","data-f":"own"},It("shirt"),"Use my skin")]:[],...n?[]:[pe("label",{class:"tm-pill pt-zoom"},It("magnifying_glass"),t)],...ot?[pe("div",{class:"tm-pill tm-views",role:"group","aria-label":"View"},...[["flat","Picture","image"],["wall","On a wall","person_body"]].map(([i,s,r])=>St("",()=>fm(i),{...di(L.view===i),"data-f":"view"+i},It(r),s)))]:[]),ot&&(ot.pad=(xt(".tm-views").offsetHeight||40)+16,ot.top=ts.matches&&innerHeight>innerWidth?44:0,ot.dirty=!0)})}var Mn=()=>{Vn(),bt(),Gh(),Mr()},al=(n,e,t,i)=>pe("div",{class:"tm-seg",role:"group","aria-label":n},...e.map(([s,r])=>St("",()=>i(s),{...di(t===s),"data-f":n+s},r))),nl=Object.entries(Qc),T1=n=>n.style.setProperty("--at",(n.value-n.min)/(n.max-n.min));function pm(){let n=vr.pop();n&&([L.item,L.canvas,L.mine,L.back,L.typed]=JSON.parse(n),L.kind=fr(Qe().kind),fl(),Mn())}function Vh(){zt();let n=Nh(),e=Qe().frame,t=Object.fromEntries(Object.keys(L.locks).map(i=>[i,e[i]]));fi({seed:n,frame:qc(new ys("frame|"+n),t)}),Mn()}function Vn(){pl(xt(".tm-side"),()=>{let n=i=>{L.kind=i,L.tab="Picture",L.open=null,Vn(),bt()},e=L.tab==="Picture"?L.kind:"";xt(".sh-family").replaceChildren(al("Pictures",nl,e,n));let t=Ln("arrow_uturn_up_left","Undo",pm,{class:"g-btn g-btn--icon"});t.disabled=!vr.length,xt(".tm-head").replaceChildren(t,pe("div",{class:"sh-kind-menu"},tl(pe,"Pictures",nl.map(i=>({label:i[1]})),nl.findIndex(i=>i[0]===L.kind),i=>n(nl[i][0]),{key:"kinds"})),St("g-btn g-btn--primary tm-random pt-mine",()=>Rs.click(),{"data-f":"mine",title:"Use my picture","aria-label":"Use my picture"},It("folder_open"),pe("span",{class:"sh-long"},"Use my picture"),pe("span",{class:"pt-short"},"My picture")),St("g-btn pt-dice",Vh,{"data-f":"random","aria-label":"Random frame",title:"Random frame"},It("dice"),pe("span",{class:"sh-long"},"Random")))})}function Ih(n){if(n=n.filter(r=>Xc(r,Qe().frame)&&(!L.locks[r]||n.length===1)),!n.length)return;zt();let e=Qe().frame,t=JSON.stringify(n.map(r=>e[r])),i=Object.fromEntries(Object.entries(e).filter(([r])=>!n.includes(r))),s=null;for(let r=0;r<24&&!s;r++){let a=qc(new ys(Nh()),i);JSON.stringify(n.map(o=>a[o]))!==t&&(n.length>1||a[n[0]]!=="none")&&(s=a)}if(!s){s={...e};for(let r of n){let a=ko[r],o=(a.kind==="number"?Array.from({length:a.max-a.min+1},(l,c)=>a.min+c):a.list).filter(l=>l!==e[r]);s[r]=o[$d(Math.random()*o.length)]}}jd(Object.fromEntries(n.map(r=>[r,s[r]]))),Mn()}var uf=(n,e)=>Ln(L.locks[n]?"lock":"unlock",`Lock ${e.toLowerCase()}`,()=>{L.locks[n]?delete L.locks[n]:L.locks[n]=1,Pi(),bt()},{...di(L.locks[n]),"data-f":"lock"+n}),Ki=(n,e,t,...i)=>pe("div",{class:"tm-row"},pe("div",{class:"tm-name"},pe("span",{},n),pe("b",{class:"g-num"},e??""),...i),t),bh=(n,e,t)=>Ki(n.name,e,t,Ln("dice",`Shuffle ${n.name.toLowerCase()}`,()=>Ih([n.id]),{"data-f":"mix"+n.id}),uf(n.id,n.name)),Ph=(n,e,t,i,s)=>{let r=t.findIndex(o=>o[0]===i),a=o=>s(t[(r+o+t.length)%t.length][0]);return pe("div",{class:"tm-steps"},Ln("arrow_left",`Previous ${e.toLowerCase()}`,()=>a(-1),{"data-f":"prev"+n}),tl(pe,e,t.map(o=>({label:o[1]})),r,o=>s(t[o][0]),{cols:t.length>7?2:1,key:n}),Ln("arrow_right",`Next ${e.toLowerCase()}`,()=>a(1),{"data-f":"next"+n}))},df=["paint","wood","metal","stone","leather","gem"].flatMap(n=>Object.keys(_n).filter(e=>_n[e].kind===n)),mm=["gold","walnut","white","charcoal","crimson","navy"],gm=["star","heart","skull","leaf"],Hh=n=>n==="back"?{id:n,name:"Color",kind:"color",list:df,now:L.back.color,put:e=>{L.back={...L.back,color:e},Mr()}}:{...ko[n],now:Qe().frame[n],put:e=>{jd({[n]:e}),Mr()}},ff=(n,e)=>St(n.kind==="color"?"tm-color":"sh-pic",()=>{zt(),n.put(e),Vn(),bt()},{title:Cs(e),"aria-label":`${n.name}: ${Cs(e)}`,"data-f":n.id+e,...di(n.now===e),...n.kind==="color"&&e!=="same"?{style:`background:${Kd(e)}`}:{}},...e==="same"?[It("link")]:n.kind==="color"?[]:[Zd(e)]),pf=n=>pe("div",{class:"sh-tray"},St("sh-chosen",()=>{L.open=n.id,ui.first("open"+n.id),bt(),xt(".sh-pick button").focus({preventScroll:!0})},{"aria-label":`${n.name}: ${Cs(n.now)}`,"data-f":"tray"+n.id},n.kind==="color"?pe("i",{class:"sh-dot",style:`background:${Kd(n.now==="same"?Qe().frame.color:n.now)}`}):Zd(n.now),pe("span",{},Cs(n.now)),pe("b",{class:"tm-m-arrow"})),...(n.kind==="color"?mm:gm).filter(e=>e!==n.now&&n.list.includes(e)).slice(0,3).map(e=>ff(n,e))),mf=(n,e,t,i,s,r,a=String)=>{let o=pe("input",{type:"range",class:"g-range",min:i,max:s,step:1,value:t,"aria-label":e,"data-f":n}),l=!1;return o.addEventListener("input",()=>{T1(o),o.closest(".tm-row").querySelector("b").textContent=a(+o.value),l||zt(),l=!0,r(+o.value)}),o.addEventListener("change",()=>{l=!1,bt(),Vn()}),T1(o),o};function _m(n){let e=Hh(n),t=e.now,i=s=>{zt(),e.put(s),Vn(),bt()};if(e.kind==="number"){let s=r=>r?String(r):"None";return bh(e,s(t),mf(n,e.name,t,e.min,e.max,e.put,s))}return e.kind==="color"||e.kind==="badge"?bh(e,"",pf(e)):bh(e,"",Ph(n,e.name,e.list.map(s=>[s,e.names[s]]),t,i))}var qd=()=>{let n=L.open;L.open=null,bt(),xt(`[data-f="tray${n}"]`)?.focus({preventScroll:!0})},Lh=(n,e,t,i)=>St("pt-pic",()=>Bh(n,e,t),{title:t||"My picture","aria-label":t||"My picture","data-f":n,...di(Qe().pic===n)},pe("img",{src:i,alt:"",decoding:"async",draggable:"false"})),xm={land:["land",Ad.map(n=>[n,Cs(n)])],place:["place",Object.entries(Td)],face:["portrait",Object.entries(Ed).map(([n,e])=>[n,e[1]])],thing:["still life",[...Object.entries(Rd).map(([n,e])=>[n,e[0]]),...Object.entries(Cd)]]},ym="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==",il=new Map,vm=()=>m1().map(n=>{let{pic:e}=n;return il.has(e)||(il.set(e,""),Md(n).then(t=>{il.set(e,t);let i=Di.querySelector(`[data-f="${e}"] img`);i&&(i.src=t)},()=>{})),Lh(e,n.kind,n.name,il.get(e)||ym)});function Mm(){let n=L.kind,e=uh(),t=M1.filter(h=>fr(h.kind)===n&&!e.includes("own:"+h.id)),i=t.find(h=>"own:"+h.id===Qe().pic)||(n==="own"&&e.includes(Qe().pic)?{me:!0}:null),s=i?[Ln("trash_can","Delete this picture",()=>Sm(i),{"data-f":"bin"})]:[],r=[...n==="own"?[...vm(),St("pt-pic pt-add",()=>Rs.click(),{title:"Add a picture","aria-label":"Add a picture","data-f":"add"},It("plus"))]:[],...t.map(h=>Lh("own:"+h.id,h.kind,h.name||gd(h.kind),v1.get(h.id))),...Object.entries(Ei).filter(([,h])=>h.kind===n).map(([h,d])=>Lh("art:"+h,n,d.name,dl+"art/s/"+h+".webp"))];if(n==="own")return ui.deal("picown",{cls:"sh-icons pt-grid",size:ts.matches?66:84,grid:r},pe("div",{class:"pt-new"},...s,St("g-btn tm-mix",()=>Rs.click(),{"data-f":"add2"},It("folder_open"),"Pick, drop or paste")));let[a,o]=xm[n],l=[["","Any"],...o],c=_t?.kind===n;ui.deal("pic"+n,{cls:"sh-icons pt-grid",size:ts.matches?66:84,grid:r},pe("div",{class:"pt-new"},St("g-btn tm-mix",rf,{"data-f":"fresh","aria-busy":c?"true":void 0,title:c?"Stop":"Make a new "+a+(n==="place"&&!Eh?". It loads about 10 MB the first time":""),disabled:!!_t&&!c},It(c?"cross":"dice"),pe("span",{},c?`Making it ${vn(ji(1,_t.at*100))}%`:n==="place"&&!Eh?"New one (10 MB)":"New one")),...c?[]:[tl(pe,"What",l.map(h=>({label:h[1]})),ji(0,l.findIndex(h=>h[0]===(L.which[n]||""))),h=>{L.which[n]=l[h][0],bt()},{cols:l.length>24?3:2,key:"which"})],...s))}async function Sm(n){let e=n.me?dh(M1):["own:"+n.id];if(Object.values(Ii()).some(r=>e.includes(r.params?.pic)))return window.GRUG.said("It's on a painting in your pack.",{at:xt("[data-f=bin]"),bad:!0});await(n.me?wd():Zo(n.id)),await ml(),vr.length=0;let[t,i]=Object.entries(Ei).find(([,r])=>r.kind===n.kind)||Object.entries(Ei)[0],s=L.kind;fi({pic:"art:"+t,kind:i.kind,at:null}),L.item={...L.item,name:i.name},L.typed=!1,L.kind=s;for(let r of e)Ji.delete(r);Mn()}function gf(n,e){let[t,i]=oi(n),s=Ii()[n];if(e&&Ut)return br(Ut.w,Ut.h,Ut.px);if(s?.pic)return pe("img",{src:s.pic,alt:"",draggable:"false"});let r=Kc(t*8,i*8,8),a=new Uint8ClampedArray(t*i*256);for(let o=0;o<t*i*64;o++)a.set([r[o*3],r[o*3+1],r[o*3+2],255],o*4);return br(t*8,i*8,a)}var bm=n=>{let[e,t,i,s]=Pn[n],r=n===L.canvas,a=!!es(n);return St("pt-canvas"+(r?" pt-now":""),()=>{L.canvas!==n&&(zt(),L.canvas=n,L.mine=Uh(es(n),L.item)?n:"",L.mates=[],L.was=null,Qe().at||fi({at:null}),Mn())},{style:`--w:${e};--h:${t}`,title:s,"aria-label":`${i}, ${e} by ${t}${a?", in your pack":""}`,"data-f":"hang"+n,...di(r)},pe("i",{},gf(n,r)),pe("span",{},...a?[It("checkmark")]:[],i))},Dh=!0,wm=()=>{let n=jc(L.canvas).length,e=([r,a,o])=>pe("div",{class:"pt-size"},pe("b",{},`${r} x ${a}`),pe("div",{},...o.map(bm))),t=[...nd],i=t.findIndex(r=>r[0]===4&&r[1]===2),s=t.splice(i,2);if(ui.deal("canvas",[...t.slice(0,i).map(e),pe("div",{class:"pt-two"},...s.map(e)),...t.slice(i).map(e)],...n>1?[St("g-btn tm-mix",()=>{L.every=!L.every,Pi(),bt(),ns()},{...di(L.every),"data-f":"every",title:`The game picks one of the ${n} when you hang a painting this big`},...L.every?[It("checkmark")]:[],`On all ${n} of this size`)]:[]),Dh){Dh=!1;let r=xt(".tm-body"),a=[...r.children].findIndex(o=>o.querySelector(".pt-now"));a>0&&r.scrollTo({left:a*r.clientWidth,behavior:"instant"})}},wh=new Map,sl=null,Am=n=>{if(wh.has(n))return wh.get(n);let e=new Map;wh.set(n,e);let t=Object.keys(l1);return sl=new Worker(dl+"worker.js"),sl.onmessage=({data:i})=>{sl.terminate(),!i.err&&(t.forEach((s,r)=>e.set(s,br(i.w,i.h,new Uint8ClampedArray(i.px[r].buffer||i.px[r])))),L.tab==="Frame"&&!L.open&&bt())},sl.postMessage({n:1,frames:t.map(i=>bs(i)),W:2,H:2,R:n}),e};function Tm(){let n=Qe().density,e=Am(n),t=JSON.stringify(Qe().frame),i=r=>()=>{zt(),fi({frame:r,seed:L.item.params.seed}),Mn()},s={...Qe().frame,shape:"none"};ui.deal("frame",{cls:"sh-icons pt-grid pt-frames",size:ts.matches?66:76,grid:[St("pt-pic pt-add",i(s),{title:"No frame","aria-label":"No frame","data-f":"noframe",...di(Qe().frame.shape==="none")},It("cross")),...Object.entries(l1).map(([r,a])=>{let o=bs(r),l=e.get(r),c="";return l&&(c=pe("canvas",{width:l.width,height:l.height}),c.getContext("2d").drawImage(l,0,0)),St("pt-pic",i(o),{title:a.name,"aria-label":a.name,"data-f":"style"+r,...di(JSON.stringify(o)===t)},c)})]},St("g-btn tm-mix",Vh,{"data-f":"random2"},It("dice"),pe("span",{},"Random")))}function Em(){let n=Qe(),e=(s,r)=>a=>{r||zt(),fi({[s]:a}),r||(Vn(),bt()),Mr()},t=s=>{zt(),L.back=s?{surface:"wood",color:n.frame.color,...L.back||{}}:null,Vn(),bt(),Mr()},i=s=>s>0?"+"+s:String(s);ui.deal("look",[Ki("Colors","",al("Colors",Object.entries(Vo),n.colors,e("colors"))),Ki("Style","",Ph("look","Style",Object.entries(Go),n.look,e("look"))),Ki("Light",i(n.light),mf("light","Light",n.light,-3,3,e("light",!0),i)),Ki("Mirror","",al("Mirror",[["","Off"],["1","On"]],n.flip?"1":"",s=>e("flip")(!!s))),Ki("Back and sides, all paintings","",al("Back and sides",[["","As in the game"],["1","My own"]],L.back?"1":"",t)),...L.back?[Ki("Back material","",Ph("backs","Back material",id.map(s=>[s,Cs(s)]),L.back.surface,s=>{zt(),L.back={...L.back,surface:s},Vn(),bt(),Mr()})),Ki("Back color","",pf(Hh("back")))]:[]])}function bt(){pl(xt(".tm-side"),()=>{let n=xt(".tm-tabs"),e=L.open&&(L.open!=="back"||L.back)&&Hh(L.open);if(Di.classList.toggle("is-picking",!!e),e)return n.removeAttribute("role"),n.replaceChildren(pe("div",{class:"sh-pick"},Ln("arrow_left","Back",qd),pe("b",{},e.name),pe("span",{},Cs(e.now)),...e.id==="back"?[]:[Ln("dice",`Shuffle ${e.name.toLowerCase()}`,()=>Ih([e.id]),{"data-f":"mix"+e.id}),uf(e.id,e.name)])),ui.deal("open"+e.id,{cls:e.kind==="color"?"sh-colors":"sh-icons",size:e.kind==="color"?40:46,grid:(e.kind==="color"?[...e.list.includes("same")?["same"]:[],...df]:e.list).map(i=>ff(e,i))},St("g-btn tm-mix",qd,{"data-f":"done"},It("checkmark"),"Done"));if(n.setAttribute("role","tablist"),n.replaceChildren(...am.map(i=>St("",()=>{L.tab=i,Dh=!0,ui.first(i.toLowerCase()),Vn(),bt()},{role:"tab","aria-selected":String(L.tab===i),"data-f":"tab"+i},i))),L.tab==="Picture")return Mm();if(L.tab==="Canvas")return wm();if(L.tab==="Frame")return Tm();if(L.tab==="Look")return Em();let t=Ss.map(i=>i.id);ui.deal("details",t.filter(i=>Xc(i,Qe().frame)).map(_m),St("g-btn tm-mix",()=>Ih(t),{"data-f":"mix"},It("dice"),pe("span",{},"Shuffle")))})}var Cm=()=>pe("input",{class:"g-input sh-name","aria-label":"Name",title:"Name","data-f":"name",maxlength:40,autocomplete:"off",spellcheck:"false",value:Qi(L.item),onkeydown:n=>{n.key==="Enter"&&n.target.blur()},onchange:n=>{zt(),L.typed=!!n.target.value.trim(),L.item={...L.item,name:n.target.value.trim()},Pi(),Vn(),ns()}});function ns(){fl();let n=Ah(),e=ws(Ii().back),t=n.every(l=>Uh(es(l),L.item))&&JSON.stringify(e?.params||null)===JSON.stringify(L.back),i=n.filter(Qd),s=n.length,r=ll?["image","Pick a picture",()=>Rs.click()]:t?["checkmark","In my pack",()=>Ps.open()]:L.mine===L.canvas?["checkmark","Save changes",yh]:i.length?["arrows_clockwise",i.length>1?`Replace ${i.length}`:"Replace it",yh]:["backpack","Add to my pack",yh],a=L.was&&Object.values(L.was),o=ll?pe("p",{class:"sh-one"},pe("span",{},"This picture isn't in this browser any more.")):i.length&&!t?pe("p",{class:"sh-one"},pe("span",{},i.length>1?`${i.length} of these have a painting already.`:`${Pn[i[0]][2]} has `,...i.length>1?[]:[pe("b",{},Qi(es(i[0]))),"."])):a&&t?pe("div",{class:"sh-one"},pe("span",{},"It took the place of ",pe("b",{},a.length>1?a.length+" paintings":Qi(a[0])),"."),St("sh-back",lm,{"data-f":"back"},"Put it back")):pe("p",{class:"sh-one pt-where"},pe("span",{},s>1?`All ${s} of ${b1()} x ${w1()}`:`${Pn[L.canvas][2]}, ${b1()} x ${w1()}`));pl(Di,()=>{xt(".tm-foot").replaceChildren(St("g-btn",()=>document.querySelector("[data-again-pick]")?.click(),{"data-f":"again","aria-label":"Pick another",title:"Pick another"},It("arrow_left"),pe("span",{class:"sh-long"},"Pick another")),...ts.matches?[]:[Cm()],o,St("g-btn",l=>Fd(pe,l.currentTarget),{"data-f":"more","aria-haspopup":"dialog","aria-expanded":"false"},It("plus"),pe("span",{},"Add more",pe("span",{class:"sh-long"}," to your pack"))),St("g-btn g-btn--ink",r[2],{"data-f":"go"},It(r[0]),pe("span",{},r[1])))})}function _f(){let n=location.hash.slice(1);return n?(history.replaceState(null,"",location.pathname+location.search),om(n)):!1}sm.replaceChildren(Di);new ResizeObserver(cf).observe(Li);cf();requestAnimationFrame(hf);fl();ml().then(()=>{L.tab==="Picture"&&bt()});_f()||Mn();ot&&Rh();new IntersectionObserver(n=>{of=n[n.length-1].isIntersecting,ot&&(ot.dirty=!0)}).observe(Li);ts.addEventListener("change",()=>Mn());ot&&(addEventListener("storage",Rh),addEventListener("pageshow",n=>{n.persisted&&Rh()}));var xf=()=>{let n=window.PAINT_FILE;window.PAINT_FILE=null,n instanceof Blob&&E1(n)};xf();addEventListener("paint-file",xf);addEventListener("hashchange",()=>{_f()&&Ps.close()});Ps.change=()=>{fl(),ns(),L.tab==="Canvas"&&!L.open&&bt()};Oh();window.PackShackMaker={S:L,get V(){return ot},get idle(){return!Rm()&&!Th},get art(){return Ut},take:E1,chance:Vh,fresh:rf,shift:Sr,done:A1,get job(){return _t}};function Rm(){return Li.classList.contains("is-busy")}})();
