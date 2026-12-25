(()=>{var Sh=0,mc=1,bh=2;var Hs=1,wh=2,Vs=3,ti=0,De=1,Ke=2,os=0,Gs=1,Cr=2,gc=3,vc=4,Ir=5;var pi=100,Eh=101,Ah=102,Th=103,Rh=104,Ch=200,Pr=201,Ih=202,Ph=203,xc=204,Ws=205,Lh=206,Dh=207,Nh=208,Fh=209,Uh=210,Oh=211,Bh=212,kh=213,zh=214,Ga=0,Wa=1,qa=2,Ns=3,Xa=4,Ya=5,$a=6,Za=7,_c=0,Hh=1,Vh=2,rn=0,yc=1,Mc=2,Sc=3,xo=4,bc=5,wc=6,Ec=7;var Ac=300,mi=301,Bi=302,Lr=303,Dr=304,Pi=1e3,An=1001,Ja=1002,Zt=1003,qs=1004;var Tc=1005;var ue=1006,Gh=1007;var He=1008;var an=1009,Rc=1010,Cc=1011,Xs=1012,_o=1013,ln=1014,gn=1015,vn=1016,yo=1017,Mo=1018,ls=1020,Ic=35902,Pc=35899,Lc=1021,Dc=1022,xn=1023,$n=1026,ei=1027,So=1028,bo=1029,ki=1030,wo=1031;var Eo=1033,Nr=33776,Fr=33777,Ur=33778,Or=33779,Ao=35840,To=35841,Ro=35842,Co=35843,Io=36196,Po=37492,Lo=37496,Do=37488,No=37489,Br=37490,Fo=37491,Uo=37808,Oo=37809,Bo=37810,ko=37811,zo=37812,Ho=37813,Vo=37814,Go=37815,Wo=37816,qo=37817,Xo=37818,Yo=37819,$o=37820,Zo=37821,Jo=36492,Ko=36494,jo=36495,Qo=36283,tl=36284,kr=36285,el=36286;var fr=2300,Ka=2301,Ha=2302,cc=2303,uc=2400,hc=2401,fc=2402;var Wh=3200;var nl=0,qh=1,gi="",nn="srgb",Zn="srgb-linear",dr="linear",se="srgb";var Va=7680;var Xh=519,Yh=512,$h=513,Zh=514,Nc=515,Jh=516,Kh=517,Fc=518,Uc=519,jh=35044;var zr="300 es",Tn=2e3,pr=2001;function rp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ap={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ap.Float16Array=Float16Array);function op(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qh(){let i=mr("canvas");return i.style.display="block",i}var Ju={},Fs=null;function Oc(...i){let t="THREE."+i.shift();Fs?Fs("log",t,...i):console.log(t,...i)}function tf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){i=tf(i);let t="THREE."+i.shift();if(Fs)Fs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Dt(...i){i=tf(i);let t="THREE."+i.shift();if(Fs)Fs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Yn(...i){let t=i.join(" ");t in Ju||(Ju[t]=!0,Ft(...i))}function ef(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nf={[Ga]:Ga,[qa]:$a,[Xa]:Xa,[Ns]:Ya,[Wa]:Wa,[$a]:qa,[Za]:Za,[Ya]:Ns},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zl=Math.PI/180,ja=180/Math.PI;function Hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function lp(i,t){return(i%t+t)%t}function Hl(i,t,e){return(1-e)*i+e*t}function il(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function up(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],d=r[a+0],m=r[a+1],v=r[a+2],x=r[a+3];if(p!==x||l!==d||c!==m||u!==v){let h=l*d+c*m+u*v+p*x;h<0&&(d=-d,m=-m,v=-v,x=-x,h=-h);let f=1-o;if(h<.9995){let y=Math.acos(h),A=Math.sin(y);f=Math.sin(f*y)/A,o=Math.sin(o*y)/A,l=l*f+d*o,c=c*f+m*o,u=u*f+v*o,p=p*f+x*o}else{l=l*f+d*o,c=c*f+m*o,u=u*f+v*o,p=p*f+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=y,c*=y,u*=y,p*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[a],d=r[a+1],m=r[a+2],v=r[a+3];return t[e]=o*v+u*p+l*m-c*d,t[e+1]=l*v+u*d+c*p-o*m,t[e+2]=c*v+u*m+o*d-l*p,t[e+3]=u*v-o*p-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),p=o(r/2),d=l(n/2),m=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*u*p+c*m*v,this._y=c*m*p-d*u*v,this._z=c*u*v+d*m*p,this._w=c*u*p-d*m*v;break;case"YXZ":this._x=d*u*p+c*m*v,this._y=c*m*p-d*u*v,this._z=c*u*v-d*m*p,this._w=c*u*p+d*m*v;break;case"ZXY":this._x=d*u*p-c*m*v,this._y=c*m*p+d*u*v,this._z=c*u*v+d*m*p,this._w=c*u*p-d*m*v;break;case"ZYX":this._x=d*u*p-c*m*v,this._y=c*m*p+d*u*v,this._z=c*u*v-d*m*p,this._w=c*u*p+d*m*v;break;case"YZX":this._x=d*u*p+c*m*v,this._y=c*m*p+d*u*v,this._z=c*u*v-d*m*p,this._w=c*u*p-d*m*v;break;case"XZY":this._x=d*u*p-c*m*v,this._y=c*m*p-d*u*v,this._z=c*u*v+d*m*p,this._w=c*u*p+d*m*v;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],p=e[10],d=n+o+p;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vl.copy(this).projectOnVector(t),this.sub(Vl)}reflect(t){return this.sub(Vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vl=new Y,Ku=new Cn,Ot=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],d=n[2],m=n[5],v=n[8],x=s[0],h=s[3],f=s[6],y=s[1],A=s[4],S=s[7],E=s[2],M=s[5],g=s[8];return r[0]=a*x+o*y+l*E,r[3]=a*h+o*A+l*M,r[6]=a*f+o*S+l*g,r[1]=c*x+u*y+p*E,r[4]=c*h+u*A+p*M,r[7]=c*f+u*S+p*g,r[2]=d*x+m*y+v*E,r[5]=d*h+m*A+v*M,r[8]=d*f+m*S+v*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=u*a-o*c,d=o*l-u*r,m=c*r-a*l,v=e*p+n*d+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=p*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gl.makeScale(t,e)),this}rotate(t){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gl.makeRotation(-t)),this}translate(t,e){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new Ot,ju=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){let i={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zn]:{primaries:t,whitePoint:n,transfer:dr,toXYZ:ju,fromXYZ:Qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:se,toXYZ:ju,fromXYZ:Qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var Yt=hp();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,Qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_s===void 0&&(_s=mr("canvas")),_s.width=t.width,_s.height=t.height;let s=_s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fp=0,is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wl(s[a].image)):r.push(Wl(s[a]))}else r=Wl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var dp=0,ql=new Y,Ge=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=An,s=An,r=ue,a=He,o=xn,l=an,c=i.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Hr(),this.name="",this.source=new is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pi:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pi:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Ac;Ge.DEFAULT_ANISOTROPY=1;var ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],p=l[8],d=l[1],m=l[5],v=l[9],x=l[2],h=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(p-x)<.01&&Math.abs(v-h)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+x)<.1&&Math.abs(v+h)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,S=(m+1)/2,E=(f+1)/2,M=(u+d)/4,g=(p+x)/4,_=(v+h)/4;return A>S&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=M/n,r=g/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=_/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=_/r),this.set(n,s,r,e),this}let y=Math.sqrt((h-v)*(h-v)+(p-x)*(p-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(h-v)/y,this.y=(p-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},to=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ge({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new is(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ae=class extends to{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Us=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},gr=class extends Ae{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Us(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Os=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ae=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,p,d,m,v,x,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,p,d,m,v,x,h)}set(t,e,n,s,r,a,o,l,c,u,p,d,m,v,x,h){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=p,f[14]=d,f[3]=m,f[7]=v,f[11]=x,f[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=a*u,m=a*p,v=o*u,x=o*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=m+v*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=v+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,m=l*p,v=c*u,x=c*p;e[0]=d+x*o,e[4]=v*o-m,e[8]=a*c,e[1]=a*p,e[5]=a*u,e[9]=-o,e[2]=m*o-v,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,m=l*p,v=c*u,x=c*p;e[0]=d-x*o,e[4]=-a*p,e[8]=v+m*o,e[1]=m+v*o,e[5]=a*u,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,m=a*p,v=o*u,x=o*p;e[0]=l*u,e[4]=v*c-m,e[8]=d*c+x,e[1]=l*p,e[5]=x*c+d,e[9]=m*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,v=o*l,x=o*c;e[0]=l*u,e[4]=x-d*p,e[8]=v*p+m,e[1]=p,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*p+v,e[10]=d-x*p}else if(t.order==="XZY"){let d=a*l,m=a*c,v=o*l,x=o*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=d*p+x,e[5]=a*u,e[9]=m*p-v,e[2]=v*p-m,e[6]=o*u,e[10]=x*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pp,t,mp)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ai.crossVectors(n,dn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ai.crossVectors(n,dn)),Ai.normalize(),ma.crossVectors(dn,Ai),s[0]=Ai.x,s[4]=ma.x,s[8]=dn.x,s[1]=Ai.y,s[5]=ma.y,s[9]=dn.y,s[2]=Ai.z,s[6]=ma.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],d=n[9],m=n[13],v=n[2],x=n[6],h=n[10],f=n[14],y=n[3],A=n[7],S=n[11],E=n[15],M=s[0],g=s[4],_=s[8],C=s[12],T=s[1],L=s[5],N=s[9],I=s[13],k=s[2],D=s[6],B=s[10],F=s[14],G=s[3],z=s[7],V=s[11],J=s[15];return r[0]=a*M+o*T+l*k+c*G,r[4]=a*g+o*L+l*D+c*z,r[8]=a*_+o*N+l*B+c*V,r[12]=a*C+o*I+l*F+c*J,r[1]=u*M+p*T+d*k+m*G,r[5]=u*g+p*L+d*D+m*z,r[9]=u*_+p*N+d*B+m*V,r[13]=u*C+p*I+d*F+m*J,r[2]=v*M+x*T+h*k+f*G,r[6]=v*g+x*L+h*D+f*z,r[10]=v*_+x*N+h*B+f*V,r[14]=v*C+x*I+h*F+f*J,r[3]=y*M+A*T+S*k+E*G,r[7]=y*g+A*L+S*D+E*z,r[11]=y*_+A*N+S*B+E*V,r[15]=y*C+A*I+S*F+E*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],p=t[6],d=t[10],m=t[14],v=t[3],x=t[7],h=t[11],f=t[15],y=l*m-c*d,A=o*m-c*p,S=o*d-l*p,E=a*m-c*u,M=a*d-l*u,g=a*p-o*u;return e*(x*y-h*A+f*S)-n*(v*y-h*E+f*M)+s*(v*A-x*E+f*g)-r*(v*S-x*M+h*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=t[9],d=t[10],m=t[11],v=t[12],x=t[13],h=t[14],f=t[15],y=e*o-n*a,A=e*l-s*a,S=e*c-r*a,E=n*l-s*o,M=n*c-r*o,g=s*c-r*l,_=u*x-p*v,C=u*h-d*v,T=u*f-m*v,L=p*h-d*x,N=p*f-m*x,I=d*f-m*h,k=y*I-A*N+S*L+E*T-M*C+g*_;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/k;return t[0]=(o*I-l*N+c*L)*D,t[1]=(s*N-n*I-r*L)*D,t[2]=(x*g-h*M+f*E)*D,t[3]=(d*M-p*g-m*E)*D,t[4]=(l*T-a*I-c*C)*D,t[5]=(e*I-s*T+r*C)*D,t[6]=(h*S-v*g-f*A)*D,t[7]=(u*g-d*S+m*A)*D,t[8]=(a*N-o*T+c*_)*D,t[9]=(n*T-e*N-r*_)*D,t[10]=(v*M-x*S+f*y)*D,t[11]=(p*S-u*M-m*y)*D,t[12]=(o*C-a*L-l*_)*D,t[13]=(e*L-n*C+s*_)*D,t[14]=(x*A-v*E-h*y)*D,t[15]=(u*E-p*A+d*y)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,p=o+o,d=r*c,m=r*u,v=r*p,x=a*u,h=a*p,f=o*p,y=l*c,A=l*u,S=l*p,E=n.x,M=n.y,g=n.z;return s[0]=(1-(x+f))*E,s[1]=(m+S)*E,s[2]=(v-A)*E,s[3]=0,s[4]=(m-S)*M,s[5]=(1-(d+f))*M,s[6]=(h+y)*M,s[7]=0,s[8]=(v+A)*g,s[9]=(h-y)*g,s[10]=(1-(d+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),l=ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let c=1/a,u=1/o,p=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=p,On.elements[9]*=p,On.elements[10]*=p,e.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,u=2*r/(e-t),p=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),v,x;if(l)v=r/(a-r),x=a*r/(a-r);else if(o===Tn)v=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===pr)v=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,u=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),v,x;if(l)v=1/(a-r),x=a/(a-r);else if(o===Tn)v=-2/(a-r),x=-(a+r)/(a-r);else if(o===pr)v=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ys=new Y,On=new ae,pp=new Y(0,0,0),mp=new Y(1,1,1),Ai=new Y,ma=new Y,dn=new Y,th=new ae,eh=new Cn,Li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eh.setFromEuler(this),this.setFromQuaternion(eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gp=0,nh=new Y,Ms=new Cn,oi=new ae,ga=new Y,ar=new Y,vp=new Y,xp=new Cn,ih=new Y(1,0,0),sh=new Y(0,1,0),rh=new Y(0,0,1),ah={type:"added"},_p={type:"removed"},Ss={type:"childadded",child:null},Xl={type:"childremoved",child:null},Yl=!0,$l=!0,Kn=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Li,n=new Cn,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Ot}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Yl,this.matrixWorldAutoUpdate=$l,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(ih,t)}rotateY(t){return this.rotateOnAxis(sh,t)}rotateZ(t){return this.rotateOnAxis(rh,t)}translateOnAxis(t,e){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ih,t)}translateY(t){return this.translateOnAxis(sh,t)}translateZ(t){return this.translateOnAxis(rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ga.copy(t):ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ar,ga,this.up):oi.lookAt(ga,ar,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(oi),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ah),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_p),Xl.child=t,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ah),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),p=a(t.shapes),d=a(t.skeletons),m=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l=t}};Kn.DEFAULT_UP=new Y(0,1,0);var Ii=class extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},yp={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let h=e.getJointPose(x,n),f=this._getHandJoint(c,x);h!==null&&(f.matrix.fromArray(h.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=h.radius),f.visible=h!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=u.position.distanceTo(p.position),m=.02,v=.005;c.inputState.pinching&&d>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ii;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},ji={h:0,s:0,l:0};function Zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=lp(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Zl(a,r,t+1/3),this.g=Zl(a,r,t),this.b=Zl(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Yt.workingToColorSpace(Ze.copy(this),t),Math.round($t(Ze.r*255,0,255))*65536+Math.round($t(Ze.g*255,0,255))*256+Math.round($t(Ze.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=nn){Yt.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(ji),Bn.s===0&&(Bn.h=ji.h),ji.s===0&&(ji.h=Bn.h);let n=Hl(Bn.h,ji.h,e),s=Hl(Bn.s,ji.s,e),r=Hl(Bn.l,ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Qt;Qt.NAMES=sf;var Vn=class extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new Y,li=new Y,Jl=new Y,ci=new Y,bs=new Y,ws=new Y,oh=new Y,Kl=new Y,jl=new Y,Ql=new Y,tc=new ne,ec=new ne,nc=new ne,xr=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),li.subVectors(n,e),Jl.subVectors(t,e);let a=kn.dot(kn),o=kn.dot(li),l=kn.dot(Jl),c=li.dot(li),u=li.dot(Jl),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,m=(c*l-o*u)*d,v=(a*u-o*l)*d;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,n),nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tc,r.x),a.addScaledVector(ec,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),li.subVectors(t,e),kn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),kn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,n),ws.subVectors(r,n),Kl.subVectors(t,n);let l=bs.dot(Kl),c=ws.dot(Kl);if(l<=0&&c<=0)return e.copy(n);jl.subVectors(t,s);let u=bs.dot(jl),p=ws.dot(jl);if(u>=0&&p<=u)return e.copy(s);let d=l*p-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(bs,a);Ql.subVectors(t,r);let m=bs.dot(Ql),v=ws.dot(Ql);if(v>=0&&m<=v)return e.copy(r);let x=m*c-l*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(ws,o);let h=u*v-m*p;if(h<=0&&p-u>=0&&m-v>=0)return oh.subVectors(r,s),o=(p-u)/(p-u+(m-v)),e.copy(s).addScaledVector(oh,o);let f=1/(h+x+d);return a=x*f,o=d*f,e.copy(n).addScaledVector(bs,a).addScaledVector(ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},In=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(or),xa.subVectors(this.max,or),Es.subVectors(t.a,or),As.subVectors(t.b,or),Ts.subVectors(t.c,or),!ic(Mp,Es,As,Ts,xa)))return!1;Ti.subVectors(As,Es),Ri.subVectors(Ts,As),Qi.subVectors(Es,Ts);let e=[0,-Ti.z,Ti.y,0,-Ri.z,Ri.y,0,-Qi.z,Qi.y,Ti.z,0,-Ti.x,Ri.z,0,-Ri.x,Qi.z,0,-Qi.x,-Ti.y,Ti.x,0,-Ri.y,Ri.x,0,-Qi.y,Qi.x,0];return ic(e,Es,As,Ts,xa)?(_a.crossVectors(Ti,Ri),e=[_a.x,_a.y,_a.z],ic(e,Es,As,Ts,xa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],zn=new Y,va=new In,Es=new Y,As=new Y,Ts=new Y,Ti=new Y,Ri=new Y,Qi=new Y,or=new Y,xa=new Y,_a=new Y,ts=new Y,Mp=[1,0,0,0,1,0,0,0,1];function ic(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Re=new Y,ya=new zt,Sp=0,te=class extends Jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jh,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=t!==void 0?Bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):up(t,this.array)}};var _r=class extends te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yr=class extends te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Rn=class extends te{constructor(t,e,n){super(new Float32Array(t),e,n)}},bp=new In,lr=new Y,sc=new Y,Di=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(sc)),this.expandByPoint(lr.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wp=0,En=new ae,rc=new Kn,Rs=new Y,pn=new In,cr=new In,qn=new Y,Ma=new Y,Sa=new Y,sn=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rp(t)?yr:_r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ma.addVectors(this.boundingBox.min,pn.min),Sa.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ma),this.boundingBox.expandByPoint(Sa)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ma.addVectors(pn.min,cr.min),Sa.addVectors(pn.max,cr.max),pn.expandByPoint(Ma),pn.expandByPoint(Sa)):(pn.expandByPoint(cr.min),pn.expandByPoint(cr.max))}pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)qn.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),qn.add(Rs)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new te(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new Y,l[C]=new Y;let u=new Y,p=new Y,d=new Y,m=new zt,v=new zt,x=new zt,h=new Y,f=new Y;function y(C,T,L){c[C]=c[T]=c[L]=1,u.fromBufferAttribute(n,C),p.fromBufferAttribute(n,T),d.fromBufferAttribute(n,L),m.fromBufferAttribute(r,C),v.fromBufferAttribute(r,T),x.fromBufferAttribute(r,L),p.sub(u),d.sub(u),v.sub(m),x.sub(m);let N=1/(v.x*x.y-x.x*v.y);isFinite(N)&&(h.copy(p).multiplyScalar(x.y).addScaledVector(d,-v.y).multiplyScalar(N),f.copy(d).multiplyScalar(v.x).addScaledVector(p,-x.x).multiplyScalar(N),o[C].add(h),o[T].add(h),o[L].add(h),l[C].add(f),l[T].add(f),l[L].add(f))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let C=0,T=A.length;C<T;++C){let L=A[C],N=L.start,I=L.count;for(let k=N,D=Math.min(t.count,N+I);k<D;k+=3)y(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new Y,E=new Y,M=new Y,g=new Y;function _(C){M.fromBufferAttribute(s,C),g.copy(M);let T=o[C];S.copy(T),S.sub(M.multiplyScalar(M.dot(T))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),E.crossVectors(g,T);let N=E.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,N)}for(let C=0,T=n.count;C<T;++C)c[C]&&_(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,u=new Y,p=new Y;if(t)for(let d=0,m=t.count;d<m;d+=3){let v=t.getX(d+0),x=t.getX(d+1),h=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,h),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,h),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,p=o.normalized,d=new c.constructor(l.length*u),m=0,v=0;for(let x=0,h=l.length;x<h;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*u;for(let f=0;f<u;f++)d[v++]=c[m++]}return new te(d,u,p)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let d=c[u],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,d=c.length;p<d;p++){let m=c[p];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],p=r[c];for(let d=0,m=p.length;d<m;d++)u.push(p[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ac=new Y,Ep=new Y,Ap=new Ot,Hn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ac.subVectors(n,e).cross(Ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ap.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tp=0,ss=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=Gs,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=Ws,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hi=new Y,oc=new Y,ba=new Y,wa=new Y,eo=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),ba.copy(e).sub(t).normalize(),wa.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ba),o=wa.dot(this.direction),l=-wa.dot(ba),c=wa.lengthSq(),u=Math.abs(1-a*a),p,d,m,v;if(u>0)if(p=a*l-o,d=a*o-l,v=r*u,p>=0)if(d>=-v)if(d<=v){let x=1/u;p*=x,d*=x,m=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;else d<=-v?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+c):d<=v?(p=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(oc).addScaledVector(ba,d),m}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(o=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=t.x-a.x,d=t.y-a.y,m=t.z-a.z,v=e.x-a.x,x=e.y-a.y,h=e.z-a.z,f=n.x-a.x,y=n.y-a.y,A=n.z-a.z,S=Math.abs(l),E=Math.abs(c),M=Math.abs(u),g,_,C,T,L,N,I,k,D,B,F,G;if(S>=E&&S>=M?(C=l,N=p,D=v,G=f,l>=0?(g=c,_=u,T=d,L=m,I=x,k=h,B=y,F=A):(g=u,_=c,T=m,L=d,I=h,k=x,B=A,F=y)):E>=M?(C=c,N=d,D=x,G=y,c>=0?(g=u,_=l,T=m,L=p,I=h,k=v,B=A,F=f):(g=l,_=u,T=p,L=m,I=v,k=h,B=f,F=A)):(C=u,N=m,D=h,G=A,u>=0?(g=l,_=c,T=p,L=d,I=v,k=x,B=f,F=y):(g=c,_=l,T=d,L=p,I=x,k=v,B=y,F=f)),C===0)return null;let z=g/C,V=_/C,J=1/C,tt=T-z*N,vt=L-V*N,O=I-z*D,X=k-V*D,nt=B-z*G,ot=F-V*G,it=nt*X-ot*O,Ct=tt*ot-vt*nt,re=O*vt-X*tt;if(s){if(it<0||Ct<0||re<0)return null}else if((it<0||Ct<0||re<0)&&(it>0||Ct>0||re>0))return null;let Tt=it+Ct+re;if(Tt===0)return null;let kt=J*(it*N+Ct*D+re*G);return(Tt>0?kt<0:kt>0)?null:this.at(kt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mr=class extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lh=new ae,es=new eo,Ea=new Di,ch=new Y,Aa=new Y,Ta=new Y,Ra=new Y,uh=new Y,hh=new Y,fh=new Y,Ca=new zt,Ia=new zt,Pa=new zt,lc=new ne,La=new ne,dh=new Y,Da=new Y,be=class extends Kn{constructor(t=new sn,e=new Mr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){La.setScalar(0);for(let c=0,u=a.length;c<u;c++){let p=l[c];p!==0&&(lc.fromBufferAttribute(a[c],e),o?La.addScaledVector(lc,p):La.addScaledVector(lc.sub(n),p))}n.add(La)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Ea.containsPoint(es.origin)===!1&&(es.intersectSphere(Ea,ch)===null||es.origin.distanceToSquared(ch)>(t.far-t.near)**2))&&(lh.copy(r).invert(),es.copy(t.ray).applyMatrix4(lh),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=d.length;v<x;v++){let h=d[v],f=a[h.materialIndex],y=Math.max(h.start,m.start),A=Math.min(o.count,Math.min(h.start+h.count,m.start+m.count));for(let S=y,E=A;S<E;S+=3){let M=o.getX(S),g=o.getX(S+1),_=o.getX(S+2);s=Na(this,f,t,n,c,u,p,M,g,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let h=v,f=x;h<f;h+=3){let y=o.getX(h),A=o.getX(h+1),S=o.getX(h+2);s=Na(this,a,t,n,c,u,p,y,A,S),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,x=d.length;v<x;v++){let h=d[v],f=a[h.materialIndex],y=Math.max(h.start,m.start),A=Math.min(l.count,Math.min(h.start+h.count,m.start+m.count));for(let S=y,E=A;S<E;S+=3){let M=S,g=S+1,_=S+2;s=Na(this,f,t,n,c,u,p,M,g,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let h=v,f=x;h<f;h+=3){let y=h,A=h+1,S=h+2;s=Na(this,a,t,n,c,u,p,y,A,S),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}}};function Rp(i,t,e,n,s,r,a,o){let l;if(t.side===De?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ti,o),l===null)return null;Da.copy(o),Da.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Da);return c<e.near||c>e.far?null:{distance:c,point:Da.clone(),object:i}}function Na(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Aa),i.getVertexAttribute("position",l,Ta),i.getVertexAttribute("position",c,Ra);let u=Rp(i,t,e,n,Aa,Ta,Ra,dh);if(u){let p=new Y;xr.getBarycoord(dh,Aa,Ta,Ra,p),s&&(i.getVertexAttribute("uv",o,Ca),i.getVertexAttribute("uv",l,Ia),i.getVertexAttribute("uv",c,Pa),u.uv=new zt().addScaledVector(Ca,p.x).addScaledVector(Ia,p.y).addScaledVector(Pa,p.z)),r&&(i.getVertexAttribute("uv1",o,Ca),i.getVertexAttribute("uv1",l,Ia),i.getVertexAttribute("uv1",c,Pa),u.uv1=new zt().addScaledVector(Ca,p.x).addScaledVector(Ia,p.y).addScaledVector(Pa,p.z)),a&&(i.getVertexAttribute("normal",o,uh),i.getVertexAttribute("normal",l,hh),i.getVertexAttribute("normal",c,fh),u.normal=new Y().addScaledVector(uh,p.x).addScaledVector(hh,p.y).addScaledVector(fh,p.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new Y,materialIndex:0};xr.getNormal(Aa,Ta,Ra,d.normal),u.face=d,u.barycoord=p}return u}var di=class extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Zt,u=Zt,p,d){super(null,a,o,l,c,u,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class extends te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new ae,ph=new ae,Fa=[],mh=new In,Cp=new ae,ur=new be,hr=new Di,Sr=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),mh.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(mh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),hr.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),ph.multiplyMatrices(n,Cs),ur.matrixWorld=ph,ur.raycast(t,Fa);for(let a=0,o=Fa.length;a<o;a++){let l=Fa[a];l.instanceId=r,l.object=this,e.push(l)}Fa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new di(new Float32Array(s*this.count),s,this.count,So,gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ns=new Di,Ip=new zt(.5,.5),Ua=new Y,rs=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],d=r[6],m=r[7],v=r[8],x=r[9],h=r[10],f=r[11],y=r[12],A=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,m-u,f-v,E-y).normalize(),s[1].setComponents(c+a,m+u,f+v,E+y).normalize(),s[2].setComponents(c+o,m+p,f+x,E+A).normalize(),s[3].setComponents(c-o,m-p,f-x,E-A).normalize(),n)s[4].setComponents(l,d,h,S).normalize(),s[5].setComponents(c-l,m-d,f-h,E-S).normalize();else if(s[4].setComponents(c-l,m-d,f-h,E-S).normalize(),e===Tn)s[5].setComponents(c+l,m+d,f+h,E+S).normalize();else if(e===pr)s[5].setComponents(l,d,h,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=Ip.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gh=new ae,no=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rs),n[s].setFromProjectionMatrix(gh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new rs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var br=class extends Ge{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Zt,this.minFilter=Zt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new is(Object.assign({},t.image)),this}};var wr=class extends Ge{constructor(t=[],e=mi,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Pn=class extends Ge{constructor(t,e,n=ln,s,r,a,o=Zt,l=Zt,c,u=$n,p=1){if(u!==$n&&u!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Er=class extends Pn{constructor(t,e=ln,n=mi,s,r,a=Zt,o=Zt,l,c=$n){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ar=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ks=class i extends sn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],d=0,m=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Rn(c,3)),this.setAttribute("normal",new Rn(u,3)),this.setAttribute("uv",new Rn(p,2));function v(x,h,f,y,A,S,E,M,g,_,C){let T=S/g,L=E/_,N=S/2,I=E/2,k=M/2,D=g+1,B=_+1,F=0,G=0,z=new Y;for(let V=0;V<B;V++){let J=V*L-I;for(let tt=0;tt<D;tt++){let vt=tt*T-N;z[x]=vt*y,z[h]=J*A,z[f]=k,c.push(z.x,z.y,z.z),z[x]=0,z[h]=0,z[f]=M>0?1:-1,u.push(z.x,z.y,z.z),p.push(tt/g),p.push(1-V/_),F+=1}}for(let V=0;V<_;V++)for(let J=0;J<g;J++){let tt=d+J+D*V,vt=d+J+D*(V+1),O=d+(J+1)+D*(V+1),X=d+(J+1)+D*V;l.push(tt,vt,X),l.push(vt,O,X),G+=6}o.addGroup(m,G,C),m+=G,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var jn=class i extends sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,p=t/o,d=e/l,m=[],v=[],x=[],h=[];for(let f=0;f<u;f++){let y=f*d-a;for(let A=0;A<c;A++){let S=A*p-r;v.push(S,-y,0),x.push(0,0,1),h.push(A/o),h.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let A=y+c*f,S=y+c*(f+1),E=y+1+c*(f+1),M=y+1+c*f;m.push(A,S,M),m.push(S,E,M)}this.setIndex(m),this.setAttribute("position",new Rn(v,3)),this.setAttribute("normal",new Rn(x,3)),this.setAttribute("uv",new Rn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(vh(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(vh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=cs(i[e]);for(let s in n)t[s]=n[s]}return t}function vh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var rf={clone:cs,merge:je},Lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},io=class extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var so=class extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ro=class extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ao=class extends Fi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hc:r=t,o=2*e-n;break;case fc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:a=t,l=2*n-e;break;case fc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,m=this._weightNext,v=(n-e)/(s-e),x=v*v,h=x*v,f=-d*h+2*d*x-d*v,y=(1+d)*h+(-1.5-2*d)*x+(-.5+d)*v+1,A=(-1-m)*h+(1.5+m)*x+.5*v,S=m*h-m*x;for(let E=0;E!==o;++E)r[E]=f*a[u+E]+y*a[c+E]+A*a[l+E]+S*a[p+E];return r}},oo=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),p=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*u;return r}},lo=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},co=class extends Fi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let v=(n-e)/(s-e),x=1-v;for(let h=0;h!==o;++h)r[h]=a[c+h]*x+a[l+h]*v;return r}let d=o*2,m=t-1;for(let v=0;v!==o;++v){let x=a[c+v],h=a[l+v],f=m*d+v*2,y=p[f],A=p[f+1],S=t*d+v*2,E=u[S],M=u[S+1],g=Fp(n,e,y,E,s);r[v]=af(g,x,A,M,h)}return r}};function af(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Np(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Fp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=af(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Np(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Oa(t.settings)&&(n.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new co(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fr:e=this.InterpolantFactoryMethodDiscrete;break;case Ka:e=this.InterpolantFactoryMethodLinear;break;case Ha:e=this.InterpolantFactoryMethodSmooth;break;case cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Oa(this.settings)&&(xh(this.settings.inTangents,t),xh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Oa(this.settings)&&(_h(this.settings.inTangents,t),_h(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&op(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,d=p-n,m=p+n;for(let v=0;v!==n;++v){let x=e[p+v];if(x!==e[d+v]||x!==e[m+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[p+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _h(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Ka;var Ui=class extends mn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=fr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};uo.prototype.ValueTypeName="color";var ho=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};ho.prototype.ValueTypeName="number";var fo=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Tr=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends mn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=fr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};po.prototype.ValueTypeName="vector";var mo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=c.length;p<d;p+=2){let m=c[p],v=c[p+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},of=new mo,go=class{constructor(t){this.manager=t!==void 0?t:of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ba=new Y,ka=new Cn,Xn=new Y,Qn=class extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ba,ka,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ba,ka,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ci=new Y,yh=new zt,Mh=new zt,Je=class extends Qn{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,yh,Mh),e.subVectors(Mh,yh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var as=class extends Qn{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Rr=class extends sn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ps=-90,Ls=1,zs=class extends Kn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(Ps,Ls,t,e);s.layers=this.layers,this.add(s);let r=new Je(Ps,Ls,t,e);r.layers=this.layers,this.add(r);let a=new Je(Ps,Ls,t,e);a.layers=this.layers,this.add(a);let o=new Je(Ps,Ls,t,e);o.layers=this.layers,this.add(o);let l=new Je(Ps,Ls,t,e);l.layers=this.layers,this.add(l);let c=new Je(Ps,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;t.isWebGLRenderer===!0?h=t.state.buffers.depth.getReversed():h=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,d,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},vo=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zc="\\[\\]\\.:\\/",Up=new RegExp("["+zc+"]","g"),Hc="[^"+zc+"]",Op="[^"+zc.replace("\\.","")+"]",Bp=/((?:WC+[\/:])*)/.source.replace("WC",Hc),kp=/(WCOD+)?/.source.replace("WCOD",Op),zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),Hp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),Vp=new RegExp("^"+Bp+kp+zp+Hp+"$"),Gp=["material","materials","bones","map"],za=["__proto__","constructor","prototype"],dc=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Up,"")}static parseTrackName(t){let e=Vp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(za.includes(n)||za.includes(e.objectIndex)||za.includes(s)||za.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=dc;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qx=new Float32Array(1);var pc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Vc(i,t,e,n){let s=Wp(n);switch(e){case Lc:return i*t;case So:return i*t/s.components*s.byteLength;case bo:return i*t/s.components*s.byteLength;case ki:return i*t*2/s.components*s.byteLength;case wo:return i*t*2/s.components*s.byteLength;case Dc:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case Eo:return i*t*4/s.components*s.byteLength;case Nr:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case To:case Co:return Math.max(i,16)*Math.max(t,8)/4;case Ao:case Ro:return Math.max(i,8)*Math.max(t,8)/2;case Io:case Po:case Do:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lo:case Br:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jo:case Ko:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Qo:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kr:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wp(i){switch(i){case an:case Rc:return{byteLength:1,components:1};case Xs:case Cc:case vn:return{byteLength:2,components:1};case yo:case Mo:return{byteLength:2,components:4};case ln:case _o:case gn:return{byteLength:4,components:1};case Ic:case Pc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Jp(i){let t=new WeakMap;function e(l,c){let u=l.array,p=l.usage,d=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,p),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let p=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,p);else{d.sort(s);let m=0;for(let v=1;v<d.length;v++){let x=d[m],h=d[v];h.start<=x.start+x.count+1?x.count=Math.max(x.count,h.start+h.count-x.start):(++m,d[m]=h)}d.length=m+1;for(let v=0,x=d.length;v<x;v++){let h=d[v];i.bufferSubData(u,h.start*p.BYTES_PER_ELEMENT,p,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rm=`#ifdef USE_BATCHING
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
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,um=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Om=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vm=`#ifdef USE_ANISOTROPY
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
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
#endif`,$m=`uniform sampler2D dfgLUT;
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
}`,Zm=`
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u0=`#if defined( USE_MORPHCOLORS )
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
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`#ifdef USE_MORPHTARGETS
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
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F0=`float getShadowMask() {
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
}`,U0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,B0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform float backgroundBlurriness;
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,sg=`#define DISTANCE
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
}`,rg=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,vg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,_g=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,bg=`#define TOON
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
}`,wg=`uniform float size;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Rg=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Kp,alphahash_pars_fragment:jp,alphamap_fragment:Qp,alphamap_pars_fragment:tm,alphatest_fragment:em,alphatest_pars_fragment:nm,aomap_fragment:im,aomap_pars_fragment:sm,batching_pars_vertex:rm,batching_vertex:am,begin_vertex:om,beginnormal_vertex:lm,bsdfs:cm,iridescence_fragment:um,bumpmap_pars_fragment:hm,clipping_planes_fragment:fm,clipping_planes_pars_fragment:dm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:vm,color_pars_vertex:xm,color_vertex:_m,common:ym,defaultnormal_vertex:Mm,displacementmap_pars_vertex:Sm,displacementmap_vertex:bm,emissivemap_fragment:wm,emissivemap_pars_fragment:Em,colorspace_fragment:Am,colorspace_pars_fragment:Tm,envmap_fragment:Rm,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Im,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Vm,envmap_vertex:Lm,fog_vertex:Dm,fog_pars_vertex:Nm,fog_fragment:Fm,fog_pars_fragment:Um,gradientmap_pars_fragment:Om,lightmap_pars_fragment:Bm,lights_lambert_fragment:km,lights_lambert_pars_fragment:zm,lights_pars_begin:Hm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Wm,lights_phong_fragment:qm,lights_phong_pars_fragment:Xm,lights_physical_fragment:Ym,lights_physical_pars_fragment:$m,lights_fragment_begin:Zm,lights_fragment_maps:Jm,lights_fragment_end:Km,lightprobes_pars_fragment:jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:e0,logdepthbuf_vertex:n0,map_fragment:i0,map_pars_fragment:s0,map_particle_fragment:r0,map_particle_pars_fragment:a0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:l0,morphinstance_vertex:c0,morphcolor_vertex:u0,morphnormal_vertex:h0,morphtarget_pars_vertex:f0,morphtarget_vertex:d0,normal_fragment_begin:p0,normal_fragment_maps:m0,normal_pars_fragment:g0,normal_pars_vertex:v0,normal_vertex:x0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:b0,opaque_fragment:w0,packing:E0,premultiplied_alpha_fragment:A0,project_vertex:T0,dithering_fragment:R0,dithering_pars_fragment:C0,roughnessmap_fragment:I0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:L0,shadowmap_pars_vertex:D0,shadowmap_vertex:N0,shadowmask_pars_fragment:F0,skinbase_vertex:U0,skinning_pars_vertex:O0,skinning_vertex:B0,skinnormal_vertex:k0,specularmap_fragment:z0,specularmap_pars_fragment:H0,tonemapping_fragment:V0,tonemapping_pars_fragment:G0,transmission_fragment:W0,transmission_pars_fragment:q0,uv_pars_fragment:X0,uv_pars_vertex:Y0,uv_vertex:$0,worldpos_vertex:Z0,background_vert:J0,background_frag:K0,backgroundCube_vert:j0,backgroundCube_frag:Q0,cube_vert:tg,cube_frag:eg,depth_vert:ng,depth_frag:ig,distance_vert:sg,distance_frag:rg,equirect_vert:ag,equirect_frag:og,linedashed_vert:lg,linedashed_frag:cg,meshbasic_vert:ug,meshbasic_frag:hg,meshlambert_vert:fg,meshlambert_frag:dg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:vg,meshphong_vert:xg,meshphong_frag:_g,meshphysical_vert:yg,meshphysical_frag:Mg,meshtoon_vert:Sg,meshtoon_frag:bg,points_vert:wg,points_frag:Eg,shadow_vert:Ag,shadow_frag:Tg,sprite_vert:Rg,sprite_frag:Cg},us=class extends Ae{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:os});r.uniforms.tEquirect.value=e;let a=new be(s,r),o=e.minFilter;return e.minFilter===He&&(e.minFilter=ue),new zs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},al=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new zs(1,10,null),this._boxMesh=new be(new ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ol(i,t,e){return new us(i,{minFilter:He,generateMipmaps:t,type:vn,colorSpace:Zn,depthBuffer:e})}function $s(i,t,e){return new ye({name:i,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:De,blending:os,depthTest:!1,depthWrite:!1})}function lf(i){return $s(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cf(i){return $s(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ig=256,uf=256,Pg=512,qc=class{constructor(t){this._cubeMapGenerator=new al(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(il(6/r),16),Ig),o=Math.min(2*a,uf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ol(a,!1,!1),n.texture.minFilter=ue);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Lg());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(p.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===mi||t.mapping===Bi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(il(s),uf),Pg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ol(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Lg(){return $s("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},ii={basic:{uniforms:je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:je([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:je([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:je([yt.points,yt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:je([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:je([yt.common,yt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:je([yt.sprite,yt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:je([yt.common,yt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:je([yt.lights,yt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};ii.physical={uniforms:je([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var sl={r:0,b:0,g:0},Dg=new ae,If=new Ot;If.set(-1,0,0,0,1,0,0,0,1);function Ng(i,t,e,n,s,r){let a=new Qt(0),o=s===!0?0:1,l,c,u=null,p=0,d=null,m=new WeakMap,v=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let g=M.mapping;(g===mi||g===Bi||g===Lr||g===Dr)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=h(E):M=t.get(M)}return M}function h(E){let M=E.background,g=m.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(E,g));let _=E.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==_){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;v===null&&(v=new qc(i)),g.renderTarget=v.fromTexture(M,_,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=_}return g.renderTarget.texture}function f(E){let M=!1,g=x(E);g===null?A(a,o):g&&g.isColor&&(A(g,1),M=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,M){let g=x(M);g&&g.isCubeTexture?(c===void 0&&(c=new be(new ks(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:cs(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(If),c.material.toneMapped=Yt.getTransfer(g.colorSpace)!==se,(u!==g||p!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,p=g.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new be(new jn(2,2),new ye({name:"BackgroundMaterial",uniforms:cs(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(g.colorSpace)!==se,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||p!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,p=g.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,M){E.getRGB(sl,kc(i)),e.buffers.color.setClear(sl.r,sl.g,sl.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:f,addToRenderList:y,dispose:S}}function Fg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,N,I,k,D){let B=!1,F=p(L,k,I,N);r!==F&&(r=F,c(r.object)),B=m(L,k,I,D),B&&v(L,k,I,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,S(L,N,I,k),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function p(L,N,I,k){let D=k.wireframe===!0,B=n[N.id];B===void 0&&(B={},n[N.id]=B);let F=L.isInstancedMesh===!0?L.id:0,G=B[F];G===void 0&&(G={},B[F]=G);let z=G[I.id];z===void 0&&(z={},G[I.id]=z);let V=z[D];return V===void 0&&(V=d(l()),z[D]=V),V}function d(L){let N=[],I=[],k=[];for(let D=0;D<e;D++)N[D]=0,I[D]=0,k[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:k,object:L,attributes:{},index:null}}function m(L,N,I,k){let D=r.attributes,B=N.attributes,F=0,G=I.getAttributes();for(let z in G)if(G[z].location>=0){let J=D[z],tt=B[z];if(tt===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),J===void 0||J.attribute!==tt||tt&&J.data!==tt.data)return!0;F++}return r.attributesNum!==F||r.index!==k}function v(L,N,I,k){let D={},B=N.attributes,F=0,G=I.getAttributes();for(let z in G)if(G[z].location>=0){let J=B[z];J===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(J=L.instanceColor));let tt={};tt.attribute=J,J&&J.data&&(tt.data=J.data),D[z]=tt,F++}r.attributes=D,r.attributesNum=F,r.index=k}function x(){let L=r.newAttributes;for(let N=0,I=L.length;N<I;N++)L[N]=0}function h(L){f(L,0)}function f(L,N){let I=r.newAttributes,k=r.enabledAttributes,D=r.attributeDivisors;I[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),D[L]!==N&&(i.vertexAttribDivisor(L,N),D[L]=N)}function y(){let L=r.newAttributes,N=r.enabledAttributes;for(let I=0,k=N.length;I<k;I++)N[I]!==L[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function A(L,N,I,k,D,B,F){F===!0?i.vertexAttribIPointer(L,N,I,D,B):i.vertexAttribPointer(L,N,I,k,D,B)}function S(L,N,I,k){x();let D=k.attributes,B=I.getAttributes(),F=N.defaultAttributeValues;for(let G in B){let z=B[G];if(z.location>=0){let V=D[G];if(V===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(V=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(V=L.instanceColor)),V!==void 0){let J=V.normalized,tt=V.itemSize,vt=t.get(V);if(vt===void 0)continue;let O=vt.buffer,X=vt.type,nt=vt.bytesPerElement,ot=X===i.INT||X===i.UNSIGNED_INT||V.gpuType===_o;if(V.isInterleavedBufferAttribute){let it=V.data,Ct=it.isInterleavedBuffer===!0?it.stride:it.itemSize,re=V.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let Tt=0;Tt<z.locationSize;Tt++)f(z.location+Tt,it.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Tt=0;Tt<z.locationSize;Tt++)h(z.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,O);for(let Tt=0;Tt<z.locationSize;Tt++)A(z.location+Tt,tt/z.locationSize,X,J,Ct*nt,(re+tt/z.locationSize*Tt)*nt,ot)}else{if(V.isInstancedBufferAttribute){for(let it=0;it<z.locationSize;it++)f(z.location+it,V.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let it=0;it<z.locationSize;it++)h(z.location+it);i.bindBuffer(i.ARRAY_BUFFER,O);for(let it=0;it<z.locationSize;it++)A(z.location+it,tt/z.locationSize,X,J,tt*nt,tt/z.locationSize*it*nt,ot)}}else if(F!==void 0){let J=F[G];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(z.location,J);break;case 3:i.vertexAttrib3fv(z.location,J);break;case 4:i.vertexAttrib4fv(z.location,J);break;default:i.vertexAttrib1fv(z.location,J)}}}}y()}function E(){C();for(let L in n){let N=n[L];for(let I in N){let k=N[I];for(let D in k){let B=k[D];for(let F in B)u(B[F].object),delete B[F];delete k[D]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let I in N){let k=N[I];for(let D in k){let B=k[D];for(let F in B)u(B[F].object),delete B[F];delete k[D]}}delete n[L.id]}function g(L){for(let N in n){let I=n[N];for(let k in I){let D=I[k];if(D[L.id]===void 0)continue;let B=D[L.id];for(let F in B)u(B[F].object),delete B[F];delete D[L.id]}}}function _(L){for(let N in n){let I=n[N],k=L.isInstancedMesh===!0?L.id:0,D=I[k];if(D!==void 0){for(let B in D){let F=D[B];for(let G in F)u(F[G].object),delete F[G];delete D[B]}delete I[k],Object.keys(I).length===0&&delete n[N]}}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:h,disableUnusedAttributes:y}}function Ug(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let m=0;m<u;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Og(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==xn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let _=g===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==an&&g!==gn&&!_&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ft("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:h,maxAttributes:f,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:S,maxSamples:E,samples:M}}function Bg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Hn,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let m=p.length!==0||d||n!==0||s;return s=d,n=p.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=u(p,d,0)},this.setState=function(p,d,m){let v=p.clippingPlanes,x=p.clipIntersection,h=p.clipShadows,f=i.get(p);if(!s||v===null||v.length===0||r&&!h)r?u(null):c();else{let y=r?0:n,A=y*4,S=f.clippingState||null;l.value=S,S=u(v,d,A,m);for(let E=0;E!==A;++E)S[E]=e[E];f.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,d,m,v){let x=p!==null?p.length:0,h=null;if(x!==0){if(h=l.value,v!==!0||h===null){let f=m+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(h===null||h.length<f)&&(h=new Float32Array(f));for(let A=0,S=m;A!==x;++A,S+=4)a.copy(p[A]).applyMatrix4(y,o),a.normal.toArray(h,S),h[S+3]=a.constant}l.value=h,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,h}}var hf=256,kg=3,zg=20,Pf=256,Lf=16,Hg=3,Vg=new Y,Gg=new Qt,Wr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new al(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Vg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Gg));let h=new zs(n,s,u);return h.position.copy(o),h.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=v,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hf,il(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Bi?this._setSize(t.image.length===0?hf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ol(t,!1,!1),n=Math.log2(t)-kg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ol(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wg(),this._integrationMaterial=qg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Lf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Hg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Pf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Wg(){return $s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pf}u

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
	`)}function qg(){return $s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lf}},`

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
	`)}function Xg(){return $s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zg}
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
	`)}function Yg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Lr||m===Dr)if(t.has(d)){let v=t.get(d).texture;return o(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let x=new us(v.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,v=m===Lr||m===Dr,x=m===mi||m===Bi;if(v||x){let h=e.get(d),f=h!==void 0?h.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new Wr(i)),h=v?n.fromEquirectangular(d,h):n.fromCubemap(d,h),h.texture.pmremVersion=d.pmremVersion,e.set(d,h),h.texture;if(h!==void 0)return h.texture;{let y=d.image;return v&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Wr(i)),h=v?n.fromEquirectangular(d):n.fromCubemap(d),h.texture.pmremVersion=d.pmremVersion,e.set(d,h),d.addEventListener("dispose",u),h.texture):null}}}return d}function o(d,m){return m===Lr?d.mapping=mi:m===Dr&&(d.mapping=Bi),d}function l(d){let m=0,v=6;for(let x=0;x<v;x++)d[x]!==void 0&&m++;return m===v}function c(d){let m=d.target;m.removeEventListener("dispose",c);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function u(d){let m=d.target;m.removeEventListener("dispose",u);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function $g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yn("WebGLRenderer: "+n+" extension not supported."),s}}}function Zg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let h in v.attributes)t.remove(v.attributes[h]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let x=r.get(v);x&&(t.remove(x),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(v){let x=v.attributes;for(let h in x)t.update(x[h],i.ARRAY_BUFFER)}function p(v){let x=v.index,h=v.attributes.position,f=0;if(h===void 0)return;let y=x!==null?x.count:h.count-1,A=h.count>=65535?yr:_r,S=new A(Math.ceil(y/3)*6,1),E=S.array;if(x!==null){let g=x.array;f=x.version;for(let _=0,C=0;_<y;_+=3){let T=g[_+0],L=g[_+1],N=g[_+2];E[C++]=T,E[C++]=L,E[C++]=L,E[C++]=N,E[C++]=N,E[C++]=T}}else{f=h.version;for(let g=0,_=0;g<y;g+=3){let C=g+0,T=g+1,L=g+2;E[_++]=C,E[_++]=T,E[_++]=T,E[_++]=L,E[_++]=L,E[_++]=C}}S.version=f;let M=r.get(v);M&&t.remove(M),r.set(v,S)}function d(v){let x=r.get(v);if(x){let h=v.index;h!==null&&x.version<h.version&&p(v)}else p(v);return r.get(v)}function m(){for(let v in s){let x=s[v].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:m}}function Jg(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),e.update(d,n,1)}function c(p,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,p*a,m),e.update(d,n,m))}function u(p,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,m);let x=0;for(let h=0;h<m;h++)x+=d[h];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Kg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jg(i,t,e){let n=new WeakMap,s=new ne;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==p){let C=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],A=0;m===!0&&(A=1),v===!0&&(A=2),x===!0&&(A=3);let S=o.attributes.position.count*A,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*E*4*p),g=new Us(M,S,E,p);g.type=gn,g.needsUpdate=!0;let _=A*4;for(let T=0;T<p;T++){let L=h[T],N=f[T],I=y[T],k=S*E*4*T;for(let D=0;D<L.count;D++){let B=D*_;m===!0&&(s.fromBufferAttribute(L,D),M[k+B+0]=s.x,M[k+B+1]=s.y,M[k+B+2]=s.z,M[k+B+3]=0),v===!0&&(s.fromBufferAttribute(N,D),M[k+B+4]=s.x,M[k+B+5]=s.y,M[k+B+6]=s.z,M[k+B+7]=0),x===!0&&(s.fromBufferAttribute(I,D),M[k+B+8]=s.x,M[k+B+9]=s.y,M[k+B+10]=s.z,M[k+B+11]=I.itemSize===4?s.w:1)}}d={count:p,texture:g,size:new zt(S,E)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Qg(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,d=t.get(c,p);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var t1={[yc]:"LINEAR_TONE_MAPPING",[Mc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[xo]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Ec]:"NEUTRAL_TONE_MAPPING",[bc]:"CUSTOM_TONE_MAPPING"};function e1(i,t,e,n,s,r){let a=new Ae(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new sn;u.setAttribute("position",new Rn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Rn([0,2,0,0,2,0],2));let p=new io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new be(u,p),m=new as(-1,1,1,-1,0,1),v=null,x=null,h=!1,f,y=null,A=[],S=!1,E=performance.now();this.setSize=function(M,g){a.setSize(M,g),o!==null&&o.setSize(M,g),l!==null&&l.setSize(M,g);for(let _=0;_<A.length;_++){let C=A[_];C.setSize&&C.setSize(M,g)}},this.setEffects=function(M){A=M,S=A.length>0&&A[0].isRenderPass===!0;let g=a.width,_=a.height;A.length>0&&o===null&&(o=new Ae(g,_,{type:vn,depthBuffer:!1,stencilBuffer:!1}),l=new Ae(g,_,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&A.some(T=>T.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Pn(g,_),r===!0&&(c.format=ei,c.type=ls)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let T=0;T<A.length;T++){let L=A[T];L.setSize&&L.setSize(g,_),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,g){if(h||M.toneMapping===rn&&A.length===0)return!1;if(y=g,g!==null){let _=g.width,C=g.height;(a.width!==_||a.height!==C)&&this.setSize(_,C)}return S===!1&&M.setRenderTarget(a),f=M.toneMapping,M.toneMapping=rn,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=f,h=!0;let g=performance.now(),_=(g-E)/1e3;E=g;let C=a,T=o;for(let L=0;L<A.length;L++){let N=A[L];N.enabled!==!1&&(N.render(M,T,C,_),N.needsSwap!==!1&&(C=T,T=T===o?l:o))}if(v!==M.outputColorSpace||x!==M.toneMapping){v=M.outputColorSpace,x=M.toneMapping,p.defines={},Yt.getTransfer(v)===se&&(p.defines.SRGB_TRANSFER="");let L=t1[x];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(y),M.render(d,m),y=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),p.dispose()}}var Df=new Ge,Nf=new Pn(1,1),Ff=new Er(1),Uf=new Us,Of=new Os,Bf=new wr,ff=[],df=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function Zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function cl(i,t){let e=df[t];e===void 0&&(e=new Int32Array(t),df[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function a1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;gf.set(n),i.uniformMatrix2fv(this.addr,!1,gf),Fe(e,n)}}function o1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;mf.set(n),i.uniformMatrix3fv(this.addr,!1,mf),Fe(e,n)}}function l1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;pf.set(n),i.uniformMatrix4fv(this.addr,!1,pf),Fe(e,n)}}function c1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function d1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function ul(i){return i.version===0&&(i.compareFunction=Uc,i.needsUpdate=!0),i}function v1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ul(Nf):r=Df,e.setTexture2D(t||r,s)}function x1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Of,s)}function _1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ul(Ff):r=Bf,e.setTextureCube(t||r,s)}function y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Uf,s)}function M1(i){switch(i){case 5126:return n1;case 35664:return i1;case 35665:return s1;case 35666:return r1;case 35674:return a1;case 35675:return o1;case 35676:return l1;case 5124:case 35670:return c1;case 35667:case 35671:return u1;case 35668:case 35672:return h1;case 35669:case 35673:return f1;case 5125:return d1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return y1}}function S1(i,t){i.uniform1fv(this.addr,t)}function b1(i,t){let e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function w1(i,t){let e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function E1(i,t){let e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function A1(i,t){let e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function T1(i,t){let e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R1(i,t){let e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C1(i,t){i.uniform1iv(this.addr,t)}function I1(i,t){i.uniform2iv(this.addr,t)}function P1(i,t){i.uniform3iv(this.addr,t)}function L1(i,t){i.uniform4iv(this.addr,t)}function D1(i,t){i.uniform1uiv(this.addr,t)}function N1(i,t){i.uniform2uiv(this.addr,t)}function F1(i,t){i.uniform3uiv(this.addr,t)}function U1(i,t){i.uniform4uiv(this.addr,t)}function O1(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ul(Nf):a=Df;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function B1(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Of,r[a])}function k1(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ul(Ff):a=Bf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function z1(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Uf,r[a])}function H1(i){switch(i){case 5126:return S1;case 35664:return b1;case 35665:return w1;case 35666:return E1;case 35674:return A1;case 35675:return T1;case 35676:return R1;case 5124:case 35670:return C1;case 35667:case 35671:return I1;case 35668:case 35672:return P1;case 35669:case 35673:return L1;case 5125:return D1;case 36294:return N1;case 36295:return F1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return z1}}var Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=M1(e.type)}},Yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H1(e.type)}},$c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Gc=/(\w+)(\])?(\[|\.)?/g;function vf(i,t){i.seq.push(t),i.map[t.id]=t}function V1(i,t,e){let n=i.name,s=n.length;for(Gc.lastIndex=0;;){let r=Gc.exec(n),a=Gc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vf(e,c===void 0?new Xc(o,i,t):new Yc(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new $c(o),vf(e,p)),e=p}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);V1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function xf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var G1=37297,W1=0;function q1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var _f=new Ot;function X1(i){Yt._getMatrix(_f,Yt.workingColorSpace,i);let t=`mat3( ${_f.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case dr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+q1(i.getShaderSource(t),o)}else return r}function Y1(i,t){let e=X1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $1={[yc]:"Linear",[Mc]:"Reinhard",[Sc]:"Cineon",[xo]:"ACESFilmic",[wc]:"AgX",[Ec]:"Neutral",[bc]:"Custom"};function Z1(i,t){let e=$1[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rl=new Y;function J1(){Yt.getLuminanceCoefficients(rl);let i=rl.x.toFixed(4),t=rl.y.toFixed(4),e=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function j1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Q1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gr(i){return i!==""}function Mf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(tv,ev)}function ev(i,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zc(e)}var nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(i){return i.replace(nv,iv)}function iv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var sv={[Hs]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function rv(i){return sv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var av={[Bi]:"ENVMAP_MODE_REFRACTION"};function ov(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":av[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lv={[_c]:"ENVMAP_BLENDING_MULTIPLY",[Hh]:"ENVMAP_BLENDING_MIX",[Vh]:"ENVMAP_BLENDING_ADD"};function cv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lv[i.combine]||"ENVMAP_BLENDING_NONE"}function uv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=rv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ov(e),p=cv(e),d=K1(e),m=j1(r),v=s.createProgram(),x,h,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gr).join(`
`),x.length>0&&(x+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gr).join(`
`),h.length>0&&(h+=`
`)):(x=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),h=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rn?"#define TONE_MAPPING":"",e.toneMapping!==rn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==rn?Z1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Y1("linearToOutputTexel",e.outputColorSpace),J1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),a=Zc(a),a=Mf(a,e),a=Sf(a,e),o=Zc(o),o=Mf(o,e),o=Sf(o,e),a=bf(a),o=bf(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,h=["#define varying in",e.glslVersion===zr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=f+x+a,A=f+h+o,S=xf(s,s.VERTEX_SHADER,y),E=xf(s,s.FRAGMENT_SHADER,A);s.attachShader(v,S),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function M(T){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(E)||"",k=L.trim(),D=N.trim(),B=I.trim(),F=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,E);else{let z=yf(s,S,"vertex"),V=yf(s,E,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+z+`
`+V)}else k!==""?Ft("WebGLProgram: Program Info Log:",k):(D===""||B==="")&&(G=!1);G&&(T.diagnostics={runnable:F,programLog:k,vertexShader:{log:D,prefix:x},fragmentShader:{log:B,prefix:h}})}s.deleteShader(S),s.deleteShader(E),g=new Ys(s,v),_=Q1(s,v)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let _;this.getAttributes=function(){return _===void 0&&M(this),_};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(v,G1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=E,this}var hv=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kc(t),e.set(t,n)),n}},Kc=class{constructor(t){this.id=hv++,this.code=t,this.usedTimes=0}};function fv(i){return i===ki||i===Br||i===kr}function dv(i,t,e,n,s,r){let a=new vr,o=new Jc,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,_,C,T,L,N){let I=T.fog,k=L.geometry,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=t.get(g.envMap||D,B),G=d[g.type],z=n.precision;g.precision!==null&&(z=n.getMaxPrecision(g.precision),z!==g.precision&&Ft("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));let V=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,J=V!==void 0?V.length:0,tt=0;k.morphAttributes.position!==void 0&&(tt=1),k.morphAttributes.normal!==void 0&&(tt=2),k.morphAttributes.color!==void 0&&(tt=3);let vt,O,X,nt;if(G){let _t=ii[G];vt=_t.vertexShader,O=_t.fragmentShader}else{vt=g.vertexShader,O=g.fragmentShader;let _t=o.getVertexShaderStage(g),Gt=o.getFragmentShaderStage(g);o.update(g,_t,Gt),X=_t.id,nt=Gt.id}let ot=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),Ct=L.isInstancedMesh===!0,re=L.isBatchedMesh===!0,Tt=!!g.map,kt=!!g.matcap,Kt=!!F,Ut=Kt&&F.isPMREMTexture===!0,pe=!!g.aoMap,oe=!!g.lightMap,on=!!g.bumpMap&&g.wireframe===!1,ve=!!g.normalMap,Nn=!!g.displacementMap,Ve=!!g.emissiveMap,fn=!!g.metalnessMap,Sn=!!g.roughnessMap,bn=g.anisotropy>0,H=g.clearcoat>0,wn=g.diffuseRoughness>0,xe=g.dispersion>0,_e=g.retroreflectivity>0,ft=g.iridescence>0,Pe=g.sheen>0,Pt=g.transmission>0,Bt=bn&&!!g.anisotropyMap,R=H&&!!g.clearcoatMap,b=H&&!!g.clearcoatNormalMap,W=H&&!!g.clearcoatRoughnessMap,st=wn&&!!g.diffuseRoughnessMap,et=ft&&!!g.iridescenceMap,ut=ft&&!!g.iridescenceThicknessMap,dt=Pe&&!!g.sheenColorMap,j=Pe&&!!g.sheenRoughnessMap,Q=!!g.specularMap,ht=!!g.specularColorMap,St=!!g.specularIntensityMap,P=Pt&&!!g.transmissionMap,K=Pt&&!!g.thicknessMap,rt=!!g.gradientMap,lt=!!g.alphaMap,gt=g.alphaTest>0,xt=!!g.alphaHash,Lt=!!g.extensions,at=rn;g.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(at=i.toneMapping);let Ht=Ut?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,At={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:vt,fragmentShader:O,defines:g.defines,customVertexShaderID:X,customFragmentShaderID:nt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:re,batchingColor:re&&L._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&L.instanceColor!==null,instancingMorph:Ct&&L.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Tt,matcap:kt,envMap:Kt,envMapMode:Kt&&F.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?Ht.length-1:null,envMapSize:Ut?Ht[0].width:null,aoMap:pe,lightMap:oe,bumpMap:on,normalMap:ve,displacementMap:Nn,emissiveMap:Ve,normalMapObjectSpace:ve&&g.normalMapType===qh,normalMapTangentSpace:ve&&g.normalMapType===nl,packedNormalMap:ve&&g.normalMapType===nl&&fv(g.normalMap.format),metalnessMap:fn,roughnessMap:Sn,anisotropy:bn,anisotropyMap:Bt,clearcoat:H,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:wn,diffuseRoughnessMap:st,dispersion:xe,retroreflection:_e,iridescence:ft,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:Pe,sheenColorMap:dt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ht,specularIntensityMap:St,transmission:Pt,transmissionMap:P,thicknessMap:K,gradientMap:rt,opaque:g.transparent===!1&&g.blending===Gs&&g.alphaToCoverage===!1,alphaMap:lt,alphaTest:gt,alphaHash:xt,combine:g.combine,mapUv:Tt&&m(g.map.channel),aoMapUv:pe&&m(g.aoMap.channel),lightMapUv:oe&&m(g.lightMap.channel),bumpMapUv:on&&m(g.bumpMap.channel),normalMapUv:ve&&m(g.normalMap.channel),displacementMapUv:Nn&&m(g.displacementMap.channel),emissiveMapUv:Ve&&m(g.emissiveMap.channel),metalnessMapUv:fn&&m(g.metalnessMap.channel),roughnessMapUv:Sn&&m(g.roughnessMap.channel),anisotropyMapUv:Bt&&m(g.anisotropyMap.channel),clearcoatMapUv:R&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&m(g.sheenRoughnessMap.channel),specularMapUv:Q&&m(g.specularMap.channel),specularColorMapUv:ht&&m(g.specularColorMap.channel),specularIntensityMapUv:St&&m(g.specularIntensityMap.channel),transmissionMapUv:P&&m(g.transmissionMap.channel),thicknessMapUv:K&&m(g.thicknessMap.channel),alphaMapUv:lt&&m(g.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ve||bn),vertexNormals:!!k.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Tt||lt),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||k.attributes.normal===void 0&&ve===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:it,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:tt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Tt&&g.map.isVideoTexture===!0&&Yt.getTransfer(g.map.colorSpace)===se,decodeVideoTextureEmissive:Ve&&g.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(g.emissiveMap.colorSpace)===se,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ke,flipSided:g.side===De,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Lt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&g.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function x(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)_.push(C),_.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(h(_,g),f(_,g)),_.push(g.customProgramCacheKey),_.join()}function h(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function f(g,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){let _=d[g.type],C;if(_){let T=ii[_];C=rf.clone(T.uniforms)}else C=g.uniforms;return C}function A(g,_){let C=u.get(_);return C!==void 0?++C.usedTimes:(C=new uv(i,_,g,s),c.push(C),u.set(_,C)),C}function S(g){if(--g.usedTimes===0){let _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function M(){o.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:y,acquireProgram:A,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:M}}function pv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ef(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Af(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,v,x,h,f){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:m,material:v,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:h,group:f},i[t]=y):(y.id=d.id,y.object=d,y.geometry=m,y.material=v,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=h,y.group=f),t++,y}function l(d,m,v,x,h,f,y){y.reversedDepth===!0&&(h=-h);let A=o(d,m,v,x,h,f);v.transmission>0?n.push(A):v.transparent===!0?s.push(A):e.push(A)}function c(d,m,v,x,h,f){let y=o(d,m,v,x,h,f);v.transmission>0?n.unshift(y):v.transparent===!0?s.unshift(y):e.unshift(y)}function u(d,m){e.length>1&&e.sort(d||mv),n.length>1&&n.sort(m||Ef),s.length>1&&s.sort(m||Ef)}function p(){for(let d=t,m=i.length;d<m;d++){let v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function gv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Af,i.set(n,[a])):s>=r.length?(a=new Af,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Qt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _v=0;function yv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mv(i){let t=new vv,e=xv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new ae,a=new ae;function o(c){let u=0,p=0,d=0,m=0,v=0,x=0,h=0,f=0,y=0,A=0,S=0,E=0,M=0,g=0,_=0,C=0;c.sort(yv);for(let L=0,N=c.length;L<N;L++){let I=c[L],k=I.color,D=I.intensity,B=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ki?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=k.r*D,p+=k.g*D,d+=k.b*D;else if(I.isSunLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,V=e.get(I);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[v]=V,n.sunShadowMap[v]=F;let J=z.getViewportCount();for(let tt=0;tt<J;tt++)n.sunShadowMatrix[x+tt]=z.getMatrix(tt),n.sunShadowCascade[x+tt]=z._cascadeData[tt];x+=J,v++}n.sun[m]=G,m++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,V=e.get(I);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,n.directionalShadow[h]=V,n.directionalShadowMap[h]=F,n.directionalShadowMatrix[h]=I.shadow.matrix,E++}n.directional[h]=G,h++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(k).multiplyScalar(D),G.distance=B,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[y]=G;let z=I.shadow;if(I.map&&(n.spotLightMap[_]=I.map,_++,z.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[y]=z.matrix,I.castShadow){let V=e.get(I);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=F,g++}y++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(k).multiplyScalar(D),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[A]=G,A++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let z=I.shadow,V=e.get(I);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,V.shadowCameraNear=z.camera.near,V.shadowCameraFar=z.camera.far,n.pointShadow[f]=V,n.pointShadowMap[f]=F,n.pointShadowMatrix[f]=I.shadow.matrix,M++}n.point[f]=G,f++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(D),G.groundColor.copy(I.groundColor).multiplyScalar(D),n.hemi[S]=G,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=d;let T=n.hash;(T.sunLength!==m||T.directionalLength!==h||T.pointLength!==f||T.spotLength!==y||T.rectAreaLength!==A||T.hemiLength!==S||T.numSunShadows!==v||T.numDirectionalShadows!==E||T.numPointShadows!==M||T.numSpotShadows!==g||T.numSpotMaps!==_)&&(n.sun.length=m,n.directional.length=h,n.spot.length=y,n.rectArea.length=A,n.point.length=f,n.hemi.length=S,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+_-C,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=C,T.sunLength=m,T.directionalLength=h,T.pointLength=f,T.spotLength=y,T.rectAreaLength=A,T.hemiLength=S,T.numSunShadows=v,T.numDirectionalShadows=E,T.numPointShadows=M,T.numSpotShadows=g,T.numSpotMaps=_,n.version=_v++)}function l(c,u){let p=0,d=0,m=0,v=0,x=0,h=0,f=u.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let S=c[y];if(S.isSunLight){let E=n.sun[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),p++}else if(S.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),d++}else if(S.isSpotLight){let E=n.spot[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),v++}else if(S.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(S.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),m++}else if(S.isHemisphereLight){let E=n.hemi[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),h++}}}return{setup:o,setupView:l,state:n}}function Tf(i){let t=new Mv(i),e=[],n=[],s=[];function r(p){u.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Sv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Tf(i),t.set(s,[o])):r>=a.length?(o=new Tf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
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
}`,Ev=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Av=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Rf=new ae,Vr=new Y,Wc=new Y;function Tv(i,t,e){let n=new rs,s=new zt,r=new zt,a=new ne,o=new so,l=new ro,c={},u=e.maxTextureSize,p={[ti]:De,[De]:ti,[Ke]:Ke},d=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:bv,fragmentShader:wv}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let v=new sn;v.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new be(v,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let f=this.type;this.render=function(M,g,_){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||M.length===0)return;this.type===wh&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(os),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=f!==this.type;I&&g.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(D=>D.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,D=M.length;k<D;k++){let B=M[k],F=B.shadow;if(F===void 0){Ft("WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let G=F.getFrameExtents();s.multiply(G),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,F.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Vs){if(B.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Ae(s.x,s.y,{format:ki,type:vn,minFilter:ue,magFilter:ue,generateMipmaps:!1}),F.map.texture.name=B.name+".shadowMap",F.map.depthTexture=new Pn(s.x,s.y,gn),F.map.depthTexture.name=B.name+".shadowMapDepth",F.map.depthTexture.format=$n,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Zt,F.map.depthTexture.magFilter=Zt}else B.isPointLight?(F.map=new us(s.x),F.map.depthTexture=new Er(s.x,ln)):(F.map=new Ae(s.x,s.y),F.map.depthTexture=new Pn(s.x,s.y,ln)),F.map.depthTexture.name=B.name+".shadowMap",F.map.depthTexture.format=$n,this.type===Hs?(F.map.depthTexture.compareFunction=z?Fc:Nc,F.map.depthTexture.minFilter=ue,F.map.depthTexture.magFilter=ue):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Zt,F.map.depthTexture.magFilter=Zt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let V=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();B.isPointLight!==!0&&F.updateMatrices(B,_);let J=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:_.layers;for(let tt=0;tt<V;tt++){let vt=F.getCamera(tt);if(B.isPointLight){let O=F.camera,X=F.matrix,nt=B.distance||O.far;nt!==O.far&&(O.far=nt,O.updateProjectionMatrix()),Vr.setFromMatrixPosition(B.matrixWorld),O.position.copy(Vr),Wc.copy(O.position),Wc.add(Ev[tt]),O.up.copy(Av[tt]),O.lookAt(Wc),O.updateMatrixWorld(),X.makeTranslation(-Vr.x,-Vr.y,-Vr.z),Rf.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Rf,O.coordinateSystem,O.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(F.map),i.clear());let O=F.getViewport(tt);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),N.viewport(a)}n=F.getFrustum(tt),S(g,_,vt,B,J,this.type)}F.isPointLightShadow!==!0&&this.type===Vs&&y(F,_),F.needsUpdate=!1}f=this.type,h.needsUpdate=!1,i.setRenderTarget(C,T,L)};function y(M,g){let _=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ae(s.x,s.y,{format:ki,type:vn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,_,d,x,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,_,m,x,null)}function A(M,g,_,C){let T=null,L=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)T=L;else if(T=_.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=T.uuid,I=g.uuid,k=c[N];k===void 0&&(k={},c[N]=k);let D=k[I];D===void 0&&(D=T.clone(),k[I]=D,g.addEventListener("dispose",E)),T=D}if(T.visible=g.visible,T.wireframe=g.wireframe,C===Vs?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:p[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=i.properties.get(T);N.light=_}return T}function S(M,g,_,C,T,L){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Vs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let k=t.update(M),D=M.material;if(Array.isArray(D)){let B=k.groups;for(let F=0,G=B.length;F<G;F++){let z=B[F],V=D[z.materialIndex];if(V&&V.visible){let J=A(M,V,C,L);M.onBeforeShadow(i,M,g,_,k,J,z),i.renderBufferDirect(_,null,k,J,M,z),M.onAfterShadow(i,M,g,_,k,J,z)}}}else if(D.visible){let B=A(M,D,C,L);M.onBeforeShadow(i,M,g,_,k,B,null),i.renderBufferDirect(_,null,k,B,M,null),M.onAfterShadow(i,M,g,_,k,B,null)}}let I=M.children;for(let k=0,D=I.length;k<D;k++)S(I[k],g,_,C,T,L)}function E(M){M.target.removeEventListener("dispose",E);for(let _ in c){let C=c[_],T=M.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function Rv(i,t){function e(){let P=!1,K=new ne,rt=null,lt=new ne(0,0,0,0);return{setMask:function(gt){rt!==gt&&!P&&(i.colorMask(gt,gt,gt,gt),rt=gt)},setLocked:function(gt){P=gt},setClear:function(gt,xt,Lt,at,Ht){Ht===!0&&(gt*=at,xt*=at,Lt*=at),K.set(gt,xt,Lt,at),lt.equals(K)===!1&&(i.clearColor(gt,xt,Lt,at),lt.copy(K))},reset:function(){P=!1,rt=null,lt.set(-1,0,0,0)}}}function n(){let P=!1,K=!1,rt=null,lt=null,gt=null;return{setReversed:function(xt){if(K!==xt){let Lt=t.get("EXT_clip_control");xt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),K=xt;let at=gt;gt=null,this.setClear(at)}},getReversed:function(){return K},setTest:function(xt){xt?it(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(xt){rt!==xt&&!P&&(i.depthMask(xt),rt=xt)},setFunc:function(xt){if(K&&(xt=nf[xt]),lt!==xt){switch(xt){case Ga:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=xt}},setLocked:function(xt){P=xt},setClear:function(xt){gt!==xt&&(gt=xt,K&&(xt=1-xt),i.clearDepth(xt))},reset:function(){P=!1,rt=null,lt=null,gt=null,K=!1}}}function s(){let P=!1,K=null,rt=null,lt=null,gt=null,xt=null,Lt=null,at=null,Ht=null;return{setTest:function(At){P||(At?it(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(At){K!==At&&!P&&(i.stencilMask(At),K=At)},setFunc:function(At,_t,Gt){(rt!==At||lt!==_t||gt!==Gt)&&(i.stencilFunc(At,_t,Gt),rt=At,lt=_t,gt=Gt)},setOp:function(At,_t,Gt){(xt!==At||Lt!==_t||at!==Gt)&&(i.stencilOp(At,_t,Gt),xt=At,Lt=_t,at=Gt)},setLocked:function(At){P=At},setClear:function(At){Ht!==At&&(i.clearStencil(At),Ht=At)},reset:function(){P=!1,K=null,rt=null,lt=null,gt=null,xt=null,Lt=null,at=null,Ht=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},p={},d={},m=new WeakMap,v=[],x=null,h=!1,f=null,y=null,A=null,S=null,E=null,M=null,g=null,_=new Qt(0,0,0),C=0,T=!1,L=null,N=null,I=null,k=null,D=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=G>=2);let V=null,J={},tt=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),O=new ne().fromArray(tt),X=new ne().fromArray(vt);function nt(P,K,rt,lt){let gt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(P,xt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<rt;Lt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(K+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return xt}let ot={};ot[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(Ns),ve(!1),Nn(mc),it(i.CULL_FACE),oe(os);function it(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function Ct(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function re(P,K){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===K&&d[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),d[i.DRAW_FRAMEBUFFER]=K,d[i.READ_FRAMEBUFFER]=K,!0):d[P]===K?!1:(i.bindFramebuffer(P,K),d[P]=K,!0)}function Tt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function kt(P,K){let rt=v,lt=!1;if(P){rt=m.get(K),rt===void 0&&(rt=[],m.set(K,rt));let gt=P.textures;if(rt.length!==gt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Lt=gt.length;xt<Lt;xt++)rt[xt]=i.COLOR_ATTACHMENT0+xt;rt.length=gt.length,lt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,lt=!0);lt&&i.drawBuffers(rt)}function Kt(P){return x!==P?(i.useProgram(P),x=P,!0):!1}let Ut={[pi]:i.FUNC_ADD,[Eh]:i.FUNC_SUBTRACT,[Ah]:i.FUNC_REVERSE_SUBTRACT};Ut[Th]=i.MIN,Ut[Rh]=i.MAX;let pe={[Ch]:i.ZERO,[Pr]:i.ONE,[Ih]:i.SRC_COLOR,[xc]:i.SRC_ALPHA,[Uh]:i.SRC_ALPHA_SATURATE,[Nh]:i.DST_COLOR,[Lh]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[Ws]:i.ONE_MINUS_SRC_ALPHA,[Fh]:i.ONE_MINUS_DST_COLOR,[Dh]:i.ONE_MINUS_DST_ALPHA,[Oh]:i.CONSTANT_COLOR,[Bh]:i.ONE_MINUS_CONSTANT_COLOR,[kh]:i.CONSTANT_ALPHA,[zh]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(P,K,rt,lt,gt,xt,Lt,at,Ht,At){if(P===os){h===!0&&(Ct(i.BLEND),h=!1);return}if(h===!1&&(it(i.BLEND),h=!0),P!==Ir){if(P!==f||At!==T){if((y!==pi||E!==pi)&&(i.blendEquation(i.FUNC_ADD),y=pi,E=pi),At)switch(P){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cr:i.blendFunc(i.ONE,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Dt("WebGLState: Invalid blending: ",P);break}else switch(P){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gc:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",P);break}A=null,S=null,M=null,g=null,_.set(0,0,0),C=0,f=P,T=At}return}gt=gt||K,xt=xt||rt,Lt=Lt||lt,(K!==y||gt!==E)&&(i.blendEquationSeparate(Ut[K],Ut[gt]),y=K,E=gt),(rt!==A||lt!==S||xt!==M||Lt!==g)&&(i.blendFuncSeparate(pe[rt],pe[lt],pe[xt],pe[Lt]),A=rt,S=lt,M=xt,g=Lt),(at.equals(_)===!1||Ht!==C)&&(i.blendColor(at.r,at.g,at.b,Ht),_.copy(at),C=Ht),f=P,T=!1}function on(P,K){P.side===Ke?Ct(i.CULL_FACE):it(i.CULL_FACE);let rt=P.side===De;K&&(rt=!rt),ve(rt),P.blending===Gs&&P.transparent===!1?oe(os):oe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let lt=P.stencilWrite;o.setTest(lt),lt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),fn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function Nn(P){P!==Sh?(it(i.CULL_FACE),P!==N&&(P===mc?i.cullFace(i.BACK):P===bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),N=P}function Ve(P){P!==I&&(F&&i.lineWidth(P),I=P)}function fn(P,K,rt){P?(it(i.POLYGON_OFFSET_FILL),(k!==K||D!==rt)&&(k=K,D=rt,a.getReversed()&&(K=-K,rt=-rt),i.polygonOffset(K,rt))):Ct(i.POLYGON_OFFSET_FILL)}function Sn(P){P?it(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function bn(P){P===void 0&&(P=i.TEXTURE0+B-1),V!==P&&(i.activeTexture(P),V=P)}function H(P,K,rt){rt===void 0&&(V===null?rt=i.TEXTURE0+B-1:rt=V);let lt=J[rt];lt===void 0&&(lt={type:void 0,texture:void 0},J[rt]=lt),(lt.type!==P||lt.texture!==K)&&(V!==rt&&(i.activeTexture(rt),V=rt),i.bindTexture(P,K||ot[P]),lt.type=P,lt.texture=K)}function wn(){let P=J[V];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(P){Dt("WebGLState:",P)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(P){Dt("WebGLState:",P)}}function ft(){try{i.texSubImage2D(...arguments)}catch(P){Dt("WebGLState:",P)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(P){Dt("WebGLState:",P)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Dt("WebGLState:",P)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Dt("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){Dt("WebGLState:",P)}}function b(){try{i.texStorage3D(...arguments)}catch(P){Dt("WebGLState:",P)}}function W(){try{i.texImage2D(...arguments)}catch(P){Dt("WebGLState:",P)}}function st(){try{i.texImage3D(...arguments)}catch(P){Dt("WebGLState:",P)}}function et(P){return p[P]!==void 0?p[P]:i.getParameter(P)}function ut(P,K){p[P]!==K&&(i.pixelStorei(P,K),p[P]=K)}function dt(P){O.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),O.copy(P))}function j(P){X.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),X.copy(P))}function Q(P,K){let rt=c.get(K);rt===void 0&&(rt=new WeakMap,c.set(K,rt));let lt=rt.get(P);lt===void 0&&(lt=i.getUniformBlockIndex(K,P.name),i.uniformBlockBinding(K,lt,lt),rt.set(P,lt))}function ht(P,K,rt){let gt=c.get(K).get(P);l[gt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,rt),l[gt]=rt)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},V=null,J={},d={},l={},m=new WeakMap,v=[],x=null,h=!1,f=null,y=null,A=null,S=null,E=null,M=null,g=null,_=new Qt(0,0,0),C=0,T=!1,L=null,N=null,I=null,k=null,D=null,O.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:Ct,bindFramebuffer:re,getBoundFramebuffer:Tt,drawBuffers:kt,useProgram:Kt,setBlending:oe,setMaterial:on,setFlipSided:ve,setCullFace:Nn,setLineWidth:Ve,setPolygonOffset:fn,setScissorTest:Sn,activeTexture:bn,bindTexture:H,unbindTexture:wn,compressedTexImage2D:xe,compressedTexImage3D:_e,texImage2D:W,texImage3D:st,pixelStorei:ut,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:ht,texStorage2D:R,texStorage3D:b,texSubImage2D:ft,texSubImage3D:Pe,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Bt,scissor:dt,viewport:j,reset:St}}function Cv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,u=new WeakMap,p=new Set,d,m=new WeakMap,v=new Set,x=new FinalizationRegistry(R=>v.delete(R)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,b){return h?new OffscreenCanvas(R,b):mr("canvas")}function y(R,b,W){let st=1,et=Bt(R);if((et.width>W||et.height>W)&&(st=W/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(st*et.width),dt=Math.floor(st*et.height);d===void 0&&(d=f(ut,dt));let j=b?f(ut,dt):d;return j.width=ut,j.height=dt,j.getContext("2d").drawImage(R,0,0,ut,dt),Ft("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ut+"x"+dt+")."),j}else return"data"in R&&Ft("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function A(R){return R.type===gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,b,W,st,et,ut=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let dt;st&&(dt=t.get("EXT_texture_norm16"),dt||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&dt&&(j=dt.R16_EXT),W===i.SHORT&&dt&&(j=dt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),b===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&dt&&(j=dt.RG16_EXT),W===i.SHORT&&dt&&(j=dt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&dt&&(j=dt.RGB16_EXT),W===i.SHORT&&dt&&(j=dt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let Q=ut?dr:Yt.getTransfer(et);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=Q===se?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&dt&&(j=dt.RGBA16_EXT),W===i.SHORT&&dt&&(j=dt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function g(R,b){let W;return R?b===null||b===ln||b===ls?W=i.DEPTH24_STENCIL8:b===gn?W=i.DEPTH32F_STENCIL8:b===Xs&&(W=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ln||b===ls?W=i.DEPTH_COMPONENT24:b===gn?W=i.DEPTH_COMPONENT32F:b===Xs&&(W=i.DEPTH_COMPONENT16),W}function _(R,b){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==Zt&&R.minFilter!==ue?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function C(R){let b=new WeakRef(R);n.get(R).__ref=b,v.add(b),x.register(R,b,b)}function T(R){let b=n.get(R).__ref;b!==void 0&&(v.delete(b),x.unregister(b))}function L(R){I(R.target)}function N(R){k(R.target)}function I(R){R.removeEventListener("dispose",L),T(R),B(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&p.delete(R)}function k(R){R.removeEventListener("dispose",N),T(R),G(R)}function D(){for(let R of v){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?k(b):I(b))}v.clear(),p.clear()}function B(R){let b=n.get(R);if(b.__webglInit===void 0)return;let W=R.source,st=m.get(W);if(st){let et=st[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&F(R),Object.keys(st).length===0&&m.delete(W)}n.remove(R)}function F(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let W=R.source,st=m.get(W);delete st[b.__cacheKey],a.memory.textures--}function G(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&I(W),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let ut=0;ut<b.__webglFramebuffer[et].length;ut++)i.deleteFramebuffer(b.__webglFramebuffer[et][ut]);else i.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)i.deleteFramebuffer(b.__webglFramebuffer[et]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let st=R.textures;for(let et=0,ut=st.length;et<ut;et++){let dt=n.get(st[et]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(st[et])}n.remove(R)}let z=0;function V(){z=0}function J(){return z}function tt(R){z=R}function vt(){let R=z;return R>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,R}function O(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function X(R,b){let W=n.get(R);if(R.isVideoTexture&&Pe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let st=R.image;if(st===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(W,R,b);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function nt(R,b){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){oe(W,R,b);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function ot(R,b){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){oe(W,R,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function it(R,b){let W=n.get(R);if(R.version>0&&W.__version!==R.version){on(W,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let Ct={[Pi]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},re={[Zt]:i.NEAREST,[qs]:i.NEAREST_MIPMAP_NEAREST,[Tc]:i.NEAREST_MIPMAP_LINEAR,[ue]:i.LINEAR,[Gh]:i.LINEAR_MIPMAP_NEAREST,[He]:i.LINEAR_MIPMAP_LINEAR},Tt={[Yh]:i.NEVER,[Uc]:i.ALWAYS,[$h]:i.LESS,[Nc]:i.LEQUAL,[Zh]:i.EQUAL,[Fc]:i.GEQUAL,[Jh]:i.GREATER,[Kh]:i.NOTEQUAL};function kt(R,b){let W=b.magFilter,st=b.minFilter;if(b.type===gn&&b.format!==$n&&b.format!==ei&&t.has("OES_texture_float_linear")===!1&&((W!==Zt||st!==Zt&&st!==qs)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Zt,st=st!==Zt&&st!==ue&&b.mipmaps.length>0?qs:Zt),i.texParameteri(R,i.TEXTURE_WRAP_S,Ct[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ct[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ct[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,re[W]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,re[st]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Tt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Zt||b.minFilter!==Tc&&b.minFilter!==He||b.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Kt(R,b){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",L),C(b));let st=b.source,et=m.get(st);et===void 0&&(et={},m.set(st,et));let ut=O(b);if(ut!==R.__cacheKey){et[ut]===void 0&&(et[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[ut].usedTimes++;let dt=et[R.__cacheKey];dt!==void 0&&(et[R.__cacheKey].usedTimes--,dt.usedTimes===0&&F(b)),R.__cacheKey=ut,R.__webglTexture=et[ut].texture}return W}function Ut(R,b,W){return Math.floor(Math.floor(R/W)/b)}function pe(R,b,W,st){let ut=R.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,st,b.data);else{ut.sort((St,P)=>St.start-P.start);let dt=0;for(let St=1;St<ut.length;St++){let P=ut[dt],K=ut[St],rt=P.start+P.count,lt=Ut(K.start,b.width,4),gt=Ut(P.start,b.width,4);K.start<=rt+1&&lt===gt&&Ut(K.start+K.count-1,b.width,4)===lt?P.count=Math.max(P.count,K.start+K.count-P.start):(++dt,ut[dt]=K)}ut.length=dt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let St=0,P=ut.length;St<P;St++){let K=ut[St],rt=Math.floor(K.start/4),lt=Math.ceil(K.count/4),gt=rt%b.width,xt=Math.floor(rt/b.width),Lt=lt,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,gt,xt,Lt,at,W,st,b.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function oe(R,b,W){let st=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=i.TEXTURE_3D);let et=Kt(R,b),ut=b.source;e.bindTexture(st,R.__webglTexture,i.TEXTURE0+W);let dt=n.get(ut);if(ut.version!==dt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let at=Yt.getPrimaries(Yt.workingColorSpace),Ht=b.colorSpace===gi?null:Yt.getPrimaries(b.colorSpace),At=b.colorSpace===gi||at===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=y(b.image,!1,s.maxTextureSize);Q=Pt(b,Q);let ht=r.convert(b.format,b.colorSpace),St=r.convert(b.type),P=M(b.internalFormat,ht,St,b.normalized,b.colorSpace,b.isVideoTexture);kt(st,b);let K,rt=b.mipmaps,lt=b.isVideoTexture!==!0,gt=dt.__version===void 0||et===!0,xt=ut.dataReady,Lt=_(b,Q);if(b.isDepthTexture)P=g(b.format===ei,b.type),gt&&(lt?e.texStorage2D(i.TEXTURE_2D,1,P,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,P,Q.width,Q.height,0,ht,St,null));else if(b.isDataTexture)if(rt.length>0){lt&&gt&&e.texStorage2D(i.TEXTURE_2D,Lt,P,rt[0].width,rt[0].height);for(let at=0,Ht=rt.length;at<Ht;at++)K=rt[at],lt?xt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,ht,St,K.data):e.texImage2D(i.TEXTURE_2D,at,P,K.width,K.height,0,ht,St,K.data);b.generateMipmaps=!1}else lt?(gt&&e.texStorage2D(i.TEXTURE_2D,Lt,P,Q.width,Q.height),xt&&pe(b,Q,ht,St)):e.texImage2D(i.TEXTURE_2D,0,P,Q.width,Q.height,0,ht,St,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){lt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,P,rt[0].width,rt[0].height,Q.depth);for(let at=0,Ht=rt.length;at<Ht;at++)if(K=rt[at],b.format!==xn)if(ht!==null)if(lt){if(xt)if(b.layerUpdates.size>0){let At=Vc(K.width,K.height,b.format,b.type);for(let _t of b.layerUpdates){let Gt=K.data.subarray(_t*At/K.data.BYTES_PER_ELEMENT,(_t+1)*At/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,_t,K.width,K.height,1,ht,Gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,Q.depth,ht,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,P,K.width,K.height,Q.depth,0,K.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,Q.depth,ht,St,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,P,K.width,K.height,Q.depth,0,ht,St,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{lt&&gt&&e.texStorage2D(i.TEXTURE_2D,Lt,P,rt[0].width,rt[0].height);for(let at=0,Ht=rt.length;at<Ht;at++)K=rt[at],b.format!==xn?ht!==null?lt?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,ht,K.data):e.compressedTexImage2D(i.TEXTURE_2D,at,P,K.width,K.height,0,K.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?xt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,ht,St,K.data):e.texImage2D(i.TEXTURE_2D,at,P,K.width,K.height,0,ht,St,K.data)}else if(b.isDataArrayTexture)if(lt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,P,Q.width,Q.height,Q.depth),xt)if(b.layerUpdates.size>0){let at=Vc(Q.width,Q.height,b.format,b.type);for(let Ht of b.layerUpdates){let At=Q.data.subarray(Ht*at/Q.data.BYTES_PER_ELEMENT,(Ht+1)*at/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,Q.width,Q.height,1,ht,St,At)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ht,St,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,Q.width,Q.height,Q.depth,0,ht,St,Q.data);else if(b.isData3DTexture)lt?(gt&&e.texStorage3D(i.TEXTURE_3D,Lt,P,Q.width,Q.height,Q.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ht,St,Q.data)):e.texImage3D(i.TEXTURE_3D,0,P,Q.width,Q.height,Q.depth,0,ht,St,Q.data);else if(b.isFramebufferTexture){if(gt)if(lt)e.texStorage2D(i.TEXTURE_2D,Lt,P,Q.width,Q.height);else{let at=Q.width,Ht=Q.height;for(let At=0;At<Lt;At++)e.texImage2D(i.TEXTURE_2D,At,P,at,Ht,0,ht,St,null),at>>=1,Ht>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==at){at.appendChild(Q),p.add(b),at.onpaint=Gt=>{let Te=Gt.changedElements;for(let Fn of p)Te.includes(Fn.image)&&(Fn.needsUpdate=!0)},at.requestPaint();return}let Ht;try{Ht=at.getElementImageDefaultSize(Q)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;at.requestPaint();return}let At=Math.ceil(Ht.width),_t=Math.ceil(Ht.height);if(At===0||_t===0)return;(gt||R.__width!==At||R.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=At,R.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:At,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(lt&&gt){let at=Bt(rt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,P,at.width,at.height)}for(let at=0,Ht=rt.length;at<Ht;at++)K=rt[at],lt?xt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ht,St,K):e.texImage2D(i.TEXTURE_2D,at,P,ht,St,K);b.generateMipmaps=!1}else if(lt){if(gt){let at=Bt(Q);e.texStorage2D(i.TEXTURE_2D,Lt,P,at.width,at.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,St,Q)}else e.texImage2D(i.TEXTURE_2D,0,P,ht,St,Q);A(b)&&b.mipmapsAutoUpdate===!0&&S(st),dt.__version=ut.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function on(R,b,W){if(b.image.length!==6)return;let st=Kt(R,b),et=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let ut=n.get(et);if(et.version!==ut.__version||st===!0){e.activeTexture(i.TEXTURE0+W);let dt=Yt.getPrimaries(Yt.workingColorSpace),j=b.colorSpace===gi?null:Yt.getPrimaries(b.colorSpace),Q=b.colorSpace===gi||dt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ht=b.isCompressedTexture||b.image[0].isCompressedTexture,St=b.image[0]&&b.image[0].isDataTexture,P=[];for(let _t=0;_t<6;_t++)!ht&&!St?P[_t]=y(b.image[_t],!0,s.maxCubemapSize):P[_t]=St?b.image[_t].image:b.image[_t],P[_t]=Pt(b,P[_t]);let K=P[0],rt=r.convert(b.format,b.colorSpace),lt=r.convert(b.type),gt=M(b.internalFormat,rt,lt,b.normalized,b.colorSpace),xt=b.isVideoTexture!==!0,Lt=ut.__version===void 0||st===!0,at=et.dataReady,Ht=_(b,K);kt(i.TEXTURE_CUBE_MAP,b);let At;if(b.isDepthTexture){if(gt=g(b.format===ei,b.type),Lt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,K.width,K.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,K.width,K.height,0,rt,lt,null)}else if(ht){xt&&Lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,gt,K.width,K.height);for(let _t=0;_t<6;_t++){At=P[_t].mipmaps;for(let Gt=0;Gt<At.length;Gt++){let Te=At[Gt];b.format!==xn?rt!==null?xt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt,0,0,Te.width,Te.height,rt,Te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt,gt,Te.width,Te.height,0,Te.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt,0,0,Te.width,Te.height,rt,lt,Te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt,gt,Te.width,Te.height,0,rt,lt,Te.data)}}}else{if(At=b.mipmaps,xt&&Lt){At.length>0&&Ht++;let _t=Bt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,gt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(St){xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,P[_t].width,P[_t].height,rt,lt,P[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,P[_t].width,P[_t].height,0,rt,lt,P[_t].data);for(let Gt=0;Gt<At.length;Gt++){let Fn=At[Gt].image[_t].image;xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt+1,0,0,Fn.width,Fn.height,rt,lt,Fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt+1,gt,Fn.width,Fn.height,0,rt,lt,Fn.data)}}else{xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,rt,lt,P[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,rt,lt,P[_t]);for(let Gt=0;Gt<At.length;Gt++){let Te=At[Gt];xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt+1,0,0,rt,lt,Te.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Gt+1,gt,rt,lt,Te.image[_t])}}}A(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ut.__version=et.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ve(R,b,W,st,et,ut){let dt=r.convert(W.format,W.colorSpace),j=r.convert(W.type),Q=M(W.internalFormat,dt,j,W.normalized,W.colorSpace),ht=n.get(b),St=n.get(W);if(St.__renderTarget=b,!ht.__hasExternalTextures){let P=Math.max(1,b.width>>ut),K=Math.max(1,b.height>>ut);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ut,Q,P,K,b.depth,0,dt,j,null):e.texImage2D(et,ut,Q,P,K,0,dt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,et,St.__webglTexture,0,_e(b)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,et,St.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nn(R,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let st=b.depthTexture,et=st&&st.isDepthTexture?st.type:null,ut=g(b.stencilBuffer,et),dt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(b),ut,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(b),ut,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ut,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,R)}else{let st=b.textures;for(let et=0;et<st.length;et++){let ut=st[et],dt=r.convert(ut.format,ut.colorSpace),j=r.convert(ut.type),Q=M(ut.internalFormat,dt,j,ut.normalized,ut.colorSpace);ft(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(b),Q,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(R,b,W){let st=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(b.depthTexture);et.__renderTarget=b;let ut=st?b.depthTexture.image[0]:b.depthTexture.image;(!et.__webglTexture||ut.width!==b.width||ut.height!==b.height)&&(ut.width=b.width,ut.height=b.height,b.depthTexture.needsUpdate=!0),st?it(b.depthTexture,0):X(b.depthTexture,0);let dt=et.__webglTexture,j=_e(b),Q=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ht=b.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===$n)ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Q,dt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Q,dt,0);else if(b.depthTexture.format===ei)ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Q,dt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Q,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fn(R){let b=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let st=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=st}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)Ve(b.__webglFramebuffer[st],R,st);else R.texture.mipmaps.length>0?Ve(b.__webglFramebuffer[0],R,0):Ve(b.__webglFramebuffer,R,0);else if(W){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=i.createRenderbuffer(),Nn(b.__webglDepthbuffer[st],R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ut)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Nn(b.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Sn(R,b,W){let st=n.get(R);b!==void 0&&ve(st.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&fn(R)}function bn(R){let b=R.texture,W=n.get(R),st=n.get(b);R.addEventListener("dispose",N),C(R);let et=R.textures,ut=R.isWebGLCubeRenderTarget===!0,dt=et.length>1;if(dt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=b.version,a.memory.textures++),ut){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let Q=0;Q<b.mipmaps.length;Q++)W.__webglFramebuffer[j][Q]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(dt)for(let j=0,Q=et.length;j<Q;j++){let ht=n.get(et[j]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ft(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let Q=et[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let ht=r.convert(Q.format,Q.colorSpace),St=r.convert(Q.type),P=M(Q.internalFormat,ht,St,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=_e(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Nn(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),kt(i.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)ve(W.__webglFramebuffer[j][Q],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else ve(W.__webglFramebuffer[j],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let j=0,Q=et.length;j<Q;j++){let ht=et[j],St=n.get(ht),P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,St.__webglTexture),kt(P,ht),ve(W.__webglFramebuffer,R,ht,i.COLOR_ATTACHMENT0+j,P,0),A(ht)&&S(P)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,st.__webglTexture),kt(j,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)ve(W.__webglFramebuffer[Q],R,b,i.COLOR_ATTACHMENT0,j,Q);else ve(W.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,j,0);A(b)?S(j):b.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&fn(R)}function H(R){let b=R.textures;for(let W=0,st=b.length;W<st;W++){let et=b[W];if(A(et)&&et.mipmapsAutoUpdate===!0){let ut=E(R),dt=n.get(et).__webglTexture;e.bindTexture(ut,dt),S(ut),e.unbindTexture()}}}let wn=[];function xe(R){if(R.samples>0){if(ft(R)===!1){let b=R.textures,W=R.width,st=R.height,et=i.COLOR_BUFFER_BIT,ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(R),j=b.length>1;if(j)for(let ht=0;ht<b.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<b.length;ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let St=n.get(b[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,W,st,0,0,W,st,et,i.NEAREST),l===!0&&(wn.length=0,wn.push(i.COLOR_ATTACHMENT0+ht),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&wn.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ht=0;ht<b.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let St=n.get(b[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function _e(R){return Math.min(s.maxSamples,R.samples)}function ft(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pe(R){let b=a.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Pt(R,b){let W=R.colorSpace,st=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Zn&&W!==gi&&(Yt.getTransfer(W)===se?(st!==xn||et!==an)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",W)),b}function Bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=vt,this.resetTextureUnits=V,this.getTextureUnits=J,this.setTextureUnits=tt,this.setTexture2D=X,this.setTexture2DArray=nt,this.setTexture3D=ot,this.setTextureCube=it,this.rebindTextures=Sn,this.setupRenderTarget=bn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=fn,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ft,this.dispose=D}function Iv(i,t){function e(n,s=gi){let r,a=Yt.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Cc)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===_o)return i.INT;if(n===ln)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Lc)return i.ALPHA;if(n===Dc)return i.RGB;if(n===xn)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===So)return i.RED;if(n===bo)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===wo)return i.RG_INTEGER;if(n===Eo)return i.RGBA_INTEGER;if(n===Nr||n===Fr||n===Ur||n===Or)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ao||n===To||n===Ro||n===Co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===Po||n===Lo||n===Do||n===No||n===Br||n===Fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===Po)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Do)return r.COMPRESSED_R11_EAC;if(n===No)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Br)return r.COMPRESSED_RG11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uo||n===Oo||n===Bo||n===ko||n===zo||n===Ho||n===Vo||n===Go||n===Wo||n===qo||n===Xo||n===Yo||n===$o||n===Zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ho)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Go)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$o)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Ko||n===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jo)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qo||n===tl||n===kr||n===el)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ye({vertexShader:Pv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,d=null,m=null,v=null,x=typeof XRWebGLBinding<"u",h=new jc,f={},y=e.getContextAttributes(),A=null,S=null,E=[],M=[],g=new zt,_=null,C=null,T=new Je;T.viewport=new ne;let L=new Je;L.viewport=new ne;let N=[T,L],I=new vo,k=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let X=E[O];return X===void 0&&(X=new Bs,E[O]=X),X.getTargetRaySpace()},this.getControllerGrip=function(O){let X=E[O];return X===void 0&&(X=new Bs,E[O]=X),X.getGripSpace()},this.getHand=function(O){let X=E[O];return X===void 0&&(X=new Bs,E[O]=X),X.getHandSpace()};function B(O){let X=M.indexOf(O.inputSource);if(X===-1)return;let nt=E[X];nt!==void 0&&(nt.update(O.inputSource,O.frame,c||a),nt.dispatchEvent({type:O.type,data:O.inputSource}))}function F(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",G);for(let O=0;O<E.length;O++){let X=M[O];X!==null&&(M[O]=null,E[O].disconnect(X))}k=null,D=null,h.reset();for(let O in f)delete f[O];if(t.setRenderTarget(A),m=null,d=null,p=null,s=null,S=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(g.width,g.height,!1),C!==null){let O=C.camera;O.fov=C.fov,O.zoom=C.zoom,O.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",F),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,ot=null,it=null;y.depth&&(it=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=y.stencil?ei:$n,ot=y.stencil?ls:ln);let Ct={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Ae(d.textureWidth,d.textureHeight,{format:xn,type:an,depthTexture:new Pn(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let nt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Ae(m.framebufferWidth,m.framebufferHeight,{format:xn,type:an,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function G(O){for(let X=0;X<O.removed.length;X++){let nt=O.removed[X],ot=M.indexOf(nt);ot>=0&&(M[ot]=null,E[ot].disconnect(nt))}for(let X=0;X<O.added.length;X++){let nt=O.added[X],ot=M.indexOf(nt);if(ot===-1){for(let Ct=0;Ct<E.length;Ct++)if(Ct>=M.length){M.push(nt),ot=Ct;break}else if(M[Ct]===null){M[Ct]=nt,ot=Ct;break}if(ot===-1)break}let it=E[ot];it&&it.connect(nt)}}function z(O,X){X===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(X.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let X=O.near,nt=O.far;h.texture!==null&&(h.depthNear>0&&(X=h.depthNear),h.depthFar>0&&(nt=h.depthFar)),I.near=L.near=T.near=X,I.far=L.far=T.far=nt,(k!==I.near||D!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,D=I.far),I.layers.mask=O.layers.mask|6,T.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let ot=O.parent,it=I.cameras;z(I,ot);for(let Ct=0;Ct<it.length;Ct++)z(it[Ct],ot);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&O.isPerspectiveCamera&&(C={camera:O,fov:O.fov,zoom:O.zoom}),V(O,I,ot)};function V(O,X,nt){nt===null?O.matrix.copy(X.matrixWorld):(O.matrix.copy(nt.matrixWorld),O.matrix.invert(),O.matrix.multiply(X.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(X.projectionMatrix),O.projectionMatrixInverse.copy(X.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ja*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=O)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(I)},this.getCameraTexture=function(O){return f[O]};let J=null;function tt(O,X){if(u=X.getViewerPose(c||a),v=X,u!==null){let nt=u.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let ot=!1;nt.length!==I.cameras.length&&(I.cameras.length=0,ot=!0);for(let Tt=0;Tt<nt.length;Tt++){let kt=nt[Tt],Kt=null;if(m!==null)Kt=m.getViewport(kt);else{let pe=p.getViewSubImage(d,kt);Kt=pe.viewport,Tt===0&&(t.setRenderTargetTextures(S,pe.colorTexture,pe.depthStencilTexture),t.setRenderTarget(S))}let Ut=N[Tt];Ut===void 0&&(Ut=new Je,Ut.layers.enable(Tt),Ut.viewport=new ne,N[Tt]=Ut),Ut.matrix.fromArray(kt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(kt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Tt===0&&(I.matrix.copy(Ut.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ot===!0&&I.cameras.push(Ut)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let Tt=p.getDepthInformation(nt[0]);Tt&&Tt.isValid&&Tt.texture&&h.init(Tt,s.renderState)}if(it&&it.includes("camera-access")&&x){t.state.unbindTexture(),p=n.getBinding();for(let Tt=0;Tt<nt.length;Tt++){let kt=nt[Tt].camera;if(kt){let Kt=f[kt];Kt||(Kt=new Ar,f[kt]=Kt);let Ut=p.getCameraImage(kt);Kt.sourceTexture=Ut}}}}for(let nt=0;nt<E.length;nt++){let ot=M[nt],it=E[nt];ot!==null&&it!==void 0&&it.update(ot,X,c||a)}J&&J(O,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),v=null}let vt=new Cf;vt.setAnimationLoop(tt),this.setAnimationLoop=function(O){J=O},this.dispose=function(){}}},Dv=new ae,kf=new Ot;kf.set(-1,0,0,0,1,0,0,0,1);function Nv(i,t){function e(h,f){h.matrixAutoUpdate===!0&&h.updateMatrix(),f.value.copy(h.matrix)}function n(h,f){f.color.getRGB(h.fogColor.value,kc(i)),f.isFog?(h.fogNear.value=f.near,h.fogFar.value=f.far):f.isFogExp2&&(h.fogDensity.value=f.density)}function s(h,f,y,A,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(h,f):f.isMeshLambertMaterial?(r(h,f),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(h,f),p(h,f)):f.isMeshPhongMaterial?(r(h,f),u(h,f),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(h,f),d(h,f),f.isMeshPhysicalMaterial&&m(h,f,S)):f.isMeshMatcapMaterial?(r(h,f),v(h,f)):f.isMeshDepthMaterial?r(h,f):f.isMeshDistanceMaterial?(r(h,f),x(h,f)):f.isMeshNormalMaterial?r(h,f):f.isLineBasicMaterial?(a(h,f),f.isLineDashedMaterial&&o(h,f)):f.isPointsMaterial?l(h,f,y,A):f.isSpriteMaterial?c(h,f):f.isShadowMaterial?(h.color.value.copy(f.color),h.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(h,f){h.opacity.value=f.opacity,f.color&&h.diffuse.value.copy(f.color),f.emissive&&h.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(h.map.value=f.map,e(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,e(f.alphaMap,h.alphaMapTransform)),f.bumpMap&&(h.bumpMap.value=f.bumpMap,e(f.bumpMap,h.bumpMapTransform),h.bumpScale.value=f.bumpScale,f.side===De&&(h.bumpScale.value*=-1)),f.normalMap&&(h.normalMap.value=f.normalMap,e(f.normalMap,h.normalMapTransform),h.normalScale.value.copy(f.normalScale),f.side===De&&h.normalScale.value.negate()),f.displacementMap&&(h.displacementMap.value=f.displacementMap,e(f.displacementMap,h.displacementMapTransform),h.displacementScale.value=f.displacementScale,h.displacementBias.value=f.displacementBias),f.emissiveMap&&(h.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,h.emissiveMapTransform)),f.specularMap&&(h.specularMap.value=f.specularMap,e(f.specularMap,h.specularMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest);let y=t.get(f),A=y.envMap,S=y.envMapRotation;A&&(h.envMap.value=A,h.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(kf),h.reflectivity.value=f.reflectivity,h.ior.value=f.ior,h.refractionRatio.value=f.refractionRatio),f.lightMap&&(h.lightMap.value=f.lightMap,h.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,h.lightMapTransform)),f.aoMap&&(h.aoMap.value=f.aoMap,h.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,h.aoMapTransform))}function a(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,f.map&&(h.map.value=f.map,e(f.map,h.mapTransform))}function o(h,f){h.dashSize.value=f.dashSize,h.totalSize.value=f.dashSize+f.gapSize,h.scale.value=f.scale}function l(h,f,y,A){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.size.value=f.size*y,h.scale.value=A*.5,f.map&&(h.map.value=f.map,e(f.map,h.uvTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,e(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function c(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.rotation.value=f.rotation,f.map&&(h.map.value=f.map,e(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,e(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function u(h,f){h.specular.value.copy(f.specular),h.shininess.value=Math.max(f.shininess,1e-4)}function p(h,f){f.gradientMap&&(h.gradientMap.value=f.gradientMap)}function d(h,f){h.metalness.value=f.metalness,f.metalnessMap&&(h.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,h.metalnessMapTransform)),h.roughness.value=f.roughness,f.roughnessMap&&(h.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,h.roughnessMapTransform)),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)}function m(h,f,y){h.ior.value=f.ior,f.diffuseRoughness>0&&(h.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),f.sheen>0&&(h.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),h.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(h.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,h.sheenColorMapTransform)),f.sheenRoughnessMap&&(h.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,h.sheenRoughnessMapTransform))),f.clearcoat>0&&(h.clearcoat.value=f.clearcoat,h.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(h.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,h.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(h.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===De&&h.clearcoatNormalScale.value.negate())),f.dispersion>0&&(h.dispersion.value=f.dispersion),f.retroreflectivity>0&&(h.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(h.iridescence.value=f.iridescence,h.iridescenceIOR.value=f.iridescenceIOR,h.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(h.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,h.iridescenceMapTransform)),f.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),f.transmission>0&&(h.transmission.value=f.transmission,h.transmissionSamplerMap.value=y.texture,h.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(h.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,h.transmissionMapTransform)),h.thickness.value=f.thickness,f.thicknessMap&&(h.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=f.attenuationDistance,h.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(h.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(h.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=f.specularIntensity,h.specularColor.value.copy(f.specularColor),f.specularColorMap&&(h.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,h.specularColorMapTransform)),f.specularIntensityMap&&(h.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,h.specularIntensityMapTransform))}function v(h,f){f.matcap&&(h.matcap.value=f.matcap)}function x(h,f){let y=t.get(f).light;h.referencePosition.value.setFromMatrixPosition(y.matrixWorld),h.nearDistance.value=y.shadow.camera.near,h.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fv(i,t,e,n){let s={},r={};function a(y,A){let S=A.program;n.uniformBlockBinding(y,S,s[y.id])}function o(y,A){let S=s[y.id];S===void 0&&(v(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",h));let E=A.program;n.updateUBOMapping(y,E);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let A=i.createBuffer(),S=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],S=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let M=0,g=S.length;M<g;M++){let _=S[M];if(Array.isArray(_))for(let C=0,T=_.length;C<T;C++)u(_[C],M,C,E);else u(_,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,A,S,E){if(d(y,A,S,E)===!0){let M=y.__offset,g=y.value;if(Array.isArray(g)){let _=0;for(let C=0;C<g.length;C++){let T=g[C],L=x(T,!0);p(T,y.__data,_),_+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function p(y,A,S){typeof y=="number"||typeof y=="boolean"?A[S]=y:y.isMatrix3?(A[S]=y.elements[0],A[S+1]=y.elements[1],A[S+2]=y.elements[2],A[S+3]=0,A[S+4]=y.elements[3],A[S+5]=y.elements[4],A[S+6]=y.elements[5],A[S+7]=0,A[S+8]=y.elements[6],A[S+9]=y.elements[7],A[S+10]=y.elements[8],A[S+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-S),S):y.toArray(A,S)}function d(y,A,S,E){let M=y.value,g=A+"_"+S;if(Array.isArray(M)){E[g]===void 0&&(E[g]=[]);let _=E[g],C=!1;for(let T=0;T<M.length;T++)m(M[T],_,T)===!0&&(C=!0);return C}return m(M,E,g)}function m(y,A,S){if(A[S]===void 0)return typeof y=="number"||typeof y=="boolean"?A[S]=y:ArrayBuffer.isView(y)?A[S]=y.slice():A[S]=y.clone(),!0;{let E=A[S];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return A[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function v(y){let A=y.uniforms,S=0,E=16;for(let g=0,_=A.length;g<_;g++){let C=Array.isArray(A[g])?A[g]:[A[g]];for(let T=0,L=C.length;T<L;T++){let N=C[T],I=Array.isArray(N.value)?N.value:[N.value],k=Array.isArray(A[g])||Array.isArray(N.value),D=S;for(let F=0,G=I.length;F<G;F++){let z=I[F],V=x(z,k),J=S%E,tt=J%V.boundary,vt=J+tt;S+=tt,vt!==0&&E-vt<V.storage&&(S+=E-vt),F===0&&(D=S),S+=V.storage}let B=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new B((S-D)/Float32Array.BYTES_PER_ELEMENT),N.__offset=D}}let M=S%E;return M>0&&(S+=E-M),y.__size=S,y.__cache={},this}function x(y,A){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function h(y){let A=y.target;A.removeEventListener("dispose",h),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:f}}var Uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function Ov(){return ni===null&&(ni=new di(Uv,16,16,ki,vn),ni.name="DFG_LUT",ni.minFilter=ue,ni.magFilter=ue,ni.wrapS=An,ni.wrapT=An,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var ll=class{constructor(t={}){let{canvas:e=Qh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:m=an}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let x=m,h=new Set([Eo,wo,bo]),f=new Set([an,ln,Xs,ls,yo,Mo]),y=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,g=[],_=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,L=!1,N=null,I=null,k=null,D=null;this._outputColorSpace=nn;let B=0,F=0,G=null,z=-1,V=null,J=new ne,tt=new ne,vt=null,O=new Qt(0),X=0,nt=e.width,ot=e.height,it=1,Ct=null,re=null,Tt=new ne(0,0,nt,ot),kt=new ne(0,0,nt,ot),Kt=!1,Ut=new rs,pe=new no,oe=!1,on=!1,ve=new ae,Nn=new Y,Ve=new ne,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Sn=!1;function bn(){return G===null?it:1}let H=n;function wn(w,U){return e.getContext(w,U)}let xe,_e,ft,Pe,Pt,Bt,R,b,W,st,et,ut,dt,j,Q,ht,St,P,K,rt,lt,gt,xt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",_t,!1),H===null){let U="webgl2";if(H=wn(U,w),H===null)throw wn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(w){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Dt("WebGLRenderer: "+w.message),w}function Lt(){xe=new $g(H),xe.init(),lt=new Iv(H,xe),_e=new Og(H,xe,t,lt),ft=new Rv(H,xe),_e.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),I=H.createFramebuffer(),k=H.createFramebuffer(),D=H.createFramebuffer(),Pe=new Kg(H),Pt=new pv,Bt=new Cv(H,xe,ft,Pt,_e,lt,Pe),R=new Yg(T),b=new Jp(H),gt=new Fg(H,b),W=new Zg(H,b,Pe,gt),st=new Qg(H,W,b,gt,Pe),P=new jg(H,_e,Bt),Q=new Bg(Pt),et=new dv(T,R,xe,_e,gt,Q),ut=new Nv(T,Pt),dt=new gv,j=new Sv(xe),St=new Ng(T,R,ft,st,v,l),ht=new Tv(T,st,_e),xt=new Fv(H,Pe,_e,ft),K=new Ug(H,xe,Pe),rt=new Jg(H,xe,Pe),Pe.programs=et.programs,T.capabilities=_e,T.extensions=xe,T.properties=Pt,T.renderLists=dt,T.shadowMap=ht,T.state=ft,T.info=Pe}x!==an&&(C=new e1(x,e.width,e.height,o,s,r));let at=new Qc(T,H);this.xr=at,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=xe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=xe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(w){w===void 0||w===it||(it=w,this.setSize(nt,ot,!1))},this.getSize=function(w){return w.set(nt,ot)},this.setSize=function(w,U,Z=!0){if(at.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=w,ot=U,e.width=Math.floor(w*it),e.height=Math.floor(U*it),Z===!0&&(e.style.width=w+"px",e.style.height=U+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(nt*it,ot*it).floor()},this.setDrawingBufferSize=function(w,U,Z){nt=w,ot=U,it=Z,e.width=Math.floor(w*Z),e.height=Math.floor(U*Z),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(x===an){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(J)},this.getViewport=function(w){return w.copy(Tt)},this.setViewport=function(w,U,Z,q){w.isVector4?Tt.set(w.x,w.y,w.z,w.w):Tt.set(w,U,Z,q),ft.viewport(J.copy(Tt).multiplyScalar(bn()).round())},this.getScissor=function(w){return w.copy(kt)},this.setScissor=function(w,U,Z,q){w.isVector4?kt.set(w.x,w.y,w.z,w.w):kt.set(w,U,Z,q),ft.scissor(tt.copy(kt).multiplyScalar(bn()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(w){ft.setScissorTest(Kt=w)},this.setOpaqueSort=function(w){Ct=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,Z=!0){let q=0;if(w){let $=!1;if(G!==null){let pt=G.texture.format;$=h.has(pt)}if($){let pt=G.texture.type,bt=f.has(pt),mt=St.getClearColor(),Mt=St.getClearAlpha(),It=mt.r,Nt=mt.g,Xt=mt.b;bt?(y[0]=It,y[1]=Nt,y[2]=Xt,y[3]=Mt,H.clearBufferuiv(H.COLOR,0,y)):(A[0]=It,A[1]=Nt,A[2]=Xt,A[3]=Mt,H.clearBufferiv(H.COLOR,0,A))}else q|=H.COLOR_BUFFER_BIT}U&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),C!==null&&C.dispose(),St.dispose(),dt.dispose(),j.dispose(),Bt.dispose(),Pt.dispose(),R.dispose(),st.dispose(),W.dispose(),gt.dispose(),xt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",zu),at.removeEventListener("sessionend",Hu),Zi.stop()};function Ht(w){w.preventDefault(),Oc("WebGLRenderer: Context Lost."),L=!0}function At(){Oc("WebGLRenderer: Context Restored."),L=!1;let w=Pe.autoReset,U=ht.enabled,Z=ht.autoUpdate,q=ht.needsUpdate,$=ht.type;Lt(),Pe.autoReset=w,ht.enabled=U,ht.autoUpdate=Z,ht.needsUpdate=q,ht.type=$}function _t(w){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Gt(w){let U=w.target;U.removeEventListener("dispose",Gt),Te(U)}function Te(w){Fn(w),Pt.remove(w)}function Fn(w){let U=Pt.get(w).programs;U!==void 0&&(U.forEach(function(Z){et.releaseProgram(Z)}),(w.isShaderMaterial||w.isNodeMaterial)&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,Z,q,$,pt){U===null&&(U=fn);let bt=$.isMesh&&$.matrixWorld.determinantAffine()<0,mt=np(w,U,Z,q,$);ft.setMaterial(q,bt);let Mt=Z.index,It=1;if(q.wireframe===!0){if(Mt=W.getWireframeAttribute(Z),Mt===void 0)return;It=2}let Nt=Z.drawRange,Xt=Z.attributes.position,Et=Nt.start*It,qt=(Nt.start+Nt.count)*It;pt!==null&&(Et=Math.max(Et,pt.start*It),qt=Math.min(qt,(pt.start+pt.count)*It)),Mt!==null?(Et=Math.max(Et,0),qt=Math.min(qt,Mt.count)):Xt!=null&&(Et=Math.max(Et,0),qt=Math.min(qt,Xt.count));let Se=qt-Et;if(Se<0||Se===1/0)return;gt.setup($,q,mt,Z,Mt);let fe,ce=K;if(Mt!==null&&(fe=b.get(Mt),ce=rt,ce.setIndex(fe)),$.isMesh)q.wireframe===!0?(ft.setLineWidth(q.wireframeLinewidth*bn()),ce.setMode(H.LINES)):ce.setMode(H.TRIANGLES);else if($.isLine){let Xe=q.linewidth;Xe===void 0&&(Xe=1),ft.setLineWidth(Xe*bn()),$.isLineSegments?ce.setMode(H.LINES):$.isLineLoop?ce.setMode(H.LINE_LOOP):ce.setMode(H.LINE_STRIP)}else $.isPoints?ce.setMode(H.POINTS):$.isSprite&&ce.setMode(H.TRIANGLES);if($.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))ce.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Xe=$._multiDrawStarts,wt=$._multiDrawCounts,en=$._multiDrawCount,ee=Mt?b.get(Mt).bytesPerElement:1,Ji=Pt.get(q).currentProgram.getUniforms();for(let Ye=0;Ye<en;Ye++)Ji.setValue(H,"_gl_DrawID",Ye),ce.render(Xe[Ye]/ee,wt[Ye])}else if($.isInstancedMesh)ce.renderInstances(Et,Se,$.count);else if(Z.isInstancedBufferGeometry){let Xe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,wt=Math.min(Z.instanceCount,Xe);ce.renderInstances(Et,Se,wt)}else ce.render(Et,Se)};function ku(w,U,Z,q){N!==null&&w.isNodeMaterial&&N.setObject(q,w),oe===!0&&Q.setState(w,Z,!1),w.transparent===!0&&w.side===Ke&&w.forceSinglePass===!1?(w.side=De,w.needsUpdate=!0,rr(w,U,q),w.side=ti,w.needsUpdate=!0,rr(w,U,q),w.side=Ke):rr(w,U,q)}this.compile=function(w,U,Z=null){Z===null&&(Z=w),N!==null&&N.renderStart(w,U,Z),M=j.get(Z),M.init(U),_.push(M),Z.traverseVisible(function($){$.isLight&&$.layers.test(U.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),w!==Z&&w.traverseVisible(function($){$.isLight&&$.layers.test(U.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),on=this.localClippingEnabled,oe=Q.init(this.clippingPlanes,on),oe===!0&&Q.setGlobalState(this.clippingPlanes,U),N!==null&&ht.render(M.state.shadowsArray,Z,U);let q=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let pt=$.material;if(pt)if(Array.isArray(pt))for(let bt=0;bt<pt.length;bt++){let mt=pt[bt];ku(mt,Z,U,$),q.add(mt)}else ku(pt,Z,U,$),q.add(pt)}),M=_.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(w,U,Z=null){let q=this.compile(w,U,Z);return new Promise($=>{function pt(){if(q.forEach(function(bt){let Mt=Pt.get(bt).currentProgram;(Mt===void 0||Mt.isReady())&&q.delete(bt)}),q.size===0){$(w);return}setTimeout(pt,10)}xe.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Bl=null;function tp(w){Bl&&Bl(w)}function zu(){Zi.stop()}function Hu(){Zi.start()}let Zi=new Cf;Zi.setAnimationLoop(tp),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(w){Bl=w,at.setAnimationLoop(w),w===null?Zi.stop():Zi.start()},at.addEventListener("sessionstart",zu),at.addEventListener("sessionend",Hu),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(w,U);let Z=at.enabled===!0&&at.isPresenting===!0,q=C!==null&&(G===null||Z)&&C.begin(T,G);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(U),U=at.getCamera()),w.isScene===!0&&w.onBeforeRender(T,w,U,G),M=j.get(w,_.length),M.init(U),M.state.textureUnits=Bt.getTextureUnits(),_.push(M),ve.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?pe.setFromArrayCamera(U):Ut.setFromProjectionMatrix(ve,Tn,U.reversedDepth),on=this.localClippingEnabled,oe=Q.init(this.clippingPlanes,on),E=dt.get(w,g.length),E.init(),g.push(E),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let bt=T.xr.getDepthSensingMesh();bt!==null&&kl(bt,U,-1/0,T.sortObjects)}kl(w,U,0,T.sortObjects),E.finish(),N!==null&&N.updateLights(M.state.lightsArray),T.sortObjects===!0&&E.sort(Ct,re),Sn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Sn&&St.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),oe===!0&&Q.beginShadows();let $=M.state.shadowsArray;if(ht.render($,w,U),oe===!0&&Q.endShadows(),(q&&C.hasRenderPass())===!1){let bt=E.opaque,mt=E.transmissive;if(M.setupLights(),U.isArrayCamera){let Mt=U.cameras;if(mt.length>0)for(let It=0,Nt=Mt.length;It<Nt;It++){let Xt=Mt[It];Gu(bt,mt,w,Xt)}Sn&&St.render(w);for(let It=0,Nt=Mt.length;It<Nt;It++){let Xt=Mt[It];Vu(E,w,Xt,Xt.viewport)}}else mt.length>0&&Gu(bt,mt,w,U),Sn&&St.render(w),Vu(E,w,U)}G!==null&&F===0&&(Bt.updateMultisampleRenderTarget(G),Bt.updateRenderTargetMipmap(G)),q&&C.end(T),w.isScene===!0&&w.onAfterRender(T,w,U),gt.resetDefaultState(),z=-1,V=null,_.pop(),_.length>0?(M=_[_.length-1],Bt.setTextureUnits(M.state.textureUnits),oe===!0&&Q.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,N!==null&&N.renderEnd()};function kl(w,U,Z,q){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let bt=U.isArrayCamera?pe:Ut;if(!w.frustumCulled||w.intersectsFrustum(bt)){q&&Ve.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ve);let mt=st.update(w),Mt=w.material;Mt.visible&&E.push(w,mt,Mt,Z,Ve.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let bt=U.isArrayCamera?pe:Ut;if(!w.frustumCulled||w.intersectsFrustum(bt)){let mt=st.update(w),Mt=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ve.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ve.copy(mt.boundingSphere.center)),Ve.applyMatrix4(w.matrixWorld).applyMatrix4(ve)),Array.isArray(Mt)){let It=mt.groups;for(let Nt=0,Xt=It.length;Nt<Xt;Nt++){let Et=It[Nt],qt=Mt[Et.materialIndex];qt&&qt.visible&&E.push(w,mt,qt,Z,Ve.z,Et,U)}}else Mt.visible&&E.push(w,mt,Mt,Z,Ve.z,null,U)}}}let pt=w.children;for(let bt=0,mt=pt.length;bt<mt;bt++)kl(pt[bt],U,Z,q)}function Vu(w,U,Z,q){let{opaque:$,transmissive:pt,transparent:bt}=w;M.setupLightsView(Z),oe===!0&&Q.setGlobalState(T.clippingPlanes,Z),q&&ft.viewport(J.copy(q)),$.length>0&&da($,U,Z),pt.length>0&&da(pt,U,Z),bt.length>0&&da(bt,U,Z),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Gu(w,U,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let Et=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new Ae(1,1,{generateMipmaps:!0,type:Et?vn:an,minFilter:He,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let pt=M.state.transmissionRenderTarget[q.id],bt=q.viewport||J;pt.setSize(bt.z*T.transmissionResolutionScale,bt.w*T.transmissionResolutionScale);let mt=T.getRenderTarget(),Mt=T.getActiveCubeFace(),It=T.getActiveMipmapLevel();T.setRenderTarget(pt),T.getClearColor(O),X=T.getClearAlpha(),X<1&&T.setClearColor(16777215,.5),T.clear(),Sn&&St.render(Z);let Nt=T.toneMapping;T.toneMapping=rn;let Xt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),oe===!0&&Q.setGlobalState(T.clippingPlanes,q),da(w,Z,q),Bt.updateMultisampleRenderTarget(pt),Bt.updateRenderTargetMipmap(pt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let qt=0,Se=U.length;qt<Se;qt++){let fe=U[qt],{object:ce,geometry:Xe,material:wt,group:en}=fe;if(wt.side===Ke&&ce.layers.test(q.layers)){let ee=wt.side;wt.side=De,wt.needsUpdate=!0,Wu(ce,Z,q,Xe,wt,en),wt.side=ee,wt.needsUpdate=!0,Et=!0}}Et===!0&&(Bt.updateMultisampleRenderTarget(pt),Bt.updateRenderTargetMipmap(pt))}T.setRenderTarget(mt,Mt,It),T.setClearColor(O,X),Xt!==void 0&&(q.viewport=Xt),T.toneMapping=Nt}function da(w,U,Z){let q=U.isScene===!0?U.overrideMaterial:null;for(let $=0,pt=w.length;$<pt;$++){let bt=w[$],{object:mt,geometry:Mt,group:It}=bt,Nt=bt.material;Nt.allowOverride===!0&&q!==null&&(Nt=q),mt.layers.test(Z.layers)&&Wu(mt,U,Z,Mt,Nt,It)}}function Wu(w,U,Z,q,$,pt){N!==null&&$.isNodeMaterial&&N.setObject(w,$),w.onBeforeRender(T,U,Z,q,$,pt),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(T,U,Z,q,w,pt),$.transparent===!0&&$.side===Ke&&$.forceSinglePass===!1?($.side=De,$.needsUpdate=!0,T.renderBufferDirect(Z,U,q,$,w,pt),$.side=ti,$.needsUpdate=!0,T.renderBufferDirect(Z,U,q,$,w,pt),$.side=Ke):T.renderBufferDirect(Z,U,q,$,w,pt),w.onAfterRender(T,U,Z,q,$,pt)}function qu(w){let U=0;for(let Z of w)Z.texture!==null&&U++;return U}function rr(w,U,Z){U.isScene!==!0&&(U=fn);let q=Pt.get(w),$=M.state.lights,pt=M.state.shadowsArray,bt=$.state.version,mt=et.getParameters(w,$.state,pt,U,Z,M.state.lightProbeGridArray),Mt=et.getProgramCacheKey(mt),It=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;let Nt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=R.get(w.envMap||q.environment,Nt),q.envMapRotation=q.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,It===void 0&&(w.addEventListener("dispose",Gt),It=new Map,q.programs=It,q.programVariants=new Map);let Xt=It.get(Mt);if(Xt!==void 0){if(q.currentProgram===Xt&&q.lightsStateVersion===bt)return Yu(w,mt),Xt}else mt.uniforms=et.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,Z,mt),w.onBeforeCompile(mt,T),Xt=et.acquireProgram(mt,Mt),It.set(Mt,Xt),q.uniforms=mt.uniforms;let Et=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Et.clippingPlanes=Q.uniform),Yu(w,mt),q.needsLights=sp(w),q.lightsStateVersion=bt,q.needsLights&&(Et.ambientLightColor.value=$.state.ambient,Et.sunLights.value=$.state.sun,Et.sunLightShadows.value=$.state.sunShadow,Et.directionalLights.value=$.state.directional,Et.directionalLightShadows.value=$.state.directionalShadow,Et.spotLights.value=$.state.spot,Et.spotLightShadows.value=$.state.spotShadow,Et.rectAreaLights.value=$.state.rectArea,Et.ltc_1.value=$.state.rectAreaLTC1,Et.ltc_2.value=$.state.rectAreaLTC2,Et.pointLights.value=$.state.point,Et.pointLightShadows.value=$.state.pointShadow,Et.hemisphereLights.value=$.state.hemi,Et.sunShadowMatrix.value=$.state.sunShadowMatrix,Et.sunShadowCascade.value=$.state.sunShadowCascade,Et.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Et.spotLightMatrix.value=$.state.spotLightMatrix,Et.spotLightMap.value=$.state.spotLightMap,Et.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=qu(M.state.lightProbeGridArray),q.currentProgram=Xt,q.uniformsList=null,Xt}function ep(w,U,Z,q,$){let pt=Pt.get(w),bt=pt.currentProgram.id+","+q+","+$,mt=pt.programVariants.get(bt);return mt===void 0?(mt=rr(w,U,Z),pt.programVariants.set(bt,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=q,pt.toneMapping=$),mt}function Xu(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Ys.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Yu(w,U){let Z=Pt.get(w);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function np(w,U,Z,q,$){U.isScene!==!0&&(U=fn),Bt.resetTextureUnits();let pt=U.fog,bt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,mt=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Yt.workingColorSpace,Mt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,It=R.get(q.envMap||bt,Mt),Nt=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Xt=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Et=!!Z.morphAttributes.position,qt=!!Z.morphAttributes.normal,Se=!!Z.morphAttributes.color,fe=rn;q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(fe=T.toneMapping);let ce=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Xe=ce!==void 0?ce.length:0,wt=Pt.get(q),en=M.state.lights;if(oe===!0&&(on===!0||w!==V)){let me=w===V&&q.id===z;Q.setState(q,w,me)}let ee=!1,Ji=!1;q.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==en.state.version||$.isBatchedMesh&&wt.batching===!1||!$.isBatchedMesh&&wt.batching===!0||$.isBatchedMesh&&wt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&wt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&wt.instancing===!1||!$.isInstancedMesh&&wt.instancing===!0||$.isSkinnedMesh&&wt.skinning===!1||!$.isSkinnedMesh&&wt.skinning===!0||$.isInstancedMesh&&wt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&wt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&wt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&wt.instancingMorph===!1&&$.morphTexture!==null||wt.envMap!==It||q.fog===!0&&wt.fog!==pt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Q.numPlanes||wt.numIntersection!==Q.numIntersection)||wt.vertexAlphas!==Nt||wt.vertexTangents!==Xt||wt.morphTargets!==Et||wt.morphNormals!==qt||wt.morphColors!==Se||wt.morphTargetsCount!==Xe||wt.numLightProbeGrids!==qu(M.state.lightProbeGridArray)?ee=!0:(wt.outputColorSpace!==mt||wt.toneMapping!==fe)&&(Ji=!0):(ee=!0,wt.__version=q.version);let Ye=wt.currentProgram;(ee===!0||Ji===!0)&&(Ye=Ji===!0?ep(q,U,$,mt,fe):rr(q,U,$),N&&q.isNodeMaterial&&N.onUpdateProgram(q,Ye,wt));let pa=!1,Ei=!1,Ki=!1,jt=Ye.getUniforms(),ze=wt.uniforms;if(ft.useProgram(Ye.program)&&(pa=!0,Ei=!0,Ki=!0),q.id!==z&&(z=q.id,Ei=!0),pa||V!==w){ft.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),jt.setValue(H,"projectionMatrix",w.projectionMatrix),jt.setValue(H,"viewMatrix",w.matrixWorldInverse);let Le=jt.map.cameraPosition;Le!==void 0&&Le.setValue(H,Nn.setFromMatrixPosition(w.matrixWorld)),_e.logarithmicDepthBuffer&&jt.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&jt.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),V!==w&&(V=w,Ei=!0,Ki=!0)}if(wt.needsLights&&(en.state.sunShadowMap.length>0&&jt.setValue(H,"sunShadowMap",en.state.sunShadowMap,Bt),en.state.directionalShadowMap.length>0&&jt.setValue(H,"directionalShadowMap",en.state.directionalShadowMap,Bt),en.state.spotShadowMap.length>0&&jt.setValue(H,"spotShadowMap",en.state.spotShadowMap,Bt),en.state.pointShadowMap.length>0&&jt.setValue(H,"pointShadowMap",en.state.pointShadowMap,Bt)),$.isSkinnedMesh){jt.setOptional(H,$,"bindMatrix"),jt.setOptional(H,$,"bindMatrixInverse");let me=$.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),jt.setValue(H,"boneTexture",me.boneTexture,Bt))}$.isBatchedMesh&&(jt.setOptional(H,$,"batchingTexture"),jt.setValue(H,"batchingTexture",$._matricesTexture,Bt),jt.setOptional(H,$,"batchingIdTexture"),jt.setValue(H,"batchingIdTexture",$._indirectTexture,Bt),jt.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&jt.setValue(H,"batchingColorTexture",$._colorsTexture,Bt));let Un=Z.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&P.update($,Z,Ye),(Ei||wt.receiveShadow!==$.receiveShadow)&&(wt.receiveShadow=$.receiveShadow,jt.setValue(H,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(ze.envMapIntensity.value=U.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=Ov()),Ei){if(jt.setValue(H,"toneMappingExposure",T.toneMappingExposure),wt.needsLights&&ip(ze,Ki),pt&&q.fog===!0&&ut.refreshFogUniforms(ze,pt),ut.refreshMaterialUniforms(ze,q,it,ot,M.state.transmissionRenderTarget[w.id]),wt.needsLights&&wt.numLightProbeGrids>0){let me=S,Le=0;for(let Wn of M.state.lightProbeGridArray)Wn.texture!==null&&(me.textures[Le]=Wn.texture,me.min[Le]=Wn.boundingBox.min,me.max[Le]=Wn.boundingBox.max,me.resolution[Le]=Wn.resolution,me.intensity[Le]=Wn.intensity,Le++);for(let Wn in me)me[Wn].length=Le;ze.probesSH.value=me.textures,ze.probesMin.value=me.min,ze.probesMax.value=me.max,ze.probesResolution.value=me.resolution,ze.probesIntensity.value=me.intensity}Ys.upload(H,Xu(wt),ze,Bt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ys.upload(H,Xu(wt),ze,Bt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&jt.setValue(H,"center",$.center),jt.setValue(H,"modelViewMatrix",$.modelViewMatrix),jt.setValue(H,"normalMatrix",$.normalMatrix),jt.setValue(H,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){let me=q.uniformsGroups;for(let Le=0,Wn=me.length;Le<Wn;Le++){let Zu=me[Le];xt.update(Zu,Ye),xt.bind(Zu,Ye)}}return Ye}function ip(w,U){w.ambientLightColor.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function sp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,U,Z){let q=Pt.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Pt.get(w.texture).__webglTexture=U,Pt.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let Z=Pt.get(w);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,Z=0){G=w,B=U,F=Z;let q=null,$=!1,pt=!1;if(w){let mt=Pt.get(w);if(mt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(H.FRAMEBUFFER,mt.__webglFramebuffer),J.copy(w.viewport),tt.copy(w.scissor),vt=w.scissorTest,ft.viewport(J),ft.scissor(tt),ft.setScissorTest(vt),z=-1;return}else if(mt.__webglFramebuffer===void 0)Bt.setupRenderTarget(w);else if(mt.__hasExternalTextures)Bt.rebindTextures(w,Pt.get(w.texture).__webglTexture,Pt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Nt=w.depthTexture;if(mt.__boundDepthTexture!==Nt){if(Nt!==null&&Pt.has(Nt)&&(w.width!==Nt.image.width||w.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(w)}}let Mt=w.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(pt=!0);let It=Pt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(It[U])?q=It[U][Z]:q=It[U],$=!0):w.samples>0&&Bt.useMultisampledRTT(w)===!1?q=Pt.get(w).__webglMultisampledFramebuffer:Array.isArray(It)?q=It[Z]:q=It,J.copy(w.viewport),tt.copy(w.scissor),vt=w.scissorTest}else J.copy(Tt).multiplyScalar(it).round(),tt.copy(kt).multiplyScalar(it).round(),vt=Kt;if(Z!==0&&(q=I),ft.bindFramebuffer(H.FRAMEBUFFER,q)&&ft.drawBuffers(w,q),ft.viewport(J),ft.scissor(tt),ft.setScissorTest(vt),$){let mt=Pt.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,Z)}else if(pt){let mt=U;for(let Mt=0;Mt<w.textures.length;Mt++){let It=Pt.get(w.textures[Mt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Mt,It.__webglTexture,Z,mt)}}else if(w!==null&&Z!==0){let mt=Pt.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,mt.__webglTexture,Z)}z=-1};function $u(w){let U=Pt.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=_e.textureFormatReadable(w.format),U.__typeReadable=_e.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,Z,q,$,pt,bt,mt=0){if(!(w&&w.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(Mt=Mt[bt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let It=ft.getBoundFramebuffer(H.READ_FRAMEBUFFER);ft.bindFramebuffer(H.READ_FRAMEBUFFER,Mt);try{let Nt=w.textures[mt],Xt=Nt.format,Et=Nt.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+mt);let qt=$u(Nt);if(qt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-q&&Z>=0&&Z<=w.height-$&&H.readPixels(U,Z,q,$,lt.convert(Xt),lt.convert(Et),pt)}finally{ft.bindFramebuffer(H.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(w,U,Z,q,$,pt,bt,mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(Mt=Mt[bt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(U>=0&&U<=w.width-q&&Z>=0&&Z<=w.height-$){let It=ft.getBoundFramebuffer(H.READ_FRAMEBUFFER);ft.bindFramebuffer(H.READ_FRAMEBUFFER,Mt);let Nt=w.textures[mt],Xt=Nt.format,Et=Nt.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+mt);let qt=$u(Nt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Se),H.bufferData(H.PIXEL_PACK_BUFFER,pt.byteLength,H.STREAM_READ),H.readPixels(U,Z,q,$,lt.convert(Xt),lt.convert(Et),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(H.READ_FRAMEBUFFER,It);let fe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ef(H,fe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Se),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,pt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Se),H.deleteSync(fe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,Z=0){let q=Math.pow(2,-Z),$=Math.floor(w.image.width*q),pt=Math.floor(w.image.height*q),bt=U!==null?U.x:0,mt=U!==null?U.y:0;Bt.setTexture2D(w,0),ft.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,Z,0,0,bt,mt,$,pt),ft.unbindTexture()},this.copyTextureToTexture=function(w,U,Z=null,q=null,$=0,pt=0){let bt,mt,Mt,It,Nt,Xt,Et,qt,Se,fe=w.isCompressedTexture?w.mipmaps[pt]:w.image;if(Z!==null)bt=Z.max.x-Z.min.x,mt=Z.max.y-Z.min.y,Mt=Z.isBox3?Z.max.z-Z.min.z:1,It=Z.min.x,Nt=Z.min.y,Xt=Z.isBox3?Z.min.z:0;else{let jt=Math.pow(2,-$);bt=Math.floor(w.width*jt),mt=Math.floor(w.height*jt),w.isDataArrayTexture?Mt=fe.depth:w.isData3DTexture?Mt=Math.floor(fe.depth*jt):Mt=1,It=0,Nt=0,Xt=0}q!==null?(Et=q.x,qt=q.y,Se=q.z):(Et=0,qt=0,Se=0);let ce=lt.convert(U.format),Xe=lt.convert(U.type),wt;U.isData3DTexture?(Bt.setTexture3D(U,0),wt=H.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Bt.setTexture2DArray(U,0),wt=H.TEXTURE_2D_ARRAY):(Bt.setTexture2D(U,0),wt=H.TEXTURE_2D),ft.activeTexture(H.TEXTURE0),ft.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,U.flipY),ft.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ft.pixelStorei(H.UNPACK_ALIGNMENT,U.unpackAlignment);let en=ft.getParameter(H.UNPACK_ROW_LENGTH),ee=ft.getParameter(H.UNPACK_IMAGE_HEIGHT),Ji=ft.getParameter(H.UNPACK_SKIP_PIXELS),Ye=ft.getParameter(H.UNPACK_SKIP_ROWS),pa=ft.getParameter(H.UNPACK_SKIP_IMAGES);ft.pixelStorei(H.UNPACK_ROW_LENGTH,fe.width),ft.pixelStorei(H.UNPACK_IMAGE_HEIGHT,fe.height),ft.pixelStorei(H.UNPACK_SKIP_PIXELS,It),ft.pixelStorei(H.UNPACK_SKIP_ROWS,Nt),ft.pixelStorei(H.UNPACK_SKIP_IMAGES,Xt);let Ei=w.isDataArrayTexture||w.isData3DTexture,Ki=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let jt=Pt.get(w),ze=Pt.get(U),Un=Pt.get(jt.__renderTarget),me=Pt.get(ze.__renderTarget);ft.bindFramebuffer(H.READ_FRAMEBUFFER,Un.__webglFramebuffer),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Le=0;Le<Mt;Le++)Ei&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Pt.get(w).__webglTexture,$,Xt+Le),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Pt.get(U).__webglTexture,pt,Se+Le)),H.blitFramebuffer(It,Nt,It+bt,Nt+mt,Et,qt,Et+bt,qt+mt,H.DEPTH_BUFFER_BIT,H.NEAREST);ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||Pt.has(w)){let jt=Pt.get(w),ze=Pt.get(U);ft.bindFramebuffer(H.READ_FRAMEBUFFER,k),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,D);for(let Un=0;Un<Mt;Un++)Ei?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,jt.__webglTexture,$,Xt+Un):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,jt.__webglTexture,$),Ki?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ze.__webglTexture,pt,Se+Un):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ze.__webglTexture,pt),$!==0?H.blitFramebuffer(It,Nt,It+bt,Nt+mt,Et,qt,Et+bt,qt+mt,H.COLOR_BUFFER_BIT,H.NEAREST):Ki?H.copyTexSubImage3D(wt,pt,Et,qt,Se+Un,It,Nt,bt,mt):H.copyTexSubImage2D(wt,pt,Et,qt,It,Nt,bt,mt);ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ki?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(wt,pt,Et,qt,Se,bt,mt,Mt,ce,Xe,fe.data):U.isCompressedArrayTexture?H.compressedTexSubImage3D(wt,pt,Et,qt,Se,fe.width,fe.height,Mt,ce,fe.data):H.texSubImage3D(wt,pt,Et,qt,Se,bt,mt,Mt,ce,Xe,fe):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,pt,Et,qt,bt,mt,ce,Xe,fe.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,pt,Et,qt,fe.width,fe.height,ce,fe.data):H.texSubImage2D(H.TEXTURE_2D,pt,Et,qt,bt,mt,ce,Xe,fe);ft.pixelStorei(H.UNPACK_ROW_LENGTH,en),ft.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ee),ft.pixelStorei(H.UNPACK_SKIP_PIXELS,Ji),ft.pixelStorei(H.UNPACK_SKIP_ROWS,Ye),ft.pixelStorei(H.UNPACK_SKIP_IMAGES,pa),pt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&H.generateMipmap(wt),ft.unbindTexture()},this.initRenderTarget=function(w){Pt.get(w).__webglFramebuffer===void 0&&Bt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Bt.setTextureCube(w,0):w.isData3DTexture?Bt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Bt.setTexture2DArray(w,0):Bt.setTexture2D(w,0),ft.unbindTexture()},this.resetState=function(){B=0,F=0,G=null,ft.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var We=Uint8Array,_n=Uint16Array,ru=Int32Array,au=new We([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ou=new We([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),zf=new We([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Yf=function(i,t){for(var e=new _n(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new ru(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},$f=Yf(au,2),Bv=$f.b,eu=$f.r;Bv[28]=258,eu[258]=28;var Zf=Yf(ou,0),NS=Zf.b,Hf=Zf.r,nu=new _n(32768);for(ie=0;ie<32768;++ie)vi=(ie&43690)>>1|(ie&21845)<<1,vi=(vi&52428)>>2|(vi&13107)<<2,vi=(vi&61680)>>4|(vi&3855)<<4,nu[ie]=((vi&65280)>>8|(vi&255)<<8)>>1;var vi,ie,Yr=(function(i,t,e){for(var n=i.length,s=0,r=new _n(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new _n(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new _n(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=t-i[s],p=a[i[s]-1]++<<u,d=p|(1<<u)-1;p<=d;++p)o[nu[p]>>l]=c}else for(o=new _n(n),s=0;s<n;++s)i[s]&&(o[s]=nu[a[i[s]-1]++]>>15-i[s]);return o}),hs=new We(288);for(ie=0;ie<144;++ie)hs[ie]=8;var ie;for(ie=144;ie<256;++ie)hs[ie]=9;var ie;for(ie=256;ie<280;++ie)hs[ie]=7;var ie;for(ie=280;ie<288;++ie)hs[ie]=8;var ie,fl=new We(32);for(ie=0;ie<32;++ie)fl[ie]=5;var ie,kv=Yr(hs,9,0);var zv=Yr(fl,5,0);var Jf=function(i){return(i+7)/8|0},Kf=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new We(i.subarray(t,e))};var Hv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Js=function(i,t,e){var n=new Error(t||Hv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Js),!e)throw n;return n};var xi=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8},qr=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8,i[n+2]|=e>>16},tu=function(i,t){for(var e=[],n=0;n<i.length;++n)i[n]&&e.push({s:n,f:i[n]});var s=e.length,r=e.slice();if(s<=1){var a=s&&e[0].s,o=new We(a+1);return o[a]=1,{t:o,l:1}}e.sort(function(M,g){return M.f-g.f}),e.push({s:-1,f:25001});var l=e[0],c=e[1],u=0,p=1,d=2;for(e[0]={s:-1,f:l.f+c.f,l,r:c};p!=s-1;)l=e[e[u].f<e[d].f?u++:d++],c=e[u!=p&&e[u].f<e[d].f?u++:d++],e[p++]={s:-1,f:l.f+c.f,l,r:c};for(var m=r[0].s,n=1;n<s;++n)r[n].s>m&&(m=r[n].s);var v=new _n(m+1),x=iu(e[p-1],v,0);if(x>t){var n=0,h=0,f=x-t,y=1<<f;for(r.sort(function(g,_){return v[_.s]-v[g.s]||g.f-_.f});n<s;++n){var A=r[n].s;if(v[A]>t)h+=y-(1<<x-v[A]),v[A]=t;else break}for(h>>=f;h>0;){var S=r[n].s;v[S]<t?h-=1<<t-v[S]++-1:++n}for(;n>=0&&h;--n){var E=r[n].s;v[E]==t&&(--v[E],++h)}x=t}return{t:new We(v),l:x}},iu=function(i,t,e){return i.s==-1?Math.max(iu(i.l,t,e+1),iu(i.r,t,e+1)):t[i.s]=e},Vf=function(i){for(var t=i.length;t&&!i[--t];);for(var e=new _n(++t),n=0,s=i[0],r=1,a=function(l){e[n++]=l},o=1;o<=t;++o)if(i[o]==s&&o!=t)++r;else{if(!s&&r>2){for(;r>138;r-=138)a(32754);r>2&&(a(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(a(s),--r;r>6;r-=6)a(8304);r>2&&(a(r-3<<5|8208),r=0)}for(;r--;)a(s);r=1,s=i[o]}return{c:e.subarray(0,n),n:t}},Xr=function(i,t){for(var e=0,n=0;n<t.length;++n)e+=i[n]*t[n];return e},jf=function(i,t,e){var n=e.length,s=Jf(t+2);i[s]=n,i[s+1]=n>>8,i[s+2]=i[s]^255,i[s+3]=i[s+1]^255;for(var r=0;r<n;++r)i[s+r+4]=e[r];return(s+4+n)*8},Gf=function(i,t,e,n,s,r,a,o,l,c,u){xi(t,u++,e),++s[256];for(var p=tu(s,15),d=p.t,m=p.l,v=tu(r,15),x=v.t,h=v.l,f=Vf(d),y=f.c,A=f.n,S=Vf(x),E=S.c,M=S.n,g=new _n(19),_=0;_<y.length;++_)++g[y[_]&31];for(var _=0;_<E.length;++_)++g[E[_]&31];for(var C=tu(g,7),T=C.t,L=C.l,N=19;N>4&&!T[zf[N-1]];--N);var I=c+5<<3,k=Xr(s,hs)+Xr(r,fl)+a,D=Xr(s,d)+Xr(r,x)+a+14+3*N+Xr(g,T)+2*g[16]+3*g[17]+7*g[18];if(l>=0&&I<=k&&I<=D)return jf(t,u,i.subarray(l,l+c));var B,F,G,z;if(xi(t,u,1+(D<k)),u+=2,D<k){B=Yr(d,m,0),F=d,G=Yr(x,h,0),z=x;var V=Yr(T,L,0);xi(t,u,A-257),xi(t,u+5,M-1),xi(t,u+10,N-4),u+=14;for(var _=0;_<N;++_)xi(t,u+3*_,T[zf[_]]);u+=3*N;for(var J=[y,E],tt=0;tt<2;++tt)for(var vt=J[tt],_=0;_<vt.length;++_){var O=vt[_]&31;xi(t,u,V[O]),u+=T[O],O>15&&(xi(t,u,vt[_]>>5&127),u+=vt[_]>>12)}}else B=kv,F=hs,G=zv,z=fl;for(var _=0;_<o;++_){var X=n[_];if(X>255){var O=X>>18&31;qr(t,u,B[O+257]),u+=F[O+257],O>7&&(xi(t,u,X>>23&31),u+=au[O]);var nt=X&31;qr(t,u,G[nt]),u+=z[nt],nt>3&&(qr(t,u,X>>5&8191),u+=ou[nt])}else qr(t,u,B[X]),u+=F[X]}return qr(t,u,B[256]),u+F[256]},Vv=new ru([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Gv=new We(0),Wv=function(i,t,e,n,s,r){var a=r.z==null?i.length:r.z,o=new We(n+a+5*(1+Math.ceil(a/7e3))+s),l=o.subarray(n,o.length-s),c=r.l,u=(r.r||0)&7,p=r.w||0;if(t){u&&(l[0]=r.r>>3);for(var d=Vv[t-1],m=d>>13,v=d&8191,x=(1<<e)-1,h=r.p||new _n(32768),f=r.h||new _n(x+1),y=Math.ceil(e/3),A=2*y,S=function(pe){return(i[pe]^i[pe+1]<<y^i[pe+2]<<A)&x},E=new ru(25e3),M=new _n(288),g=new _n(32),_=0,C=0,T=r.i||0,L=0,N=p;T+2<a;++T){var I=S(T),k=T&32767,D=f[I];if(h[k]=D,f[I]=k,p<=T){var B=a-T;if((_>7e3||L>24576)&&(B>423||!c)){u=Gf(i,l,0,E,M,g,C,L,N,T-N,u),L=_=C=0,N=T;for(var F=0;F<286;++F)M[F]=0;for(var F=0;F<30;++F)g[F]=0}var G=2,z=0,V=v,J=k-D&32767;if(B>2&&I==S(T-J))for(var tt=Math.min(m,B)-1,vt=Math.min(32767,T),O=Math.min(258,B);J<=vt&&--V&&k!=D;){if(i[T+G]==i[T+G-J]){for(var X=0;X<O&&i[T+X]==i[T+X-J];++X);if(X>G){if(G=X,z=J,X>tt)break;for(var nt=Math.min(J,X-2),ot=0,F=0;F<nt;++F){var it=T-J+F&32767,Ct=h[it],re=it-Ct&32767;re>ot&&(ot=re,D=it)}}}k=D,D=h[k],J+=k-D&32767}if(z){E[L++]=268435456|eu[G]<<18|Hf[z];var Tt=eu[G]&31,kt=Hf[z]&31;C+=au[Tt]+ou[kt],++M[257+Tt],++g[kt],p=T+G,++_}else E[L++]=i[T],++M[i[T]]}}for(T=Math.max(T,p);T<a;++T)E[L++]=i[T],++M[i[T]];u=Gf(i,l,c,E,M,g,C,L,N,T-N,u),c||(r.r=u&7|l[u/8|0]<<3,u-=7,r.h=f,r.p=h,r.i=T)}else{for(var Kt=Math.max(a,p+c),T=p;T<Kt;T+=65535){var Ut=T+65535;Ut>=a&&(l[u/8|0]=c,Ut=a),u=jf(l,u+1,i.subarray(T,Ut))}r.i=a}return Kf(o,0,n+Jf(u)+s)},qv=(function(){for(var i=new Int32Array(256),t=0;t<256;++t){for(var e=t,n=9;--n;)e=(e&1&&-306674912)^e>>>1;i[t]=e}return i})(),Xv=function(){var i=-1;return{p:function(t){for(var e=i,n=0;n<t.length;++n)e=qv[e&255^t[n]]^e>>>8;i=e},d:function(){return~i}}};var Yv=function(i,t,e,n,s){if(!s&&(s={l:1},t.dictionary)){var r=t.dictionary.subarray(-32768),a=new We(r.length+i.length);a.set(r),a.set(i,r.length),i=a,s.w=r.length}return Wv(i,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+t.mem,e,n,s)},lu=function(i,t){var e={};for(var n in i)e[n]=i[n];for(var n in t)e[n]=t[n];return e};var Ue=function(i,t,e){for(;e;++t)i[t]=e,e>>>=8},zi=function(i,t,e){for(;e;++t)e-=i[t]=e%256,e/=256};function $v(i,t){return Yv(i,t||{},0,0)}var Qf=function(i,t,e,n){for(var s in i){var r=i[s],a=t+s,o=n;Array.isArray(r)&&(o=lu(n,r[1]),r=r[0]),ArrayBuffer.isView(r)?e[a]=[r,o]:(e[a+="/"]=[new We(0),o],Qf(r,a,e,n))}},Wf=typeof TextEncoder<"u"&&new TextEncoder,Zv=typeof TextDecoder<"u"&&new TextDecoder,Jv=0;try{Zv.decode(Gv,{stream:!0}),Jv=1}catch{}function qf(i,t){if(t){for(var e=new We(i.length),n=0;n<i.length;++n)e[n]=i.charCodeAt(n);return e}if(Wf)return Wf.encode(i);for(var s=i.length,r=new We(i.length+(i.length>>1)),a=0,o=function(u){r[a++]=u},n=0;n<s;++n){if(a+5>r.length){var l=new We(a+8+(s-n<<1));l.set(r),r=l}var c=i.charCodeAt(n);c<128||t?o(c):c<2048?(o(192|c>>6),o(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|i.charCodeAt(++n)&1023,o(240|c>>18),o(128|c>>12&63),o(128|c>>6&63),o(128|c&63)):(o(224|c>>12),o(128|c>>6&63),o(128|c&63))}return Kf(r,0,a)}var td=function(i){var t=0;if(i)for(var e in i){var n=i[e].length;t+=n+4}return t>65535&&Js(9),t},su=function(i,t,e){return Math.max(i,t,e)>4294967295?e<0?20:28:0},Xf=function(i,t,e,n,s,r,a,o){var l=n.length,c=o&&o.length,u=e.extra,p=e.size;u&&u[1]&&Js(9),Ue(i,t,a>=0?33639248:67324752),t+=4,a>=0&&(i[t++]=20,i[t++]=e.os),i[t]=20,t+=2,i[t++]=e.flag<<1|(r<0&&8),i[t++]=s&&8,i[t++]=e.compression,i[t++]=e.compression>>8;var d=new Date(e.mtime==null?Date.now():e.mtime),m=d.getFullYear()-1980;if((m<0||m>119)&&Js(10),Ue(i,t,m<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),t+=4,r>=0){var v=su(p,r,a);if(v){var x=new We(v-4);u=lu(u||{},{1:x}),zi(x,0,p),zi(x,8,r),a>=0&&(zi(x,16,a),a=4294967295),p=r=4294967295}Ue(i,t,e.crc),Ue(i,t+4,r),Ue(i,t+8,p)}Ue(i,t+12,l),Ue(i,t+14,td(u)),t+=16,a>=0&&(Ue(i,t,c),Ue(i,t+6,e.attrs),Ue(i,t+10,a),t+=14),i.set(n,t),t+=l;for(var h in u){var f=u[h],y=f.length;Ue(i,t,+h),Ue(i,t+2,y),i.set(f,t+4),t+=4+y}return c&&(i.set(o,t),t+=c),t},Kv=function(i,t){return i>65535||t>4294967295?98:22},jv=function(i,t,e,n,s,r){(n>65535||r>4294967295)&&(Ue(i,t,101075792),i[t+4]=44,i[t+12]=i[t+14]=45,zi(i,t+24,n),zi(i,t+32,n),zi(i,t+40,s),zi(i,t+48,r),Ue(i,t+56,117853008),zi(i,t+64,t+e),i[t+72]=1,n=65535,s=r=4294967295,t+=76),Ue(i,t,101010256),Ue(i,t+8,n),Ue(i,t+10,n),Ue(i,t+12,s),Ue(i,t+16,r)};function ed(i,t){t||(t={});var e=Object.create(null),n=[];Qf(i,"",e,t);var s=0,r=0;for(var a in e){var o=e[a],l=o[0],c=o[1],u=c.level==0?0:8,p=qf(a),d=p.length,m=c.comment,v=m&&qf(m),x=v?v.length:0,h=td(c.extra);d>65535&&Js(11),x>65535&&Js(15);var f=u?$v(l,c):l,y=f.length,A=Xv();A.p(l),n.push(lu(c,{size:l.length,crc:A.d(),c:f,f:p,m:v,u:d!=a.length||v&&m.length!=x,o:s,compression:u}));var S=30+d+h+su(l.length,y,-1)+y;r+=S+46+d+h+su(l.length,y,s)+x,s+=S}for(var E=new We(r+Kv(n.length,s)),M=s,g=r-s,_=0;_<n.length;++_){var p=n[_];E.set(p.c,Xf(E,p.o,p,p.f,p.u,p.c.length,-1)),s=Xf(E,s,p,p.f,p.u,p.c.length,p.o,p.m)}return jv(E,s,0,n.length,g,M),E}var $r=`uniform vec3 uTop, uMid, uLow, uGlow, uAnti, uSun; uniform vec4 uAirK;
/* uAirK: how high the horizon color reaches, warm side, far side, halo round the sun */
vec3 skyAt(vec3 d) { float h = max(0., d.y); vec3 c = mix(uLow, uMid, 1. - exp(-h * uAirK.x)); c = mix(c, uTop, smoothstep(.06, .85, h)); vec2 a = normalize(d.xz + 1e-5), b = normalize(uSun.xz + 1e-5); float s = dot(a, b) * .5 + .5, low = clamp(1. - uSun.y * 1.6, 0., 1.);
  c = mix(c, uGlow, pow(s, 3.) * exp(-h * 5.5) * uAirK.y * low); c = mix(c, uAnti, (1. - s) * (1. - s) * exp(-pow((h - .13) / .12, 2.)) * uAirK.z); float g = max(0., dot(d, uSun)); return c + (uGlow - c) * min(1., (pow(g, 5.) * .30 + pow(g, 36.) * .34) * uAirK.w); }`,Qv="float h31(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }",cu=`${$r} ${Qv} precision highp sampler3D; uniform sampler3D uVol; uniform vec4 uNeb; uniform vec3 uNebA, uNebB; uniform vec4 uMilk; uniform vec3 uMilkC;
/* reads the block without the creases straight blending leaves */ vec4 tx(vec3 p) { p = p * 64. + .5; vec3 i = floor(p), f = p - i; f = f * f * f * (f * (f * 6. - 15.) + 10.); return textureLod(uVol, (i + f - .5) / 64., 0.); }
float fb(vec3 p) { return tx(p).a * .56 + tx(p * 2.13 + .31).a * .26 + tx(p * 4.7 + .63).a * .12 + tx(p * 10.3 + .17).a * .06; }
vec3 space(vec3 d) { vec3 c = skyAt(d); float up = smoothstep(-.02, .3, d.y);
  if (uNeb.x > 0.) { vec3 p = d * uNeb.y + uNeb.z; vec3 w = vec3(fb(p * .5 + .1), fb(p * .5 + .4), fb(p * .5 + .7)) - .5; float a = fb(p * .55 + w * .8), b = fb(p * .8 - w * .9 + .5), k = smoothstep(.46, .78, a), j = smoothstep(.5, .8, b); vec3 n = uNebA * k * (.5 + .8 * j) + uNebB * j * j * .9 + vec3(1., .95, .9) * pow(k * j, 3.) * .5; c = 1. - (1. - c) * (1. - clamp(n * uNeb.x * up, 0., .92)); }
  if (uMilk.w > 0.) { float t = dot(d, normalize(uMilk.xyz)); vec3 p = d * 1.3; float w = (fb(p * .6) - .5) * .28, band = exp(-pow((t + w) / .2, 2.)), core = exp(-pow((t + w * .6) / .085, 2.)), dust = smoothstep(.42, .66, fb(p * 1.15 + .2)) * core, gr = fb(p * 2.6 + .7); vec3 m = uMilkC * band * (.25 + .5 * gr) + (uMilkC * .5 + .5) * core * (.25 + .55 * gr); m *= 1. - .82 * dust; c = 1. - (1. - c) * (1. - clamp(m * uMilk.w * up, 0., .9)); }
  return c; }`,cn=3,nd=`${cu}
uniform vec4 uDisc; uniform vec3 uDiscC; /* sun: size, soft ring, brightness, rays */
uniform vec4 uB0[${cn}], uB1[${cn}], uB2[${cn}], uB3[${cn}]; uniform vec3 uBa[${cn}], uBb[${cn}], uBc[${cn}], uBr[${cn}], uBl[${cn}];
/* B0: direction, angular radius. B1: ring normal, ring outer size. B2: kind (1 moon 2 gas 3 land), how much air lies before it, turn, ring inner size. B3: rim light, seed */
uniform vec4 uAur, uAur2; uniform vec3 uAurA, uAurB; uniform vec4 uCir, uCir2; uniform vec4 uCum, uCum2, uCum3; uniform vec3 uLit, uDark, uRim; uniform vec2 uWind; uniform float uSteps; uniform vec4 uPlume, uSea; uniform vec3 uPlumeC, uPlumeG; uniform vec4 uBow; uniform float uRain;
/* runs to and fro inside the block, so no line of odd dots shows where it repeats */ float fro(float x) { return abs(fract(x * .5) * 2. - 1.) * .96 + .02; }
void over(inout vec4 o, vec3 c, float a) { o.rgb = mix(o.rgb, c, a); o.a = mix(o.a, 1., a); }
void body(inout vec4 o, vec3 d, int i) { float R = uB0[i].w; if (R <= 0.) return; vec3 C = uB0[i].xyz; float reach = R * max(1.35, uB1[i].w * 1.05); float cd = dot(d, C); if (cd < cos(min(reach, 1.5))) return;
  vec3 X = normalize(cross(C, vec3(.13, 1., .07))), Y = cross(X, C); vec2 q = vec2(dot(d, X), dot(d, Y)) / cd / tan(R); float l = length(q), px = 1.6 / (1024. * tan(R)); vec3 air = skyAt(d); float veil = uB2[i].y; vec3 L = uBl[i]; vec3 lv = vec3(dot(L, X), dot(L, Y), -dot(L, C));
  /* rings, far half first */ vec3 rn = normalize(uB1[i].xyz); vec3 rl = vec3(dot(rn, X), dot(rn, Y), -dot(rn, C)); float ringA = 0.; vec3 ringC = vec3(0.); float zr = 0.; if (uB1[i].w > 1. && abs(rl.z) > .01) { zr = -(rl.x * q.x + rl.y * q.y) / rl.z; vec3 P = vec3(q, zr); float r = length(P), t = (r - uB2[i].w) / (uB1[i].w - uB2[i].w); if (t > 0. && t < 1.) { float n = textureLod(uVol, vec3(fro(t * 1.1), uB3[i].w, .2), 0.).a * .5 + textureLod(uVol, vec3(fro(t * 3.7), uB3[i].w, .6), 0.).a * .5; ringA = smoothstep(0., .04, t) * smoothstep(1., .93, t) * (.35 + .9 * smoothstep(.36, .62, n)) * (1. - .85 * smoothstep(.03, .0, abs(t - .62))); ringA = clamp(ringA, 0., .95); ringC = mix(uBr[i] * .62, uBr[i], smoothstep(.3, .7, n)); /* the ball's shadow on the ring */ float s = dot(P, lv); vec3 near = P - lv * s; ringC *= s < 0. ? mix(.16, 1., smoothstep(.94, 1.03, length(near))) : 1.; } }
  float disc = smoothstep(1. + px, 1. - px, l); if (ringA > 0. && zr < 0.) over(o, mix(ringC, air, veil), ringA * (1. - disc) * (1. - veil * .35));
  /* light that spills round the edge */ float hal = uB3[i].x; if (hal > 0. && l > .9) { float e = pow(max(0., 1.35 - l) / .35, 2.4) * hal * (.25 + .75 * smoothstep(-.5, .8, dot(normalize(q), normalize(lv.xy + 1e-4)))); over(o, mix(uBc[i], air, veil * .5), clamp(e, 0., .8) * (1. - disc)); }
  if (disc > 0.) { vec3 n = vec3(q, sqrt(max(0., 1. - l * l))); float turn = uB2[i].z; vec3 ax = normalize(rl.z == 0. ? vec3(.2, 1., .1) : rl); vec3 U = normalize(cross(ax, vec3(.3, .1, 1.))), W = cross(U, ax); vec3 m = vec3(dot(n, U), dot(n, ax), dot(n, W)); vec3 sp = m * .32 + uB3[i].w; vec3 c;
    if (uB2[i].x < 1.5) { float a = fb(sp * 1.1), cr = 0.; for (int k = 0; k < 3; k++) { float f = 1. + float(k) * 1.4; float w = textureLod(uVol, sp * f * .9 + float(k) * .21, 0.).g; cr += (smoothstep(.62, .74, w) - smoothstep(.74, .9, w) * 1.5) * (.5 / f); } c = mix(uBa[i], uBb[i], smoothstep(.38, .62, a)); c *= 1. + cr * .55; }
    else if (uB2[i].x < 2.5) { float w = (fb(sp * vec3(.7, 2., .7)) - .5) * .5, y = m.y * uB2[i].z + w; float b1 = textureLod(uVol, vec3(.1, fro(y * .31), uB3[i].w), 0.).a, b2 = textureLod(uVol, vec3(.6, fro(y * .9 + w * .4), uB3[i].w), 0.).a; c = mix(uBa[i], uBb[i], smoothstep(.36, .64, b1)); c = mix(c, uBc[i], smoothstep(.56, .72, b2) * .7); float sx = length((vec2(atan(m.x, m.z), m.y) - vec2(.35, -.28)) * vec2(1., 2.1)); c = mix(c, uBc[i], smoothstep(.34, .2, sx) * .7); }
    else { float a = fb(sp * 1.25 + .3), g = fb(sp * 2.6 + .1), cl = smoothstep(.52, .7, fb(sp * vec3(1.6, 2.6, 1.6) + .55)); c = mix(uBa[i], uBb[i], smoothstep(.49, .53, a + (g - .5) * .3)); c = mix(c, vec3(1.), smoothstep(.72, .86, abs(m.y) + (g - .5) * .4) * .85); c = mix(c, vec3(1.), cl * .8); }
    float li = dot(n, normalize(lv)); float lit = smoothstep(-.12, .75, li); /* the ring's shadow on the ball */ if (uB1[i].w > 1.) { float t = -dot(n, rl) / max(1e-3, dot(lv, rl)) ; vec3 H = n + lv * t; float r = length(H); if (t > 0. && r > uB2[i].w && r < uB1[i].w) lit *= .55; }
    c *= .05 + 1.05 * lit; float rim = pow(1. - n.z, 2.6); c += uBc[i] * rim * uB3[i].x * (.15 + lit) * .8; float dark = 1. - lit; c = mix(c, air, veil + (1. - veil) * dark * uB3[i].y); over(o, c, disc); }
  if (ringA > 0. && zr >= 0.) over(o, mix(ringC, air, veil), ringA * (1. - veil * .35)); }
float R0 = 130.;
float shell(vec3 d, float h) { return -R0 * d.y + sqrt(R0 * R0 * d.y * d.y + 2. * R0 * h + h * h); }
float high(vec3 p) { return length(p + vec3(0., R0, 0.)) - R0; }
/* heaped clouds. uCum: cover, size, how dense, base. uCum2: thickness, how ragged, evenness, seed. uCum3: light through, haze, shade below, pinkness */
float puff(vec3 p, bool fine) { float h = (high(p) - uCum.w) / uCum2.x; if (h < 0. || h > 1.) return 0.; vec3 q = p / uCum.y + vec3(uWind.x, 0., uWind.y) + uCum2.w; float w = textureLod(uVol, vec3(q.x * .055, .37 + uWind.x * .13, q.z * .055), 0.).a * .6 + textureLod(uVol, vec3(q.x * .15, .81 + uWind.y * .13, q.z * .15), 0.).a * .4; float cov = clamp(uCum.x + (w - .5) * uCum2.z, 0., 1.); if (cov <= .02) return 0.; float n = tx(q * vec3(.27, .34, .27)).r * .72 + textureLod(uVol, q * .61 + .3, 0.).g * .34; float top = .22 + .78 * cov, pr = smoothstep(0., .09, h) * (1. - smoothstep(top * .35, top, h)); float v = n - (1. - cov * (.35 + .65 * pr)) ; v = v * 2.2 * smoothstep(0., .05, pr) ; if (v <= 0.) return 0.; if (fine) { float e = textureLod(uVol, q * 1.27 + vec3(0., h * .2, 0.), 0.).b * .52 + textureLod(uVol, q * 3.1, 0.).b * .3 + textureLod(uVol, q * 7.3, 0.).b * .18; v -= (1. - min(1., v * 1.1)) * (1. - e) * uCum2.y; v = smoothstep(0., .55, v); } return clamp(v, 0., 1.) * uCum.z; }
vec4 clouds(vec3 d) { if (uCum.x <= 0. || d.y < -.004) return vec4(0.); float a = shell(d, uCum.w), b = shell(d, uCum.w + uCum2.x), n = uSteps, dt = (b - a) / n; float T = 1., t = a + dt * h31(d * 917.); vec3 C = vec3(0.); float mu = dot(d, uSun), sil = pow(max(0., mu), 10.) * .9 + pow(max(0., mu), 2.) * .22; float first = -1.; vec3 ld = normalize(uSun + vec3(0., .12, 0.));
  for (float i = 0.; i < 96.; i++) { if (i >= n || T < .02) break; vec3 p = d * t; float v = puff(p, true); if (v > .002) { if (first < 0.) first = t; float tau = 0., st = uCum.y * .09; vec3 q = p; for (int k = 0; k < 5; k++) { q += ld * st; tau += puff(q, k < 2) * st; st *= 1.7; } tau /= uCum.y; float h = clamp((high(p) - uCum.w) / uCum2.x, 0., 1.); float L = exp(-tau * uCum3.x) * .72 + exp(-tau * uCum3.x * .22) * .28; L *= mix(uCum3.z, 1., smoothstep(0., .55, h)); L *= 1. - .45 * exp(-v * 5.) ; vec3 c = mix(uDark, uLit, clamp(L * 1.18, 0., 1.)); c = mix(c, uRim, clamp(sil * L * exp(-tau * uCum3.x * .4), 0., 1.) * .85); float k = 1. - exp(-v * dt * 7. / uCum.y); float far = 1. - exp(-pow(t * uCum3.y, 1.6)); c = mix(c, skyAt(d), far * .92); C += T * k * c; T *= 1. - k; } t += dt; }
  float A = 1. - T; float fade = smoothstep(-.004, .035, d.y); return vec4(C * fade, A * fade); }
/* a sea of clouds below the eye. uSea: cover, top, thickness, size */
float swell(vec3 p, bool fine) { float h = (p.y + uSea.y + uSea.z) / uSea.z; if (h < 0. || h > 1.) return 0.; vec3 q = p / uSea.w + uCum2.w + 3.; float w = textureLod(uVol, vec3(q.x * .07, .2, q.z * .07), 0.).a; float n = tx(q * vec3(.3, .36, .3)).r * .72 + textureLod(uVol, q * .67 + .3, 0.).g * .34; float cov = clamp(uSea.x + (w - .5) * 1.1, 0., 1.); float v = (n - (1. - cov) - h * h * .55 + (1. - h) * .32) * 2.4; if (v <= 0.) return 0.; if (fine) { float e = textureLod(uVol, q * 1.3, 0.).b * .6 + textureLod(uVol, q * 3.3, 0.).b * .4; v -= (1. - min(1., v)) * (1. - e) * .55; } return smoothstep(0., .6, v); }
vec4 cloudSea(vec3 d) { if (uSea.x <= 0. || d.y > -.0015) return vec4(0.); float a = -uSea.y / d.y, b = min(-(uSea.y + uSea.z) / d.y, a + 26.); vec4 o = vec4(0.); float T = 1., dt = (b - a) / 48., t = a + dt * h31(d * 917.); vec3 C = vec3(0.), ld = normalize(uSun + vec3(0., .25, 0.)); float mu = pow(max(0., dot(normalize(d * vec3(1., -.3, 1.)), uSun)), 5.); for (int i = 0; i < 48; i++) { if (T < .02) break; vec3 p = d * t; float v = swell(p, true); if (v > .002) { float tau = 0., st = uSea.w * .08; vec3 q = p; for (int k = 0; k < 5; k++) { q += ld * st; tau += swell(q, false) * st; st *= 1.7; } tau /= uSea.w; float h = clamp((p.y + uSea.y + uSea.z) / uSea.z, 0., 1.); float L = (exp(-tau * 2.6) * .72 + exp(-tau * .6) * .28) * mix(.35, 1., h); vec3 c = mix(uDark, uLit, clamp(L * 1.2, 0., 1.)); c = mix(c, uRim, mu * L * .6); c = mix(c, uLow, .9 * (1. - exp(-pow(t * .055, 1.5)))); float k = 1. - exp(-v * dt * 9. / uSea.w); C += T * k * c; T *= 1. - k; } t += dt; } vec3 deep = mix(mix(uDark, uLow, .2), uLow, 1. - exp(-pow(a * .06, 1.4))); return vec4(C + T * deep, 1.); }
/* thin high clouds. uCir: amount, stretch, size, turn. uCir2: ripples, curl, fade, seed */
void cirrus(inout vec4 o, vec3 d) { if (uCir.x <= 0. || d.y < .0) return; vec3 p = d * shell(d, 4.); float c = cos(uCir.w), s = sin(uCir.w); vec2 q = vec2(c * p.x + s * p.z, c * p.z - s * p.x) / uCir.z; vec2 w = vec2(tx(vec3(q * .035, uCir2.w)).a, tx(vec3(q * .035 + .4, uCir2.w)).a) - .5; q += w * uCir2.y * 1.8; float z = uCir2.w;
  float a = tx(vec3(q.x * .05 / uCir.y, z + .13, q.y * .11)).a * .42 + tx(vec3(q.x * .11 / uCir.y, z + .3, q.y * .26)).a * .26 + tx(vec3(q.x * .21 / uCir.y, z + .5, q.y * .61)).a * .16 + tx(vec3(q.x * .4 / uCir.y, z + .7, q.y * 1.3)).a * .1 + tx(vec3(q.x * .8 / uCir.y, z, q.y * 2.5)).a * .06; float big = tx(vec3(q * .023, .7 + z)).a; a = smoothstep(.60 - uCir.x * .26, .98 - uCir.x * .16, a + (big - .5) * .7);
  if (uCir2.x > 0.) { float r = tx(vec3(q.x * .42, .33, q.y * .95 + w.x * 3.)).r * .7 + tx(vec3(q.x * .9, .73, q.y * 2.1)).r * .3; a *= mix(1., smoothstep(.36, .66, r) * 1.15, uCir2.x); }
  float mu = max(0., dot(d, uSun)); vec3 col = mix(mix(uDark, uLit, .8), uRim, clamp(pow(mu, 3.) * .75 + pow(mu, 24.) * .5, 0., 1.)); float f = smoothstep(.015, .2, d.y); col = mix(skyAt(d), col, f); over(o, col, min(a, 1.) * uCir2.z * f); }
/* northern lights: curtains hanging over winding lines. uAur: strength, height, size, seed. uAur2: turn, folds, count, - */
void aurora(inout vec4 o, vec3 d) { if (uAur.x <= 0. || d.y < .02) return; vec3 sum = vec3(0.); float c = cos(uAur2.x), s = sin(uAur2.x), j = h31(d * 713.) * .8;
  for (float i = 0.; i < 60.; i++) { float e = (i + j) / 60., H = 1. + e * (.55 + e * 1.1) * uAur.y; vec2 p = d.xz / (d.y + .16) * H / uAur.z; p = vec2(c * p.x + s * p.y, c * p.y - s * p.x); float w = (tx(vec3(p * .05, uAur.w)).a - .5) * 3.4 * uAur2.y + (tx(vec3(p * .16, uAur.w + .3)).a - .5) * 1.1 * uAur2.y + (tx(vec3(p * .52, uAur.w + .7)).a - .5) * .22; float y = (p.y + w) * uAur2.z * .62, id = floor(y + .5), k = y - id; float line = exp(-k * k * 420.) + .10 * exp(-k * k * 26.); float along = p.x + w * .8; float ray = .22 + 1.5 * pow(textureLod(uVol, vec3(along * .42, id * .37, .2), 0.).a, 2.) + 1.1 * pow(textureLod(uVol, vec3(along * 1.3, id * .37, .7), 0.).a, 3.); float on = smoothstep(.34, .62, tx(vec3(p * .06 + .5, uAur.w + .6 + id * .13)).a); float fall = smoothstep(0., .035, e) * exp(-e * (3.6 - 1.4 * ray)); sum += mix(uAurA, uAurB, smoothstep(.10, .62, e)) * line * ray * on * fall; }
  sum *= uAur.x * .26 * smoothstep(.02, .16, d.y); float hi = max(sum.r, max(sum.g, sum.b)); vec3 g = sum * (1. - exp(-hi * 1.25)) / max(hi, 1e-4) * .92 + vec3(.25) * smoothstep(.9, 2.6, hi); o.rgb = o.rgb * (1. - .6 * min(1., hi)) + g; }
void plume(inout vec4 o, vec3 d) { if (uPlume.w <= 0.) return; vec2 a = normalize(d.xz), b = vec2(sin(uPlume.x), -cos(uPlume.x)); float az = atan(a.x * b.y - a.y * b.x, dot(a, b)), el = atan(d.y, length(d.xz)) - uPlume.y; if (el < 0. || abs(az) > 1.3) return; float lean = uPlume.z * el * (1. + el * 1.4); float w = .022 + el * .34 * uPlume.w; vec2 q = vec2((az + lean) / w, el / w); vec3 s = vec3(q.x * .16, el * 2.1 - q.x * q.x * .03, .4); float n = texture(uVol, s).r * .6 + texture(uVol, s * 2.2 + .3).b * .3 + texture(uVol, s * 4.3).b * .15, v = smoothstep(.42, .72, n + .42 - pow(abs(q.x), 1.8) * .55) * smoothstep(1.05, .35, el) * smoothstep(0., .012, el); float side = texture(uVol, s + vec3(.03, .035, 0.)).r - texture(uVol, s - vec3(.03, .035, 0.)).r; vec3 c = mix(uPlumeC * .5, uPlumeC * 1.25, clamp(.5 - side * 1.6, 0., 1.)); c = mix(uPlumeG, c, smoothstep(0., .16, el + (n - .5) * .1)); c = mix(c, skyAt(d), smoothstep(.2, .9, el) * .6); over(o, c, v * .95); }
vec4 front(vec3 d) { vec4 o = vec4(0.); if (uSea.x > 0. && d.y < -.0015) return cloudSea(d);
  float g = dot(d, uSun); if (uDisc.x > 0.) { float r = acos(clamp(g, -1., 1.)); float disc = smoothstep(uDisc.x * 1.05, uDisc.x * .93, r); float ring = exp(-max(0., r - uDisc.x) / (uDisc.y + 1e-4)) * .75 * uDisc.z; over(o, uDiscC, clamp(ring, 0., 1.) * (1. - disc) * .8); over(o, mix(uDiscC, vec3(1.), .55), disc); }
  for (int i = 0; i < ${cn}; i++) body(o, d, i);
  aurora(o, d);
  if (uBow.x > 0.) { float r = degrees(acos(clamp(dot(d, -uSun), -1., 1.))); float t = (r - 40.) / 2.6, u = (52.5 - r) / 3.4; vec3 k = t > 0. && t < 1. ? clamp(vec3(smoothstep(.45, .8, t) - smoothstep(.93, 1., t) * .6, smoothstep(.2, .45, t) * smoothstep(.9, .6, t), smoothstep(.0, .22, t) * smoothstep(.55, .3, t) + .35 * smoothstep(.16, 0., t)), 0., 1.) * smoothstep(0., .1, t) * smoothstep(1., .9, t) : vec3(0.); vec3 k2 = u > 0. && u < 1. ? .3 * clamp(vec3(smoothstep(.45, .8, u), smoothstep(.2, .45, u) * smoothstep(.9, .6, u), smoothstep(.55, .3, u)), 0., 1.) * smoothstep(0., .15, u) * smoothstep(1., .85, u) : vec3(0.); float f = uBow.x * smoothstep(-.02, .12, d.y) ; o.rgb += (k + k2) * f * .5; }
  cirrus(o, d); plume(o, d); vec4 c = clouds(d); o = vec4(o.rgb * (1. - c.a) + c.rgb, o.a * (1. - c.a) + c.a);
  if (uRain > 0. && d.y > 0.) { float az = atan(d.x, -d.z); vec2 k = vec2(cos(az), sin(az)); float w = texture(uVol, vec3(k * .8, .2)).a, st = texture(uVol, vec3(k * 9. + d.y * .4, .6)).a; float r = smoothstep(.52, .66, w) * smoothstep(.0, .03, d.y) * smoothstep(.34, .06, d.y) * (.55 + .6 * st); over(o, mix(uDark, uLow, .35), clamp(r * uRain, 0., .85)); }
  return o; }`;var Hi={Ft:{f:[0,0,-1],up:[0,1,0]},Lf:{f:[1,0,0],up:[0,1,0]},Bk:{f:[0,0,1],up:[0,1,0]},Rt:{f:[-1,0,0],up:[0,1,0]},Up:{f:[0,1,0],up:[1,0,0]},Dn:{f:[0,-1,0],up:[-1,0,0]}},fs=["Bk","Dn","Ft","Lf","Rt","Up"],Ce=["Ft","Lf","Bk","Rt","Up","Dn"],Ks=[{f:[1,0,0],up:[0,-1,0]},{f:[-1,0,0],up:[0,-1,0]},{f:[0,1,0],up:[0,0,1]},{f:[0,-1,0],up:[0,0,-1]},{f:[0,0,1],up:[0,-1,0]},{f:[0,0,-1],up:[0,-1,0]}],tx=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],uu=i=>tx(i.f,i.up),id=(i,t,e)=>{let n=uu(i);return[0,1,2].map(s=>i.f[s]+n[s]*t+i.up[s]*e)};var ex=(()=>{let i={top:n=>[n,1],bottom:n=>[n,-1],left:n=>[-1,n],right:n=>[1,n]},t=[],e=(n,s)=>n.every((r,a)=>Math.abs(r-s[a])<1e-9);for(let n=0;n<6;n++)for(let s=n+1;s<6;s++)for(let r in i)for(let a in i){let o=[-1,1].map(c=>id(Hi[Ce[n]],...i[r](c))),l=[-1,1].map(c=>id(Hi[Ce[s]],...i[a](c)));e(o[0],l[0])&&e(o[1],l[1])?t.push([Ce[n],r,Ce[s],a,!1]):e(o[0],l[1])&&e(o[1],l[0])&&t.push([Ce[n],r,Ce[s],a,!0])}return t})(),sd=(i,t,e)=>t==="top"?e:t==="bottom"?(i-1)*i+e:t==="left"?(i-1-e)*i:(i-1-e)*i+i-1;function hu(i,t){let e=new Map,n=(a,o)=>a*t*t+o,s=a=>{for(;e.has(a)&&e.get(a)!==a;)a=e.get(a);return a};for(let[a,o,l,c,u]of ex)for(let p=0;p<t;p++){let d=s(n(Ce.indexOf(a),sd(t,o,p))),m=s(n(Ce.indexOf(l),sd(t,c,u?t-1-p:p)));e.has(d)||e.set(d,d),d!==m&&e.set(m,d)}let r=new Map;for(let a of e.keys()){let o=s(a);r.has(o)||r.set(o,new Set([o])),r.get(o).add(a)}for(let a of r.values())for(let o=0;o<3;o++){let l=0;for(let c of a)l+=i[Ce[Math.floor(c/(t*t))]][c%(t*t)*4+o];l=Math.round(l/a.size);for(let c of a)i[Ce[Math.floor(c/(t*t))]][c%(t*t)*4+o]=l}return i}function Zr(i){let t=2166136261;i=String(i);for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t^=t>>>16,t=Math.imul(t,2246822507),t^=t>>>13,t=Math.imul(t,3266489909),t^=t>>>16,t>>>0}var Qe=class i{constructor(t){let e=typeof t=="number"?t>>>0:Zr(t);this.seed=e;let n=()=>{e=e+2654435769|0;let s=e^e>>>16;return s=Math.imul(s,569420461),s^=s>>>15,s=Math.imul(s,1935289751),(s^s>>>15)>>>0};this.a=n(),this.b=n(),this.c=n(),this.d=n();for(let s=0;s<8;s++)this.u32()}u32(){this.a|=0,this.b|=0,this.c|=0,this.d|=0;let t=(this.a+this.b|0)+this.d|0;return this.d=this.d+1|0,this.a=this.b^this.b>>>9,this.b=this.c+(this.c<<3)|0,this.c=this.c<<21|this.c>>>11,this.c=this.c+t|0,t>>>0}f(){return this.u32()/4294967296}range(t,e){return t+(e-t)*this.f()}int(t,e){return t+Math.floor(this.f()*(e-t+1))}chance(t){return this.f()<t}sign(){return this.f()<.5?-1:1}pick(t){return t[Math.floor(this.f()*t.length)]}weighted(t){let e=0;for(let s of t)e+=s[1];let n=this.f()*e;for(let s of t)if((n-=s[1])<0)return s[0];return t[0][0]}gauss(){return Math.sqrt(-2*Math.log(1-this.f()))*Math.cos(6.283185307179586*this.f())}shuffle(t){for(let e=t.length-1;e>0;e--){let n=Math.floor(this.f()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}fork(t){return new i(Zr(this.seed+":"+t))}};var js=Math.imul,Qs=Math.floor;function we(i,t,e,n){let s=js(i,374761393)^js(t,668265263)^js(e,1440662683)^js(n,1274126177);return s=js(s^s>>>15,2246822519),s=js(s^s>>>13,3266489917),(s^s>>>16)>>>0}function Oe(i,t,e,n){let s=Qs(i),r=Qs(t),a=Qs(e);i-=s,t-=r,e-=a;let o=i*i*(3-2*i),l=t*t*(3-2*t),c=e*e*(3-2*e),u=we(s,r,a,n),p=we(s+1,r,a,n),d=we(s,r+1,a,n),m=we(s+1,r+1,a,n),v=we(s,r,a+1,n),x=we(s+1,r,a+1,n),h=we(s,r+1,a+1,n),f=we(s+1,r+1,a+1,n),y=u+(p-u)*o,A=d+(m-d)*o,S=v+(x-v)*o,E=h+(f-h)*o,M=y+(A-y)*l,g=S+(E-S)*l;return(M+(g-M)*c)/4294967296}function Vi(i,t,e,n){i&=15;let s=i<8?t:e,r=i<4?e:i===12||i===14?t:n;return(i&1?-s:s)+(i&2?-r:r)}function Jr(i,t,e,n){let s=Qs(i),r=Qs(t),a=Qs(e);i-=s,t-=r,e-=a;let o=i*i*i*(i*(i*6-15)+10),l=t*t*t*(t*(t*6-15)+10),c=e*e*e*(e*(e*6-15)+10),u=Vi(we(s,r,a,n),i,t,e),p=Vi(we(s+1,r,a,n),i-1,t,e),d=Vi(we(s,r+1,a,n),i,t-1,e),m=Vi(we(s+1,r+1,a,n),i-1,t-1,e),v=Vi(we(s,r,a+1,n),i,t,e-1),x=Vi(we(s+1,r,a+1,n),i-1,t,e-1),h=Vi(we(s,r+1,a+1,n),i,t-1,e-1),f=Vi(we(s+1,r+1,a+1,n),i-1,t-1,e-1),y=u+(p-u)*o,A=d+(m-d)*o,S=v+(x-v)*o,E=h+(f-h)*o,M=y+(A-y)*l,g=S+(E-S)*l;return M+(g-M)*c}var Ie=(i,t=0,e=1)=>i<t?t:i>e?e:i;function Vt(i,t,e){let n=(e-i)/(t-i);return n=n<0?0:n>1?1:n,n*n*(3-2*n)}var Be=Math.PI*2,fu=(i,t,e)=>i+(t-i)*e,{sin:de,cos:ke,abs:Kr,max:le,min:si,pow:Ee,hypot:Me,exp:rd,floor:_i,sqrt:nx,atan2:Gi,log:ad}=Math,Ln=(i,t,e,n,s)=>{let r=0,a=.5,o=0;for(let l=0;l<n;l++)r+=Oe(i*e,7.3+l,t*e,s+l*31)*a,o+=a,a*=.5,e*=2.03;return r/o},ds=(i,t,e,n,s,r=1)=>{let a=0,o=.5,l=1,c=0;for(let u=0;u<n;u++){let p=1-Kr(Jr(i*e,3.1+u*2,t*e,s+u*17))*1.65;p=le(0,p),p=p*p*r+p*(1-r),a+=p*o*l,c+=o,l=Ie(p*1.7),o*=.5,e*=2.07}return a/c},od=(i,t,e)=>{let n=_i(i),s=_i(t),r=[];for(let a=-1;a<2;a++)for(let o=-1;o<2;o++){let l=we(n+o,5,s+a,e);r.push([n+o+.2+.6*(l&1023)/1023-i,s+a+.2+.6*(l>>>10&1023)/1023-t,(l>>>20&1023)/1023,l])}return r},jr=11,fd=7600,yn=250,Jt=600,ld=(i=1)=>{yn=Math.round(250*i),Jt=Math.round(600*i)},cd=i=>jr*Ee(fd/jr,i/(yn-1)),du=class{constructor(t,e){this.L=t,this.seed=Zr(e+":land")&65535,this.R=new Qe(e+":things");let n=new Qe(e+":shape");if(this.turn=t.mount?.type==="dunes"?Gi(t.lightDir[2],t.lightDir[0])+n.range(-.6,.6):n.f()*Be,this.lakeAt=t.lakeAt??n.f()*Be,this.cones=[],this.pits=[],t.mount?.type==="volcano"){let s=t.mount.n??3;for(let r=0;r<s;r++){let a=r?this.hero+Be*(r/s)+n.range(-.5,.5):this.hero,o=r?n.range(1900,3400):1750,l=t.mount.h*(r?n.range(.45,.85):1.15);this.cones.push({x:de(a)*o,z:-ke(a)*o,h:l,r:si(l*n.range(1.75,2.2),o*.72),a,pit:n.range(.09,.14)})}}if(t.pits)for(let s=0;s<t.pits;s++){let r=n.range(130,1100),a=n.f()*Be;this.pits.push({x:de(a)*r,z:-ke(a)*r,r:r*n.range(.1,.24)})}this.eye=t.eye??9}get hero(){return this.L.hero??0}wall(t,e,n){let s=this.L.mount?.open??0;if(!s)return 1;n=le(n,1);let r=t/n,a=e/n,o=Oe(r*1.3+5,this.seed*.01,a*1.3+5,this.seed)*.7+Oe(r*3.1,9,a*3.1,this.seed+3)*.3,l=.5+.5*(de(this.hero)*r-ke(this.hero)*a);return Vt(s-.16,s+.16,o*.72+l*.34)}mountains(t,e,n){let s=this.L.mount;if(!s||!s.h)return 0;let r=this.seed,a=s.near??700,o=s.far??1900,l=Vt(a,o,n)*(1-Vt(5200,7e3,n));if(l<=0&&s.type!=="spires"&&s.type!=="mesa"&&s.type!=="volcano")return 0;let c=this.wall(t,e,n),u=(s.freq??1)/1500,p=(Oe(t*u*.8,1,e*u*.8,r+7)-.5)*500,d=(Oe(t*u*.8,4,e*u*.8,r+8)-.5)*500,m=t+p,v=e+d;if(s.type==="alps"){let x=Ln(m,v,u*.9,2,r+1),h=ds(m,v,u*1.5,6,r+2,.75);return s.h*l*c*Ee(Ie(x*1.15+.1),1.25)*(.18+1.2*h)}if(s.type==="old"){let x=ds(m,v,u*1.1,4,r+2,.35);return s.h*l*c*(.12+.95*Ee(x,1.35))*(.45+.85*Ln(m,v,u*.7,2,r+3))}if(s.type==="dunes"){let x=this.turn,h=m*ke(x)+v*de(x),f=v*ke(x)-m*de(x),y=(S,E)=>{let M=h*S+(Oe(h*S*.33,E,f*S*.33,r+E)-.5)*2.6+(Oe(h*S*.9,E+3,f*S*.9,r+E)-.5)*.8,g=M-_i(M),_=we(_i(M),E,0,r),C=g<.7?Ee(g/.7,1.3):Ee(1-(g-.7)/.3,1.15);return(C>.86?.86+(1-rd(-(C-.86)*9))*.09:C)*(.55+.45*Oe(_i(M)*7.7,E,f*S*.5,r))},A=Vt(90,620,n);return s.h*c*(y(1/900,1)*l*(.35+1.05*Ln(t,e,1/1500,2,r+5))+.17*y(1/330,2)*A+.03*y(1/70,3)*Vt(40,200,n))}if(s.type==="mesa"){let x=Vt(a*.8,o*.75,n)*(1-Vt(5200,7e3,n)),h=Ln(m,v,u*1.9,4,r+1)+(ds(m,v,u*6,3,r+9,.5)-.5)*.07,f=(A,S,E=.012)=>Vt(A,A+E,h)*S+Vt(A-.05,A,h)*S*.16,y=.5-(c-.5)*.16;return s.h*x*(f(y,.42)+f(y+.075,.34)+f(y+.15,.3,.02))*(.72+.5*Ln(t,e,1/2600,2,r+6))+x*24*Ln(t,e,1/300,3,r)}if(s.type==="spires"){let x=0;for(let[h,f,y]of[[1/520,420,1],[1/250,260,.5]]){let A=Vt(f,f*1.8,n)*(1-Vt(4600,6600,n));if(!(A<=0))for(let[S,E,M,g]of od(t*h,e*h,r+(y*10|0))){if(M<.42)continue;let _=Gi(E,S),C=1+.2*de(_*3+(g&7))+.1*de(_*7+(g>>4&7)),T=Me(S,E)*C/(.17+.16*((g>>>5&255)/255));T<1.25&&(x=le(x,s.h*y*A*(.35+M*.8)*(.4+.6*c)*(1-Ee(Ie(T/1.25),3.4))*(1-.1*Ln(t,e,.03,2,r))))}}return x}if(s.type==="volcano"){let x=0;for(let f of this.cones){let y=t-f.x,A=e-f.z,S=Me(y,A)/f.r;if(S>1.25)continue;let E=Gi(A,y),M=1-.13*Vt(.12,.5,S)*ds(ke(E)*260+f.x,de(E)*260+S*60+f.z,1/95,3,r+4,.6),g=Ee(le(0,1-S/1.25),2.15)*1.18*M,_=f.pit;x=le(x,f.h*(S<_?Ee(le(0,1-_/1.25),2.15)*1.18-(1-S/_)*.12:g))}let h=ds(m,v,u*2,5,r+2,.6);return le(x,l*c*s.h*.3*h)}return 0}terrace(t,e){let n=this.L.cliffs;return n?Ln(t,e,1/(n.wide??300),2,this.seed+40)+(Oe(t/70,3,e/70,this.seed+41)-.5)*.085:0}dry(t,e,n){let s=this.L.sea;if(!s)return 1;let r=t/le(n,1),a=e/le(n,1),o=de(s.at??this.hero)*r-ke(s.at??this.hero)*a,l=Ln(t,e,1/520,4,this.seed+60),c=s.kind==="ocean"?-1:s.kind==="coast"?fu(-.2,1,Vt(.35,-.35,o+(l-.5)*.5))*Vt(30,200,n)+Vt(.1,-.4,o)*.5+(1-Vt(20,90,n))*.25-.28*Vt(-.1,.5,o):(l-.5)*3;if(s.isles){let u=Vt(260,520,n)*(1-Vt(3600,5200,n));for(let[p,d,m]of[[1/900,1,1],[1/420,2,.55]])for(let[v,x,h,f]of od(t*p,e*p,this.seed+d)){if(h>s.isles)continue;let y=Gi(x,v),A=Me(v,x)*(1+.22*de(y*2+(f&7))+.14*de(y*5+(f>>3&7)))/(.2+.14*((f>>>7&255)/255));c=le(c,(1-A)*m*1.2*u-(1-u))}}return Ie(c,-1,1)}height(t,e){let n=this.L,s=Me(t,e),r=this.seed,a=Vt(26,330,s),o=0;if(n.hills&&(o+=(Ln(t,e,1/(n.hills.wide??420),3,r+20)-.42)*2*n.hills.h*a*(1-.3*Vt(2500,6e3,s))+(Oe(t/34,2,e/34,r+21)-.5)*1.4*Vt(12,80,s)),n.cliffs){let c=this.terrace(t,e),u=n.cliffs,p=Vt(165,230,s)*(1-Vt(900,1300,s));o+=u.h*p*(Vt(u.at??.56,(u.at??.56)+.012,c)+(u.two?Vt((u.at??.56)+.07,(u.at??.56)+.083,c)*.9:0))}let l=this.mountains(t,e,s);o+=l;for(let c of this.pits){let u=Me(t-c.x,e-c.z)/c.r;u<1.9&&(o+=c.r*.2*(u<1?-1+u*u*1.5:.5*rd(-(u-1)*4.2)))}if(n.sea){let c=this.dry(t,e,s),u=n.sea;if(u.kind==="ocean"||u.isles){let p=le(0,c),d=u.beach??.16,m=le(0,p-d)/(1-d);o=c>0?p*26+Ee(m,.8)*(u.high??60)*(.3+1.1*ds(t,e,1/420,4,r+70,.5)):-7*Vt(0,-.25,c),c<=0&&(o=si(o,7*c*2)),l>0&&(o=le(o,l-30))}else o=c>0?o*Vt(0,.3,c)+c*5:c*14,l>0&&(o=le(o,l-20+c*10));o+=0}if(n.lake){let c=n.lake,u=this.lakeAt,p=de(u)*c.d,d=-ke(u)*c.d,m=t-p,v=e-d,x=Gi(v,m),h=Me(m,v)/c.r*(1+.17*de(x*2+r)+.1*de(x*3+r*.3)+.06*de(x*7+r)),f=1-Vt(.78,1.35,h);f>0&&(o=fu(o,-5+h*h*3.6,f))}return o}build(){let t=yn*Jt,e=this.L,n=this.H=new Float32Array(t),s=new Float32Array((t+1)*3),r=this.wy=e.water?e.water.y??-1.2:-1e9;this.base=this.height(0,0);for(let x=0;x<yn;x++){let h=cd(x);for(let f=0;f<Jt;f++){let y=f/Jt*Be,A=de(y)*h,S=-ke(y)*h,E=this.height(A,S),M=x*Jt+f;n[M]=E,s[M*3]=A,s[M*3+1]=E,s[M*3+2]=S}}s[t*3]=.61,s[t*3+2]=.37,s[t*3+1]=this.base;let a=new Uint32Array((yn-1)*Jt*6+Jt*3),o=0;for(let x=0;x<Jt;x++)a[o++]=t,a[o++]=(x+1)%Jt,a[o++]=x;for(let x=0;x<yn-1;x++)for(let h=0;h<Jt;h++){let f=x*Jt+h,y=x*Jt+(h+1)%Jt,A=f+Jt,S=y+Jt;x+h&1?(a[o++]=f,a[o++]=y,a[o++]=A,a[o++]=y,a[o++]=S,a[o++]=A):(a[o++]=f,a[o++]=y,a[o++]=S,a[o++]=f,a[o++]=S,a[o++]=A)}let l=new Float32Array(s.length),c=new Float32Array((t+1)*4);this.P=s,this.I=a,this.N=l,this.A=c,hd(s,a,l);let u=this.L.lightDir,p=Me(u[0],u[2])||.001,d=u[0]/p,m=u[2]/p,v=u[1]/p;this.lit=(x,h,f)=>{let y=1,A=14+Me(x,f)*.012;for(let S=0;S<26;S++){let E=x+d*A,M=f+m*A,g=this.at(E,M),_=(h+1.5+v*A-g)/A;if(_<y&&(y=_),h+v*A>1400)break;A*=1.24}return Vt(-.012,.035,y)};for(let x=0;x<yn;x++)for(let h=0;h<Jt;h++){let f=x*Jt+h,y=s[f*3],A=s[f*3+2],S=s[f*3+1],E=(g,_)=>n[ud(x+g,yn)*Jt+(h+_+Jt)%Jt],M=0;for(let g of[2,6,12])M+=((E(-g,0)+E(g,0)+E(0,g)+E(0,-g))/4-S)/(cd(x)*.027*g);c[f*4]=u[1]>0?this.lit(y,S,A):0,c[f*4+1]=Ie(1-le(0,M)*.42+le(0,-M)*.1,.35,1.12),c[f*4+2]=0,c[f*4+3]=Ie((Ln(y,A,1/90,3,this.seed+80)-.56)*5+(e.bare??0))}if(e.lava){let x=new Uint8Array(t);for(let h=0;h<t;h++)x[h]=n[h]<r?1:0;for(let h=0;h<yn;h++)for(let f=0;f<Jt;f++){let y=9;for(let A=-8;A<=8;A+=2)for(let S=-10;S<=10;S+=2)x[ud(h+A,yn)*Jt+(f+S+Jt)%Jt]&&(y=si(y,Me(A,S*.42)));c[(h*Jt+f)*4+2]=le(0,1-y/8.5)**1.6}}return c[t*4]=c[0],c[t*4+2]=c[2],c[t*4+1]=1,c[t*4+3]=0,this}at(t,e){let n=Me(t,e),s=Ie(ad(le(n,jr)/jr)/ad(fd/jr))*(yn-1.001),r=(Gi(t,-e)/Be+1)%1*Jt,a=_i(s),o=_i(r)%Jt,l=s-a,c=r-_i(r),u=(o+1)%Jt,p=this.H;return(p[a*Jt+o]*(1-c)+p[a*Jt+u]*c)*(1-l)+(p[(a+1)*Jt+o]*(1-c)+p[(a+1)*Jt+u]*c)*l}slope(t,e,n=6){return Me(this.at(t+n,e)-this.at(t-n,e),this.at(t,e+n)-this.at(t,e-n))/n/2}water(){if(!this.L.water)return null;let t=yn*Jt,e=Float32Array.from(this.P),n=new Float32Array(t+1),s=[];for(let r=0;r<=t;r++)n[r]=this.wy-this.P[r*3+1],e[r*3+1]=this.wy;for(let r=0;r<this.I.length;r+=3)le(n[this.I[r]],n[this.I[r+1]],n[this.I[r+2]])>0&&s.push(this.I[r],this.I[r+1],this.I[r+2]);return s.length?{P:e,D:n,I:Uint32Array.from(s)}:null}shine(t){let e=this.A,n=this.P;for(let[s,r,a,o]of t)for(let l=0;l<yn*Jt;l++){let c=Me(n[l*3]-s,n[l*3+2]-r)/a;c<1&&(e[l*4+2]=si(1.4,e[l*4+2]+o*(1-c)*(1-c)))}}things(t){let e=this.L,n=this.R,s=[],r=[],a=[],o=[],l=[],c=(x,h,f)=>l.every(y=>Me(y[0]-x,y[1]-h)>y[2]+f),u=(x,h)=>e.water&&this.at(x,h)<this.wy+.6,p=(x,h,f=null,y=Be)=>{let A=f===null?n.f()*Be:f+n.range(-.5,.5)*y,S=x*Ee(h/x,n.f());return[de(A)*S,-ke(A)*S,S]},d=(x,h,f,y,A,S=.08,E={})=>{let[M,g,_]=t(x),C=le(M*A[0],_*A[2])*.32,T=1e9;for(let L=0;L<6;L++)T=si(T,this.at(h+ke(L*1.047)*C,f+de(L*1.047)*C));T=si(T,this.at(h,f)),s.push({k:x,x:h,y:(E.y??T)-g*A[1]*S,z:f,r:y,s:A,...E})},m=[];if(e.cliffs){let x=e.cliffs,h=x.at??.56,f=[];for(let[y,A]of x.two?[[h,0],[h+.07,1]]:[[h,0]])for(let S=0;S<9e3&&f.length<260;S++){let[E,M,g]=p(185,950),_=E,C=M,T=!1;for(let tt=0;tt<9;tt++){let O=this.terrace(_,C),X=(this.terrace(_+4,C)-this.terrace(_-4,C))/2/4,nt=(this.terrace(_,C+4)-this.terrace(_,C-4))/2/4,ot=X*X+nt*nt,it=(y+.006-O)/le(ot,1e-7);if(Me(X,nt)*Kr(it)>160)break;let Ct=si(1,40/le(.001,Me(X,nt)*Kr(it)));if(_+=X*it*Ct,C+=nt*it*Ct,Kr(O-y-.006)<.004&&tt>0){T=[X,nt];break}}if(!T)continue;let L=Me(_,C);if(L<180||L>980)continue;let N=n.pick(x.keys),[I,k,D]=t(N),B=x.h*n.range(.92,1.42)/k,F=x.h/k*n.range(.9,1.35),G=I*F*.42;if(f.some(tt=>Me(tt[0]-_,tt[1]-C)<si(G,tt[2])))continue;f.push([_,C,G]);let z=this.height(_-T[0]/Me(...T)*14,C-T[1]/Me(...T)*14),V=Me(...T);if(this.height(_+T[0]/V*16,C+T[1]/V*16)-z<x.h*.45||e.water&&z<this.wy-3){f.pop();continue}if(m.push([_,C,I*F,s.length]),d(N,_,C,Gi(T[0],T[1])+(n.chance(.5)?Math.PI:0)+n.range(-.34,.34),[F*(n.chance(.5)?-1:1),B,F],0,{y:(()=>{let tt=z;for(let vt=0;vt<8;vt++)tt=si(tt,this.at(_+ke(vt*.785)*I*F*.42,C+de(vt*.785)*I*F*.42));return le(tt,z-x.h*.55)})()-k*B*.06}),l.push([_,C,I*F*.3]),n.chance(.55)&&x.loose!==0){let tt=n.pick(["stoneA","stoneB","stoneC","rockB"]),[vt]=t(tt),O=I*F*n.range(.32,.55),X=_-T[0]/V*O,nt=C-T[1]/V*O,ot=x.h*n.range(.16,.5)/vt;!u(X,nt)&&this.slope(X,nt,ot*vt*.5)<.7&&d(tt,X,nt,n.f()*Be,[ot,ot*n.range(.7,1.1),ot],.16)}}}{let x=new Set(m.filter(h=>!m.some(f=>h!==f&&Me(h[0]-f[0],h[1]-f[1])<(h[2]+f[2])*.52)).map(h=>h[3]));for(let h of[...x].sort((f,y)=>y-f))s.splice(h,1);this.walls=m.length-x.size}for(let[x,h,f,y,A,S,E=.1,M=1]of e.rocks??[])for(let g=0;g<h;g++){let[_,C,T]=p(f,y),L=n.pick(x),[N]=t(L),I=n.range(A,S)*Ee(T/f,.55),k=N*I*.4;u(_,C)&&!e.rocksInWater||!c(_,C,k)||this.slope(_,C,k)>.8||(l.push([_,C,k]),d(L,_,C,n.f()*Be,[I*n.range(.85,1.2)*n.sign(),I*M*n.range(.8,1.25),I*n.range(.85,1.2)],E))}for(let[x,h,f,y,A,S,E=0]of e.gems??[])for(let M=0;M<h;M++){let[g,_,C]=p(f,y,M<2?this.hero:null,.9),T=n.pick(x),[L]=t(T),N=n.range(A,S)*Ee(C/f,.6),I=L*N*.4;if(u(g,_)||!c(g,_,I*.7)||this.slope(g,_,I)>.7)continue;l.push([g,_,I]);let[k,D]=t(T),B=["stoneC","stoneA","rockB"][M%3],[F,G]=t(B),z=k*N*1.3/F,V=D*N*.3/G;d(B,g,_,n.f()*Be,[z,V*1.5,z],.42),d(T,g,_,n.f()*Be,[N,N*n.range(1,1.35),N],.06),E&&o.push([g,_,L*N*2.6+14,E])}let v=e.trees;if(v&&v.n&&!e.none){let x=v.kinds,h=(M,g)=>Ln(M,g,1/(v.wide??260),3,this.seed+90),f=v.n,y=v.top??260,A=v.cover??.5,S=0,E=0;for(;E<f&&S++<f*7;){let M=S%7===0,[g,_,C]=M?p(105,360):p(300,v.far??2600),T=h(g,_),L=le(0,(de(this.hero)*g-ke(this.hero)*_)/C);if(T<1-A+.26*Ee(L,5)*(1-Vt(500,1100,C))+n.range(-.05,.05)*(C>900?1.6:1))continue;let N=this.at(g,_);if(u(g,_)||N>y*(1+n.range(-.25,.1))||this.slope(g,_,le(5,C*.02))>(v.steep??.75))continue;let I=x.length>1?Ie(Oe(g/150,8,_/150,this.seed+91)*1.4-.2):0,k=x[si(x.length-1,_i((I*.75+n.f()*.25)*x.length))],D=(v.tall??1)*n.range(.72,1.25);if(C<360){if(!c(g,_,5))continue;l.push([g,_,3.2]),r.push({k,x:g,y:N-.1,z:_,r:n.f()*Be,s:D})}else a.push({k,x:g,y:N-.3,z:_,s:D*(1+C/5200),f:n.f(),l:C<5200?this.lit(g,N+6,_):1});E++}}return e.islands&&this.floating(s,r,o,t),this.shine(o),{pieces:s,trees:r,far:a,lamps:o,isles:this.isles}}floating(t,e,n,s){let r=this.L,a=r.islands,o=new Qe(this.seed+":isles"),l=this.isles=[],c=[];for(let u=0,p=0;u<a.n&&p<900;p++){let d=u===0,m=d?this.hero+o.range(-.3,.3):o.f()*Be,v=d?.04:Ee(o.f(),.75),x=fu(a.near??210,a.far??1500,v),h=(d?50:o.range(17,44))*(.7+x/620),f=d?o.range(.01,.05):o.range(-.2,.42)*(1-.45*v),y=this.eye+x*f;if(c.some(V=>{let J=m-V.a;return J=Kr(Gi(de(J),ke(J))),Me(J,f-V.el)<(h/x+V.w)*(a.tight??1)}))continue;c.push({a:m,el:f,w:h/x}),u++;let A=de(m)*x,S=-ke(m)*x,E=900+u*13,M=22,g=44,_=V=>h*(.78+.3*Oe(ke(V)*1.4+9,u,de(V)*1.4+9,E)+.16*Oe(ke(V)*4+9,u,de(V)*4+9,E+1)),C=(V,J,tt)=>(Oe(V/h*2.4,u,J/h*2.4,E+2)-.35)*h*.34*(1-Ee(tt,3))+(1-tt*tt)*h*.1-Ee(tt,9)*h*.05,T=o.range(1,1.7)*h,L=[],N=[];for(let V=0;V<2;V++){let J=L.length/3;for(let tt=0;tt<=M;tt++)for(let vt=0;vt<g;vt++){let O=vt/g*Be,X=tt/M,nt=_(O),ot=ke(O)*nt*X,it=de(O)*nt*X;if(!V)L.push(ot,C(ot,it,X),it);else{let Ct=1+.5*(Oe(ot/h*3,4,it/h*3,E+5)-.5),re=Ee(le(0,1-Ee(X,2.3)),1.15)*.62+Ee(le(0,1-X*1.35),1.6)*.55,Tt=ds(ot,it,3.1/h,3,E+6,.6),kt=1-.16*Vt(1,.72,X);L.push(ot*kt,-re*T*Ct*(.36+.95*Tt)-Ee(1-X,.3)*h*.1+C(ot,it,1)*Ee(X,20)-(1-Ee(X,20))*h*.1,it*kt)}}for(let tt=0;tt<M;tt++)for(let vt=0;vt<g;vt++){let O=J+tt*g+vt,X=J+tt*g+(vt+1)%g,nt=O+g,ot=X+g;V?N.push(O,nt,X,X,nt,ot):N.push(O,X,nt,X,ot,nt)}}let I=Float32Array.from(L),k=Uint32Array.from(N),D=new Float32Array(I.length),B=new Float32Array(I.length/3*4),F=(M+1)*g;for(let V=0;V<I.length/3;V++)B[V*4]=1,B[V*4+1]=V<F?1:Ie(.95+I[V*3+1]/T*.35,.5,1),B[V*4+3]=Ie((Oe(I[V*3]/14,5,I[V*3+2]/14,E)-.55)*4);hd(I,k,D);for(let V=0;V<I.length/3;V++)I[V*3]+=A,I[V*3+1]+=y,I[V*3+2]+=S;l.push({P:I,I:k,N:D,A:B,x:A,y,z:S,rad:h});let G=(V,J)=>{let tt=o.f()*Be,vt=nx(o.range(V,J)),O=_(tt),X=ke(tt)*O*vt,nt=de(tt)*O*vt;return[A+X,y+C(X,nt,vt),S+nt]},z=r.trees;if(z?.n){let V=Math.round(o.range(5,12)*(a.trees??1)*Ie(h/45,.5,2.4));for(let J=0;J<V;J++){let[tt,vt,O]=G(0,.7);e.push({k:o.pick(z.kinds),x:tt,y:vt-.4,z:O,r:o.f()*Be,s:o.range(.7,1.2)*(z.tall??1)*Ie(x/420,1,2.6)})}}for(let V=0;V<(d?6:3);V++){let[J,tt,vt]=G(.15,.85),O=o.pick(a.keys),[X,nt]=s(O),ot=h*o.range(.16,d?.3:.42)/X;t.push({k:O,x:J,y:tt-nt*ot*.14,z:vt,r:o.f()*Be,s:[ot,ot*o.range(.9,1.5),ot]})}if(a.gems)for(let V=0;V<(d?3:o.int(0,2));V++){let[J,tt,vt]=G(.1,.7),O=o.pick(a.gems),[X,nt]=s(O),ot=h*o.range(.2,.34)/X;t.push({k:O,x:J,y:tt-nt*ot*.22,z:vt,r:o.f()*Be,s:[ot,ot*1.2,ot]})}}}};function Qr(i,t,e=1){ld(e);let n=i.land,s=new du({...n,lightDir:i.lightDir},i.seed),r=u=>t[u];s.build();let a=n.water&&!n.none?le(s.base,s.wy):s.base,o=n.none?s.eye:a+s.eye;s.eye=n.none?o:s.eye,n.none&&(s.L={...s.L,cliffs:null,rocks:null,gems:null});let l=s.things(r),c=n.none?null:s.water();return ld(1),{P:s.P,I:s.I,N:s.N,A:s.A,eyeY:o,wy:s.wy,water:c,pieces:l.pieces,trees:l.trees,far:l.far,isles:l.isles||[],walls:s.walls}}var ud=(i,t)=>i<0?0:i>=t?t-1:i;function hd(i,t,e){for(let n=0;n<t.length;n+=3){let s=t[n]*3,r=t[n+1]*3,a=t[n+2]*3,o=i[r]-i[s],l=i[r+1]-i[s+1],c=i[r+2]-i[s+2],u=i[a]-i[s],p=i[a+1]-i[s+1],d=i[a+2]-i[s+2],m=l*d-c*p,v=c*u-o*d,x=o*p-l*u,h=1/(Me(m,v,x)||1);for(let f of[s,r,a])e[f]+=m*h,e[f+1]+=v*h,e[f+2]+=x*h}for(let n=0;n<e.length;n+=3){let s=1/(Me(e[n],e[n+1],e[n+2])||1);e[n]*=s,e[n+1]*=s,e[n+2]*=s}}function dd(){let t=new Uint8Array(1048576),e=(m,v,x,h)=>{let f=Math.imul(m,374761393)^Math.imul(v,668265263)^Math.imul(x,1440662683)^Math.imul(h,2246822519);return f=Math.imul(f^f>>>13,1274126177),f=Math.imul(f^f>>>15,2654435761),(f^f>>>16)>>>0},n=(m,v)=>{let x=new Float32Array(262144),h=new Float32Array(m*m*m*3),f=64/m;for(let y=0;y<m;y++)for(let A=0;A<m;A++)for(let S=0;S<m;S++){let E=e(S,A,y,v),M=(y*m*m+A*m+S)*3;h[M]=(E&1023)/1023,h[M+1]=(E>>>10&1023)/1023,h[M+2]=(E>>>20&1023)/1023}for(let y=0;y<64;y++){let A=Math.floor(y/f),S=y/f-A;for(let E=0;E<64;E++){let M=Math.floor(E/f),g=E/f-M;for(let _=0;_<64;_++){let C=Math.floor(_/f),T=_/f-C,L=9;for(let N=-1;N<2;N++)for(let I=-1;I<2;I++)for(let k=-1;k<2;k++){let D=((A+N+m)%m*m*m+(M+I+m)%m*m+(C+k+m)%m)*3,B=k+h[D]-T,F=I+h[D+1]-g,G=N+h[D+2]-S,z=B*B+F*F+G*G;z<L&&(L=z)}x[(y*64+E)*64+_]=1-Math.min(1,Math.sqrt(L))}}}return x},s=(m,v)=>{let x=new Float32Array(262144),h=64/m,f=A=>A*A*A*(A*(A*6-15)+10),y=(A,S,E,M,g,_)=>{let C=e(A%m,S%m,E%m,v);return((C&1023)/511.5-1)*M+((C>>>10&1023)/511.5-1)*g+((C>>>20&1023)/511.5-1)*_};for(let A=0;A<64;A++)for(let S=0;S<64;S++)for(let E=0;E<64;E++){let M=Math.floor(E/h),g=Math.floor(S/h),_=Math.floor(A/h),C=E/h-M,T=S/h-g,L=A/h-_,N=f(C),I=f(T),k=f(L),D=0;for(let B=0;B<8;B++){let F=B&1,G=B>>1&1,z=B>>2;D+=(F?N:1-N)*(G?I:1-I)*(z?k:1-k)*y(M+F,g+G,_+z,C-F,T-G,L-z)}x[(A*64+S)*64+E]=D}return x},r=n(4,1),a=n(8,2),o=n(16,3),l=s(4,4),c=s(8,5),u=s(16,6),p=s(32,7),d=m=>Math.max(0,Math.min(255,m*255));for(let m=0;m<262144;m++){let v=r[m]*.6+a[m]*.28+o[m]*.12,x=l[m]*.55+c[m]*.28+u[m]*.15+p[m]*.08;t[m*4]=d((x*1.1+.5)*.5+v*.62),t[m*4+1]=d(v*1.15),t[m*4+2]=d(a[m]*.55+o[m]*.45),t[m*4+3]=d(x*1.35+.5)}return t}var ix={exposure:0,contrast:0,shadows:0,highlights:0,warmth:0,tint:0,vibrance:0,saturation:0,shadowColor:"#3a4a8c",shadowAmount:0,lightColor:"#ffc37a",lightAmount:0,glow:0,vignette:0},sx=[["exposure","Exposure",-1,1],["contrast","Contrast",-.5,1],["shadows","Shadows",-1,1],["highlights","Highlights",-1,1],["vibrance","Vibrance",-1,1],["saturation","Saturation",-1,1],["warmth","Warmth",-1,1],["tint","Green to pink",-1,1],["glow","Glow",0,1],["vignette","Dark corners",0,1]];var pd={valley:{exposure:.1,contrast:.26,shadows:.14,vibrance:.5,saturation:.06,warmth:.14,tint:.02,shadowColor:"#1f5f8a",shadowAmount:.3,lightColor:"#ffd98a",lightAmount:.44,glow:.1,vignette:.16},canyon:{exposure:.2,contrast:.3,shadows:.3,highlights:-.1,vibrance:.5,saturation:.04,warmth:-.02,tint:.02,shadowColor:"#3a2fc0",shadowAmount:.85,lightColor:"#ffcf60",lightAmount:.32,glow:.1,vignette:.16},frost:{exposure:.02,contrast:.48,shadows:.02,highlights:-.2,vibrance:.5,warmth:.1,tint:-.04,shadowColor:"#1550b8",shadowAmount:.46,lightColor:"#ffc896",lightAmount:.5,glow:.05,vignette:.14},shore:{exposure:.02,contrast:.26,shadows:.12,vibrance:.42,saturation:0,warmth:0,tint:.06,shadowColor:"#12688a",shadowAmount:.34,lightColor:"#ffd9b0",lightAmount:.26,glow:.06,vignette:.14},ember:{exposure:.52,contrast:.36,shadows:.24,highlights:-.14,vibrance:.5,saturation:.05,warmth:.02,tint:.04,shadowColor:"#3b2a9c",shadowAmount:.62,lightColor:"#ffa830",lightAmount:.4,glow:.6,vignette:.28},dusk:{exposure:.28,contrast:.34,shadows:.1,highlights:-.1,vibrance:.48,warmth:.06,tint:-.02,shadowColor:"#1d2fb0",shadowAmount:.5,lightColor:"#ffb98a",lightAmount:.55,glow:.5,vignette:.24}},rx=i=>!i||sx.every(([t])=>!i[t])&&!i.shadowAmount&&!i.lightAmount,ax="varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }",pu=`uniform vec4 gA, gB; uniform vec3 gS, gL; uniform vec2 gT; uniform vec2 gX;
float gY(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
vec3 gFit(vec3 c) { float l = clamp(gY(c), 0., 1.), hi = max(c.r, max(c.g, c.b)), lo = min(c.r, min(c.g, c.b)), k = 1.; if (hi > 1.) k = min(k, (1. - l) / (hi - l + 1e-5)); if (lo < 0.) k = min(k, l / (l - lo + 1e-5)); return clamp(l + (c - l) * k, 0., 1.); }
float gCurve(float x, float k) { const float p = .40; return x < p ? p * pow(max(x, 0.) / p, k) : 1. - (1. - p) * pow(max(1. - x, 0.) / (1. - p), k); }
vec3 grade(vec3 c, vec3 glow, vec2 v) {
  // light: exposure and white balance, with a soft shoulder in place of a hard cut
  vec3 n = pow(max(c, 0.), vec3(2.2)); n *= exp2(gA.x) * vec3(1. + gB.x * .22 + gB.y * .07, 1. - gB.y * .12, 1. - gB.x * .26 + gB.y * .07); float h = max(n.r, max(n.g, n.b)); vec3 o = max(n - .7, 0.), a = min(n, .7) + .3 * (1. - exp(-o / .3)); float H = min(h, .7) + .3 * (1. - exp(-max(h - .7, 0.) / .3)); c = pow(mix(a, n * H / max(h, 1e-5), .7), vec3(1. / 2.2));
  float l = gY(c); { float d = gA.z * .5 * pow(1. - l, 3.); float m = pow(max(l, 1e-4), 1. - d); c *= m / max(l, 1e-4); }
  { float k = 1. + gA.y; l = gY(c); float m = gCurve(l, k); vec3 a = c * m / max(l, 1e-4), b = vec3(gCurve(c.r, k), gCurve(c.g, k), gCurve(c.b, k)); c = gFit(mix(a, b, .55)); }
  l = gY(c); c = gFit(c * (1. + gX.y * .3 * smoothstep(.45, 1., l)));
  l = gY(c); { float s = 1. - smoothstep(.0, .55, l), h = smoothstep(.42, .95, l); vec3 S = gS - gY(gS), H = gL - gY(gL); c += S * gT.x * .55 * s * (.25 + l * 1.5) + H * gT.y * .42 * h; c = gFit(c); }
  l = gY(c); { float hi = max(c.r, max(c.g, c.b)), lo = min(c.r, min(c.g, c.b)), s = (hi - lo) / max(hi, 1e-4); float k = 1. + gA.w * (gA.w > 0. ? 1.25 * pow(1. - s, 1.2) + .1 : .9 * (1. - s * .5)) + gB.z; c = gFit(l + (c - l) * max(k, 0.)); }
  c = 1. - (1. - c) * (1. - clamp(glow * (1. - .75 * smoothstep(.35, .85, gY(c))), 0., 1.)); vec2 q = (v - .5) * vec2(1.05, 1.); c *= 1. - gX.x * smoothstep(.12, .62, dot(q, q) * 1.5) * .75; return c; }`,ta=class{constructor(t){this.r=t;let e=this.u={t:{value:null},b:{value:null},size:{value:new zt(1,1)},gA:{value:new ne},gB:{value:new ne},gS:{value:new Y},gL:{value:new Y},gT:{value:new zt},gX:{value:new zt}},n=s=>new ye({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:e,vertexShader:ax,fragmentShader:s});this.pick=n("uniform sampler2D t; varying vec2 v; void main() { vec3 c = texture2D(t, v).rgb; float hi = max(c.r, max(c.g, c.b)), lo = min(c.r, min(c.g, c.b)), s = (hi - lo) / max(hi, 1e-3); gl_FragColor = vec4(c * smoothstep(.62, 1., hi) * smoothstep(.12, .75, s), 1.); }"),this.last=n(`uniform sampler2D t, b; uniform vec2 size; varying vec2 v; ${pu}
      vec3 soft(float k) { vec2 e = exp2(k) / size * 2.; vec3 s = vec3(0.); for (int i = 0; i < 4; i++) s += textureLod(b, v + (vec2(i & 1, i >> 1) - .5) * e, k).rgb; return s * .25; }
      void main() { vec3 c = texture2D(t, v).rgb, w = vec3(0.); if (gB.w > 0.) w = (soft(1.) * .5 + soft(2.) * .7 + soft(3.) * .9 + soft(4.) * 1. + soft(5.) * .9) * gB.w * .62; c = grade(c, w, v); float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5; gl_FragColor = vec4(c + n / 255., 1.); }`),this.quad=new be(new jn(2,2),this.last),this.quad.frustumCulled=!1,this.scene=new Vn,this.scene.add(this.quad),this.cam=new Qn}set(t){t={...ix,...t};let e=this.u,n=s=>{let r=parseInt(s.slice(1),16);return[r>>16&255,r>>8&255,r&255].map(a=>a/255)};e.gA.value.set(t.exposure,t.contrast,t.shadows,t.vibrance),e.gB.value.set(t.warmth,t.tint,t.saturation,t.glow),e.gS.value.set(...n(t.shadowColor)),e.gL.value.set(...n(t.lightColor)),e.gT.value.set(t.shadowAmount,t.lightAmount),e.gX.value.set(t.vignette,t.highlights)}apply(t){if(rx(t))return;let e=this.r,n=e.getDrawingBufferSize(new zt),s=this.u;if(!this.tex||this.tex.image.width!==n.x||this.tex.image.height!==n.y){this.tex?.dispose(),this.rt?.dispose(),this.tex=new br(n.x,n.y),this.tex.minFilter=this.tex.magFilter=ue;let l=Math.max(8,n.x>>1),c=Math.max(8,n.y>>1);this.rt=new Ae(l,c,{depthBuffer:!1,generateMipmaps:!0,minFilter:He,magFilter:ue}),s.size.value.set(l,c)}this.set(t);let r=e.toneMapping,a=e.outputColorSpace,o=e.autoClear;e.toneMapping=rn,e.outputColorSpace=Zn,e.copyFramebufferToTexture(this.tex),s.t.value=this.tex,s.b.value=null,t.glow>0&&(this.quad.material=this.pick,e.setRenderTarget(this.rt),e.render(this.scene,this.cam),e.setRenderTarget(null)),s.b.value=this.rt.texture,this.quad.material=this.last,e.autoClear=!1,e.render(this.scene,this.cam),e.autoClear=o,e.toneMapping=r,e.outputColorSpace=a}};var md=i=>{let t=new sn;return t.setAttribute("position",new te(i.p,3)),t.setAttribute("normal",new te(i.n,3)),t.setAttribute("uv",new te(i.u,2)),i.i&&t.setIndex(new te(i.i,1)),t},dl=(i,{near:t,srgb:e,repeat:n,size:s}={})=>{let r=s?new di(i,s,s):new Ge(i);return r.flipY=!1,r.magFilter=t?Zt:ue,r.minFilter=t?qs:He,r.generateMipmaps=!0,r.wrapS=r.wrapT=n?Pi:An,e&&(r.colorSpace=nn),t||(r.anisotropy=8),r.needsUpdate=!0,r};var ml={add:(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],sub:(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],mul:(i,t)=>[i[0]*t,i[1]*t,i[2]*t],mad:(i,t,e)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],dot:(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],cross:(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],len:i=>Math.hypot(i[0],i[1],i[2]),dist:(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2]),norm:i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},lerp:(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e]};var pl=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),gd=i=>{let t=typeof i=="string"?i.replace("#",""):0,e=t?parseInt(t.length===3?[...t].map(n=>n+n).join(""):t,16):i;return[pl((e>>16&255)/255),pl((e>>8&255)/255),pl((e&255)/255)]},ea=pl,na=i=>i<=0?0:i>=1?1:i<=.0031308?i*12.92:1.055*Math.pow(i,1/2.4)-.055;var gl={grey:["#8f8b84","#5b5955","#bdb8ad","#8a6a4c"],pink:["#b08c7c","#6e5750","#d6bcac","#5f6066"],gold:["#c59a62","#8d6138","#e3c795","#a9552e"],rust:["#b2532f","#772f1d","#dc9763","#f0cda0"],blue:["#5c6771","#363e47","#8b98a3","#77604a"],cream:["#d8d3c5","#aba38f","#f0ede4","#a08a62"],charcoal:["#4b4a4b","#2b2b2e","#74716d","#70523a"],black:["#38322f","#1c1919","#625550","#7e3420"],green:["#5f7868","#32473c","#98ad99","#a8925e"],violet:["#7a62a6","#3f2f68","#b8a2dd","#dd8fc2"],teal:["#3f8c92","#1e525d","#8bd0c9","#e4bf72"],candy:["#d98ba5","#9d4d6c","#f5c8d2","#f6e0a6"],ice:["#8db7d4","#4a789f","#d8edf7","#74d2e2"],lime:["#8f9f45","#4d5c25","#c9d27c","#6b4f8f"]};gl.soil=["#7a5c40","#4c3727","#a5835c","#8a4f33"];var vl=i=>gd(i);var xl=Math.floor,qe=(i,t,e)=>i+(t-i)*e;var vd=(i,t)=>t?(i%t+t)%t:i,Wi=(i,t,e,n)=>we(vd(i,e),vd(t,e),7,n);function mu(i,t,e,n){let s=xl(i),r=xl(t);i-=s,t-=r;let a=i*i*(3-2*i),o=t*t*(3-2*t),l=Wi(s,r,e,n),c=Wi(s+1,r,e,n),u=Wi(s,r+1,e,n),p=Wi(s+1,r+1,e,n),d=l+(c-l)*a;return(d+(u+(p-u)*a-d)*o)/4294967296}function un(i,t,e,n,s,r){let a=1,o=0,l=0;for(let c=0;c<n;c++)o+=a*mu(i*e,t*e,s?Math.round(e*s):0,r+c*57),l+=a,a*=.5,e*=2;return o/l}var KS=new Float64Array(12);var ia={id:0,d:0};function yd(i,t,e,n,s,r){let a=s?Math.round(e*s):0;i*=e,t*=e;let o=xl(i),l=xl(t),c=0;ia.id=0;for(let u=-1;u<2;u++)for(let p=-1;p<2;p++){let d=Wi(o+p,l+u,a,r);if((d&255)/255>n)continue;let m=.22+.26*(d>>>8&255)/255,v=(d>>>16&255)/255*3.1416,x=i-(o+p+.5+((d>>>20&63)/63-.5)*.5),h=t-(l+u+.5+((d>>>26&63)/63-.5)*.5),f=Math.cos(v),y=Math.sin(v),A=(x*f+h*y)/m,S=(h*f-x*y)/(m*.72),E=Math.pow(Math.abs(A),2.4)+Math.pow(Math.abs(S),2.4);if(E<1){let M=Math.sqrt(1-E)*m*2;M>c&&(c=M,ia.id=d)}}return c}var{abs:cb,min:Md,max:_l,sqrt:Sd,hypot:ub,ceil:hb,floor:fb,round:bd,cos:fx,sin:dx,PI:px}=Math,db=px*2,pb=ml.sub,mb=ml.dot,gb=ml.cross;var vb=Array.from({length:40},(i,t)=>{let e=Sd((t+.5)/40),n=t*2.39996;return[e*fx(n),e*dx(n),Sd(1-(t+.5)/40)]});function wd(i,t={}){let{S:e,col:n,lit:s,emi:r,cut:a}=i,o=e*e,l=new Uint8Array(o*4),c=t.ao??.75,u=t.light??.25,p=t.bits??5,d=(1<<p)-1,m=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],v=!1;for(let x=0;x<o;x++){let h=n[x*4+3];if(!h)continue;let f=1-c+c*_l(.27,s[x*3]/255)**.9,y=_l(.3,1+u*3*(s[x*3+1]/127.5-1.28)),A=s[x*3+2]/255,S=((m[(x/e&3)*4+(x%e&3)]+.5)/16-.5)*(t.dither??.7),E=1-.85*_l(r[x*3],r[x*3+1],r[x*3+2])/255;for(let M=0;M<3;M++){let g=na(Md(1,ea(n[x*4+M]/255)*f*y*.9*E+A+ea(r[x*3+M]/255)));l[x*4+M]=bd(_l(0,Md(d,bd(g*d+S)))/d*255)}a?.[x]?l[x*4+3]=h>128?255:0:(l[x*4+3]=h>236?255:h,h<=236&&(v=!0))}return{px:l,clear:v}}var mx=.28,yl=(i,t)=>Ie(1.6-i*t*3.2),Ed=(i,t,e)=>{i.r+=(t[0]-i.r)*e,i.g+=(t[1]-i.g)*e,i.b+=(t[2]-i.b)*e},Ml=(i,t)=>{i.r*=t,i.g*=t,i.b*=t};function gx({kind:i,color:t,seed:e=1,per:n=0}){let s=vl(t),r=e,a=m=>n?Math.round(m*n):0,o=vl("#66502f").map((m,v)=>m*.7+s[v]*.35),l=vl("#8d867b"),c=.2126*s[0]+.7152*s[1]+.0722*s[2],u=i==="grass"?[s[0]*1.55+.03,s[1]*1.22+.02,s[2]*.85+.005]:null,p=[s[0]*.4,s[1]*.47,s[2]*.5];return(m,v,x,h,f=0,y=1)=>{let A=un(m,v,.5,3,n,r+1),S=un(m,v,4,3,n,r+2),E=mu(m*60,v*60,a(60),r+3),M=0;h.metal=0,h.a=1,h.r=s[0],h.g=s[1],h.b=s[2];let g=(A-.5)*y;if(i==="grass"){let C=a(34),T=Math.floor(m*34),L=Math.floor(v*34),N=0,I=0,k=0;for(let G=-2;G<3;G++)for(let z=-2;z<3;z++)for(let V=0;V<2;V++){let J=Wi(T+z,L+G,C,r+11+V*5),tt=T+z+(J&255)/255-m*34,vt=L+G+(J>>>8&255)/255-v*34,O=(J>>>16&255)/40.7+(S-.5)*3,X=.9+(J>>>24)/255*1.2,nt=Math.cos(O),ot=Math.sin(O),it=Ie(-(tt*nt+vt*ot)/X),Ct=tt+nt*it*X,re=vt+ot*it*X,Tt=Math.hypot(Ct,re),kt=.2*(1-it*.8),Kt=it*(.55+.45*((J>>>3&255)/255));Tt<kt&&Kt+.12>N&&(N=Kt+.12,I=J,k=it)}let D=yl(x,26),B=N?.5+N*.72:.36,F=(I>>>4&255)/255;if(Ed(h,p,Ie(.62-N*.75)*qe(.6,1,D)),Ed(h,u,(N?Vt(.62,1,F)*.55:0)*D+Vt(.55,.8,S)*.16+g*.35),Ml(h,qe(.92,.62+B*.62,D)*(1+(S-.5)*.3)*(1-g*.25)),M=N*.022*D+S*.02,h.rough=.88,f=Ie(f*1.6+(S-.5)*f*3.2+(E-.5)*.25*f),f>.02){let G=Vt(.3,.8,f),z={};d(m,v,x,z,o,A,S,E,.16,.6),h.r=qe(h.r,z.r,G),h.g=qe(h.g,z.g,G),h.b=qe(h.b,z.b,G),M=qe(M,z.h-.01,G),h.rough=qe(h.rough,z.rough,G)}}else if(i==="sand"){let _=v*1+(un(m,v,1,3,n,r+5)-.5)*.7,C=n?Math.round(9*n)/n:9,T=Math.sin(_*C*6.2832)*.5+.5,L=Vt(.35,.65,un(m,v,.5,2,n,r+6));M=Math.pow(T,1.4)*.012*(.3+L*.7)+S*.008+E*.001,Ml(h,.93+.1*T*L+(S-.5)*.1+(E-.5)*.14*yl(x,60)+g*.1),h.rough=.93}else if(i==="snow"){M=un(m,v,1,5,n,r+7)*.05+E*8e-4;let _=un(m,v,1,5,n,r+7);Ml(h,.93+(_-.5)*.16),h.b*=1.01;let C=Wi(Math.floor(m*160),Math.floor(v*160),a(160),r+8)&255;h.rough=C>250?.25:.7}else d(m,v,x,h,s,A,S,E,i==="gravel"?.95:.36),M=h.h,Ml(h,1+g*.2);h.h=M};function d(m,v,x,h,f,y,A,S,E=.36,M=0){let g=un(m,v,13,3,n,r+9);h.metal=0,h.a=1;let _=.74+A*.34+(g-.5)*.42+(S-.5)*.25*yl(x,60);h.r=f[0]*_,h.g=f[1]*_*(1-(A-.5)*.06),h.b=f[2]*_*(1-(A-.5)*.14);let C=A*.03+g*.016+S*.0015;h.rough=.95;let T=f[0]*.2126+f[1]*.7152+f[2]*.0722;for(let[L,N]of[[9,.22],[21,.5],[46,.6]]){let I=yd(m,v,L,E*N,n,r+L);if(I>0){let k=(ia.id>>>12&255)/255,D=qe(T,.27,.5)*(.65+k*.7),B=yl(x,L)*Vt(0,.12,I),F=.85+.3*((ia.id>>>5&63)/63);h.r=qe(h.r,qe(D*F*1.05,f[0]*1.35,M),B),h.g=qe(h.g,qe(D,f[1]*1.35,M),B),h.b=qe(h.b,qe(D/F*.93,f[2]*1.35,M),B),C=Math.max(C,C*.6+I/L*.62),h.rough=qe(h.rough,.8,B)}}h.h=C}}function Ad(i,t=4,e=1024){let n=gx({...i,per:t}),s=new Uint8Array(e*e*4),r=new Float32Array(e*e),a=new Uint8Array(e*e*4),o={},l=u=>Math.round(na(Math.max(0,Math.min(1,u)))*255),c=t/e;for(let u=0;u<e;u++)for(let p=0;p<e;p++){n((p+.5)*c,(u+.5)*c,c,o,0,0);let d=u*e+p;r[d]=o.h,s[d*4]=l(o.r),s[d*4+1]=l(o.g),s[d*4+2]=l(o.b),s[d*4+3]=255}for(let u=0;u<e;u++)for(let p=0;p<e;p++){let d=(f,y)=>r[(y+e)%e*e+(f+e)%e],m=(d(p+1,u)-d(p-1,u))/2/c,v=(d(p,u+1)-d(p,u-1))/2/c,x=127.5/Math.hypot(m,v,1),h=(u*e+p)*4;a[h]=127.5-m*x,a[h+1]=127.5+v*x,a[h+2]=127.5+x,a[h+3]=255}return{col:s,nrm:a,S:e,tile:t}}function Td(i,t,e){let n=i.S/e,s=e*e,r={S:e,col:new Uint8Array(s*4),lit:new Uint8Array(s*3),emi:new Uint8Array(s*3)};for(let a=0;a<e;a++)for(let o=0;o<e;o++)for(let l=0;l<4;l++){let c=0;for(let u=0;u<n;u++)for(let p=0;p<n;p++)c+=ea(i.col[((a*n+u)*i.S+o*n+p)*4+l]/255);r.col[(a*e+o)*4+l]=Math.round(na(c/n/n)*255)}for(let a=0;a<s;a++)r.lit[a*3]=255,r.lit[a*3+1]=(mx*.5+.5)*255;return wd(r,t).px}var Dn=(i=[0,0,0])=>new Y(...i),Rd=(i=[0,0,0,0])=>new ne(...i),vx={ao:.75,light:.25,bits:5},Cd="varying vec2 v; void main() { v = position.xy; gl_Position = vec4(position.xy, 0., 1.); }",vu=`uniform vec4 uHaze; float hazeAt(vec3 w, vec3 e) { float q = distance(w, e); return (1. - exp(-pow(q / uHaze.x, uHaze.y))) * mix(1., uHaze.w, clamp((w.y - e.y) / uHaze.z, 0., 1.)); }
/* far land takes the color of the air, and the very last of it lets the real sky through */
vec4 airy(vec3 c, vec3 w, float cut) { float h = hazeAt(w, uEye); vec3 d = normalize(w - uEye); c = mix(c, skyAt(d), h); float a = 1. - smoothstep(.86, .995, h) * smoothstep(-.004, .01, d.y); return vec4(c * a, a) * cut; }`,xu=`uniform vec3 uEye, uL, cSun, cSky, uGround; uniform mat4 uSunM; uniform sampler2D uSunD; uniform float uSunS, uLand; uniform vec4 uShade;
float lit(vec3 w, vec3 n) { vec4 s = uSunM * vec4(w + n * uLand, 1.); vec3 p = s.xyz * .5 + .5; if (p.x < .002 || p.y < .002 || p.x > .998 || p.y > .998 || p.z > 1. || p.z < 0.) return 1.; vec2 q = p.xy / uSunS - .5, i = floor(q), f = q - i; vec4 g; for (int k = 0; k < 4; k++) g[k] = step(p.z - .0012, texture2D(uSunD, (i + vec2(k & 1, k >> 1) + .5) * uSunS).r); return smoothstep(.1, .9, mix(mix(g.x, g.y, f.x), mix(g.z, g.w, f.x), f.y)); }
float cloudy(vec3 w) { vec2 p = w.xz + uL.xz / max(.15, uL.y) * 300.; float n = texture(uVol, vec3(p.x, 40., p.y) / uShade.y + uShade.z).a; return 1. - uShade.x * smoothstep(.44, .62, n); }`,xx="varying vec3 w, n; varying vec2 u; varying vec4 a; attribute vec4 aLand; void main() { vec4 W = modelMatrix * vec4(position, 1.); w = W.xyz; n = normal; a = aLand; u = uv; gl_Position = projectionMatrix * viewMatrix * W; }",_x=`precision highp sampler3D; uniform sampler3D uVol; ${$r} ${xu} ${vu} uniform sampler2D gA, gB, gR; uniform vec3 uR1, uR2, uR3, uR4, uSnowC, uWoodC, uGlowC, uTa, uTb; uniform vec4 uSnow, uRock, uWood; uniform float uWater, uClip, uLava; uniform vec3 uLavaC; varying vec3 w, n; varying vec4 a;
/* the rock picture at the size that suits the distance, laid on from three sides */
vec2 rk(vec2 p, float f) { return texture2D(gR, p * f).rg; }
vec2 rock3(vec3 p, vec3 b, float f) { return rk(p.zy, f) * b.x + rk(p.xz + 7., f) * b.y + rk(p.xy + 3., f) * b.z; }
void main() { if (w.y < uClip) discard; vec3 N = normalize(n); float d = distance(w, uEye); vec3 b = pow(abs(N), vec3(4.)); b /= b.x + b.y + b.z;
  float k1 = smoothstep(45., 150., d), k2 = smoothstep(300., 900., d); vec3 up = vec3(0., 1., 0.);
  vec3 g1 = texture2D(gA, w.xz / 5.6).rgb, g2 = texture2D(gA, w.zx / 41. + .37).rgb, g3 = texture2D(gA, w.xz / 330. + .11).rgb; vec3 g = mix(mix(g1, g2, mix(.35, 1., k1)), g3, k2 * .8);
  vec3 h1 = texture2D(gB, w.xz / 5.6).rgb, h2 = texture2D(gB, w.zx / 41. + .37).rgb; vec3 h = mix(h1, h2, mix(.35, 1., k1)); float slow = texture(uVol, vec3(w.x, 9., w.z) / 900.).a * .6 + texture(uVol, vec3(w.x, 30., w.z) / 260.).a * .4; g *= mix(uTa, uTb, smoothstep(.34, .66, slow));
  float gn = dot(texture2D(gA, w.xz / 23.).rgb, vec3(.33)) ; float m = clamp(a.w + (texture(uVol, vec3(w.x, 3., w.z) / 34.).b - .5) * .9 * (1. - abs(a.w * 2. - 1.)), 0., 1.); m += (fract(sin(dot(floor(w.xz * 11.43), vec2(12.9898, 78.233)) * .137) * 4375.85) - .5) * .05 * (1. - k1); vec3 c = mix(g, h, smoothstep(.40, .62, m) * .85);
  /* rock where it is steep */ float slope = 1. - N.y; vec2 r1 = rock3(w, b, 1. / 15.), r2 = rock3(w, b, 1. / 105.), r3 = rock3(w, b, 1. / 620.); vec2 r = mix(mix(r1, r2, k1), r3, k2); float broad = mix(r2.x, r3.x, max(k2, .35)); float v = r.x * .62 + broad * .38;
  float by = w.y + (r3.x - .5) * 12.; by = floor(by / 1.7) * 1.7; float band = texture(uVol, vec3(.2, by / uRock.z, .4)).a * .4 + texture(uVol, vec3(.7, by / uRock.z * 4.3, .1)).b * .35 + texture(uVol, vec3(.3, by / uRock.z * 11., .8)).b * .35 * (1. - smoothstep(900., 2600., d)); v = mix(v, v * .22 + (band - .5) * 1.5 + .42, uRock.y); vec3 rc = mix(uR2, uR1, smoothstep(.22, .5, v)); rc = mix(rc, uR3, smoothstep(mix(.52, .60, uRock.y), mix(.82, .98, uRock.y), v)); rc = mix(rc, uR4, smoothstep(.58, .78, mix(r.y, band, uRock.y * .9)) * .42);
  float edge = (broad - .5) * .34 + (r.x - .5) * .16; float bare = smoothstep(uRock.x - .06, uRock.x + .1, slope + edge);
  /* woods far off: darker, bumpy green below the tree line */ float wood = uWood.x * smoothstep(300., 900., d) * smoothstep(uWood.y * 1.15, uWood.y * .75, w.y + edge * 90.) * (1. - smoothstep(.27, .46, slope + edge * .5)) * smoothstep(uWood.z, uWood.z + .12, texture(uVol, vec3(w.x, 0., w.z) / 700.).a * .7 + r2.x * .3); c = mix(c, uWoodC * (.55 + .9 * r2.x), wood); bare *= 1. - wood * .75;
  c = mix(c, rc, bare); float lift = 0.; /* small shapes the net is too coarse for */ { vec3 q = w + uL * mix(2.2, 16., k2); vec2 z = rock3(q, b, mix(1. / 105., 1. / 620., k2)); lift = (mix(r2.x, r3.x, k2) - z.x) * mix(.3, 1.15, max(bare, wood * .7)) * (1. - .55 * uRock.y * bare); }
  float sn = uSnow.x > 0. ? smoothstep(uSnow.y - uSnow.z, uSnow.y + uSnow.z, w.y + edge * uSnow.z * 2.2) * (1. - smoothstep(uSnow.w, uSnow.w + .16, slope + edge * .8)) * uSnow.x : 0.; c = mix(c, uSnowC * (.93 + .1 * r.x), sn);
  if (uWater > -1e8) { float s = smoothstep(uWater + 1.7, uWater + .25, w.y); c = mix(c, h * mix(1., .6, smoothstep(uWater + .5, uWater - .4, w.y)), s * (1. - bare * .7)); }
  float D = dot(N, uL), s = max(0., D) ; float sun = a.x * lit(w, N) * cloudy(w); s = clamp(s * 1.08 + lift * smoothstep(-.1, .25, D), 0., 1.25) * sun; float o = a.y;
  vec3 V = c * (cSky * (.78 + .32 * N.y) * o * (1. + lift * .55) + uGround * (1. - N.y) * .35 + cSun * s * 1.15); if (uLava <= 0.) V += c * uGlowC * a.z * 1.5 + uGlowC * a.z * .10;
  if (uLava > 0.) { float e = exp(-max(0., w.y - uWater) / 14.) * (a.z + .06); V += (c * .8 + .08) * uLavaC * e * uLava; float cr = smoothstep(.60, .74, texture(uVol, w / 60.).b) * smoothstep(.46, .2, r2.x) * smoothstep(60., .0, w.y - uWater) * bare; V = mix(V, uLavaC * 1.2, cr * uLava * .85); }
  gl_FragColor = airy(V, w, 1.); }`,yx="varying vec3 w; varying float dp; attribute float aDeep; void main() { w = position; dp = aDeep; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",Mx=`precision highp sampler3D; uniform sampler3D uVol; ${$r} ${xu} ${vu} uniform samplerCube uMirror; uniform vec3 uW1, uW2, uW3; uniform vec4 uWave; uniform float uKind; varying vec3 w; varying float dp;
float rip(vec2 p) { return texture(uVol, vec3(p.x, 0., p.y) / 26. + uWave.w).a * .5 + texture(uVol, vec3(p.y, 5., p.x) / 9.).a * .3 + texture(uVol, vec3(p.x, 9., p.y) / 3.4).a * .2; }
void main() { vec3 e = normalize(w - uEye); float d = distance(w, uEye), s = lit(w, vec3(0., 1., 0.)) * cloudy(w); vec3 c; float a = 1.; vec2 p = w.xz; float big = max(1., d / 130.); vec2 q = p / big * uWave.y; float r0 = rip(q); vec2 g = vec2(rip(q + vec2(.7, 0.)) - r0, rip(q + vec2(0., .7)) - r0); /* far off, waves lie flat in the view: long low streaks */ float fw = smoothstep(50., 170., d); vec2 az = normalize(w.xz - uEye.xz); float ry = (uEye.y - w.y) / d; vec3 fq = vec3(az * 1.5, ry * 5.5 + .2); float s1 = texture(uVol, fq + uWave.w).a, s2 = texture(uVol, fq * vec3(3.1, 3.1, 2.7) + .4).a; vec2 fg = vec2(s1 - .5, s2 - .5) * vec2(.05, .09);
  if (uKind > 2.5) { /* lava */ float f = texture(uVol, vec3(w.x, 2., w.z) / 130.).a * .6 + texture(uVol, vec3(w.z, 7., w.x) / 41.).r * .4, k = smoothstep(.40, .62, f + smoothstep(3., 0., dp) * .10); vec3 hot = mix(uW1, uW3, smoothstep(.40, .22, f)); c = mix(hot, uW2, k); c += uW1 * .3 * smoothstep(.5, .4, f) ; gl_FragColor = airy(c, w, 1.); return; }
  float ice = step(1.5, uKind); vec3 n = normalize(vec3(-g.x * uWave.x, .30, -g.y * uWave.x)); n = mix(n, normalize(vec3(-g.x * .05, 1., -g.y * .05)), ice); float nr = 1. - fw; vec3 m = vec3(e.x + n.x * .34 * nr - e.z * fg.x * fw * uWave.x, -e.y + abs(n.z) * .05 * nr, e.z + n.z * .34 * nr + e.x * fg.x * fw * uWave.x); m.y = max(.003, m.y + abs(n.x) * .22 * nr + max(0., fg.y + .012) * fw * uWave.x * 1.6 * min(1., ry * 14.)); vec3 R = textureCube(uMirror, normalize(m)).rgb; float fr = pow(1. - max(0., -e.y), 4.); fr = (.05 + .82 * fr) * (1. - .28 * fw * smoothstep(.5, .7, s1 * .5 + s2 * .5));
  float deep = smoothstep(0., 5., dp); vec3 body = mix(uW1, uW2, deep) * (cSky * .85 + cSun * .55 * s * max(0., uL.y + .25)); c = mix(body, R, clamp(fr * uWave.z, 0., .96));
  if (ice > 0.) { float cr = abs(texture(uVol, vec3(w.x, 1., w.z) / 150.).a - .5), c2 = abs(texture(uVol, vec3(w.z, 6., w.x) / 62.).a - .5), fl = texture(uVol, vec3(w.x, 3., w.z) / 95.).r; vec3 i = mix(uW1, uW2, smoothstep(.35, .65, fl)); i = mix(i, uW3, max(smoothstep(.018, 0., cr), .55 * smoothstep(.012, 0., c2)) * .8); i = mix(i, uW3, smoothstep(.56, .72, fl) * .75); c = i * (cSky * .95 + cSun * s * max(.15, uL.y)); c = mix(c, R, (.12 + .55 * pow(1. - max(0., -e.y), 4.)) * (1. - smoothstep(.56, .72, fl) * .7)); }
  else { vec3 h = normalize(vec3(n.x, n.y * 2.2, n.z)); vec3 rr = reflect(e, h); c += cSun * s * pow(max(0., dot(rr, uL)), 90.) * .7; float foam = smoothstep(1.1, .1, dp + (r0 - .5) * 2.2) + smoothstep(.10, .0, abs(fract(dp * .32 + (r0 - .5) * .7) - .5)) * smoothstep(5.5, 1.5, dp) * .55; c = mix(c, uW3 * (cSky * .9 + cSun * s * .5), clamp(foam, 0., 1.) * .75); a = mix(.55, 1., smoothstep(0., 1.6, dp)); }
  vec4 o = airy(c, w, 1.); gl_FragColor = o * a; }`,Sx=`varying vec3 w, n; varying vec2 u; varying float vL;
#ifdef FARTREE
attribute vec4 aAt, aSpec; uniform vec3 uEye; varying float vF;
void main() { vec3 c = aAt.xyz; vec2 k = normalize(c.xz - uEye.xz + 1e-4); vec3 r = vec3(-k.y, 0., k.x); vec3 p = c + r * position.x * aAt.w * aSpec.w + vec3(0., position.y * aAt.w, 0.); w = p; n = vec3(-k.x * .5, .8, -k.y * .5); u = vec2((uv.x + aSpec.x) , uv.y); vL = aSpec.y; vF = aSpec.z; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }
#else
void main() { mat4 M = modelMatrix;
#ifdef USE_INSTANCING
  M = M * instanceMatrix;
#endif
  vec4 W = M * vec4(position, 1.); w = W.xyz; mat3 m = mat3(M); n = normalize(m * (normal / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])))); u = uv; vL = 1.; gl_Position = projectionMatrix * viewMatrix * W; }
#endif`,bx=`precision highp sampler3D; uniform sampler3D uVol; ${$r} ${xu} ${vu} uniform sampler2D map; uniform vec3 uTint, uGlowC, uLavaC; uniform float uClip, uShine, uTree, uWater, uLava, uSnowT; uniform vec3 uSnowC; varying vec3 w, n; varying vec2 u; varying float vL;
#ifdef FARTREE
varying float vF;
#endif
void main() { if (w.y < uClip) discard; vec4 c = texture2D(map, u);
#ifdef FARTREE
  { vec2 t = u * vec2(textureSize(map, 0)), x = dFdx(t), y = dFdy(t); c.a *= 1. + max(0., .5 * log2(max(dot(x, x), dot(y, y)))) * .42; }
#endif
  if (c.a < (uTree > 0. ? .5 : .02)) discard; vec3 N = normalize(n); float D = dot(N, uL), d = max(0., D), s; vec3 K = c.rgb * uTint;
  if (uTree > 0.) { s = vL * lit(w + uL * 1.6, vec3(0.)) * cloudy(w); d = .38 + .62 * max(0., D * .5 + .5); { float g = dot(c.rgb, vec3(.33)); K = mix(K, uSnowC * (.35 + 1.1 * g), uSnowT * .75 * smoothstep(.12, .5, g + N.y * .12)); } } else s = d > 0. ? lit(w, N) * cloudy(w) : 0.; float glow = uTree > 0. ? 0. : clamp((1. - c.a) * 1.25, 0., 1.);
  vec3 v = K * (cSky * (.8 + .3 * N.y) + uGround * (1. - N.y) * .3 + cSun * d * s * 1.15); if (uLava > 0.) v += (K * .7 + .05) * uLavaC * exp(-max(0., w.y - uWater) / 9.) * uLava * .4 * (1.1 - N.y * .5); v = mix(v, c.rgb * 1.2, glow);
  if (uShine > 0.) { vec3 e = normalize(uEye - w); v += pow(max(0., dot(reflect(-e, N), uL)), 24.) * cSun * .6 * s; v += c.rgb * pow(1. - max(0., dot(N, e)), 3.) * .35; }
  gl_FragColor = airy(v, w, 1.); }`,Sl=class{constructor(t){this.r=t,t.outputColorSpace=Zn,t.toneMapping=rn,t.autoClear=!1,this.sets={},this.tiles=new Map;let e=new Os(dd(),64,64,64);e.format=xn,e.minFilter=He,e.magFilter=ue,e.wrapS=e.wrapT=e.wrapR=Pi,e.generateMipmaps=!0,e.needsUpdate=!0;let n=this.u={};for(let o of["uTop","uMid","uLow","uGlow","uAnti","uSun","uNebA","uNebB","uMilkC","uDiscC","uAurA","uAurB","uLit","uDark","uRim","uPlumeC","uPlumeG","uEye","uL","cSun","cSky","uGround","uR1","uR2","uR3","uR4","uSnowC","uWoodC","uGlowC","uTa","uTb","uLavaC","uW1","uW2","uW3","uF","uU","uRt"])n[o]={value:Dn()};for(let o of["uAirK","uNeb","uMilk","uDisc","uAur","uAur2","uCir","uCir2","uCum","uCum2","uCum3","uPlume","uSea","uBow","uHaze","uShade","uSnow","uRock","uWood","uWave"])n[o]={value:Rd()};for(let o of["uB0","uB1","uB2","uB3"])n[o]={value:Array.from({length:cn},()=>Rd())};for(let o of["uBa","uBb","uBc","uBr","uBl"])n[o]={value:Array.from({length:cn},()=>Dn())};Object.assign(n,{uVol:{value:e},uWind:{value:new zt},uSteps:{value:56},uRain:{value:0},uSunM:{value:new ae},uSunD:{value:null},uSunS:{value:1/2048},uLand:{value:.5},uWater:{value:-1e9},uClip:{value:-1e9},uLava:{value:0},uKind:{value:1},uMirror:{value:null},gA:{value:null},gB:{value:null},gR:{value:null},uSnowT:{value:0}}),this.cam=new Je(90,1,1.2,16e3),this.cam.matrixAutoUpdate=!1,this.quad=new be(new jn(2,2)),this.quad.frustumCulled=!1,this.flat=new Vn,this.flat.add(this.quad),this.flatCam=new Qn;let s="uniform vec3 uF, uU, uRt; varying vec2 v; vec3 dir() { return normalize(uF + uRt * v.x + uU * v.y); }",r=(o,l={})=>new ye({uniforms:{...n,...l.u||{}},vertexShader:Cd,fragmentShader:o,depthTest:!1,depthWrite:!1,...l.m||{}});this.mSpace=r(`${cu} ${s} void main() { gl_FragColor = vec4(space(dir()), 1.); }`),this.mFront=r(`${nd} ${s} void main() { gl_FragColor = front(dir()); }`,{m:{transparent:!0,blending:Ir,blendSrc:Pr,blendDst:Ws,blendEquation:pi}}),this.grader=new ta(t),this.gu=this.grader.u;let a={...this.gu,tSky:{value:null},tLand:{value:null},uBloom:{value:null},uHas:{value:0},uDither:{value:1},uOn:{value:1}};this.mix=a,this.mOut=r(`${pu} ${s} uniform sampler2D tSky, tLand; uniform samplerCube uBloom; uniform float uHas, uDither, uOn; float h3(vec3 p) { p = fract(p * vec3(443.897, 441.423, 437.195)); p += dot(p, p.yzx + 19.19); return fract((p.x + p.y) * p.z); }
      void main() { vec2 t = v * .5 + .5; vec3 c = texture2D(tSky, t).rgb; vec4 l = texture2D(tLand, t); c = c * (1. - l.a) + l.rgb; vec3 d = dir(); if (uOn > .5) c = grade(c, uHas > .5 ? textureCube(uBloom, d).rgb * gB.w : vec3(0.), vec2(.5)); /* a grain finer than the eye sees keeps smooth skies from showing steps */ vec3 q = floor(d * 4096. + .5) / 611.; c += (vec3(h3(q), h3(q + 1.7), h3(q + 3.1)) + vec3(h3(q + 5.3), h3(q + 7.9), h3(q + 9.2)) - 1.) / 255. * uDither; gl_FragColor = vec4(clamp(c, 0., 1.), 1.); }`,{u:a}),this.mPick=r(`${s} uniform sampler2D tSky, tLand; void main() { vec2 t = v * .5 + .5; vec3 c = texture2D(tSky, t).rgb; vec4 l = texture2D(tLand, t); c = c * (1. - l.a) + l.rgb; float hi = max(c.r, max(c.g, c.b)), lo = min(c.r, min(c.g, c.b)), s = (hi - lo) / max(hi, 1e-3); float k = smoothstep(.62, 1.05, hi) * (.25 + .75 * smoothstep(.25, .75, s)); gl_FragColor = vec4(c * k, 1.); }`,{u:a}),this.mBlur=r(`${s} uniform samplerCube tFrom; uniform float uWide; void main() { vec3 d = dir(), a = normalize(cross(d, abs(d.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), b = cross(a, d); vec3 s = vec3(0.); float z = 0.; for (int i = 0; i < 48; i++) { float f = (float(i) + .5) / 48., r = sqrt(f) * uWide, t = float(i) * 2.39996; float k = exp(-f * 3.); s += textureCube(tFrom, d + (a * cos(t) + b * sin(t)) * r).rgb * k; z += k; } gl_FragColor = vec4(s / z, 1.); }`,{u:{tFrom:{value:null},uWide:{value:.1}}}),this.landMat=new ye({uniforms:n,vertexShader:xx,fragmentShader:_x}),this.waterMat=new ye({uniforms:n,vertexShader:yx,fragmentShader:Mx,transparent:!0,depthWrite:!1,blending:Ir,blendSrc:Pr,blendDst:Ws}),this.world=new Vn,this.stars=new Vn,this.rockTile()}target(t,{half:e=!1,ms:n=0,depth:s=!1,cube:r=!1,mips:a=!1}={}){let o={type:e?vn:an,depthBuffer:s,samples:n,minFilter:a?He:ue,magFilter:ue,generateMipmaps:a};return r?new us(t,o):new Ae(t,t,o)}rockTile(){let e=new Uint8Array(65536),n=new Float32Array(16384);for(let o=0;o<128;o++)for(let l=0;l<128;l++){let c=l/128*8,u=o/128*8,p=un(c,u,1,5,8,11),d=un(c,u,.5,3,8,23),m=1-Math.abs(un(c,u,1,4,8,37)-.5)*5,v=1-Math.abs(un(c+p*1.5,u,.5,4,8,71)-.5)*6;n[o*128+l]=p*.75+d*.35-Math.max(0,m)**3*.16-Math.max(0,v)**4*.2}let s=9,r=-9,a=[...n].sort((o,l)=>o-l);s=a[Math.floor(16384*.01)],r=a[Math.floor(16384*.99)];for(let o=0;o<16384;o++){let l=o%128,c=o/128|0;e[o*4]=Math.max(0,Math.min(1,(n[o]-s)/(r-s)))*255,e[o*4+1]=un(l/128*8,c/128*8,.5,4,8,91)*255,e[o*4+3]=255}this.u.gR.value=this.hard(e,128)}hard(t,e){let n=dl(t,{near:1,repeat:1,size:e});return n.minFilter=He,n.anisotropy=8,n}tile(t,e){let n=t+e;if(!this.tiles.has(n)){let s=Ad({kind:t,color:e,seed:5},4,256);this.tiles.set(n,this.hard(Td(s,vx,64),64))}return this.tiles.get(n)}look(t,e){let n=this.cam,s=Dn(e.f),r=Dn(e.up),a=new Y().crossVectors(s,r);this.u.uF.value.copy(s),this.u.uU.value.copy(r).multiplyScalar(t),this.u.uRt.value.copy(a).multiplyScalar(t*(this.aspect||1)),n.aspect=this.aspect||1,n.fov=Math.atan(t)*360/Math.PI,n.updateProjectionMatrix(),n.matrix.makeBasis(a,r,s.clone().negate()),n.matrix.setPosition(this.u.uEye.value),n.matrixWorld.copy(n.matrix),n.matrixWorldInverse.copy(n.matrix).invert(),n.matrixWorldNeedsUpdate=!1}pass(t,e,n=!1,s){this.quad.material=t,this.r.setRenderTarget(e,s),n&&this.r.clear(),this.r.render(this.flat,this.flatCam)}makeStars(t,e){if(this.stars.clear(),!t||!t.n)return;let n=new Qe(e+":stars"),s=Math.round(t.n),r=t.meteors||0,a=new Float32Array((s+r)*12),o=new Float32Array((s+r)*12),l=new Float32Array((s+r)*8),c=new Uint32Array((s+r)*6),u=Dn([0,1,0]),p=[[1,1,1],[.78,.86,1],[1,.92,.78],[1,.8,.68],[.7,.82,1]],d=t.milk?Dn(t.milk).normalize():null,m=0,v=(f,y,A,S)=>{for(let E=0;E<4;E++){let M=E&1?1:-1,g=E&2?1:-1,_=m*4+E;for(let C=0;C<3;C++)a[_*3+C]=f.getComponent(C)+y.getComponent(C)*M+A.getComponent(C)*g,o[_*3+C]=S[C];l[_*2]=M,l[_*2+1]=g}c.set([m*4,m*4+1,m*4+2,m*4+1,m*4+3,m*4+2],m*6),m++};for(let f=0;f<s;f++){let y;for(let _=0;_<30;_++){let C=n.range(-.02,1),T=n.f()*6.28319,L=Math.sqrt(1-C*C);if(y=Dn([Math.sin(T)*L,C,-Math.cos(T)*L]),!d||n.f()<.42+.9*Math.exp(-((y.dot(d)/.22)**2)))break}let A=Math.pow(n.f(),7),S=(85e-5+.0036*A)*(t.size??1),E=(.3+.7*n.f()**1.5+A)*Math.min(1,Math.max(0,y.y*6))*(t.bright??1),M=new Y().crossVectors(y,u).normalize(),g=new Y().crossVectors(M,y);v(y,M.multiplyScalar(S*2),g.multiplyScalar(S*2),(t.colors||p)[n.int(0,(t.colors||p).length-1)].map(_=>_*E))}for(let f=0;f<r;f++){let y=(t.meteorAt??0)+n.range(-1.1,1.1),A=n.range(.35,.8),S=Math.sqrt(1-A*A),E=Dn([Math.sin(y)*S,A,-Math.cos(y)*S]),M=new Y().crossVectors(E,u).normalize(),g=new Y().crossVectors(M,E),_=M.clone().multiplyScalar(.8).addScaledVector(g,-.6).normalize(),C=new Y().crossVectors(E,_),T=n.range(.05,.12);v(E,_.multiplyScalar(T),C.multiplyScalar(.0022),[2,2,2.2])}let x=new sn;x.setAttribute("position",new te(a,3)),x.setAttribute("color",new te(o,3)),x.setAttribute("uv",new te(l,2)),x.setIndex(new te(c,1)),this.starMat||=new ye({uniforms:this.u,vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1,side:Ke,blending:Cr,vertexShader:"uniform vec3 uEye; varying vec2 u; varying vec3 c; void main() { u = uv; c = color; gl_Position = projectionMatrix * viewMatrix * vec4(position * 5000. + uEye, 1.); }",fragmentShader:"varying vec2 u; varying vec3 c; void main() { float a = c.b > 1.99 ? pow(max(0., u.x * .5 + .5), 2.5) * exp(-u.y * u.y * 5.) * smoothstep(1., .96, u.x) : exp(-dot(u, u) * 5.5); gl_FragColor = vec4(c * a, 1.); }"});let h=new be(x,this.starMat);h.frustumCulled=!1,this.stars.add(h)}size(t){let e=this.lib[t];if(!e.dim){let n=new In;for(let s of e.parts)s.geo.computeBoundingBox(),n.union(s.geo.boundingBox);e.dim=[n.max.x-n.min.x,n.max.y,n.max.z-n.min.z]}return e.dim}dims(){let t={};for(let e in this.lib)t[e]=this.size(e);return t}set(t,e,n,s,r=1){this.S=t,this.lib=e,this.treeLib=n;let a=this.u,o=(D,B)=>a[D].value.set(...B);if(s!=="same"){for(let D of this.world.children)D.geometry.userData.own&&D.geometry.dispose(),D.isInstancedMesh&&D.dispose();this.world.clear()}let l=t.air;o("uTop",l.top),o("uMid",l.mid),o("uLow",l.low),o("uGlow",l.glow),o("uAnti",l.anti??l.mid),o("uSun",t.sunDir),o("uAirK",[l.reach??7,l.warm??.5,l.far??0,l.halo??1]),o("uHaze",[l.dist,l.pow??1.25,l.above??900,l.thin??.62]);let c=t.nebula;o("uNeb",c?[c.amount,c.size??1,c.at??0,0]:[0,1,0,0]),c&&(o("uNebA",c.a),o("uNebB",c.b));let u=t.milky;o("uMilk",u?[...u.axis,u.amount]:[0,1,0,0]),u&&o("uMilkC",u.color);let p=t.disc;o("uDisc",p?[p.size,p.soft??.02,p.bright??1,0]:[0,0,0,0]),p&&o("uDiscC",p.color);for(let D=0;D<cn;D++){let B=t.bodies?.[D],F=(G,z)=>a[G].value[D].set(...z);if(!B){F("uB0",[0,1,0,0]);continue}F("uB0",[...B.dir,B.size]),F("uB1",[...B.axis||[0,1,0],B.ring?.[1]??0]),F("uB2",[B.kind,B.veil??0,B.bands??3,B.ring?.[0]??0]),F("uB3",[B.rim??.3,B.shade??0,0,B.seed??.3]),F("uBa",B.a),F("uBb",B.b),F("uBc",B.c||B.a),F("uBr",B.ringColor||B.b),F("uBl",B.light||t.sunDir)}let d=t.aurora;o("uAur",d?[d.amount,d.tall??1,d.size??1,d.seed??0]:[0,1,1,0]),d&&(o("uAur2",[d.turn??0,d.folds??1,d.count??1,0]),o("uAurA",d.a),o("uAurB",d.b));let m=t.cirrus;o("uCir",m?[m.amount,m.stretch??1,m.size??1,m.turn??0]:[0,1,1,0]),m&&o("uCir2",[m.ripple??0,m.curl??1,m.alpha??.7,m.seed??0]);let v=t.clouds;o("uCum",v?[v.cover,v.size??1,v.dense??1,v.base??1.1]:[0,1,1,1]),v&&(a.uWind.value.set(...v.move||[0,0]),o("uCum2",[v.thick??.9,v.rag??.45,v.vary??1,v.seed??0]),o("uCum3",[v.absorb??2.4,v.haze??.085,v.under??.6,0]));let x=t.below;o("uSea",x?[x.cover,x.top,x.thick,x.size??1]:[0,1,1,1]),x&&!v&&o("uCum2",[1,1,1,x.seed??0]);let h=t.cloudColor||{};o("uLit",h.lit||[1,1,1]),o("uDark",h.dark||[.6,.68,.8]),o("uRim",h.rim||l.glow),o("uPlume",t.plume?[t.plume.at,t.plume.from,t.plume.lean??.5,t.plume.wide??1]:[0,0,0,0]),t.plume&&(o("uPlumeC",t.plume.color),o("uPlumeG",t.plume.glow)),o("uBow",[t.rainbow||0,0,0,0]),a.uRain.value=t.rain||0,this.makeStars(t.stars,t.seed);let f=t.land;o("uL",t.lightDir),o("cSun",t.light.sun),o("cSky",t.light.sky),o("uGround",t.light.bounce||[.1,.1,.08]),o("uShade",[t.cloudShade??.4,2600,(t.clouds?.seed??.2)%1,0]),["uR1","uR2","uR3","uR4"].forEach((D,B)=>o(D,f.rock.colors[B])),o("uRock",[f.rock.steep??.24,f.rock.bands??0,f.rock.band??420,0]);let y=f.snow;o("uSnow",y?[y.amount??1,y.from,y.soft??60,y.steep??.36]:[0,1e6,1,1]),o("uSnowC",y?.color||[.93,.96,1]);let A=f.wood;o("uWood",A?[A.amount,A.top,A.gap??.46,0]:[0,0,1,0]),o("uWoodC",A?.color||[.2,.3,.12]),o("uTa",f.tint?.[0]||[.92,.84,.86]),o("uTb",f.tint?.[1]||[1.22,1.06,1]),o("uGlowC",f.glow||[0,0,0]),o("uLavaC",f.lava?.color||[1,.4,.1]),a.uLava.value=f.lava?.light??0,a.uSnowT.value=f.snowTrees??0,a.gA.value=this.tile(...f.ground),a.gB.value=this.tile(...f.second),this.none=!!f.none;let S=s==="same"?this.plan:s||Qr(t,this.dims(),r);if(a.uEye.value.set(0,S.eyeY,0),a.uWater.value=f.water&&!f.none?S.wy:-1e9,a.uKind.value={water:1,ice:2,lava:3}[f.water?.kind]||1,f.water&&(o("uW1",f.water.a),o("uW2",f.water.b),o("uW3",f.water.c),o("uWave",[f.water.rough??.5,f.water.fine??1,f.water.mirror??1,0])),this.plan=S,s==="same")return this;let E=S,M=S,g=(D,B,F,G,z)=>{let V=new sn;V.userData.own=1,V.setAttribute("position",new te(D,3)),V.setAttribute("normal",new te(F,3)),V.setAttribute("aLand",new te(G,4)),V.setAttribute("uv",new te(new Float32Array(D.length/3*2),2)),V.setIndex(new te(B,1));let J=new be(V,z);return J.frustumCulled=!1,J.userData.land=1,this.world.add(J),J};f.none||g(M.P,M.I,M.N,M.A,this.landMat);for(let D of E.isles||[])g(D.P,D.I,D.N,D.A,this.landMat).userData.isle=1;let _=new Map;for(let D of E.pieces){let B=D.k+(D.s[0]<0?"-":"");_.has(B)||_.set(B,[]),_.get(B).push(D)}let C=new ae,T=new Cn,L=Dn([0,1,0]),N=(D,B,F,G)=>{let z=new Sr(D,B,F.length);return F.forEach((V,J)=>{C.compose(Dn([V.x,V.y,V.z]),T.setFromAxisAngle(L,V.r),Dn(G(V))),z.setMatrixAt(J,C)}),z.frustumCulled=!1,this.world.add(z),z};for(let[D,B]of _){let F=D.replace("-",""),G=e[F],z=/^gem|^ore/.test(F);for(let V of G.parts)N(V.geo,this.pieceMat(G.map,z,0,D.endsWith("-"),F),B,J=>J.s)}let I=new Map;for(let D of E.trees)I.has(D.k)||I.set(D.k,[]),I.get(D.k).push(D);for(let[D,B]of I){let F=n[D];F&&N(F.geo,this.pieceMat(F.map,!1,1,!1,"tree"+D),B,G=>[G.s,G.s,G.s])}E.far.length&&this.farTrees(E.far,n);let k=S.water;if(k){let D=new sn;D.userData.own=1,D.setAttribute("position",new te(k.P,3)),D.setAttribute("aDeep",new te(k.D,1)),D.setIndex(new te(k.I,1));let B=new be(D,this.waterMat);B.frustumCulled=!1,B.renderOrder=5,B.userData.water=1,this.world.add(B),this.hasWater=B}else this.hasWater=null;return this.counts={pieces:E.pieces.length,walls:S.walls,trees:E.trees.length,far:E.far.length,isles:E.isles?.length||0},this.sunPass(),this}pieceMat(t,e,n,s,r){this.mats||=new Map;let a=r+(s?"-":""),o=this.mats.get(a+t.uuid);return o||(o=new ye({uniforms:{...this.u,map:{value:t},uTint:{value:Dn([1,1,1])},uShine:{value:e?1:0},uTree:{value:n}},vertexShader:Sx,fragmentShader:bx,side:n?Ke:s?De:ti}),t.minFilter!==He&&!n&&(t.minFilter=He,t.anisotropy=4,t.needsUpdate=!0),this.mats.set(a+t.uuid,o)),o.uniforms.uTint.value.set(...(n?this.S.land.treeTint:e?this.S.land.gemTint:this.S.land.pieceTint)||[1,1,1]),s&&(o.side=De),o}farTrees(t,e){let n=[...new Set(t.map(v=>v.k))].filter(v=>e[v]),s=n.length,r=128,a=n.join();this.atlases||=new Map;let o=this.atlases.get(a);if(!o){let v=new Ae(r*s,r,{depthBuffer:!0,minFilter:Zt,magFilter:Zt}),x=new Vn,h=this.r,f={};h.setRenderTarget(v),h.setClearColor(0,0),h.clear();let y=new Uint8Array(r*s*r*4);n.forEach((E,M)=>{let g=e[E];g.geo.computeBoundingBox();let _=g.geo.boundingBox,C=_.max.y*1.01,T=Math.max(_.max.x,-_.min.x,_.max.z,-_.min.z)*1.01,L=new as(-T,T,C,0,-50,50);f[E]=[C,T];let N=new be(g.geo,new ye({side:Ke,uniforms:{map:{value:g.map}},vertexShader:"varying vec2 u; void main() { u = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:"uniform sampler2D map; varying vec2 u; void main() { vec4 c = texture2D(map, u, -2.); if (c.a < .5) discard; gl_FragColor = vec4(c.rgb, 1.); }"}));N.frustumCulled=!1,x.clear(),x.add(N),v.viewport.set(M*r,0,r,r),h.setRenderTarget(v),h.render(x,L)}),h.readRenderTargetPixels(v,0,0,r*s,r,y),v.dispose();let A=y.slice();n.forEach((E,M)=>{let g=[0,0,0],_=0;for(let C=0;C<r;C++)for(let T=0;T<r;T++){let L=(C*r*s+M*r+T)*4;if(y[L+3]>127){_++;for(let N=0;N<3;N++)g[N]+=y[L+N]}}for(let C=0;C<r;C++)for(let T=0;T<r;T++){let L=(C*r*s+M*r+T)*4;if(y[L+3]<128){for(let N=0;N<3;N++)A[L+N]=g[N]/_;A[L+3]=0}}});let S=new di(A,r*s,r);S.magFilter=Zt,S.minFilter=He,S.generateMipmaps=!0,S.needsUpdate=!0,o={t:S,dim:f},this.atlases.set(a,o)}let l=new Rr;l.userData.own=1,l.setAttribute("position",new te(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),l.setAttribute("normal",new te(new Float32Array(12).fill(0),3)),l.setAttribute("uv",new te(new Float32Array([0,0,1/s,0,0,1,1/s,1]),2)),l.setIndex([0,1,2,1,3,2]);let c=new Float32Array(t.length*4),u=new Float32Array(t.length*4),p=t.filter(v=>o.dim[v.k]);p.forEach((v,x)=>{let[h,f]=o.dim[v.k];c.set([v.x,v.y,v.z,h*v.s],x*4),u.set([n.indexOf(v.k)/s,v.l,v.f,f/h*(v.f>.5,1)],x*4)}),l.setAttribute("aAt",new Ni(c,4)),l.setAttribute("aSpec",new Ni(u,4)),l.instanceCount=p.length;let d=this.pieceMat(o.t,!1,1,!1,"far"+a);d.defines={FARTREE:1};let m=new be(l,d);m.frustumCulled=!1,m.userData.far=1,this.world.add(m)}sunPass(){let t=this.r,e=this.shadow??2048;this.sd||(this.sd=new Ae(e,e,{minFilter:Zt,magFilter:Zt}),this.sd.depthTexture=new Pn(e,e,ln),this.sd.depthTexture.minFilter=this.sd.depthTexture.magFilter=Zt,this.sm=new ye({side:Ke,colorWrite:!1,uniforms:{map:{value:null}},vertexShader:`varying vec2 u; void main() { u = uv; mat4 M = modelMatrix;
#ifdef USE_INSTANCING
M = M * instanceMatrix;
#endif
 gl_Position = projectionMatrix * viewMatrix * M * vec4(position, 1.); }`,fragmentShader:"void main() { gl_FragColor = vec4(1.); }"}));let n=this.none?620:520,s=new as(-n,n,n,-n,10,4200),r=this.u.uL.value;s.position.copy(r).multiplyScalar(2100).add(this.u.uEye.value),s.lookAt(this.u.uEye.value),s.updateMatrixWorld();let a=[];for(let o of this.world.children)(o.userData.water||o.userData.far)&&(o.visible=!1,a.push(o));this.world.overrideMaterial=this.sm,t.setRenderTarget(this.sd),t.clear(),r.y>0&&t.render(this.world,s),t.setRenderTarget(null),this.world.overrideMaterial=null;for(let o of a)o.visible=!0;this.u.uSunD.value=this.sd.depthTexture,this.u.uSunS.value=1/e,this.u.uLand.value=n/e*2.6,this.u.uSunM.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)}*skySteps(t,e,n){this.look(e,n);let s=t.height;this.r.setClearColor(0,0),this.pass(this.mSpace,t,!1),this.stars.children.length&&(this.r.setRenderTarget(t),this.r.render(this.stars,this.cam)),yield;try{t.scissorTest=!0;for(let r=0;r<s;){let a=Math.min(s-r,Math.max(32,this.rows||128));t.scissor.set(0,r,t.width,a),this.look(e,n),this.pass(this.mFront,t),r+=a,yield a}}finally{t.scissorTest=!1,t.scissor.set(0,0,t.width,s)}}drawSky(t,e,n){this.look(e,n),this.r.setClearColor(0,0),this.pass(this.mSpace,t,!1),this.stars.children.length&&(this.r.setRenderTarget(t),this.r.render(this.stars,this.cam)),this.pass(this.mFront,t)}drawLand(t,e,n){this.look(e,n),this.r.setRenderTarget(t),this.r.setClearColor(0,0),this.r.clear(),this.r.render(this.world,this.cam)}before(t){for(let e of this.beforeSteps(t));}*beforeSteps(t=384){let e=this.r,n=this.u;if(this.hasWater&&n.uKind.value<2.5){let r=t;if(this.mc?.width!==r){for(let u of[this.mc,this.ms,this.ml])u?.dispose();this.mc=this.target(r,{cube:!0,mips:!0}),this.ms=this.target(r,{half:!0}),this.ml=this.target(r,{ms:4,depth:!0})}let a=n.uEye.value.y,o=()=>{n.uClip.value=n.uWater.value-.3,this.hasWater.visible=!1,n.uMirror.value=null},l=()=>{n.uClip.value=-1e9,this.hasWater.visible=!0,n.uMirror.value=this.mc.texture},c=n.uSteps.value;this.mCopy||=new ye({uniforms:this.mix,vertexShader:Cd,depthTest:!1,depthWrite:!1,fragmentShader:"uniform sampler2D tSky, tLand; varying vec2 v; void main() { vec2 t = v * .5 + .5; vec4 l = texture2D(tLand, t); gl_FragColor = vec4(texture2D(tSky, t).rgb * (1. - l.a) + l.rgb, 1.); }"});for(let u=0;u<6;u++)o(),n.uSteps.value=Math.min(c,40),this.drawSky(this.ms,1,Ks[u]),n.uSteps.value=c,n.uEye.value.y=2*n.uWater.value-a,this.drawLand(this.ml,1,Ks[u]),n.uEye.value.y=a,this.mix.tSky.value=this.ms.texture,this.mix.tLand.value=this.ml.texture,this.pass(this.mCopy,this.mc,!1,u),l(),yield}this.mix.uHas.value=0;let s=this.S.grade||{};if(s.glow>0){this.bc||(this.bc=[this.target(96,{cube:!0}),this.target(96,{cube:!0})],this.bs=this.target(96,{half:!0}),this.bl=this.target(192,{ms:4,depth:!0}));let a=n.uSteps.value;for(let l=0;l<6;l++)n.uSteps.value=28,this.drawSky(this.bs,1,Ks[l]),n.uSteps.value=a,this.drawLand(this.bl,1,Ks[l]),this.mix.tSky.value=this.bs.texture,this.mix.tLand.value=this.bl.texture,this.pass(this.mPick,this.bc[0],!1,l),yield;let o=this.mBlur.uniforms;for(let[l,c,u]of[[0,1,.16],[1,0,.07]]){o.tFrom.value=this.bc[l].texture,o.uWide.value=u;for(let p=0;p<6;p++)this.look(1,Ks[p]),this.pass(this.mBlur,this.bc[c],!1,p)}this.mix.uBloom.value=this.bc[0].texture,this.mix.uHas.value=1}this.grader.set({...s,vignette:0})}face(t,e,n,s=2,r){let a=e/(e-1),o=Hi[t];(this.fn!==e||this.fs!==s)&&(this.ts?.dispose(),this.tl?.dispose(),this.ts=this.target(e,{half:!0}),this.tl=this.target(e*s,{ms:4,depth:!0}),this.fn=e,this.fs=s),this.drawSky(this.ts,a,o),this.drawLand(this.tl,a,o),this.look(a,o),this.mix.tSky.value=this.ts.texture,this.mix.tLand.value=this.tl.texture,this.pass(this.mOut,n,!1,r)}view(t,e,{yaw:n=0,pitch:s=12,fov:r=66,steps:a=30}={}){let o=this.r,l=this.u.uSteps.value,c=n*Math.PI/180,u=s*Math.PI/180,p={f:[Math.sin(c)*Math.cos(u),Math.sin(u),-Math.cos(c)*Math.cos(u)],up:[-Math.sin(c)*Math.sin(u),Math.cos(u),Math.cos(c)*Math.sin(u)]},d=Math.tan(r*Math.PI/360),m=t+"x"+e;if(this.u.uSteps.value=a,this.before(128),this.vk!==m){for(let f of["vs","vl","vo"])this[f]?.dispose();let h=(f={},y=1)=>{let A=this.target(8,f);return A.setSize(t*y,e*y),A};this.vs=h({half:!0}),this.vl=h({ms:4,depth:!0},2),this.vo=h(),this.vk=m}this.aspect=t/e,this.drawSky(this.vs,d,p),this.drawLand(this.vl,d,p),this.look(d,p),this.mix.tSky.value=this.vs.texture,this.mix.tLand.value=this.vl.texture,this.pass(this.mOut,this.vo),this.aspect=1,this.u.uSteps.value=l;let v=new Uint8Array(t*e*4),x=new Uint8ClampedArray(t*e*4);o.readRenderTargetPixels(this.vo,0,0,t,e,v),o.setRenderTarget(null);for(let h=0;h<e;h++)x.set(v.subarray((e-1-h)*t*4,(e-h)*t*4),h*t*4);return x}*faceSteps(t,e,n,s=2,r){let a=e/(e-1),o=Hi[t];(this.fn!==e||this.fs!==s)&&(this.ts?.dispose(),this.tl?.dispose(),this.ts=this.target(e,{half:!0}),this.tl=this.target(e*s,{ms:4,depth:!0}),this.fn=e,this.fs=s),yield*this.skySteps(this.ts,a,o),this.drawLand(this.tl,a,o),yield,this.look(a,o),this.mix.tSky.value=this.ts.texture,this.mix.tLand.value=this.tl.texture,this.pass(this.mOut,n,!1,r),yield}async soft(t,e,n){let s=this.r.getContext();try{for(;;){let r=performance.now(),a=t.next();if(a.done)return!0;let o=s.fenceSync?.(s.SYNC_GPU_COMMANDS_COMPLETE,0);for(s.flush(),await e();o&&s.clientWaitSync(o,0,0)===s.TIMEOUT_EXPIRED;)await e();if(o&&s.deleteSync(o),a.value){let l=performance.now()-r;this.rows=l<45?Math.min(1024,a.value*2):l>130?Math.max(32,a.value>>1):this.rows||128}if(n?.())return!1}}finally{t.return()}}bake(t=1024,e=2,n){this.before(Math.min(512,t/2));let s=this.target(t),r={};for(let a of Ce){this.face(a,t,s,e);let o=new Uint8Array(t*t*4),l=new Uint8Array(t*t*4);this.r.readRenderTargetPixels(s,0,0,t,t,o);for(let c=0;c<t;c++)l.set(o.subarray((t-1-c)*t*4,(t-c)*t*4),c*t*4);r[a]=l,n?.(a)}return s.dispose(),this.r.setRenderTarget(null),r}};var wx=i=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e};var Ex=(i,t)=>{let e=(u,[p,d])=>new u(t.buffer,t.byteOffset+p,d/u.BYTES_PER_ELEMENT),n=e(Uint16Array,i.p),s=e(Int8Array,i.nn),r=e(Uint16Array,i.u),a=new Float32Array(i.n*3),o=new Float32Array(i.n*3),l=new Float32Array(i.n*2);for(let u=0;u<a.length;u++)a[u]=n[u]*i.d[u%3]+i.lo[u%3],o[u]=s[u]/127;for(let u=0;u<l.length;u++)l[u]=r[u]/65535;let c=i.i&&e(i.w===2?Uint16Array:Uint32Array,i.i).slice();return{name:i.name,p:a,n:o,u:l,i:c}},Ax=async(i,t,e)=>{let n=new Blob([i.slice(t[0],t[0]+t[1])],{type:e}),s={premultiplyAlpha:"none",colorSpaceConversion:"none"};try{return await createImageBitmap(n,s)}catch{let r=new Image,a=URL.createObjectURL(n);return r.src=a,await r.decode(),r}};async function _u(i,t,e){let n=wx(i.data),s=i.head,r={},a=[],o=Object.keys(s.pieces),l=0,c=async(p,d)=>{let m=dl(await Ax(n,Array.isArray(p)?p:p.at,t?"image/jpeg":"image/png"),d);return a.push(m),m};for(let p of o){let d=s.pieces[p],m=r[p]=d.lamp?{lamp:d.lamp}:{},v=x=>{let h=Ex(x,n);return{name:x.name,geo:md(h),p:h.p}};t?(m.lods=d.lods.map(x=>x.map(v)),d.map&&(m.map=await c(d.map,{srgb:1}),m.nrm=await c(d.nrm),d.emi&&(m.emi=await c(d.emi,{srgb:1})),d.gls&&(m.gls=await c(d.gls)))):(m.parts=d.parts.map(v),d.map&&(m.map=await c(d.map,{near:1})),d.gls&&(m.gls=await c(d.gls,{near:1}))),e(++l/o.length),l%4===0&&await new Promise(x=>setTimeout(x))}let u=[];for(let p of s.ground)u.push(t?{hd:await c(p.map,{srgb:1,repeat:1}),nrm:await c(p.nrm,{repeat:1})}:{ps:await c(p.map,{near:1,repeat:1})});return{lib:r,ground:u,free(){for(let p of a)p.image?.close?.(),p.dispose();for(let p of Object.values(r))for(let d of p.lods||[p.parts])for(let m of d)m.geo.dispose()}}}async function Id(i){return(await _u(i,!1,()=>{})).lib}async function Pd(i){let t={head:{pieces:{},ground:[]},data:i.data};for(let[s,r]of Object.entries(i.head.trees))t.head.pieces[s]={parts:[{name:"tree",n:r.n,lo:r.lo,d:r.d,p:r.p,nn:r.nn,u:r.u,i:r.i,w:r.w}],map:r.map};let{lib:e}=await _u(t,!1,()=>{}),n={};for(let s in e){let r=e[s].parts[0].geo;n[s]={geo:r,map:e[s].map,H:i.head.trees[s].H}}return n}var ms=Math.PI/180,Si=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),ps=(i,t,e)=>i+(t-i)*e;var Mi=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255),yu=i=>"#"+i.map(t=>Math.round(Si(t)*255).toString(16).padStart(2,"0")).join(""),qi=(i,t)=>{let e=i*ms,n=t*ms;return[Math.sin(e)*Math.cos(n),Math.sin(n),-Math.cos(e)*Math.cos(n)]};var hn=i=>gl[i].map(Mi),Xi=(i,t,e=1)=>{if(!t&&e===1)return i;let n=t*ms,s=Math.cos(n),r=Math.sin(n),a=i[0]*.299+i[1]*.587+i[2]*.114,o=i[0]*.596-i[1]*.274-i[2]*.322,l=i[0]*.211-i[1]*.523+i[2]*.312,c=(o*s-l*r)*e,u=(o*r+l*s)*e;return[a+.956*c+.621*u,a-.272*c-.647*u,a-1.106*c+1.703*u].map(p=>Math.max(0,p))},bi={day:{name:"Blue day",el:46,air:{top:"#1f57b4",mid:"#5b9de4",low:"#c3e2f2",glow:"#fff3d2",anti:"#8fbdea",warm:.3,far:.1,halo:.8},sun:"#ffedc8",power:.78,amb:"#94a9c4",cloud:{lit:"#ffffff",dark:"#8ba3c6",rim:"#fff6dd"},clouds:{cover:.5,size:1,thick:1},cirrus:{amount:.35,alpha:.55},disc:{color:"#fff6dd",size:.021,soft:.05},look:"valley"},morning:{name:"Morning",el:17,air:{top:"#3566b6",mid:"#8fbde8",low:"#ffe3bd",glow:"#ffd08a",anti:"#d9b9d6",warm:.85,far:.5,halo:1},sun:"#ffd596",power:.95,amb:"#a3aeca",cloud:{lit:"#fff1d8",dark:"#8e97bd",rim:"#ffdc9d"},clouds:{cover:.42,size:1.1,thick:.8},cirrus:{amount:.5,alpha:.6},disc:{color:"#ffe7b0",size:.024,soft:.07},look:"valley"},golden:{name:"Golden hour",el:9,air:{top:"#3a5fa6",mid:"#a9b8cf",low:"#ffc873",glow:"#ff9d3c",anti:"#c79bb8",warm:.95,far:.6,halo:1.1},sun:"#ffb45c",power:1.05,amb:"#a29cb8",cloud:{lit:"#ffdcaa",dark:"#8a78a0",rim:"#ffb75c"},clouds:{cover:.46,size:1.15,thick:.9},cirrus:{amount:.62,alpha:.75},disc:{color:"#ffdf9a",size:.028,soft:.09},look:"canyon"},sunset:{name:"Sunset",el:3.4,air:{top:"#23306f",mid:"#9a5c96",low:"#ff8a4c",glow:"#ff5a2a",anti:"#8f5ea6",warm:1,far:.75,halo:1.15},sun:"#ff8748",power:1.05,amb:"#9483ae",cloud:{lit:"#ff9e6a",dark:"#4d3b72",rim:"#ffb45e"},clouds:{cover:.44,size:1.2,thick:.8},cirrus:{amount:.8,alpha:.85,ripple:.5},disc:{color:"#ffc77a",size:.034,soft:.1},look:"valley"},dusk:{name:"Dusk",el:-4,moonEl:34,air:{top:"#121a4a",mid:"#3d3a86",low:"#d9789a",glow:"#ff8a5c",anti:"#5b4a92",warm:.9,far:.6,halo:.9},sun:"#8f8fe0",power:.42,amb:"#5a5a94",cloud:{lit:"#e08fae",dark:"#2f2d63",rim:"#ff9a7a"},clouds:{cover:.34,size:1.1,thick:.7},cirrus:{amount:.7,alpha:.7},stars:{n:1500,bright:.8},night:1,look:"dusk"},night:{name:"Moonlight",el:38,air:{top:"#060b26",mid:"#12235a",low:"#3b5f9a",glow:"#7ea2dc",anti:"#20356e",warm:.4,far:.3,halo:.8},sun:"#8fb2ff",power:.56,amb:"#3c4c80",cloud:{lit:"#9db6ea",dark:"#121c42",rim:"#d4e2ff"},clouds:{cover:.36,size:1.1,thick:.8},cirrus:{amount:.3,alpha:.4},stars:{n:3600},milky:{amount:.75,color:"#8ea6ea"},night:1,look:"dusk"},polar:{name:"Northern lights",el:30,air:{top:"#040a1f",mid:"#0a2146",low:"#1f5a78",glow:"#4f9ab0",anti:"#12305a",warm:.3,far:.2,halo:.5},sun:"#9fd0ff",power:.5,amb:"#3f5f8c",cloud:{lit:"#8fb7d8",dark:"#0d1c38",rim:"#c4f0ff"},clouds:{cover:0,size:1.1,thick:.6},stars:{n:3800},aurora:{amount:1,a:"#3dffa0",b:"#a04bff"},night:1,look:"frost"},storm:{name:"Storm",el:24,air:{top:"#2b3646",mid:"#56677a",low:"#a7b3b2",glow:"#e9dfb8",anti:"#5e6f84",warm:.75,far:.2,halo:.7},sun:"#ffe9b4",power:.5,amb:"#7d8a99",cloud:{lit:"#c3cbd2",dark:"#2c3543",rim:"#f4e8bf"},clouds:{cover:.8,size:1.5,thick:1.3,absorb:3.4,under:.3,base:.9},rain:.6,shade:.7,look:"shore"},clearing:{name:"Clearing sky",el:21,air:{top:"#3c5f8e",mid:"#7fa3bf",low:"#dfe6da",glow:"#fff0c4",anti:"#8fa9c4",warm:.8,far:.1,halo:.8},sun:"#ffeabc",power:.72,amb:"#8a9ab0",cloud:{lit:"#f4f1ea",dark:"#5d6d86",rim:"#fff0c8"},clouds:{cover:.58,size:1.25,thick:1.2,absorb:3,under:.42},cirrus:{amount:.3,alpha:.5},shade:.6,look:"valley"},mist:{name:"Soft mist",el:28,air:{top:"#7f9cc0",mid:"#b4c8d8",low:"#e9ece6",glow:"#fff4da",anti:"#c4d2de",warm:.5,far:.1,halo:1},sun:"#fff0d2",power:.5,amb:"#a9b6c4",cloud:{lit:"#ffffff",dark:"#b4c0cf",rim:"#fff8e6"},clouds:{cover:.3,size:1.5,thick:.5},cirrus:{amount:.7,alpha:.5},disc:{color:"#fffaf0",size:.024,soft:.1},haze:.55,look:"shore"},candy:{name:"Candy sky",el:21,air:{top:"#5a6fe0",mid:"#c59af0",low:"#ffc9dc",glow:"#ffe3b0",anti:"#a6c4ff",warm:.7,far:.6,halo:1},sun:"#ffe0c0",power:.74,amb:"#b3a0d2",cloud:{lit:"#fff3f6",dark:"#c78fd8",rim:"#fff0c4"},clouds:{cover:.52,size:.95,thick:1.2},cirrus:{amount:.5,alpha:.6},disc:{color:"#fff3d4",size:.028,soft:.08},look:"dusk"},ember:{name:"Ember sky",el:13,air:{top:"#1d1018",mid:"#5a2320",low:"#e0622a",glow:"#ff9a3a",anti:"#6b2a2c",warm:.8,far:.5,halo:.9},sun:"#ff9a5a",power:.56,amb:"#6a4a52",cloud:{lit:"#c4644a",dark:"#1f1216",rim:"#ffa04c"},clouds:{cover:.62,size:1.35,thick:1,absorb:3},disc:{color:"#ffbf7a",size:.03,soft:.07},haze:.8,look:"ember"},alien:{name:"Alien teal",el:32,air:{top:"#0b2f4d",mid:"#1f8a8f",low:"#c9f0b4",glow:"#f7ffc0",anti:"#2a6fa0",warm:.6,far:.5,halo:.9},sun:"#eaffc4",power:.74,amb:"#6fa7a4",cloud:{lit:"#f0ffe0",dark:"#2f7c8c",rim:"#fbffd0"},clouds:{cover:.38,size:1,thick:.8},cirrus:{amount:.6,alpha:.6},stars:{n:500,bright:.6},look:"shore"},mars:{name:"Red planet",el:20,air:{top:"#5a3a3e",mid:"#b5764f",low:"#f2c08a",glow:"#ffe6c2",anti:"#a8685a",warm:.7,far:.3,halo:1},sun:"#ffd2a0",power:.8,amb:"#a07a70",cloud:{lit:"#ffdcb4",dark:"#a06a58",rim:"#fff0d4"},clouds:{cover:0},cirrus:{amount:.55,alpha:.5},stars:{n:350,bright:.5},disc:{color:"#fff2dc",size:.016,soft:.06},look:"canyon"},cosmos:{name:"Deep space",el:34,air:{top:"#05041a",mid:"#160f42",low:"#5b3a94",glow:"#c48aff",anti:"#2a2470",warm:.5,far:.4,halo:.6},sun:"#c9b0ff",power:.6,amb:"#55479a",cloud:{lit:"#c9a6ff",dark:"#1c1448",rim:"#f0d4ff"},clouds:{cover:0},stars:{n:4600},milky:{amount:.5,color:"#a98cff"},nebula:{amount:.85,a:"#b03ce0",b:"#2f8cff"},night:1,look:"dusk"}},Yi=(i,t,e={})=>({kinds:i,n:t,...e}),sa=["rockA","rockB","tableA","tableB","stepsA"],ri=["stoneA","stoneB","stoneC","rockB"],yi=["wallA","wallB","wallC","wallD","wallE","wallF","cornerA","cornerB"],gs={valley:{name:"Green valley",set:"valley",ground:["grass","#59762f"],second:["dirt","#7d5f43"],rock:{colors:hn("grey"),steep:.25},hills:{h:26,wide:420},cliffs:{h:20,at:.57,keys:yi},mount:{type:"alps",h:760,near:900,far:2300,open:.42},snow:{from:520,soft:90,steep:.4},wood:{amount:.85,top:330,color:"#3b5a26"},trees:Yi(["oak","oakB","birch","oak"],2600,{tall:1.1,cover:.5,top:300}),rocks:[[ri,30,60,420,.8,1.8],[sa,12,170,700,2.6,5]],bounce:"#2a3310"},alps:{name:"High mountains",set:"valley",ground:["grass","#5b7034"],second:["gravel","#8d8878"],rock:{colors:hn("blue"),steep:.22,bands:.2},hills:{h:40,wide:380},cliffs:{h:30,at:.58,two:1,keys:yi},mount:{type:"alps",h:1250,near:620,far:1900,open:.2,freq:1.15},snow:{from:400,soft:120,steep:.5},wood:{amount:1,top:300,color:"#25432c"},trees:Yi(["spruce","spruceB","pine","spruce"],3600,{tall:1.25,cover:.56,top:260}),rocks:[[ri,36,60,420,.9,2.2],[sa,14,170,700,3,5.5]],bounce:"#242b16"},autumn:{name:"Autumn hills",set:"valley",ground:["grass","#8a7a34"],second:["dirt","#80502c"],rock:{colors:hn("grey"),steep:.27},hills:{h:44,wide:420},cliffs:{h:16,at:.6,keys:yi},mount:{type:"old",h:620,near:700,far:2200,open:.15},wood:{amount:1,top:900,gap:.3,color:"#a5542a"},trees:Yi(["mapleRed","birchGold","mapleRed","birchGold"],4200,{tall:1.15,cover:.56,top:260}),rocks:[[ri,26,60,420,.8,1.8],[sa,8,200,700,2.6,4.6]],bounce:"#33260f"},blossom:{name:"Blossom hills",set:"shore",ground:["grass","#6f9440"],second:["grass","#d99bb4"],rock:{colors:hn("cream"),steep:.27},hills:{h:32,wide:360},cliffs:{h:18,at:.58,keys:yi},mount:{type:"old",h:560,near:800,far:2100,open:.4,freq:1.3},wood:{amount:.9,top:700,color:"#c986a6"},trees:Yi(["blossom","blossomB","blossom","birch"],3200,{tall:1.7,cover:.56,top:420}),rocks:[[ri,24,60,420,.8,1.7],[sa,9,180,700,2.4,4.4]],lake:{d:210,r:120},water:{kind:"water",a:"#6fc4c0",b:"#2a6f92",c:"#ffffff",y:-1.1,rough:.35,mirror:1.1},bounce:"#33300f"},canyon:{name:"Mesa desert",set:"canyon",ground:["sand","#b5713f"],second:["gravel","#9a5a3c"],rock:{colors:hn("rust"),steep:.2,bands:.75,band:330},hills:{h:14,wide:460},cliffs:{h:24,at:.6,keys:yi},mount:{type:"mesa",h:420,near:520,far:1500,open:.3},tint:[[.86,.9,.98],[1.08,1.06,1.06]],trees:null,rocks:[[ri,34,60,420,.8,2],[["spireA","spireB","rockA","tableB"],16,170,800,2.6,5,.06,1.2],[["archA"],3,190,420,3.4,5]],bounce:"#40230f"},dunes:{name:"Sand sea",set:"canyon",ground:["sand","#d3a363"],second:["sand","#c08a4a"],rock:{colors:hn("gold"),steep:2,bands:.5},hills:null,mount:{type:"dunes",h:330,near:260,far:1300,open:.12},tint:[[.95,.94,.92],[1.07,1.05,1]],trees:null,rocks:[[["spireA","spireB","rockA"],7,260,900,3,5.5,.14,1.1]],bounce:"#4a3010"},frost:{name:"Frozen lake",set:"frost",ground:["snow","#e6ebf0"],second:["snow","#c9d8e6"],rock:{colors:hn("blue"),steep:.3,bands:.2},hills:{h:30,wide:400},cliffs:{h:24,at:.58,keys:[...yi,"iceA"]},mount:{type:"alps",h:980,near:700,far:1900,open:.3},snow:{from:-50,soft:30,steep:.42},wood:{amount:.75,top:260,color:"#3f5a68"},trees:Yi(["spruce","spruceB","pine"],2600,{tall:1.2,cover:.5,top:220}),snowTrees:.8,rocks:[[ri,26,60,420,.8,2],[["iceB","rockA"],12,150,600,2,4],[["iceArch"],1,180,260,3,3.6]],lake:{d:95,r:170},water:{kind:"ice",a:"#5f97ba",b:"#94c2d9",c:"#eef8ff",y:-.8},bounce:"#3a4658"},lagoon:{name:"Island lagoon",set:"shore",ground:["grass","#5f8d36"],second:["sand","#e3cd9a"],rock:{colors:hn("cream"),steep:.3,bands:.3},hills:{h:20},sea:{kind:"ocean",isles:.6,high:130,beach:.3},mount:null,wood:{amount:.9,top:400,gap:.3,color:"#3f6e2c"},trees:Yi(["palm","palmB"],1700,{tall:1.9,cover:.8,top:46,steep:.6}),rocks:[[["archA","spireB","spireA","rockA"],9,170,700,3,5.4,.14,1.1]],rocksInWater:1,water:{kind:"water",a:"#5fe0d2",b:"#0c5f96",c:"#ffffff",y:0,rough:.55,mirror:1},eye:10,bounce:"#2a3a30"},ocean:{name:"Open ocean",set:"shore",ground:["grass","#5f7d36"],second:["sand","#d2ba84"],rock:{colors:hn("charcoal"),steep:.22,bands:.2},hills:{h:10},sea:{kind:"ocean",isles:.2,high:320,beach:.03},mount:null,trees:null,rocks:[[["spireA","spireB","archA"],3,420,900,4,7,.14,1.2]],rocksInWater:1,water:{kind:"water",a:"#3f9fae",b:"#0b3f6e",c:"#ffffff",y:0,rough:.8,mirror:1},eye:12,bounce:"#1c2c3a"},ember:{name:"Ember fields",set:"ember",ground:["dirt","#4a4447"],second:["gravel","#2e2a2d"],rock:{colors:hn("charcoal"),steep:.2,bands:.2},hills:{h:22,wide:330},cliffs:{h:20,at:.6,keys:yi},mount:{type:"volcano",h:700,near:900,far:2400,open:.1,n:4},lake:{d:190,r:135},sea:{kind:"lakes"},water:{kind:"lava",a:"#ff6a14",b:"#2a1512",c:"#ffd45a",y:-.4},lava:{color:"#ff5a18",light:.95},trees:null,rocks:[[ri,34,60,420,.8,2.2],[["lavaC","lavaC","spireA","rockA"],18,130,700,2,4.4]],glow:"#ff7a30",bounce:"#3a1408"},crystal:{name:"Crystal lands",set:"dusk",ground:["grass","#3c7f78"],second:["dirt","#54407c"],rock:{colors:hn("violet"),steep:.24,bands:.55,band:260},hills:{h:26,wide:380},cliffs:{h:24,at:.58,keys:yi},mount:{type:"spires",h:620,near:500,far:1600,open:.25},wood:{amount:.5,top:160,color:"#2c5f72"},trees:null,rocks:[[ri,26,60,420,.8,2],[sa,10,170,700,2.4,4.6]],gems:[[["gemA","gemB","gemC","oreAmethyst"],26,80,620,1.5,3.4,.9]],glow:"#8a6bff",bounce:"#1c1c40"},karst:{name:"Stone pillars",set:"shore",ground:["grass","#4f7a3a"],second:["dirt","#7a6a48"],rock:{colors:hn("green"),steep:.3,bands:.25},hills:{h:24,wide:360},cliffs:{h:18,at:.6,keys:yi},mount:{type:"spires",h:700,near:420,far:1500,open:.12},wood:{amount:1,top:900,gap:.3,color:"#33562c"},trees:Yi(["pine","bamboo","willow","pineB"],2800,{tall:1.2,cover:.55,top:700}),rocks:[[ri,26,60,420,.8,2]],lake:{d:260,r:170},water:{kind:"water",a:"#5fb09a",b:"#1f5f62",c:"#ffffff",y:-1.2,rough:.3,mirror:1.1},bounce:"#1f2c14"},craters:{name:"Crater plain",set:"canyon",ground:["dirt","#a35a3a"],second:["gravel","#7a4030"],rock:{colors:hn("rust"),steep:.24,bands:.35},hills:{h:16,wide:520},pits:16,mount:{type:"old",h:420,near:1e3,far:2600,open:.45},trees:null,rocks:[[ri,70,50,500,.7,2.2],[["rockA","rockB","spireB"],14,160,800,2.4,5]],bounce:"#3a1c10"},isles:{name:"Islands in the sky",none:1,set:"valley",ground:["grass","#5f8d34"],second:["dirt","#7d5f43"],rock:{colors:hn("grey"),steep:.3,bands:.35,band:90},trees:Yi(["oak","birch","blossom","maple"],1,{tall:1}),islands:{n:17,keys:["rockA","rockB","stoneA","stoneC","spireA"]},eye:60,sea:null,below:1,bounce:"#5a6470"}},Tx=[["Green valley","valley","day",{}],["Alpine morning","alps","morning",{clouds:{cover:.36}}],["Autumn gold","autumn","golden",{}],["Blossom lake","blossom","candy",{}],["Mesa sunset","canyon","sunset",{planet:"ringed",planetEl:31,clouds:{cover:.26}}],["Sand sea","dunes","golden",{}],["Desert stars","dunes","night",{moon:.05}],["Frozen lights","frost","polar",{}],["Winter day","frost","day",{clouds:{cover:.4}}],["Island lagoon","lagoon","day",{clouds:{cover:.56}}],["Pirate moon","ocean","night",{moon:.11}],["Ocean storm","ocean","storm",{}],["Ember fields","ember","ember",{plume:1}],["Crystal night","crystal","cosmos",{planet:"gas"}],["Sky islands","isles","morning",{}],["Candy islands","isles","candy",{planet:"moonlet"}],["Misty pillars","karst","mist",{}],["Red planet","craters","mars",{planet:"moons"}],["Alien pillars","karst","alien",{planet:"ringed"}],["After the rain","alps","clearing",{rainbow:1,sunTurn:180}]],Rx={gas:i=>[{kind:2,a:"#c9804e",b:"#f2d0a0",c:"#8a4a34",bands:i.range(2.2,4),size:i.range(.16,.3),ring:i.chance(.35)}],ringed:i=>[{kind:2,a:"#d9b07a",b:"#f6e2b8",c:"#b07a4e",bands:i.range(2,3.6),size:i.range(.11,.19),ring:!0}],moons:i=>[{kind:1,a:"#b8aaa0",b:"#8a7c74",size:i.range(.05,.08)},{kind:1,a:"#d8c8b8",b:"#a08e80",size:i.range(.018,.03)}],moonlet:i=>[{kind:1,a:"#f0d8f4",b:"#c8a2dc",size:i.range(.09,.15)},{kind:1,a:"#d4e4ff",b:"#a2b8ec",size:i.range(.03,.05)}],land:i=>[{kind:3,a:"#2a66b0",b:"#5f9a4a",c:"#8fc8ff",size:i.range(.14,.26)}]};function Dd(i,t){let e=new Qe(t+":recipe"),n=bi[i.sky],s=gs[i.land],r=(O,X)=>e.range(O,X),a=i.hue??0,o=O=>Xi(Array.isArray(O)?O:Mi(O),a),l=i.extra||{},c=!!n.night,u=0,p=new Qe([t,i.land,i.sky].join(":")+":clouds"),d=(O,X)=>p.range(O,X),m=i.sunHeight??n.el,v=i.sunTurn??40,x=qi(v,m),h=Si(1-m/14),f=c&&n.moonEl!==void 0?qi(v+130,n.moonEl):x,y=c?f:qi(v,Math.max(m,5.5)),A=n.air,S={top:o(A.top),mid:o(A.mid),low:o(A.low),glow:o(A.glow),anti:o(A.anti),warm:A.warm,far:A.far,halo:A.halo,reach:l.reach??r(5.4,8.5),dist:ps(9e3,1150,Math.pow(i.haze??.4,.55))*(n.haze?ps(1,.55,n.haze):1),pow:1.15,above:1100,thin:.55},E={...n.clouds||{},...l.clouds||{}},M=i.clouds??E.cover??0,g=M>.02?{cover:.16+M*.74,size:(E.size??1)*ps(.3,1.1,(i.cloudSize??1)/2),thick:(E.thick??1)*ps(.7,1.25,(i.cloudSize??1)/2),dense:E.dense??1.4,base:E.base??1.15,rag:E.rag??.85,vary:(E.vary??1.1)*d(.8,1.35),move:[d(0,60),d(0,60)],seed:(r(0,9),d(0,9)),absorb:E.absorb??2.3,under:E.under??.62,haze:.075}:null,_=i.highClouds??0,C=_>.02?{amount:_,alpha:n.cirrus?.alpha??.6,stretch:r(1.2,3.2),size:r(1.1,2.1),turn:r(0,3.14),curl:r(.3,1.1),ripple:(n.cirrus?.ripple??0)*(e.chance(.6)?1:0),seed:(r(0,1),d(0,1))}:null,T=[],L=i.moon??0;if(c&&(n.moonEl===void 0||L>0)&&L>=0&&T.push({kind:1,dir:f,size:L||.035,a:o("#f4f1e6"),b:o("#c2c4cc"),c:o("#cfdcff"),rim:.75,shade:.85,seed:r(0,1),veil:.02,light:(()=>{let O=qi(r(0,360),r(10,60)),X=O.map((ot,it)=>ot*.8-f[it]*.75),nt=Math.hypot(...X);return X.map(ot=>ot/nt)})()}),i.planet&&i.planet!=="none")for(let[O,X]of Rx[i.planet](e).entries()){if(T.length>=3)break;let nt=l.planetAt!==void 0?l.planetAt+O*9:O?u+r(-70,70):u+(Math.abs((v-u+540)%360-180)<30?v>u?-34:34:r(-26,26)),ot=X.size*ps(.45,1.7,i.planetSize??.5),it=Math.max(ot/ms*.35,l.planetEl!==void 0?l.planetEl+O*5:r(17,32)+(O?r(4,16):0)),Ct=kt=>kt&&Xi(Mi(kt),(i.planetColor??0)+a),re=X.ring&&[r(1.25,1.5),r(2,2.6)],Tt=r(-.9,.9);T.push({kind:X.kind,dir:qi(nt,it),size:ot,a:Ct(X.a),b:Ct(X.b),c:Ct(X.c||X.b),ringColor:Ct(X.b),ring:re,axis:(()=>{let kt=qi(nt,it),Kt=r(.16,.34),Ut=[Tt*.45,1,Kt*(kt[2]<0?1:-1)],pe=Math.hypot(...Ut);return Ut.map(oe=>oe/pe)})(),bands:X.bands,rim:.55,seed:r(0,1),veil:c?.04:.24,shade:c?.2:X.ring?.55:.85,light:(()=>{let kt=qi(nt,it),Kt=c?qi(nt+75,30):x,Ut=Kt.map((oe,on)=>oe-kt[on]*.55),pe=Math.hypot(...Ut);return Ut.map(oe=>oe/pe)})()})}let N=i.stars??0,I=(()=>{let O=r(0,6.28),X=r(.5,.95);return[Math.sin(O)*X,Math.sqrt(1-X*X),-Math.cos(O)*X]})(),k=N>.02?{n:5200*N,bright:n.stars?.bright??1,milk:n.milky?I:null,meteors:l.meteors??(c&&e.chance(.25)?2:0)}:null,D={seed:t,sunDir:x,lightDir:y,air:S,clouds:g,cirrus:C,bodies:T,stars:k,milky:n.milky&&N>.2?{axis:I,amount:n.milky.amount*Si(N*1.4),color:o(n.milky.color)}:null,nebula:i.nebula>.02?{amount:i.nebula,size:r(.8,1.35),at:r(0,9),a:o(n.nebula?.a||"#a044e0"),b:o(n.nebula?.b||"#2f8cff")}:null,aurora:i.aurora>.02?{amount:i.aurora,tall:r(.8,1.5),size:r(.8,1.4),seed:r(0,1),turn:r(0,3.1),folds:r(.8,1.5),count:r(.7,1.1),a:o(n.aurora?.a||"#3dffa0"),b:o(n.aurora?.b||"#a04bff")}:null,disc:n.disc&&!c&&m>-2?{...n.disc,color:o(n.disc.color),bright:1}:null,cloudColor:{lit:o(n.cloud.lit),dark:o(n.cloud.dark),rim:o(n.cloud.rim)},cloudShade:n.shade??.38,rain:i.rain??n.rain??0,rainbow:i.rainbow||0},B=n.power*ps(1,.92,h),F=o(n.sun).map(O=>O*B),G=o(n.amb);D.light={sun:F,sky:G,bounce:s.bounce&&Mi(s.bounce).map((O,X)=>O*(F[X]*.8+G[X]))};let z=O=>Si((O??.5)*2,0,2),V=O=>[O[0],yu(Xi(Mi(O[1]),a*.8))],J={...s,hero:u*ms,ground:V(s.ground),second:V(s.second),rock:{...s.rock,colors:s.rock.colors.map(O=>Xi(O,a*.8))},eye:s.eye??8};if(s.mount&&(J.mount={...s.mount,h:s.mount.h*z(i.mountains)*r(.85,1.15),open:Si((s.mount.open??0)+r(-.1,.1),0,.8),freq:(s.mount.freq??1)*r(.85,1.2)},s.snow&&(J.snow={...s.snow,from:s.snow.from*(s.snow.from>0?r(.8,1.2):1)})),s.hills&&(J.hills={...s.hills,h:s.hills.h*z(i.hills)}),s.cliffs&&((i.rocks??.5)<.08?J.cliffs=null:J.cliffs={...s.cliffs,h:s.cliffs.h*r(.85,1.2),at:s.cliffs.at+(.5-(i.rocks??.5))*.12}),s.trees&&(J.trees={...s.trees,n:Math.round(s.trees.n*z(i.trees)),cover:Si((s.trees.cover??.5)+((i.trees??.5)-.5)*.5,.15,.9),kinds:i.treeKinds||s.trees.kinds}),s.wood&&(J.wood={...s.wood,amount:s.wood.amount*Si(z(i.trees)),color:Xi(Mi(s.wood.color),a*.8)}),s.rocks&&(J.rocks=s.rocks.map(([O,X,...nt])=>[O,Math.round(X*z(i.rocks)),...nt])),s.glow&&(J.glow=o(s.glow).map(O=>O*.9)),s.lava&&(J.lava={...s.lava,color:o(s.lava.color)}),s.water&&(J.water={...s.water,a:o(s.water.a),b:o(s.water.b),c:Mi(s.water.c)}),s.gems&&(J.gems=i.crystals>.02?s.gems.map(([O,X,...nt])=>[O,Math.round(X*i.crystals*2),...nt]):null),s.lake&&(J.lakeAt=(u+r(-50,50))*ms),s.sea?.kind==="lakes"&&(J.sea=s.sea),a){let O=Xi([1,1,1].map((X,nt)=>.5),0);J.pieceTint=null}s.islands&&(J.islands={...s.islands,n:Math.round(s.islands.n*ps(.5,1.6,i.islands??.5)),trees:z(i.trees)}),D.land=J,s.below&&(D.below={cover:.62,top:.32,thick:.5,size:r(.8,1.2),seed:r(0,9)}),(l.plume||i.plume)&&(D.plume={at:u*ms,from:.3*z(i.mountains),lean:r(-.7,.7),wide:r(.7,1.1),color:o("#4a3436"),glow:o("#ff7a2a")});let tt={...pd[n.look]},vt=(i.vivid??.5)-.5;return D.grade={...tt,vignette:0,vibrance:(tt.vibrance??0)*.7+vt*1.1,saturation:(tt.saturation??0)+vt*.25,contrast:(tt.contrast??0)*.8,exposure:(tt.exposure??0)*.6+((i.bright??.5)-.5)*1.4,shadowColor:yu(Xi(Mi(tt.shadowColor),a)),lightColor:yu(Xi(Mi(tt.lightColor),a)),shadowAmount:(tt.shadowAmount??0)*.6,lightAmount:(tt.lightAmount??0)*.6},D}function bl(i,t,e={},n=28){let s=bi[t];return{land:i,sky:t,extra:e,sunHeight:Math.round(s.el),sunTurn:e.sunTurn??n,clouds:e.clouds?.cover??s.clouds?.cover??0,cloudSize:1,highClouds:s.cirrus?.amount??0,stars:Math.min(1,(s.stars?.n??0)/5200),aurora:s.aurora?.amount??0,nebula:s.nebula?.amount??0,planet:e.planet||"none",planetSize:.5,planetColor:0,moon:e.moon??0,haze:.4,mountains:.5,hills:.5,trees:.5,rocks:.5,crystals:gs[i].gems?.5:0,islands:.5,hue:0,vivid:.5,bright:.5,rainbow:e.rainbow??0,rain:s.rain??0}}function Cx(i,t="a"){let[e,n,s,r]=Tx[i],a=new Qe(t+":theme"+i),o=bl(n,s,r);return o.sunTurn=r.sunTurn!==void 0?r.sunTurn+Math.round(a.range(-24,24)):Math.round(a.range(18,40)*a.sign()),{name:e,seed:t,p:o}}var Ix=[["day",5],["morning",4],["golden",4],["sunset",4],["dusk",3],["night",3],["polar",1.5],["storm",2],["clearing",2],["mist",2],["candy",2],["alien",1.6],["cosmos",1.6]],Px={ember:[["ember",6],["sunset",2],["storm",1.5],["night",1.5],["cosmos",1],["mars",1]],crystal:[["cosmos",4],["dusk",3],["night",3],["candy",2],["alien",2],["polar",2],["sunset",1]],craters:[["mars",5],["cosmos",3],["sunset",1.5],["night",1.5],["alien",1.5],["ember",1]],frost:[["polar",5],["day",3],["morning",3],["dusk",2],["night",3],["mist",2],["storm",1],["candy",1],["clearing",2]],canyon:[["sunset",5],["golden",4],["day",3],["dusk",3],["night",3],["storm",1],["mars",1],["cosmos",1.5],["alien",1]],dunes:[["golden",4],["sunset",4],["night",4],["day",3],["dusk",3],["cosmos",2],["morning",2],["mars",1]],isles:[["morning",4],["day",4],["candy",4],["sunset",3],["golden",3],["dusk",3],["cosmos",3],["night",2],["alien",2],["storm",1]]},Lx={cosmos:.75,alien:.6,mars:.7,dusk:.35,sunset:.28,candy:.4,ember:.25,night:.18};function wl(i,{land:t,sky:e}={}){let n=new Qe(i+":roll"),s=t||n.weighted([["valley",4],["alps",4],["autumn",3],["blossom",3],["canyon",4],["dunes",3],["frost",4],["lagoon",4],["ocean",3],["ember",3],["crystal",4],["karst",3],["craters",2.5],["isles",4]]),r=e||n.weighted(Px[s]||Ix),a=bi[r],o={};s==="ember"&&(o.plume=n.chance(.75)?1:0);let l=r==="clearing"&&n.chance(.6);l&&(o.rainbow=1,o.sunTurn=180+Math.round(n.range(-26,26))),n.chance(Lx[r]??.05)&&(o.planet=n.pick(["gas","ringed","moons","moonlet","land"])),a.night&&a.moonEl===void 0&&n.chance(.4)&&(o.moon=+n.range(.045,.13).toFixed(3));let c=bl(s,r,o),u=(p,d)=>+n.range(p,d).toFixed(2);return l||(c.sunTurn=n.chance(.72)?Math.round(n.range(14,46)*n.sign()):Math.round(n.range(60,180)*n.sign())),c.sunHeight=Math.round(a.el*n.range(.7,1.35)),c.clouds&&(c.clouds=Si(+(c.clouds+u(-.16,.18)).toFixed(2),.08,.95)),c.cloudSize=u(.5,1.6),c.highClouds=Si(+(c.highClouds+u(-.3,.3)).toFixed(2),0,1),c.haze=u(.22,.62),c.mountains=u(.28,.82),c.hills=u(.3,.8),c.trees=u(.2,.85),c.rocks=u(.3,.75),c.islands=u(.25,.85),c.crystals&&(c.crystals=u(.35,.9)),c.planetSize=u(.3,.85),c.planet!=="none"&&(c.planetColor=n.chance(.55)?Math.round(n.range(-180,180)):0),c.aurora&&(c.aurora=u(.7,1)),n.chance(a.night||r==="alien"||r==="candy"||s==="crystal"?.3:.1)&&(c.hue=Math.round(n.range(-70,70))),c.vivid=u(.38,.66),{name:Mu(s,r,n),seed:String(i),p:c}}var Dx={day:["Bright","Sunny","Clear","Breezy"],morning:["Early","Morning","Dewy","Waking"],golden:["Golden","Honey","Amber","Warm"],sunset:["Sunset","Evening","Burning","Last light"],dusk:["Dusky","Twilight","Violet","Quiet"],night:["Moonlit","Midnight","Starry","Silver"],polar:["Northern","Glowing","Aurora","Polar"],storm:["Stormy","Heavy","Thunder","Dark"],clearing:["Fresh","Washed","Rainbow","Clearing"],mist:["Misty","Pale","Hushed","Foggy"],candy:["Candy","Cotton","Sugar","Rosy"],ember:["Ember","Ashen","Smoking","Molten"],alien:["Alien","Emerald","Distant","Strange"],mars:["Red","Rusty","Dusty","Martian"],cosmos:["Cosmic","Nebula","Astral","Deep"]},Nx={valley:["Valley","Meadow","Pasture"],alps:["Peaks","Summit","Range"],autumn:["Woods","Maples","Hollow"],blossom:["Orchard","Blossoms","Garden"],canyon:["Mesa","Canyon","Buttes"],dunes:["Dunes","Sands","Desert"],frost:["Lake","Tundra","Icefield"],lagoon:["Lagoon","Atoll","Bay"],ocean:["Ocean","Sea","Tide"],ember:["Volcano","Caldera","Lava fields"],crystal:["Crystals","Geode","Spires"],karst:["Pillars","Towers","Gorge"],craters:["Craters","Plain","Outpost"],isles:["Islands","Skylands","Drift"]},Mu=(i,t,e)=>e.pick(Dx[t])+" "+e.pick(Nx[i]).toLowerCase(),Su={day:["Day",["day","morning","clearing","mist"]],sunset:["Sunset",["golden","sunset","dusk"]],night:["Night",["night","polar","cosmos"]],storm:["Storm",["storm","ember"]],fantasy:["Fantasy",["candy","alien","mars","cosmos"]]},Ld=[[9,"b"],[4,"g"],[7,"a"],[0,"b"],[13,"b"],[15,"b"],[12,"d"],[19,"f"],[3,"c"],[10,"c"],[2,"b"],[16,"b"],[17,"a"],[14,"a"],[11,"b"],[6,"b"],[18,"a"],[1,"c"],[5,"e"],[8,"a"]],Fx={52:"52b"},El=i=>i<Ld.length?Cx(...Ld[i]):wl("sky"+(Fx[i]||i));var Nd={arrow_down_to_line:'<path fill="currentColor" d="M14 13a1 1 0 1 1 0 2H2a1 1 0 1 1 0-2zM8 1a1 1 0 0 1 1 1v5.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L7 7.586V2a1 1 0 0 1 1-1"></path>',arrow_clockwise:'<path fill="currentColor" d="M7.542 1.014A7 7 0 0 1 14 4.397V3a1 1 0 0 1 2 0v4a1 1 0 0 1-1 1h-4a1 1 0 0 1 0-2h1.582a5 5 0 0 0-4.91-2.99 5 5 0 1 0 4.658 7.49 1 1 0 0 1 1.732 1 7.002 7.002 0 0 1-12.007.196 7 7 0 0 1 1.16-8.806 7 7 0 0 1 4.327-1.876"></path>',plus:'<path fill="currentColor" d="M8 1a1 1 0 0 1 1 1v5h5a1 1 0 1 1 0 2H9v5a1 1 0 1 1-2 0V9H2a1 1 0 0 1 0-2h5V2a1 1 0 0 1 1-1"></path>',dice:'<path fill="currentColor" d="M13.5 5A1.5 1.5 0 0 1 15 6.5v7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 5 13.5V12h4.5A2.5 2.5 0 0 0 12 9.5V5z"></path> <path fill="currentColor" d="M9.5 1A1.5 1.5 0 0 1 11 2.5v7A1.5 1.5 0 0 1 9.5 11h-7A1.5 1.5 0 0 1 1 9.5v-7A1.5 1.5 0 0 1 2.5 1zM3 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3-3a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3-3a1 1 0 1 0 0 2 1 1 0 0 0 0-2"></path>',arrow_left:'<path fill="currentColor" d="M7.293 1.293a1 1 0 1 1 1.414 1.414L4.414 7H14a1 1 0 0 1 0 2H4.414l4.293 4.293a1 1 0 0 1-1.414 1.414l-6-6a1 1 0 0 1 0-1.414z"></path>',arrow_uturn_up_left:'<path fill="currentColor" d="M15 9a5 5 0 0 1-5 5H5a1 1 0 1 1 0-2h5a3 3 0 0 0 0-6H4.414l1.293 1.293a1 1 0 1 1-1.414 1.414l-3-3a1 1 0 0 1 0-1.414l3-3a1 1 0 1 1 1.414 1.414L4.414 4H10a5 5 0 0 1 5 5"></path>',arrows_clockwise:'<path fill="currentColor" d="M5 8a1 1 0 0 1 0 2H3.418a5 5 0 0 0 3.93 2.957A5 5 0 0 0 12.33 10.5a1 1 0 0 1 1.733 1 7.003 7.003 0 0 1-10.678 1.762A7 7 0 0 1 2 11.603V13a1 1 0 1 1-2 0V9a1 1 0 0 1 1-1zM4.904 1.721a7 7 0 0 1 7.711 1.016A7 7 0 0 1 14 4.397V3a1 1 0 0 1 2 0v4a1 1 0 0 1-1 1h-4a1 1 0 1 1 0-2h1.582a5 5 0 0 0-3.93-2.957A5 5 0 0 0 3.67 5.5a1 1 0 0 1-1.732-1A7 7 0 0 1 4.904 1.72"></path>',arrow_right:'<path fill="currentColor" d="M7.293 1.293a1 1 0 0 1 1.414 0l6 6a1 1 0 0 1 0 1.414l-6 6a1 1 0 0 1-1.414-1.414L11.586 9H2a1 1 0 0 1 0-2h9.586L7.293 2.707a1 1 0 0 1 0-1.414"></path>',folder_zip:'<path fill="currentColor" d="M13 16h-2v-3h2z"></path> <path fill="currentColor" d="M12 8h1V7h2v5c0 .74-.403 1.383-1 1.73V13a1 1 0 0 0-1-1v-1h-1v1h-1a1 1 0 0 0-1 1v1H3a2 2 0 0 1-2-2V7h11zm-1 3h1v-1h-1zm1-1h1V9h-1zm-1-1h1V8h-1zM5.586 2a1 1 0 0 1 .707.293L8 4h5a2 2 0 0 1 2 2H1V4a2 2 0 0 1 2-2z"></path>',arrow_up_right:'<path fill="currentColor" d="M13 2a1 1 0 0 1 1 1v10a1 1 0 1 1-2 0V5.414l-8.293 8.293a1 1 0 1 1-1.414-1.414L10.586 4H3a1 1 0 0 1 0-2z"></path>',clipboard:'<path fill="currentColor" d="M12 3.27c.597.345 1 .99 1 1.73v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5c0-.74.403-1.385 1-1.73V5a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2z"></path> <path fill="currentColor" d="M8 1a2 2 0 0 1 2 2h1v2a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3h1a2 2 0 0 1 2-2m0 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2"></path>',floor_plane:'<path fill="currentColor" d="M6 11a2 2 0 0 0 4 0V9h2.381a1 1 0 0 1 .895.553l2.362 4.724a.5.5 0 0 1-.447.723H.809a.5.5 0 0 1-.447-.723l2.361-4.724A1 1 0 0 1 3.618 9h2.381z"></path> <path fill="currentColor" d="M7.37.225a1 1 0 0 1 1.337.068l4 4a1 1 0 0 1-1.414 1.414L9 3.414V11a1 1 0 0 1-2 0V3.414L4.707 5.707a1 1 0 0 1-1.414-1.414l4-4z"></path>',cloud:'<path fill="currentColor" d="M8 3a4 4 0 0 1 3.874 5h.626a2.5 2.5 0 0 1 0 5h-8a3.5 3.5 0 0 1-.38-6.98A4 4 0 0 1 8 3"></path>',triangle_wave:'<g> <path fill="currentColor" d="M8 3a1 1 0 0 1 .894.553l3.185 6.37 2.063-3.438a1 1 0 0 1 1.715 1.03l-3 5a1 1 0 0 1-1.752-.068L8 6.237l-3.106 6.21a1 1 0 0 1-1.751.068l-3-5a1 1 0 0 1 1.714-1.03L3.92 9.923l3.185-6.37.072-.121A1 1 0 0 1 8 3"></path> </g>',stars:'<path fill="currentColor" d="M6.5 8.75 9 10l-2.5 1.25L5 15l-1.5-3.75L1 10l2.5-1.25L5 5zM10 12a1 1 0 1 1 0 2 1 1 0 0 1 0-2M13 9a1 1 0 1 1 0 2 1 1 0 0 1 0-2M13.269 3.308 15 4l-1.731.691L12.5 7l-.77-2.309L10 4l1.73-.692L12.5 1zM3 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2"></path>',orbit:'<path fill="currentColor" d="M8 1c1.02 0 1.99.22 2.863.612-.26.227-.473.506-.623.822a6 6 0 1 0 3.325 3.325c.316-.15.595-.362.822-.623A7 7 0 1 1 8 1"></path> <path fill="currentColor" d="M8 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6M12.5 2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3"></path>',sun:'<path fill="currentColor" d="M8 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8"></path> <path fill="currentColor" d="M10 3h3v3l2 2-2 2v3h-3l-2 2-2-2H3v-3L1 8l2-2V3h3l2-2zM8 3a5 5 0 1 0 0 10A5 5 0 0 0 8 3"></path>',cross:'<path fill="currentColor" d="M12.293 2.293a1 1 0 0 1 1.414 1.414L9.414 8l4.293 4.293a1 1 0 1 1-1.414 1.414L8 9.414l-4.293 4.293a1 1 0 1 1-1.414-1.414L6.586 8 2.293 3.707a1 1 0 1 1 1.414-1.414L8 6.586z"></path>'};var Rt=(i,t=document)=>t.querySelector(i),Mn=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e&&(n.innerHTML=e),n},Cu=i=>`<svg viewBox="0 0 16 16" aria-hidden="true">${Nd[i]}</svg>`,kd=i=>new Promise(t=>setTimeout(t,i)),ua=()=>new Promise(i=>{let t=0,e=()=>t++||i();requestAnimationFrame(e),setTimeout(e,60)}),zd=()=>kd(4),fa=i=>JSON.parse(JSON.stringify(i));document.querySelectorAll("[data-i]").forEach(i=>i.insertAdjacentHTML("afterbegin",Cu(i.dataset.i)));var Dl=window.SKY_PICS||72,sr=window.SKY_AT||"",wi=1024,Iu=matchMedia("(pointer: coarse)").matches,Rl={},he=null,Cl=!1,Tu=Promise.resolve(),Pu=i=>Tu=Tu.then(i).catch(t=>{console.error(t)}),nr={},Hd=i=>nr[i]||=fetch(`${sr}data/${i}.json`).then(t=>{if(!t.ok)throw new Error(i+" "+t.status);return t.json()}).catch(t=>{throw delete nr[i],t}),Ux=i=>nr["*"+i]||=Hd(i).then(Id).catch(t=>{throw delete nr["*"+i],t}),Ox=()=>nr["*t"]||=Hd("trees").then(Pd).catch(i=>{throw delete nr["*t"],i});function Lu(){if(he||Cl)return he;try{let i=Rt("#view"),t=new ll({canvas:i,antialias:!1,alpha:!0,powerPreference:"high-performance"});he=new Sl(t),Iu&&(he.shadow=1024),i.addEventListener("webglcontextlost",e=>{e.preventDefault(),location.reload()})}catch(i){console.error(i),Cl=!0,document.body.classList.add("nogl")}return he}var $i=null,ra=new Map,Fd=0,Bx=(i,t,e)=>{if($i===null)try{$i=new Worker(sr+"worker.js"),$i.onmessage=n=>{let s=ra.get(n.data.id);ra.delete(n.data.id),n.data.error?s.no(new Error(n.data.error)):s.ok(n.data.D)},$i.onerror=()=>{$i=!1;for(let n of ra.values())n.ok(Qr(n.S,n.dims,n.q));ra.clear()}}catch{$i=!1}return $i?new Promise((n,s)=>{ra.set(++Fd,{ok:n,no:s,S:i,dims:t,q:e}),$i.postMessage({id:Fd,S:i,dims:t,q:e})}):Promise.resolve(Qr(i,t,e))},kx=i=>JSON.stringify([i.seed,i.land,i.lightDir]),bu="";async function Du(i,t=1){let e=gs[i.land.key],[n,s]=await Promise.all([Ux(i.land.set),i.land.trees?Ox():{}]),r=kx(i)+t;if(r===bu){he.set(i,n,s,"same");return}he.lib=n;let a=await Bx(JSON.parse(JSON.stringify({seed:i.seed,land:i.land,lightDir:i.lightDir})),he.dims(),t);bu="",he.set(i,n,s,a),bu=r}var Tl=256,Ud=i=>new gr(i,i,6,{depthBuffer:!1,minFilter:ue,magFilter:ue,generateMipmaps:!1}),ct={yaw:0,pitch:12,fov:74,sets:null,now:0,mix:1,dirty:!0,on:!1};function zx(){let i=()=>({lo:Ud(Tl),hi:Ud(wi),have:0});ct.sets=[i(),i()];let t=Ce.map(n=>Hi[n]),e=n=>({value:t.map(s=>new Y(...n(s)))});ct.mat=new ye({glslVersion:zr,depthTest:!1,depthWrite:!1,uniforms:{a0:{value:null},a1:{value:null},b0:{value:null},b1:{value:null},ha:{value:new Array(6).fill(0)},hb:{value:new Array(6).fill(0)},k:{value:1},F:e(n=>n.f),U:e(n=>n.up),R:e(uu),vf:{value:new Y},vu:{value:new Y},vr:{value:new Y}},vertexShader:"out vec2 v; void main() { v = position.xy; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`precision highp sampler2DArray; uniform sampler2DArray a0, a1, b0, b1; uniform float ha[6], hb[6]; uniform float k; uniform vec3 F[6], U[6], R[6], vf, vu, vr; in vec2 v; out vec4 o; vec3 at(sampler2DArray t, vec2 q, int i, float n) { return textureLod(t, vec3((q * .5 * (n - 1.) + n * .5) / n, float(i)), 0.).rgb; } void main() { vec3 d = vf + vr * v.x + vu * v.y; float m = 0.; int b = 0; for (int i = 0; i < 6; i++) { float c = dot(d, F[i]); if (c > m) { m = c; b = i; } } vec2 q = vec2(dot(d, R[b]), dot(d, U[b])) / m; vec3 x = at(b0, q, b, ${Tl}.), y; if (hb[b] > .5) x = at(b1, q, b, ${wi}.); if (k < 1.) { y = ha[b] > .5 ? at(a1, q, b, ${wi}.) : at(a0, q, b, ${Tl}.); x = mix(y, x, k); } o = vec4(x, 1.); }`})}function Hx(){if(!he||!ct.on||!ct.sets?.[ct.now].any)return;let i=he.r,t=Rt("#view"),e=t.clientWidth,n=t.clientHeight,s=Math.min(devicePixelRatio||1,2);if(!e||!n)return;(ct.w!==e||ct.h!==n||ct.d!==s)&&(ct.w=e,ct.h=n,ct.d=s,i.setPixelRatio(s),i.setSize(e,n,!1));let r=ct.mat.uniforms,a=ct.yaw*Math.PI/180,o=ct.pitch*Math.PI/180,l=Math.tan((e<n*1.1?84:ct.fov)*Math.PI/360),c=l*e/n;r.vf.value.set(Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)),r.vu.value.set(-Math.sin(a)*Math.sin(o),Math.cos(o),Math.cos(a)*Math.sin(o)).multiplyScalar(l),r.vr.value.set(Math.cos(a),0,Math.sin(a)).multiplyScalar(c);let u=ct.sets[ct.now],p=ct.sets[1-ct.now];r.b0.value=u.lo.texture,r.b1.value=u.hi.texture,r.a0.value=p.lo.texture,r.a1.value=p.hi.texture,r.k.value=ct.mix;for(let d=0;d<6;d++)r.hb.value[d]=u.have>>d&1,r.ha.value[d]=p.have>>d&1;he.quad.material=ct.mat,i.setRenderTarget(null),i.render(he.flat,he.flatCam)}var Od=0;function Vd(i){requestAnimationFrame(Vd);let t=Math.min(50,i-Od);if(Od=i,ct.mix<1&&(ct.mix=Math.min(1,ct.mix+t/420),ct.dirty=!0),ct.vy||ct.vp){ct.yaw+=ct.vy*t,ct.pitch=Math.max(-85,Math.min(88,ct.pitch+ct.vp*t));let e=Math.exp(-t/170);ct.vy*=e,ct.vp*=e,Math.abs(ct.vy)+Math.abs(ct.vp)<.001&&(ct.vy=ct.vp=0),ct.dirty=!0}ct.dirty&&ct.on&&(ct.dirty=!1,Hx())}var tn=null,Nl=0,ai=[],Nu=!1,Fu=i=>{let t=Dd(i.p,i.seed);return t.land.key=i.p.land,t},vs=i=>i!==Nl;function ir(i){let t=++Nl,e=fa(tn);return oa(!0),Pu(async()=>{if(vs(t)||!Lu())return;ct.sets||zx();let n=Fu(e);try{await Du(n)}catch{vs(t)||(oa(!1),Rt("#stage").classList.add("failed"));return}if(Rt("#stage").classList.remove("failed"),vs(t))return;let s=i&&ct.sets[ct.now].any,r=ct.sets[1-ct.now];await ua();let a=performance.now(),o=()=>vs(t),l=m=>he.soft(m,zd,o);if(!await l(he.beforeSteps(s?128:256)))return;r.have=0;for(let[m,v]of Ce.entries())if(!await l(he.faceSteps(v,Tl,r.lo,1,m)))return;if(r.any=1,Rl.first=performance.now()-a,ct.now=1-ct.now,ct.mix=ct.sets[1-ct.now].any?0:1,ct.dirty=!0,Rt("#stage").classList.add("on"),await ua(),vs(t)||!await l(he.beforeSteps(Iu?256:512)))return;let c=ct.yaw*Math.PI/180,u=ct.pitch*Math.PI/180,p=[Math.sin(c)*Math.cos(u),Math.sin(u),-Math.cos(c)*Math.cos(u)],d=Ce.map((m,v)=>[v,Hi[m].f.reduce((x,h,f)=>x+h*p[f],0)]).sort((m,v)=>v[1]-m[1]).map(m=>m[0]);await kd(s?90:0);for(let m of d){if(vs(t)||!await l(he.faceSteps(Ce[m],wi,r.hi,1,m)))return;r.have|=1<<m,ct.dirty=!0}Rl.sharp=performance.now()-a,vs(t)||oa(!1)})}var oa=i=>{Nu=i,Rt("#make").classList.toggle("busy",i)},Fl=()=>{try{localStorage.setItem("grug.skybox.v1",JSON.stringify({cur:tn,back:ai.slice(-30)}))}catch{}};function Il(i,t=!0){ai.push(fa(tn)),ai.length>60&&ai.shift(),i(tn),ha(),Fl(),ir(t)}var Vx=i=>Math.round(i*100),tr={land:[["mountains","Mountains",0,1],["hills","Hills",0,1],["trees","Trees",0,1],["rocks","Rocks and cliffs",0,1],["crystals","Crystals",0,1],["islands","Islands",0,1]],air:[["clouds","Clouds",0,1],["cloudSize","Cloud size",0,2],["highClouds","High clouds",0,1],["haze","Haze",0,1],["stars","Stars",0,1],["aurora","Northern lights",0,1],["nebula","Nebula",0,1]],sun:[["sunHeight","Height",0,80],["sunTurn","Direction",-180,180],["moon","Moon size",0,.2],["rainbow","Rainbow",0,1],["rain","Rain",0,1]],color:[["hue","Color turn",-180,180],["vivid","Vivid",0,1],["bright","Light",0,1]],planet:[["planetSize","Size",0,1],["planetColor","Color",-180,180]]},Gx={mountains:i=>i.mount,hills:i=>i.hills&&!i.sea?.isles,trees:i=>i.trees,rocks:i=>i.rocks?.length,crystals:i=>i.gems,islands:i=>i.islands},aa=[["land","Land","floor_plane"],["sky","Sky","cloud"],["shape","Shape","triangle_wave"],["air","Air","stars"],["planet","Planets","orbit"],["color","Light","sun"]],Gn="land",wu=(i,t,e,n)=>{let s=Mn("div","tiles");s.dataset.n=i.length;for(let[r,a]of i){let o=Mn("button","tile"+(r===e?" is":""));o.type="button",o.setAttribute("aria-pressed",r===e),o.title=a,o.innerHTML=r==="none"?`<i>${Cu("cross")}</i><span>None</span>`:`<img src="${sr}pics/${t}-${r}.jpg" alt="" loading="lazy"><span></span>`,Rt("span",o).textContent=a,o.onclick=()=>n(r),s.append(o)}return s},Al=i=>{let t=Mn("div","sliders");for(let[e,n,s,r]of i){let a=Mn("label","row"),o=Mn("input");a.innerHTML="<span></span><output></output>",Rt("span",a).textContent=n,Object.assign(o,{type:"range",min:s,max:r,step:(r-s)/100,id:"s-"+e});let l=bi[tn.p.sky].night;o.value=e==="moon"?Math.max(0,tn.p.moon||(l&&bi[tn.p.sky].moonEl===void 0?.035:0)):tn.p[e]??0;let c=()=>{Rt("output",a).textContent=e==="sunHeight"||e==="sunTurn"||e==="hue"||e==="planetColor"?Math.round(o.value)+"\xB0":Vx((o.value-s)/(r-s)),o.style.setProperty("--p",(o.value-s)/(r-s)*100+"%")};c();let u=null,p=0;o.oninput=()=>{u||=fa(tn),tn.p[e]=e==="moon"&&+o.value<.004?-1:+o.value,c(),(!Nu||Date.now()-p>160)&&(p=Date.now(),ir(!0))},o.onchange=()=>{u&&(ai.push(u),u=null),Fl(),Uu(),ir(!0)},a.insertBefore(o,Rt("output",a)),t.append(a)}return t},Uu=()=>{Rt("#undo").disabled=!ai.length};function ha(){let i=Rt("#body"),t=tn.p,e=gs[t.land],n=bi[t.sky];i.replaceChildren(),Rt("#name").textContent=tn.name,Uu(),document.querySelectorAll("#tabs button").forEach(r=>{r.setAttribute("aria-selected",r.dataset.t===Gn),r.tabIndex=r.dataset.t===Gn?0:-1});let s=(r,a)=>Il(o=>{let l=o.p,c=r==="ember"?{plume:1}:{},u=bl(r,a,c,l.sunTurn);for(let p of["mountains","hills","trees","rocks","islands","haze","hue","vivid","bright","cloudSize","planet","planetSize","planetColor"])u[p]=l[p];if(l.sky===a)for(let p of["sunHeight","clouds","highClouds","stars","aurora","nebula","moon","rain","rainbow"])u[p]=l[p];o.p=u,o.name=Mu(r,a,new Qe(o.seed+r+a))},!1);Gn==="land"&&i.append(wu(Object.entries(gs).map(([r,a])=>[r,a.name]),"land",t.land,r=>s(r,t.sky))),Gn==="sky"&&i.append(wu(Object.entries(bi).map(([r,a])=>[r,a.name]),"air",t.sky,r=>s(t.land,r))),Gn==="shape"&&i.append(Al([...tr.land.filter(([r])=>Gx[r](e)),tr.air[3]])),Gn==="air"&&i.append(Al(tr.air.filter(([r])=>r!=="haze"))),Gn==="planet"&&(i.append(wu([["none","None"],["gas","Giant"],["ringed","Rings"],["moons","Two moons"],["moonlet","Pale moons"],["land","Sea world"]],"planet",t.planet,r=>Il(a=>{a.p.planet=r}))),t.planet!=="none"&&i.append(Al(tr.planet))),Gn==="color"&&i.append(Al([...tr.sun.filter(([r])=>r!=="moon"||n.night&&n.moonEl===void 0),...tr.color]))}{let i=Rt("#tabs");for(let[t,e,n]of aa){let s=Mn("button","",Cu(n)+"<span></span>");s.type="button",s.dataset.t=t,s.setAttribute("role","tab"),Rt("span",s).textContent=e,s.onclick=()=>{Gn=t,ha()},i.append(s)}i.onkeydown=t=>{let e={ArrowRight:1,ArrowLeft:-1}[t.key];if(e){let n=aa.findIndex(r=>r[0]===Gn),s=aa[(n+e+aa.length)%aa.length][0];Gn=s,ha(),Rt(`#tabs [data-t=${s}]`).focus()}}}var Ou=()=>Math.random().toString(36).slice(2,8);Rt("#random").onclick=()=>{let i=Ou();Il(t=>Object.assign(t,wl(i)),!1)};Rt("#again").onclick=()=>Il(i=>{i.seed=Ou()},!1);Rt("#undo").onclick=()=>{ai.length&&(tn=ai.pop(),ha(),Fl(),ir(!0))};{let i=Rt("#stage"),t=null;i.onpointerdown=e=>{e.target.closest("button")||(t=[e.clientX,e.clientY,e.timeStamp],ct.vy=ct.vp=0,i.setPointerCapture(e.pointerId),i.classList.add("drag"))},i.onpointermove=e=>{if(!t)return;let n=ct.fov/i.clientHeight,s=(e.clientX-t[0])*n,r=(e.clientY-t[1])*n,a=Math.max(1,e.timeStamp-t[2]);ct.yaw-=s,ct.pitch=Math.max(-85,Math.min(88,ct.pitch+r)),ct.vy=-s/a,ct.vp=r/a,t=[e.clientX,e.clientY,e.timeStamp],ct.dirty=!0},i.onpointerup=i.onpointercancel=e=>{t&&e.timeStamp-t[2]>60&&(ct.vy=ct.vp=0),matchMedia("(prefers-reduced-motion: reduce)").matches&&(ct.vy=ct.vp=0),t=null,i.classList.remove("drag")},i.addEventListener("wheel",e=>{e.preventDefault(),ct.fov=Math.max(40,Math.min(95,ct.fov+e.deltaY*.03)),ct.dirty=!0},{passive:!1}),i.onkeydown=e=>{let n={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,6],ArrowDown:[0,-6]}[e.key];n&&(e.preventDefault(),ct.yaw+=n[0],ct.pitch=Math.max(-85,Math.min(88,ct.pitch+n[1])),ct.dirty=!0)},new ResizeObserver(()=>{ct.dirty=!0}).observe(i)}var er=null,xs={};try{xs=JSON.parse(localStorage.getItem("grug.skybox.turn.v1"))||{}}catch{}var Wx=(async()=>{try{return await window.claude?.use?.("downloads")}catch{return null}})();async function Gd(i,t){let e=window.claude?.use?await Wx:null;if(e)try{return await e.save({filename:i,data:t}),!0}catch{return!1}let n=Mn("a");return n.href=URL.createObjectURL(t),n.download=i,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(n.href),6e4),!0}var Wd=i=>`local s=game:GetService("Lighting"):FindFirstChildOfClass("Sky") or Instance.new("Sky",game:GetService("Lighting")) for k,v in {${fs.map(t=>`${t}="${i[t]||"0"}"`).join(",")}} do local t="rbxassetid://"..v local ok,o=pcall(function() return game:GetObjects(t)[1].Texture end) if ok and o and o~="" then t=o end s["Skybox"..k]=t end s.CelestialBodiesShown=false`,qx=i=>`${i}
Six pictures for a Roblox sky, ${wi} x ${wi}.

1. Bring the pictures to Roblox. Fastest: in Studio open Asset Manager, press Import and pick all six.
   Or upload them one by one as decals: ${qd}
   Roblox checks every picture before other players see it.
2. In Studio, add a Sky to Lighting.
3. Put each picture's id into the property with the same name: SkyboxBk, SkyboxDn, SkyboxFt, SkyboxLf, SkyboxRt, SkyboxUp.
   Nobody has opened these in Studio yet. If the top or bottom looks turned there, turn it with the button on the page and save again.
4. Turn CelestialBodiesShown off, and keep Lighting's ClockTime in the day: Roblox darkens a sky at night.

Not sponsored or endorsed by Roblox Corporation.
`,qd="https://create.roblox.com/dashboard/creations/upload?assetType=Decal";async function Xd(i,t,e){let n=Mn("canvas");n.width=n.height=t,n.getContext("2d").putImageData(new ImageData(i,t,t),0,0);let s=n;if(e){s=Mn("canvas"),s.width=s.height=t;let a=s.getContext("2d");a.translate(t/2,t/2),a.rotate(e*Math.PI/2),a.drawImage(n,-t/2,-t/2)}let r=await new Promise(a=>s.toBlob(a,"image/png"));return n.width=s.width=0,r}async function Ul(){let i=fa(tn),t=JSON.stringify(i);if(er?.key===t)return er;let e=Rt("#work");e.style.setProperty("--p","0%"),Rt("#take").classList.add("working"),Rt("#take").classList.remove("failed");let n=null;return await Pu(async()=>{if(!Lu())return;await Du(Fu(i));let s=performance.now(),r=u=>he.soft(u,zd);await r(he.beforeSteps(512));let a=he.target(wi),o={},l=wi;for(let[u,p]of Ce.entries()){await r(he.faceSteps(p,l,a,Iu?1:2));let d=new Uint8Array(l*l*4),m=new Uint8ClampedArray(l*l*4);he.r.readRenderTargetPixels(a,0,0,l,l,d);for(let v=0;v<l;v++)m.set(d.subarray((l-1-v)*l*4,(l-v)*l*4),v*l*4);o[p]=m,e.style.setProperty("--p",(u+1)/6*80+"%"),await ua()}a.dispose(),he.r.setRenderTarget(null),hu(o,l);for(let u of Ce)for(let p=3;p<o[u].length;p+=4)o[u][p]=255;let c={};for(let u of Ce)c[u]=await Xd(o[u],l,xs[u]|0);Rl.files=performance.now()-s,e.style.setProperty("--p","100%"),n={key:t,files:c,name:i.name,raw:{Up:o.Up,Dn:o.Dn}},ct.w=0,ct.dirty=!0}),Rt("#take").classList.remove("working"),n?(er=n,n):(Rt("#take").classList.add("failed"),null)}var Xx=i=>i.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),Yd=0;function Bu(i){Yd=i,document.querySelectorAll("#take section").forEach((t,e)=>{t.hidden=e!==i}),document.querySelectorAll("#steps button").forEach((t,e)=>t.setAttribute("aria-selected",e===i))}document.querySelectorAll("#steps button").forEach((i,t)=>{i.onclick=()=>Bu(t)});document.querySelectorAll("[data-next]").forEach(i=>{i.onclick=()=>Bu(Yd+1)});for(let i of fs){let t=Mn("button","face",'<img alt=""><span></span>');t.type="button",t.dataset.k=i,t.title=`Save Skybox${i}.png`,Rt("span",t).textContent=i,t.onclick=async()=>{let s=await Ul();s&&Gd(`Skybox${i}.png`,s.files[i])},Rt("#faces").append(t);let e=Mn("label","id",'<img alt=""><input inputmode="numeric" autocomplete="off" spellcheck="false">');e.dataset.k=i;let n=Rt("input",e);n.id="id-"+i,n.placeholder="Skybox"+i,n.setAttribute("aria-label",`Id of Skybox${i}`),n.oninput=()=>{let s=n.value.match(/\d{4,}/);s&&s[0]!==n.value&&(n.value=s[0]),Yx()},Rt("#ids").append(e)}var $d=()=>Object.fromEntries(fs.map(i=>[i,(Rt("#id-"+i).value.match(/\d{4,}/)||[""])[0]])),Yx=()=>{Rt("#copy").disabled=!fs.every(i=>$d()[i]),Rt("#copy span").textContent="Copy the line"};Rt("#copy").onclick=async()=>{let i=Wd($d()),t=Rt("#copy span");try{await navigator.clipboard.writeText(i),t.textContent="Copied"}catch{let e=Rt("#line");e.hidden=!1,e.value=i,e.select(),t.textContent="Copy it from here"}};Rt("#zip").onclick=async()=>{let i=await Ul();if(!i)return;let t={"how-to.txt":new TextEncoder().encode(qx(i.name))};for(let e of fs)t[`Skybox${e}.png`]=new Uint8Array(await i.files[e].arrayBuffer());Gd(`${Xx(i.name)}-skybox.zip`,new Blob([ed(t,{level:0})],{type:"application/zip"}))};var Zd=async()=>{let i=await Ul();if(i)for(let t of fs){let e=URL.createObjectURL(i.files[t]);document.querySelectorAll(`#take [data-k=${t}] img`).forEach(n=>{n.src=e})}},Ru=!1;Rt("#go").onclick=()=>{Nu&&(Nl++,oa(!1),Ru=!0),Rt("#make").classList.add("taking"),Bu(0),document.querySelectorAll("#take img").forEach(i=>i.removeAttribute("src")),Zd()};for(let i of["Up","Dn"])Rt("#turn"+i).onclick=async()=>{xs[i]=((xs[i]|0)+1)%4;try{localStorage.setItem("grug.skybox.turn.v1",JSON.stringify(xs))}catch{}er&&(er.files[i]=await Xd(er.raw[i],wi,xs[i])),Zd()};Rt("#backto").onclick=()=>{Rt("#make").classList.remove("taking"),ct.dirty=!0,Ru&&(Ru=!1,ir(!0))};Rt("#upload").href=qd;var Jd=Rt("#grid"),la="all",Pl=0,Eu=!1,$x=[["all","All"],...Object.entries(Su).map(([i,t])=>[i,t[0]]),["isles","Islands"]],Zx={all:0,day:3,sunset:1,night:2,storm:6,fantasy:4,isles:5},Jx=i=>la==="all"||(la==="isles"?i.p.land==="isles"||i.p.land==="lagoon":Su[la][1].includes(i.p.sky));for(let[i,t]of $x){let e=Mn("button","mood",`<img src="${sr}pics/sky-${Zx[i]}.jpg" alt=""><span></span>`);e.type="button",e.setAttribute("aria-pressed",i===la),Rt("span",e).textContent=t,e.onclick=()=>{la=i,document.querySelectorAll(".mood").forEach(n=>n.setAttribute("aria-pressed",n===e)),Jd.replaceChildren(),Pl=0,scrollTo(0,0),Ol()},Rt("#moods").append(e)}function Kx(i,t){let e=Mn("button","card"),n=i>=Dl;e.type="button",e.innerHTML=n?'<canvas width="480" height="270"></canvas><span></span>':`<img src="${sr}pics/sky-${i}.jpg" width="480" height="270" alt="" loading="lazy"><span></span>`,Rt("span",e).textContent=t.name,e.onclick=()=>Ll(i,t),Jd.append(e),n&&(e.classList.add("wait"),Kd.observe(e),e.sky=t)}var ca=new Set,Kd=new IntersectionObserver(i=>{for(let t of i)t.isIntersecting?(ca.add(t.target),jd()):ca.delete(t.target)},{rootMargin:"300px"}),Au=!1;async function jd(){if(!Au){for(Au=!0;!Rt("#catalog").hidden&&ca.size;){let i=[...ca].sort((t,e)=>t.offsetTop-e.offsetTop||t.offsetLeft-e.offsetLeft)[0];if(ca.delete(i),Kd.unobserve(i),await Pu(async()=>{if(!Lu())return;try{await Du(Fu(i.sky),.55)}catch{return}await ua();let t=he.view(480,270);Rt("canvas",i).getContext("2d").putImageData(new ImageData(t,480,270),0,0),i.classList.remove("wait")}),Cl)break;await ua()}Au=!1}}function Ol(){if(Eu)return;Eu=!0;let i=0,t=Rt("#end");for(;i<24&&Pl<1e6;){let e=Pl++,n=El(e);if(Cl&&e>=Dl)break;Jx(n)&&(Kx(e,n),i++)}Eu=!1}new IntersectionObserver(i=>{i[0].isIntersecting&&!Rt("#catalog").hidden&&Pl<Dl&&Ol()},{rootMargin:"900px"}).observe(Rt("#end"));Rt("#more").onclick=Ol;var Bd=0;function Qd(i){i&&(Bd=scrollY),Rt("#catalog").hidden=i,Rt("#make").hidden=!i,document.body.classList.toggle("making",i),ct.on=i,ct.dirty=!0,i||(Nl++,oa(!1),scrollTo(0,Bd),jd())}function Ll(i,t){if(tn={name:t.name,seed:t.seed,p:fa(t.p)},ai=[],ct.yaw=0,ct.pitch=12,ct.fov=74,ct.sets)for(let n of ct.sets)n.any=0;let e=Rt("#stage");e.classList.remove("on"),e.style.setProperty("--pic",i<Dl?`url("${sr}pics/sky-${i}.jpg")`:"none"),Rt("#make").classList.remove("taking"),Qd(!0),ha(),Fl(),history.replaceState(null,"","#sky-"+i),ir(!1)}Rt("#home").onclick=()=>{history.replaceState(null,"",location.pathname+location.search),Qd(!1)};Rt("#surprise").onclick=()=>{let i=Ou();Ll(1e9,wl(i)),history.replaceState(null,"","#make")};var jx=()=>{let i=location.hash.match(/^#sky-(\d{1,6})$/);if(Ol(),requestAnimationFrame(Vd),i)Ll(+i[1],El(+i[1]));else if(location.hash==="#make")try{let t=JSON.parse(localStorage.getItem("grug.skybox.v1"));t?.cur?.p?.land in gs&&t.cur.p.sky in bi&&(Ll(1e9,t.cur),ai=t.back||[],Uu(),history.replaceState(null,"","#make"))}catch{}};jx();window.SKYBOX={V:ct,design:El,get cur(){return tn},get M(){return he},get idle(){return Tu},finish:Ul,LUA:Wd,times:Rl,spin:xs};})();
