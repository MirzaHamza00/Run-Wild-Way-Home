(()=>{var Ip=0,ef=1,Lp=2;var ko=1,Dp=2,Ra=3,es=0,Ln=1,ye=2,Or=0,cr=1,hr=2,nf=3,sf=4,Br=5;var Ui=100,Np=101,Up=102,Xc=103,Yc=104,Oo=200,Fi=201,Fp=202,zp=203,rf=204,ur=205,kp=206,Op=207,Bp=208,Gp=209,Vp=210,Hp=211,Wp=212,qp=213,Xp=214,cc=0,hc=1,uc=2,_a=3,fc=4,dc=5,pc=6,mc=7,af=0,Yp=1,Zp=2,Ti=0,of=1,lf=2,cf=3,hf=4,uf=5,ff=6,df=7;var pf=300,Ds=301,fr=302,Bo=303,Go=304,nr=1e3,bi=1001,vc=1002,Ze=1003,Zc=1004;var mf=1005;var rn=1006,Jp=1007;var Ns=1008;var Vn=1009,vf=1010,gf=1011,Pa=1012,Jc=1013,Qn=1014,Hn=1015,Wn=1016,$c=1017,jc=1018,Gr=1020,xf=35902,_f=35899,yf=1021,Mf=1022,ti=1023,$i=1026,ns=1027,dr=1028,Kc=1029,is=1030,Qc=1031;var th=1033,Vo=33776,Ho=33777,Wo=33778,qo=33779,eh=35840,nh=35841,ih=35842,sh=35843,rh=36196,ah=37492,oh=37496,lh=37488,ch=37489,Xo=37490,hh=37491,uh=37808,fh=37809,dh=37810,ph=37811,mh=37812,vh=37813,gh=37814,xh=37815,_h=37816,yh=37817,Mh=37818,wh=37819,bh=37820,Sh=37821,Th=36492,Ah=36494,Eh=36495,Ch=36283,Rh=36284,Yo=36285,Ph=36286;var uo=2300,gc=2301,oc=2302,Xu=2303,Yu=2400,Zu=2401,Ju=2402;var $p=3200;var wf=0,jp=1,zi="",fi="srgb",Lr="srgb-linear",fo="linear",He="srgb";var lc=7680;var Kp=519,Qp=512,t0=513,e0=514,Ia=515,n0=516,i0=517,bf=518,Sf=519,s0=35044,Us=35048;var Fs="300 es",Si=2e3,po=2001;function u1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var f1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(f1.Float16Array=Float16Array);function d1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function r0(){let n=mo("canvas");return n.style.display="block",n}var Qd={},ya=null;function Tf(...n){let t="THREE."+n.shift();ya?ya("log",t,...n):console.log(t,...n)}function a0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function fe(...n){n=a0(n);let t="THREE."+n.shift();if(ya)ya("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ue(...n){n=a0(n);let t="THREE."+n.shift();if(ya)ya("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ji(...n){let t=n.join(" ");t in Qd||(Qd[t]=!0,fe(...n))}function o0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var l0={[cc]:cc,[uc]:pc,[fc]:fc,[_a]:dc,[hc]:hc,[pc]:uc,[mc]:mc,[dc]:_a},ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yu=Math.PI/180,xc=180/Math.PI;function La(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function p1(n,t){return(n%t+t)%t}function Mu(n,t,e){return(1-e)*n+e*t}function Ih(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Af(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function m1(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Af(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function v1(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Af(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Lf=class Lf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lf.prototype.isVector2=!0;var wt=Lf,cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,l){let o=i[s+0],h=i[s+1],u=i[s+2],f=i[s+3],d=r[a+0],m=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||o!==d||h!==m||u!==p){let g=o*d+h*m+u*p+f*_;g<0&&(d=-d,m=-m,p=-p,_=-_,g=-g);let v=1-l;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);v=Math.sin(v*y)/b,l=Math.sin(l*y)/b,o=o*v+d*l,h=h*v+m*l,u=u*v+p*l,f=f*v+_*l}else{o=o*v+d*l,h=h*v+m*l,u=u*v+p*l,f=f*v+_*l;let y=1/Math.sqrt(o*o+h*h+u*u+f*f);o*=y,h*=y,u*=y,f*=y}}t[e]=o,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let l=i[s],o=i[s+1],h=i[s+2],u=i[s+3],f=r[a],d=r[a+1],m=r[a+2],p=r[a+3];return t[e]=l*p+u*f+o*m-h*d,t[e+1]=o*p+u*d+h*f-l*m,t[e+2]=h*p+u*m+l*d-o*f,t[e+3]=u*p-l*f-o*d-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,h=l(i/2),u=l(s/2),f=l(r/2),d=o(i/2),m=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=d*u*f+h*m*p,this._y=h*m*f-d*u*p,this._z=h*u*p+d*m*f,this._w=h*u*f-d*m*p;break;case"YXZ":this._x=d*u*f+h*m*p,this._y=h*m*f-d*u*p,this._z=h*u*p-d*m*f,this._w=h*u*f+d*m*p;break;case"ZXY":this._x=d*u*f-h*m*p,this._y=h*m*f+d*u*p,this._z=h*u*p+d*m*f,this._w=h*u*f-d*m*p;break;case"ZYX":this._x=d*u*f-h*m*p,this._y=h*m*f+d*u*p,this._z=h*u*p-d*m*f,this._w=h*u*f+d*m*p;break;case"YZX":this._x=d*u*f+h*m*p,this._y=h*m*f+d*u*p,this._z=h*u*p-d*m*f,this._w=h*u*f-d*m*p;break;case"XZY":this._x=d*u*f-h*m*p,this._y=h*m*f-d*u*p,this._z=h*u*p+d*m*f,this._w=h*u*f+d*m*p;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],h=e[2],u=e[6],f=e[10],d=i+l+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-o)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(i>l&&i>f){let m=2*Math.sqrt(1+i-l-f);this._w=(u-o)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(l>f){let m=2*Math.sqrt(1+l-i-f);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(o+u)/m}else{let m=2*Math.sqrt(1+f-i-l);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(o+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,h=e._z,u=e._w;return this._x=i*u+a*l+s*h-r*o,this._y=s*u+a*o+r*l-i*h,this._z=r*u+a*h+i*o-s*l,this._w=a*u-i*l-s*o-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let h=Math.acos(l),u=Math.sin(h);o=Math.sin(o*h)/u,e=Math.sin(e*h)/u,this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Df=class Df{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,h=2*(a*s-l*i),u=2*(l*e-r*s),f=2*(r*i-a*e);return this.x=e+o*h+a*f-l*u,this.y=i+o*u+l*h-r*f,this.z=s+o*f+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wu.copy(this).projectOnVector(t),this.sub(wu)}reflect(t){return this.sub(wu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Df.prototype.isVector3=!0;var B=Df,wu=new B,tp=new cn,Nf=class Nf{constructor(t,e,i,s,r,a,l,o,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,h)}set(t,e,i,s,r,a,l,o,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=l,u[3]=e,u[4]=r,u[5]=o,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[3],o=i[6],h=i[1],u=i[4],f=i[7],d=i[2],m=i[5],p=i[8],_=s[0],g=s[3],v=s[6],y=s[1],b=s[4],w=s[7],S=s[2],M=s[5],x=s[8];return r[0]=a*_+l*y+o*S,r[3]=a*g+l*b+o*M,r[6]=a*v+l*w+o*x,r[1]=h*_+u*y+f*S,r[4]=h*g+u*b+f*M,r[7]=h*v+u*w+f*x,r[2]=d*_+m*y+p*S,r[5]=d*g+m*b+p*M,r[8]=d*v+m*w+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],u=t[8];return e*a*u-e*l*h-i*r*u+i*l*o+s*r*h-s*a*o}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],u=t[8],f=u*a-l*h,d=l*o-u*r,m=h*r-a*o,p=e*f+i*d+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*h-u*i)*_,t[2]=(l*i-s*a)*_,t[3]=d*_,t[4]=(u*e-s*o)*_,t[5]=(s*r-l*e)*_,t[6]=m*_,t[7]=(i*o-h*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,l){let o=Math.cos(r),h=Math.sin(r);return this.set(i*o,i*h,-i*(o*a+h*l)+a+t,-s*h,s*o,-s*(-h*a+o*l)+l+e,0,0,1),this}scale(t,e){return Ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bu.makeScale(t,e)),this}rotate(t){return Ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bu.makeRotation(-t)),this}translate(t,e){return Ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Nf.prototype.isMatrix3=!0;var ge=Nf,bu=new ge,ep=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),np=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g1(){let n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===He&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(s.r=xa(s.r),s.g=xa(s.g),s.b=xa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lr]:{primaries:t,whitePoint:i,transfer:fo,toXYZ:ep,fromXYZ:np,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:t,whitePoint:i,transfer:He,toXYZ:ep,fromXYZ:np,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}}),n}var Ue=g1();function Cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sa,_c=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{sa===void 0&&(sa=mo("canvas")),sa.width=t.width,sa.height=t.height;let s=sa.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=sa}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cs(e[i]/255)*255):e[i]=Cs(e[i]);return{data:e,width:t.width,height:t.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},x1=0,Ma=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=La(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Su(s[a].image)):r.push(Su(s[a]))}else r=Su(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Su(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}var _1=0,Tu=new B,In=class n extends ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=bi,s=bi,r=rn,a=Ns,l=ti,o=Vn,h=n.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=La(),this.name="",this.source=new Ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=o,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tu).x}get height(){return this.source.getSize(Tu).y}get depth(){return this.source.getSize(Tu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){fe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){fe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=pf;In.DEFAULT_ANISOTROPY=1;var Uf=class Uf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,o=t.elements,h=o[0],u=o[4],f=o[8],d=o[1],m=o[5],p=o[9],_=o[2],g=o[6],v=o[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(h+m+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,w=(m+1)/2,S=(v+1)/2,M=(u+d)/4,x=(f+_)/4,T=(p+g)/4;return b>w&&b>S?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=M/i,r=x/i):w>S?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=M/s,r=T/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=T/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-_)/y,this.z=(d-u)/y,this.w=Math.acos((h+m+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uf.prototype.isVector4=!0;var Re=Uf,yc=class extends ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ma(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends yc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},vo=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mc=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qc=class qc{constructor(t,e,i,s,r,a,l,o,h,u,f,d,m,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,h,u,f,d,m,p,_,g)}set(t,e,i,s,r,a,l,o,h,u,f,d,m,p,_,g){let v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=s,v[1]=r,v[5]=a,v[9]=l,v[13]=o,v[2]=h,v[6]=u,v[10]=f,v[14]=d,v[3]=m,v[7]=p,v[11]=_,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ra.setFromMatrixColumn(t,0).length(),r=1/ra.setFromMatrixColumn(t,1).length(),a=1/ra.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,m=a*f,p=l*u,_=l*f;e[0]=o*u,e[4]=-o*f,e[8]=h,e[1]=m+p*h,e[5]=d-_*h,e[9]=-l*o,e[2]=_-d*h,e[6]=p+m*h,e[10]=a*o}else if(t.order==="YXZ"){let d=o*u,m=o*f,p=h*u,_=h*f;e[0]=d+_*l,e[4]=p*l-m,e[8]=a*h,e[1]=a*f,e[5]=a*u,e[9]=-l,e[2]=m*l-p,e[6]=_+d*l,e[10]=a*o}else if(t.order==="ZXY"){let d=o*u,m=o*f,p=h*u,_=h*f;e[0]=d-_*l,e[4]=-a*f,e[8]=p+m*l,e[1]=m+p*l,e[5]=a*u,e[9]=_-d*l,e[2]=-a*h,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let d=a*u,m=a*f,p=l*u,_=l*f;e[0]=o*u,e[4]=p*h-m,e[8]=d*h+_,e[1]=o*f,e[5]=_*h+d,e[9]=m*h-p,e[2]=-h,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let d=a*o,m=a*h,p=l*o,_=l*h;e[0]=o*u,e[4]=_-d*f,e[8]=p*f+m,e[1]=f,e[5]=a*u,e[9]=-l*u,e[2]=-h*u,e[6]=m*f+p,e[10]=d-_*f}else if(t.order==="XZY"){let d=a*o,m=a*h,p=l*o,_=l*h;e[0]=o*u,e[4]=-f,e[8]=h*u,e[1]=d*f+_,e[5]=a*u,e[9]=m*f-p,e[2]=p*f-m,e[6]=l*u,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(y1,t,M1)}lookAt(t,e,i){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Ks.crossVectors(i,hi),Ks.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Ks.crossVectors(i,hi)),Ks.normalize(),Dl.crossVectors(hi,Ks),s[0]=Ks.x,s[4]=Dl.x,s[8]=hi.x,s[1]=Ks.y,s[5]=Dl.y,s[9]=hi.y,s[2]=Ks.z,s[6]=Dl.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[4],o=i[8],h=i[12],u=i[1],f=i[5],d=i[9],m=i[13],p=i[2],_=i[6],g=i[10],v=i[14],y=i[3],b=i[7],w=i[11],S=i[15],M=s[0],x=s[4],T=s[8],R=s[12],E=s[1],L=s[5],G=s[9],P=s[13],F=s[2],z=s[6],V=s[10],A=s[14],U=s[3],N=s[7],H=s[11],tt=s[15];return r[0]=a*M+l*E+o*F+h*U,r[4]=a*x+l*L+o*z+h*N,r[8]=a*T+l*G+o*V+h*H,r[12]=a*R+l*P+o*A+h*tt,r[1]=u*M+f*E+d*F+m*U,r[5]=u*x+f*L+d*z+m*N,r[9]=u*T+f*G+d*V+m*H,r[13]=u*R+f*P+d*A+m*tt,r[2]=p*M+_*E+g*F+v*U,r[6]=p*x+_*L+g*z+v*N,r[10]=p*T+_*G+g*V+v*H,r[14]=p*R+_*P+g*A+v*tt,r[3]=y*M+b*E+w*F+S*U,r[7]=y*x+b*L+w*z+S*N,r[11]=y*T+b*G+w*V+S*H,r[15]=y*R+b*P+w*A+S*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],h=t[13],u=t[2],f=t[6],d=t[10],m=t[14],p=t[3],_=t[7],g=t[11],v=t[15],y=o*m-h*d,b=l*m-h*f,w=l*d-o*f,S=a*m-h*u,M=a*d-o*u,x=a*f-l*u;return e*(_*y-g*b+v*w)-i*(p*y-g*S+v*M)+s*(p*b-_*S+v*x)-r*(p*w-_*M+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],h=t[6],u=t[10];return e*(a*u-l*h)-i*(r*u-l*o)+s*(r*h-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],h=t[7],u=t[8],f=t[9],d=t[10],m=t[11],p=t[12],_=t[13],g=t[14],v=t[15],y=e*l-i*a,b=e*o-s*a,w=e*h-r*a,S=i*o-s*l,M=i*h-r*l,x=s*h-r*o,T=u*_-f*p,R=u*g-d*p,E=u*v-m*p,L=f*g-d*_,G=f*v-m*_,P=d*v-m*g,F=y*P-b*G+w*L+S*E-M*R+x*T;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/F;return t[0]=(l*P-o*G+h*L)*z,t[1]=(s*G-i*P-r*L)*z,t[2]=(_*x-g*M+v*S)*z,t[3]=(d*M-f*x-m*S)*z,t[4]=(o*E-a*P-h*R)*z,t[5]=(e*P-s*E+r*R)*z,t[6]=(g*w-p*x-v*b)*z,t[7]=(u*x-d*w+m*b)*z,t[8]=(a*G-l*E+h*T)*z,t[9]=(i*E-e*G-r*T)*z,t[10]=(p*M-_*w+v*y)*z,t[11]=(f*w-u*M-m*y)*z,t[12]=(l*R-a*L-o*T)*z,t[13]=(e*L-i*R+s*T)*z,t[14]=(_*b-p*S-g*y)*z,t[15]=(u*S-f*b+d*y)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,l=t.y,o=t.z,h=r*a,u=r*l;return this.set(h*a+i,h*l-s*o,h*o+s*l,0,h*l+s*o,u*l+i,u*o-s*a,0,h*o-s*l,u*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,h=r+r,u=a+a,f=l+l,d=r*h,m=r*u,p=r*f,_=a*u,g=a*f,v=l*f,y=o*h,b=o*u,w=o*f,S=i.x,M=i.y,x=i.z;return s[0]=(1-(_+v))*S,s[1]=(m+w)*S,s[2]=(p-b)*S,s[3]=0,s[4]=(m-w)*M,s[5]=(1-(d+v))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(p+b)*x,s[9]=(g-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ra.set(s[0],s[1],s[2]).length(),l=ra.set(s[4],s[5],s[6]).length(),o=ra.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ri.copy(this);let h=1/a,u=1/l,f=1/o;return Ri.elements[0]*=h,Ri.elements[1]*=h,Ri.elements[2]*=h,Ri.elements[4]*=u,Ri.elements[5]*=u,Ri.elements[6]*=u,Ri.elements[8]*=f,Ri.elements[9]*=f,Ri.elements[10]*=f,e.setFromRotationMatrix(Ri),i.x=a,i.y=l,i.z=o,this}makePerspective(t,e,i,s,r,a,l=Si,o=!1){let h=this.elements,u=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),m=(i+s)/(i-s),p,_;if(o)p=r/(a-r),_=a*r/(a-r);else if(l===Si)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===po)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=f,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,a,l=Si,o=!1){let h=this.elements,u=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),m=-(i+s)/(i-s),p,_;if(o)p=1/(a-r),_=a/(a-r);else if(l===Si)p=-2/(a-r),_=-(a+r)/(a-r);else if(l===po)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=f,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};qc.prototype.isMatrix4=!0;var Jt=qc,ra=new B,Ri=new Jt,y1=new B(0,0,0),M1=new B(1,1,1),Ks=new B,Dl=new B,hi=new B,ip=new Jt,sp=new cn,pn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],h=s[5],u=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(o,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ip.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ip,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sp.setFromEuler(this),this.setFromQuaternion(sp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},w1=0,rp=new B,aa=new cn,ws=new Jt,Nl=new B,no=new B,b1=new B,S1=new cn,ap=new B(1,0,0),op=new B(0,1,0),lp=new B(0,0,1),cp={type:"added"},T1={type:"removed"},oa={type:"childadded",child:null},Au={type:"childremoved",child:null},Eu=!0,Cu=!0,Ki=class n extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=La(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new pn,i=new cn,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new ge}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Eu,this.matrixWorldAutoUpdate=Cu,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return aa.setFromAxisAngle(t,e),this.quaternion.multiply(aa),this}rotateOnWorldAxis(t,e){return aa.setFromAxisAngle(t,e),this.quaternion.premultiply(aa),this}rotateX(t){return this.rotateOnAxis(ap,t)}rotateY(t){return this.rotateOnAxis(op,t)}rotateZ(t){return this.rotateOnAxis(lp,t)}translateOnAxis(t,e){return rp.copy(t).applyQuaternion(this.quaternion),this.position.add(rp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ap,t)}translateY(t){return this.translateOnAxis(op,t)}translateZ(t){return this.translateOnAxis(lp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Nl.copy(t):Nl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(no,Nl,this.up):ws.lookAt(Nl,no,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),aa.setFromRotationMatrix(ws),this.quaternion.premultiply(aa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cp),oa.child=t,this.dispatchEvent(oa),oa.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(T1),Au.child=t,this.dispatchEvent(Au),Au.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ws.multiply(t.parent.matrixWorld)),t.applyMatrix4(ws),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cp),oa.child=t,this.dispatchEvent(oa),oa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,t,b1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,S1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let h=0,u=o.length;h<u;h++){let f=o[h];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,h=this.material.length;o<h;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),h=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),m=a(t.animations),p=a(t.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(l){let o=[];for(let h in l){let u=l[h];delete u.metadata,o.push(u)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cu=t}};Ki.DEFAULT_UP=new B(0,1,0);var Pn=class extends Ki{constructor(){super(),this.isGroup=!0,this.type="Group"}},A1={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),v=this._getHandJoint(h,_);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,p=.005;h.inputState.pinching&&d>m+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=m-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(A1)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Pn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},c0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function Ru(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Be=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ue.workingColorSpace){if(t=p1(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ru(a,r,t+1/3),this.g=Ru(a,r,t),this.b=Ru(a,r,t-1/3)}return Ue.colorSpaceToWorking(this,s),this}setStyle(t,e=fi){function i(r){r!==void 0&&parseFloat(r)<1&&fe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:fe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);fe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fi){let i=c0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):fe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=xa(t.r),this.g=xa(t.g),this.b=xa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fi){return Ue.workingToColorSpace(Bn.copy(this),t),Math.round(Ce(Bn.r*255,0,255))*65536+Math.round(Ce(Bn.g*255,0,255))*256+Math.round(Ce(Bn.b*255,0,255))}getHexString(t=fi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(Bn.copy(this),e);let i=Bn.r,s=Bn.g,r=Bn.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,h,u=(l+a)/2;if(l===a)o=0,h=0;else{let f=a-l;switch(h=u<=.5?f/(a+l):f/(2-a-l),a){case i:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-i)/f+2;break;case r:o=(i-s)/f+4;break}o/=6}return t.h=o,t.s=h,t.l=u,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=fi){Ue.workingToColorSpace(Bn.copy(this),t);let e=Bn.r,i=Bn.g,s=Bn.b;return t!==fi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Ar),Pi.s===0&&(Pi.h=Ar.h),Ar.s===0&&(Ar.h=Pi.h);let i=Mu(Pi.h,Ar.h,e),s=Mu(Pi.s,Ar.s,e),r=Mu(Pi.l,Ar.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Be;Be.NAMES=c0;var Rs=class extends Ki{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ii=new B,bs=new B,Pu=new B,Ss=new B,la=new B,ca=new B,hp=new B,Iu=new B,Lu=new B,Du=new B,Nu=new Re,Uu=new Re,Fu=new Re,xo=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ii.subVectors(s,e),bs.subVectors(i,e),Pu.subVectors(t,e);let a=Ii.dot(Ii),l=Ii.dot(bs),o=Ii.dot(Pu),h=bs.dot(bs),u=bs.dot(Pu),f=a*h-l*l;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(h*o-l*u)*d,p=(a*u-l*o)*d;return r.set(1-m-p,p,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(t,e,i,s,r,a,l,o){return this.getBarycoord(t,e,i,s,Ss)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Ss.x),o.addScaledVector(a,Ss.y),o.addScaledVector(l,Ss.z),o)}static getInterpolatedAttribute(t,e,i,s,r,a){return Nu.setScalar(0),Uu.setScalar(0),Fu.setScalar(0),Nu.fromBufferAttribute(t,e),Uu.fromBufferAttribute(t,i),Fu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Nu,r.x),a.addScaledVector(Uu,r.y),a.addScaledVector(Fu,r.z),a}static isFrontFacing(t,e,i,s){return Ii.subVectors(i,e),bs.subVectors(t,e),Ii.cross(bs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Ii.cross(bs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,l;la.subVectors(s,i),ca.subVectors(r,i),Iu.subVectors(t,i);let o=la.dot(Iu),h=ca.dot(Iu);if(o<=0&&h<=0)return e.copy(i);Lu.subVectors(t,s);let u=la.dot(Lu),f=ca.dot(Lu);if(u>=0&&f<=u)return e.copy(s);let d=o*f-u*h;if(d<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),e.copy(i).addScaledVector(la,a);Du.subVectors(t,r);let m=la.dot(Du),p=ca.dot(Du);if(p>=0&&m<=p)return e.copy(r);let _=m*h-o*p;if(_<=0&&h>=0&&p<=0)return l=h/(h-p),e.copy(i).addScaledVector(ca,l);let g=u*p-m*f;if(g<=0&&f-u>=0&&m-p>=0)return hp.subVectors(r,s),l=(f-u)/(f-u+(m-p)),e.copy(s).addScaledVector(hp,l);let v=1/(g+_+d);return a=_*v,l=d*v,e.copy(i).addScaledVector(la,a).addScaledVector(ca,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Li):Li.fromBufferAttribute(r,a),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ul.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ul.copy(i.boundingBox)),Ul.applyMatrix4(t.matrixWorld),this.union(Ul)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(io),Fl.subVectors(this.max,io),ha.subVectors(t.a,io),ua.subVectors(t.b,io),fa.subVectors(t.c,io),!zu(E1,ha,ua,fa,Fl)))return!1;Qs.subVectors(ua,ha),tr.subVectors(fa,ua),Er.subVectors(ha,fa);let e=[0,-Qs.z,Qs.y,0,-tr.z,tr.y,0,-Er.z,Er.y,Qs.z,0,-Qs.x,tr.z,0,-tr.x,Er.z,0,-Er.x,-Qs.y,Qs.x,0,-tr.y,tr.x,0,-Er.y,Er.x,0];return zu(e,ha,ua,fa,Fl)?(zl.crossVectors(Qs,tr),e=[zl.x,zl.y,zl.z],zu(e,ha,ua,fa,Fl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ts=[new B,new B,new B,new B,new B,new B,new B,new B],Li=new B,Ul=new Qi,ha=new B,ua=new B,fa=new B,Qs=new B,tr=new B,Er=new B,io=new B,Fl=new B,zl=new B,Cr=new B,E1=[1,0,0,0,1,0,0,0,1];function zu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Cr.fromArray(n,r);let l=s.x*Math.abs(Cr.x)+s.y*Math.abs(Cr.y)+s.z*Math.abs(Cr.z),o=t.dot(Cr),h=e.dot(Cr),u=i.dot(Cr);if(Math.max(-Math.max(o,h,u),Math.min(o,h,u))>l)return!1}return!0}var yn=new B,kl=new wt,C1=0,de=class extends ji{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=s0,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?Af(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)kl.fromBufferAttribute(this,e),kl.applyMatrix3(t),this.setXY(e,kl.x,kl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):m1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):v1(t,this.array)}};var _o=class extends de{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var yo=class extends de{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends de{constructor(t,e,i){super(new Float32Array(t),e,i)}},R1=new Qi,so=new B,ku=new B,Ni=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):R1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);let e=so.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(so,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ku.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add(ku)),this.expandByPoint(so.copy(t.center).sub(ku))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},P1=0,wi=new Jt,Ou=new Ki,da=new B,ui=new Qi,ro=new Qi,Yi=new B,Ol=new B,Bl=new B,pe=class n extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=La(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(u1(t)?yo:_o)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ge().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,i){return wi.makeTranslation(t,e,i),this.applyMatrix4(wi),this}scale(t,e,i){return wi.makeScale(t,e,i),this.applyMatrix4(wi),this}lookAt(t){return Ou.lookAt(t),Ou.updateMatrix(),this.applyMatrix4(Ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Ol.addVectors(this.boundingBox.min,ui.min),Bl.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Ol),this.boundingBox.expandByPoint(Bl)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];ro.setFromBufferAttribute(l),this.morphTargetsRelative?(Ol.addVectors(ui.min,ro.min),Bl.addVectors(ui.max,ro.max),ui.expandByPoint(Ol),ui.expandByPoint(Bl)):(ui.expandByPoint(ro.min),ui.expandByPoint(ro.max))}ui.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Yi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Yi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let h=0,u=l.count;h<u;h++)Yi.fromBufferAttribute(l,h),o&&(da.fromBufferAttribute(t,h),Yi.add(da)),s=Math.max(s,i.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new de(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],h=new Uint8Array(i.count);for(let R=0;R<i.count;R++)l[R]=new B,o[R]=new B;let u=new B,f=new B,d=new B,m=new wt,p=new wt,_=new wt,g=new B,v=new B;function y(R,E,L){h[R]=h[E]=h[L]=1,u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,E),d.fromBufferAttribute(i,L),m.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,L),f.sub(u),d.sub(u),p.sub(m),_.sub(m);let G=1/(p.x*_.y-_.x*p.y);isFinite(G)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(G),v.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(G),l[R].add(g),l[E].add(g),l[L].add(g),o[R].add(v),o[E].add(v),o[L].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,E=b.length;R<E;++R){let L=b[R],G=L.start,P=L.count;for(let F=G,z=Math.min(t.count,G+P);F<z;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let w=new B,S=new B,M=new B,x=new B;function T(R){M.fromBufferAttribute(s,R),x.copy(M);let E=l[R];w.copy(E),w.sub(M.multiplyScalar(M.dot(E))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),S.crossVectors(x,E);let G=S.dot(o[R])<0?-1:1;a.setXYZW(R,w.x,w.y,w.z,G)}for(let R=0,E=i.count;R<E;++R)h[R]&&T(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,l=new B,o=new B,h=new B,u=new B,f=new B;if(t)for(let d=0,m=t.count;d<m;d+=3){let p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),l.fromBufferAttribute(i,p),o.fromBufferAttribute(i,_),h.fromBufferAttribute(i,g),l.add(u),o.add(u),h.add(u),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Yi.fromBufferAttribute(t,e),Yi.normalize(),t.setXYZ(e,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function t(l,o){let h=l.array,u=l.itemSize,f=l.normalized,d=new h.constructor(o.length*u),m=0,p=0;for(let _=0,g=o.length;_<g;_++){l.isInterleavedBufferAttribute?m=o[_]*l.data.stride+l.offset:m=o[_]*u;for(let v=0;v<u;v++)d[p++]=h[m++]}return new de(d,u,f)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],h=t(o,i);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let o=[],h=r[l];for(let u=0,f=h.length;u<f;u++){let d=h[u],m=t(d,i);o.push(m)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let h in o)o[h]!==void 0&&(t[h]=o[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let o in i){let h=i[o];t.data.attributes[o]=h.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let h=this.morphAttributes[o],u=[];for(let f=0,d=h.length;f<d;f++){let m=h[f];u.push(m.toJSON(t.data))}u.length>0&&(s[o]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bu=new B,I1=new B,L1=new ge,Di=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Bu.subVectors(i,e).cross(I1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Bu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||L1.getNormalMatrix(t),s=this.coplanarPoint(Bu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},D1=0,Dr=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=La(),this.name="",this.type="Material",this.blending=cr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rf,this.blendDst=ur,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=_a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lc,this.stencilZFail=lc,this.stencilZPass=lc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){fe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){fe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Di().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var As=new B,Gu=new B,Gl=new B,Vl=new B,wc=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,As)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=As.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(As.copy(this.origin).addScaledVector(this.direction,e),As.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Gu.copy(t).add(e).multiplyScalar(.5),Gl.copy(e).sub(t).normalize(),Vl.copy(this.origin).sub(Gu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Gl),l=Vl.dot(this.direction),o=-Vl.dot(Gl),h=Vl.lengthSq(),u=Math.abs(1-a*a),f,d,m,p;if(u>0)if(f=a*o-l,d=a*l-o,p=r*u,f>=0)if(d>=-p)if(d<=p){let _=1/u;f*=_,d*=_,m=f*(f+a*d+2*l)+d*(a*f+d+2*o)+h}else d=r,f=Math.max(0,-(a*d+l)),m=-f*f+d*(d+2*o)+h;else d=-r,f=Math.max(0,-(a*d+l)),m=-f*f+d*(d+2*o)+h;else d<=-p?(f=Math.max(0,-(-a*r+l)),d=f>0?-r:Math.min(Math.max(-r,-o),r),m=-f*f+d*(d+2*o)+h):d<=p?(f=0,d=Math.min(Math.max(-r,-o),r),m=d*(d+2*o)+h):(f=Math.max(0,-(a*r+l)),d=f>0?r:Math.min(Math.max(-r,-o),r),m=-f*f+d*(d+2*o)+h);else d=a>0?-r:r,f=Math.max(0,-(a*d+l)),m=-f*f+d*(d+2*o)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gu).addScaledVector(Gl,d),m}intersectSphere(t,e){if(t.radius<0)return null;As.subVectors(t.center,this.origin);let i=As.dot(this.direction),s=As.dot(As)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,l,o,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(t.min.z-d.z)*f,o=(t.max.z-d.z)*f):(l=(t.max.z-d.z)*f,o=(t.min.z-d.z)*f),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,As)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,l=this.direction,o=l.x,h=l.y,u=l.z,f=t.x-a.x,d=t.y-a.y,m=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,v=i.x-a.x,y=i.y-a.y,b=i.z-a.z,w=Math.abs(o),S=Math.abs(h),M=Math.abs(u),x,T,R,E,L,G,P,F,z,V,A,U;if(w>=S&&w>=M?(R=o,G=f,z=p,U=v,o>=0?(x=h,T=u,E=d,L=m,P=_,F=g,V=y,A=b):(x=u,T=h,E=m,L=d,P=g,F=_,V=b,A=y)):S>=M?(R=h,G=d,z=_,U=y,h>=0?(x=u,T=o,E=m,L=f,P=g,F=p,V=b,A=v):(x=o,T=u,E=f,L=m,P=p,F=g,V=v,A=b)):(R=u,G=m,z=g,U=b,u>=0?(x=o,T=h,E=f,L=d,P=p,F=_,V=v,A=y):(x=h,T=o,E=d,L=f,P=_,F=p,V=y,A=v)),R===0)return null;let N=x/R,H=T/R,tt=1/R,j=E-N*G,ot=L-H*G,Y=P-N*z,_t=F-H*z,Z=V-N*U,dt=A-H*U,ut=Z*_t-dt*Y,Mt=j*dt-ot*Z,Ct=Y*ot-_t*j;if(s){if(ut<0||Mt<0||Ct<0)return null}else if((ut<0||Mt<0||Ct<0)&&(ut>0||Mt>0||Ct>0))return null;let Ut=ut+Mt+Ct;if(Ut===0)return null;let Dt=tt*(ut*G+Mt*z+Ct*U);return(Ut>0?Dt<0:Dt>0)?null:this.at(Dt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bc=class extends Dr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=af,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},up=new Jt,Rr=new wc,Hl=new Ni,fp=new B,Wl=new B,ql=new B,Xl=new B,dp=new B,pp=new B,mp=new B,Yl=new wt,Zl=new wt,Jl=new wt,Vu=new Re,$l=new Re,vp=new B,jl=new B,Ie=class extends Ki{constructor(t=new pe,e=new bc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){$l.setScalar(0);for(let h=0,u=a.length;h<u;h++){let f=o[h];f!==0&&(Vu.fromBufferAttribute(a[h],e),l?$l.addScaledVector(Vu,f):$l.addScaledVector(Vu.sub(i),f))}i.add($l)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(r),Rr.copy(t.ray).recast(t.near),!(Hl.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(Hl,fp)===null||Rr.origin.distanceToSquared(fp)>(t.far-t.near)**2))&&(up.copy(r).invert(),Rr.copy(t.ray).applyMatrix4(up),!(i.boundingBox!==null&&Rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Rr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],v=a[g.materialIndex],y=Math.max(g.start,m.start),b=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let w=y,S=b;w<S;w+=3){let M=l.getX(w),x=l.getX(w+1),T=l.getX(w+2);s=Kl(this,v,t,i,h,u,f,M,x,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let g=p,v=_;g<v;g+=3){let y=l.getX(g),b=l.getX(g+1),w=l.getX(g+2);s=Kl(this,a,t,i,h,u,f,y,b,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],v=a[g.materialIndex],y=Math.max(g.start,m.start),b=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let w=y,S=b;w<S;w+=3){let M=w,x=w+1,T=w+2;s=Kl(this,v,t,i,h,u,f,M,x,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let g=p,v=_;g<v;g+=3){let y=g,b=g+1,w=g+2;s=Kl(this,a,t,i,h,u,f,y,b,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function N1(n,t,e,i,s,r,a,l){let o;if(t.side===Ln?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,t.side===es,l),o===null)return null;jl.copy(l),jl.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(jl);return h<e.near||h>e.far?null:{distance:h,point:jl.clone(),object:n}}function Kl(n,t,e,i,s,r,a,l,o,h){n.getVertexAttribute("position",l,Wl),n.getVertexAttribute("position",o,ql),n.getVertexAttribute("position",h,Xl);let u=N1(n,t,e,i,Wl,ql,Xl,vp);if(u){let f=new B;xo.getBarycoord(vp,Wl,ql,Xl,f),s&&(n.getVertexAttribute("uv",l,Yl),n.getVertexAttribute("uv",o,Zl),n.getVertexAttribute("uv",h,Jl),u.uv=new wt().addScaledVector(Yl,f.x).addScaledVector(Zl,f.y).addScaledVector(Jl,f.z)),r&&(n.getVertexAttribute("uv1",l,Yl),n.getVertexAttribute("uv1",o,Zl),n.getVertexAttribute("uv1",h,Jl),u.uv1=new wt().addScaledVector(Yl,f.x).addScaledVector(Zl,f.y).addScaledVector(Jl,f.z)),a&&(n.getVertexAttribute("normal",l,dp),n.getVertexAttribute("normal",o,pp),n.getVertexAttribute("normal",h,mp),u.normal=new B().addScaledVector(dp,f.x).addScaledVector(pp,f.y).addScaledVector(mp,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:o,c:h,normal:new B,materialIndex:0};xo.getNormal(Wl,ql,Xl,d.normal),u.face=d,u.barycoord=f}return u}var ir=class extends In{constructor(t=null,e=1,i=1,s,r,a,l,o,h=Ze,u=Ze,f,d){super(null,a,l,o,h,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qe=class extends de{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pa=new Jt,gp=new Jt,Ql=[],xp=new Qi,U1=new Jt,ao=new Ie,oo=new Ni,Mn=class extends Ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qe(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,U1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pa),xp.copy(t.boundingBox).applyMatrix4(pa),this.boundingBox.union(xp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pa),oo.copy(t.boundingSphere).applyMatrix4(pa),this.boundingSphere.union(oo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(i),t.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pa),gp.multiplyMatrices(i,pa),ao.matrixWorld=gp,ao.raycast(t,Ql);for(let a=0,l=Ql.length;a<l;a++){let o=Ql[a];o.instanceId=r,o.object=this,e.push(o)}Ql.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ir(new Float32Array(s*this.count),s,this.count,dr,Hn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Pr=new Ni,F1=new wt(.5,.5),tc=new B,Ps=class{constructor(t=new Di,e=new Di,i=new Di,s=new Di,r=new Di,a=new Di){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si,i=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],h=r[3],u=r[4],f=r[5],d=r[6],m=r[7],p=r[8],_=r[9],g=r[10],v=r[11],y=r[12],b=r[13],w=r[14],S=r[15];if(s[0].setComponents(h-a,m-u,v-p,S-y).normalize(),s[1].setComponents(h+a,m+u,v+p,S+y).normalize(),s[2].setComponents(h+l,m+f,v+_,S+b).normalize(),s[3].setComponents(h-l,m-f,v-_,S-b).normalize(),i)s[4].setComponents(o,d,g,w).normalize(),s[5].setComponents(h-o,m-d,v-g,S-w).normalize();else if(s[4].setComponents(h-o,m-d,v-g,S-w).normalize(),e===Si)s[5].setComponents(h+o,m+d,v+g,S+w).normalize();else if(e===po)s[5].setComponents(o,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(t){Pr.center.set(0,0,0);let e=F1.distanceTo(t.center);return Pr.radius=.7071067811865476+e,Pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(tc.x=s.normal.x>0?t.max.x:t.min.x,tc.y=s.normal.y>0?t.max.y:t.min.y,tc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_p=new Jt,Sc=class n{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_p.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ps),i[s].setFromProjectionMatrix(_p,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ps),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Mo=class extends In{constructor(t=[],e=Ds,i,s,r,a,l,o,h,u){super(t,e,i,s,r,a,l,o,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wo=class extends In{constructor(t,e,i,s,r,a,l,o,h){super(t,e,i,s,r,a,l,o,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends In{constructor(t,e,i=Qn,s,r,a,l=Ze,o=Ze,h,u=$i,f=1){if(u!==$i&&u!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,l,o,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ma(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},bo=class extends di{constructor(t,e=Qn,i=Ds,s,r,a=Ze,l=Ze,o,h=$i){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,l,o,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},So=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},sr=class n extends pe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],h=[],u=[],f=[],d=0,m=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2));function p(_,g,v,y,b,w,S,M,x,T,R){let E=w/x,L=S/T,G=w/2,P=S/2,F=M/2,z=x+1,V=T+1,A=0,U=0,N=new B;for(let H=0;H<V;H++){let tt=H*L-P;for(let j=0;j<z;j++){let ot=j*E-G;N[_]=ot*y,N[g]=tt*b,N[v]=F,h.push(N.x,N.y,N.z),N[_]=0,N[g]=0,N[v]=M>0?1:-1,u.push(N.x,N.y,N.z),f.push(j/x),f.push(1-H/T),A+=1}}for(let H=0;H<T;H++)for(let tt=0;tt<x;tt++){let j=d+tt+z*H,ot=d+tt+z*(H+1),Y=d+(tt+1)+z*(H+1),_t=d+(tt+1)+z*H;o.push(j,ot,_t),o.push(ot,Y,_t),U+=6}l.addGroup(m,U,R),m+=U,d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Is=class n extends pe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],m=[],p=0,_=[],g=i/2,v=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(m,2));function y(){let w=new B,S=new B,M=0,x=(e-t)/i;for(let T=0;T<=r;T++){let R=[],E=T/r,L=E*(e-t)+t;for(let G=0;G<=s;G++){let P=G/s,F=P*o+l,z=Math.sin(F),V=Math.cos(F);S.x=L*z,S.y=-E*i+g,S.z=L*V,f.push(S.x,S.y,S.z),w.set(z,x,V).normalize(),d.push(w.x,w.y,w.z),m.push(P,1-E),R.push(p++)}_.push(R)}for(let T=0;T<s;T++)for(let R=0;R<r;R++){let E=_[R][T],L=_[R+1][T],G=_[R+1][T+1],P=_[R][T+1];(t>0||R!==0)&&(u.push(E,L,P),M+=3),(e>0||R!==r-1)&&(u.push(L,G,P),M+=3)}h.addGroup(v,M,0),v+=M}function b(w){let S=p,M=new wt,x=new B,T=0,R=w===!0?t:e,E=w===!0?1:-1;for(let G=1;G<=s;G++)f.push(0,g*E,0),d.push(0,E,0),m.push(.5,.5),p++;let L=p;for(let G=0;G<=s;G++){let F=G/s*o+l,z=Math.cos(F),V=Math.sin(F);x.x=R*V,x.y=g*E,x.z=R*z,f.push(x.x,x.y,x.z),d.push(0,E,0),M.x=z*.5+.5,M.y=V*.5*E+.5,m.push(M.x,M.y),p++}for(let G=0;G<s;G++){let P=S+G,F=L+G;w===!0?u.push(F,F+1,P):u.push(F+1,F,P),T+=3}h.addGroup(v,T,w===!0?1:2),v+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rr=class n extends Is{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,i,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tc=class n extends pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];l(s),h(i),u(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let b=new B,w=new B,S=new B;for(let M=0;M<e.length;M+=3)m(e[M+0],b),m(e[M+1],w),m(e[M+2],S),o(b,w,S,y)}function o(y,b,w,S){let M=S+1,x=[];for(let T=0;T<=M;T++){x[T]=[];let R=y.clone().lerp(w,T/M),E=b.clone().lerp(w,T/M),L=M-T;for(let G=0;G<=L;G++)G===0&&T===M?x[T][G]=R:x[T][G]=R.clone().lerp(E,G/L)}for(let T=0;T<M;T++)for(let R=0;R<2*(M-T)-1;R++){let E=Math.floor(R/2);R%2===0?(d(x[T][E+1]),d(x[T+1][E]),d(x[T][E])):(d(x[T][E+1]),d(x[T+1][E+1]),d(x[T+1][E]))}}function h(y){let b=new B;for(let w=0;w<r.length;w+=3)b.x=r[w+0],b.y=r[w+1],b.z=r[w+2],b.normalize().multiplyScalar(y),r[w+0]=b.x,r[w+1]=b.y,r[w+2]=b.z}function u(){let y=new B;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let w=g(y)/2/Math.PI+.5,S=v(y)/Math.PI+.5;a.push(w,1-S)}p(),f()}function f(){for(let y=0;y<a.length;y+=6){let b=a[y+0],w=a[y+2],S=a[y+4],M=Math.max(b,w,S),x=Math.min(b,w,S);M>.9&&x<.1&&(b<.2&&(a[y+0]+=1),w<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function m(y,b){let w=y*3;b.x=t[w+0],b.y=t[w+1],b.z=t[w+2]}function p(){let y=new B,b=new B,w=new B,S=new B,M=new wt,x=new wt,T=new wt;for(let R=0,E=0;R<r.length;R+=9,E+=6){y.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),w.set(r[R+6],r[R+7],r[R+8]),M.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),T.set(a[E+4],a[E+5]),S.copy(y).add(b).add(w).divideScalar(3);let L=g(S);_(M,E+0,y,L),_(x,E+2,b,L),_(T,E+4,w,L)}}function _(y,b,w,S){S<0&&y.x===1&&(a[b]=y.x-1),w.x===0&&w.z===0&&(a[b]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function v(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){fe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let l=0,o=r-1,h;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),h=i[s]-a,h<0)l=s+1;else if(h>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,m=(a-u)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new wt:new B);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],a=[],l=new B,o=new Jt;for(let m=0;m<=t;m++){let p=m/t;s[m]=this.getTangentAt(p,new B)}r[0]=new B,a[0]=new B;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),d<=h&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(Ce(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(o.makeRotationAxis(l,p))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ce(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(m=-m);for(let p=1;p<=t;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],m*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ba=class extends pi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new wt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=o-this.aX,m=h-this.aY;o=d*u-m*f+this.aX,h=d*f+m*u+this.aY}return i.set(o,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ac=class extends ba{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ef(){let n=0,t=0,e=0,i=0;function s(r,a,l,o){n=r,t=l,e=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,h){s(a,l,h*(l-r),h*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,h,u,f){let d=(a-r)/h-(l-r)/(h+u)+(l-a)/u,m=(l-a)/u-(o-a)/(u+f)+(o-l)/f;d*=u,m*=u,s(a,l,d,m)},calc:function(r){let a=r*r,l=a*r;return n+t*r+e*a+i*l}}}var yp=new B,Mp=new B,Hu=new Ef,Wu=new Ef,qu=new Ef,Nr=class extends pi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let h,u;this.closed||l>0?h=s[(l-1)%r]:(Mp.subVectors(s[0],s[1]).add(s[0]),h=Mp);let f=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(yp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=yp),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),m),_=Math.pow(f.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(u),m);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Hu.initNonuniformCatmullRom(h.x,f.x,d.x,u.x,p,_,g),Wu.initNonuniformCatmullRom(h.y,f.y,d.y,u.y,p,_,g),qu.initNonuniformCatmullRom(h.z,f.z,d.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(Hu.initCatmullRom(h.x,f.x,d.x,u.x,this.tension),Wu.initCatmullRom(h.y,f.y,d.y,u.y,this.tension),qu.initCatmullRom(h.z,f.z,d.z,u.z,this.tension));return i.set(Hu.calc(o),Wu.calc(o),qu.calc(o)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wp(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,l=n*n,o=n*l;return(2*e-2*i+r+a)*o+(-3*e+3*i-2*r-a)*l+r*n+e}function z1(n,t){let e=1-n;return e*e*t}function k1(n,t){return 2*(1-n)*n*t}function O1(n,t){return n*n*t}function co(n,t,e,i){return z1(n,t)+k1(n,e)+O1(n,i)}function B1(n,t){let e=1-n;return e*e*e*t}function G1(n,t){let e=1-n;return 3*e*e*n*t}function V1(n,t){return 3*(1-n)*n*n*t}function H1(n,t){return n*n*n*t}function ho(n,t,e,i,s){return B1(n,t)+G1(n,e)+V1(n,i)+H1(n,s)}var To=class extends pi{constructor(t=new wt,e=new wt,i=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new wt){let i=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(ho(t,s.x,r.x,a.x,l.x),ho(t,s.y,r.y,a.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ec=class extends pi{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(ho(t,s.x,r.x,a.x,l.x),ho(t,s.y,r.y,a.y,l.y),ho(t,s.z,r.z,a.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends pi{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cc=class extends pi{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends pi{constructor(t=new wt,e=new wt,i=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new wt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(co(t,s.x,r.x,a.x),co(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends pi{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(co(t,s.x,r.x,a.x),co(t,s.y,r.y,a.y),co(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(wp(l,o.x,h.x,u.x,f.x),wp(l,o.y,h.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},Rc=Object.freeze({__proto__:null,ArcCurve:Ac,CatmullRomCurve3:Nr,CubicBezierCurve:To,CubicBezierCurve3:Ec,EllipseCurve:ba,LineCurve:Ao,LineCurve3:Cc,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:Co,SplineCurve:Ro}),Pc=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,l=this.curves[r],o=l.getLength(),h=o===0?0:1-a/o;return l.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let h=0;h<o.length;h++){let u=o[h];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Rc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Po=class extends Pc{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ao(this.currentPoint.clone(),new wt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Eo(this.currentPoint.clone(),new wt(t,e),new wt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let l=new To(this.currentPoint.clone(),new wt(t,e),new wt(i,s),new wt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ro(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,l,o){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,i,s,r,a,l,o),this}absellipse(t,e,i,s,r,a,l,o){let h=new ba(t,e,i,s,r,a,l,o);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ur=class extends Po{constructor(t){super(t),this.uuid=La(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Po().fromJSON(s))}return this}};function W1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=h0(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,h;if(i&&(r=J1(n,t,r,e)),n.length>80*e){l=n[0],o=n[1];let u=l,f=o;for(let d=e;d<s;d+=e){let m=n[d],p=n[d+1];m<l&&(l=m),p<o&&(o=p),m>u&&(u=m),p>f&&(f=p)}h=Math.max(u-l,f-o),h=h!==0?32767/h:0}return Io(r,a,e,l,o,h,0),a}function h0(n,t,e,i,s){let r;if(s===av(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=bp(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=bp(a/i|0,n[a],n[a+1],r);return r&&Sa(r,r.next)&&(Do(r),r=r.next),r}function Fr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Sa(e,e.next)||sn(e.prev,e,e.next)===0)){if(Do(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Io(n,t,e,i,s,r,a){if(!n)return;!a&&r&&tv(n,i,s,r);let l=n;for(;n.prev!==n.next;){let o=n.prev,h=n.next;if(r?X1(n,i,s,r):q1(n)){t.push(o.i,n.i,h.i),Do(n),n=h.next,l=h.next;continue}if(n=h,n===l){a?a===1?(n=Y1(Fr(n),t),Io(n,t,e,i,s,r,2)):a===2&&Z1(n,t,e,i,s,r):Io(Fr(n),t,e,i,s,r,1);break}}}function q1(n){let t=n.prev,e=n,i=n.next;if(sn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,l=t.y,o=e.y,h=i.y,u=Math.min(s,r,a),f=Math.min(l,o,h),d=Math.max(s,r,a),m=Math.max(l,o,h),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=m&&lo(s,l,r,o,a,h,p.x,p.y)&&sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function X1(n,t,e,i){let s=n.prev,r=n,a=n.next;if(sn(s,r,a)>=0)return!1;let l=s.x,o=r.x,h=a.x,u=s.y,f=r.y,d=a.y,m=Math.min(l,o,h),p=Math.min(u,f,d),_=Math.max(l,o,h),g=Math.max(u,f,d),v=$u(m,p,t,e,i),y=$u(_,g,t,e,i),b=n.prevZ,w=n.nextZ;for(;b&&b.z>=v&&w&&w.z<=y;){if(b.x>=m&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&lo(l,u,o,f,h,d,b.x,b.y)&&sn(b.prev,b,b.next)>=0||(b=b.prevZ,w.x>=m&&w.x<=_&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&lo(l,u,o,f,h,d,w.x,w.y)&&sn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;b&&b.z>=v;){if(b.x>=m&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&lo(l,u,o,f,h,d,b.x,b.y)&&sn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;w&&w.z<=y;){if(w.x>=m&&w.x<=_&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&lo(l,u,o,f,h,d,w.x,w.y)&&sn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Y1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Sa(i,s)&&f0(i,e,e.next,s)&&Lo(i,s)&&Lo(s,i)&&(t.push(i.i,e.i,s.i),Do(e),Do(e.next),e=n=s),e=e.next}while(e!==n);return Fr(e)}function Z1(n,t,e,i,s,r){let a=n;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&iv(a,l)){let o=d0(a,l);a=Fr(a,a.next),o=Fr(o,o.next),Io(a,t,e,i,s,r,0),Io(o,t,e,i,s,r,0);return}l=l.next}a=a.next}while(a!==n)}function J1(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*i,o=r<a-1?t[r+1]*i:n.length,h=h0(n,l,o,i,!1);h===h.next&&(h.steiner=!0),s.push(nv(h))}s.sort($1);for(let r=0;r<s.length;r++)e=j1(s[r],e);return e}function $1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function j1(n,t){let e=K1(n,t);if(!e)return t;let i=d0(e,n);return Fr(i,i.next),Fr(e,e.next)}function K1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Sa(n,e))return e;do{if(Sa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,o=a.x,h=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=o&&i!==e.x&&u0(s<h?i:r,s,o,h,s<h?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Lo(e,n)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&Q1(a,e)))&&(a=e,u=f)}e=e.next}while(e!==l);return a}function Q1(n,t){return sn(n.prev,n,t.prev)<0&&sn(t.next,n,n.next)<0}function tv(n,t,e,i){let s=n;do s.z===0&&(s.z=$u(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ev(s)}function ev(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,l=0;for(let h=0;h<e&&(l++,a=a.nextZ,!!a);h++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function $u(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function nv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function u0(n,t,e,i,s,r,a,l){return(s-a)*(t-l)>=(n-a)*(r-l)&&(n-a)*(i-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(i-l)}function lo(n,t,e,i,s,r,a,l){return!(n===a&&t===l)&&u0(n,t,e,i,s,r,a,l)}function iv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!sv(n,t)&&(Lo(n,t)&&Lo(t,n)&&rv(n,t)&&(sn(n.prev,n,t.prev)||sn(n,t.prev,t))||Sa(n,t)&&sn(n.prev,n,n.next)>0&&sn(t.prev,t,t.next)>0)}function sn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Sa(n,t){return n.x===t.x&&n.y===t.y}function f0(n,t,e,i){let s=nc(sn(n,t,e)),r=nc(sn(n,t,i)),a=nc(sn(e,i,n)),l=nc(sn(e,i,t));return!!(s!==r&&a!==l||s===0&&ec(n,e,t)||r===0&&ec(n,i,t)||a===0&&ec(e,n,i)||l===0&&ec(e,t,i))}function ec(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function nc(n){return n>0?1:n<0?-1:0}function sv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&f0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Lo(n,t){return sn(n.prev,n,n.next)<0?sn(n,t,n.next)>=0&&sn(n,n.prev,t)>=0:sn(n,t,n.prev)<0||sn(n,n.next,t)<0}function rv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function d0(n,t){let e=ju(n.i,n.x,n.y),i=ju(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function bp(n,t,e,i){let s=ju(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Do(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ju(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function av(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ku=class{static triangulate(t,e,i=2){return W1(t,e,i)}},Ir=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Sp(t),Tp(i,t);let a=t.length;e.forEach(Sp);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,Tp(i,e[o]);let l=Ku.triangulate(i,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function Sp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Tp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ta=class n extends pe{constructor(t=new Ur([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let l=0,o=t.length;l<o;l++){let h=t[l];a(h)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function a(l){let o=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:ov,b,w=!1,S,M,x,T;if(v){b=v.getSpacedPoints(u),w=!0,d=!1;let ft=v.isCatmullRomCurve3?v.closed:!1;S=v.computeFrenetFrames(u,ft),M=new B,x=new B,T=new B}d||(g=0,m=0,p=0,_=0);let R=l.extractPoints(h),E=R.shape,L=R.holes;!Ir.isClockWise(E)&&(E=E.reverse());for(let ft=0,St=L.length;ft<St;ft++){let bt=L[ft];Ir.isClockWise(bt)&&(L[ft]=bt.reverse())}function P(ft){let bt=10000000000000001e-36,zt=ft[0];for(let Et=1;Et<=ft.length;Et++){let he=Et%ft.length,jt=ft[he],me=jt.x-zt.x,Se=jt.y-zt.y,Me=me*me+Se*Se,W=Math.max(Math.abs(jt.x),Math.abs(jt.y),Math.abs(zt.x),Math.abs(zt.y)),Q=bt*W*W;if(Me<=Q){ft.splice(he,1),Et--;continue}zt=jt}}P(E),L.forEach(P);let F=L.length,z=E;for(let ft=0;ft<F;ft++){let St=L[ft];E=E.concat(St)}function V(ft,St,bt){return St||ue("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(St,bt)}let A=E.length;function U(ft,St,bt){let zt,Et,he,jt=ft.x-St.x,me=ft.y-St.y,Se=bt.x-ft.x,Me=bt.y-ft.y,W=jt*jt+me*me,Q=jt*Me-me*Se;if(Math.abs(Q)>Number.EPSILON){let J=Math.sqrt(W),pt=Math.sqrt(Se*Se+Me*Me),K=St.x-me/J,kt=St.y+jt/J,At=bt.x-Me/pt,Ot=bt.y+Se/pt,D=((At-K)*Me-(Ot-kt)*Se)/(jt*Me-me*Se);zt=K+jt*D-ft.x,Et=kt+me*D-ft.y;let C=zt*zt+Et*Et;if(C<=2)return new wt(zt,Et);he=Math.sqrt(C/2)}else{let J=!1;jt>Number.EPSILON?Se>Number.EPSILON&&(J=!0):jt<-Number.EPSILON?Se<-Number.EPSILON&&(J=!0):Math.sign(me)===Math.sign(Me)&&(J=!0),J?(zt=-me,Et=jt,he=Math.sqrt(W)):(zt=jt,Et=me,he=Math.sqrt(W/2))}return new wt(zt/he,Et/he)}let N=[];for(let ft=0,St=z.length,bt=St-1,zt=ft+1;ft<St;ft++,bt++,zt++)bt===St&&(bt=0),zt===St&&(zt=0),N[ft]=U(z[ft],z[bt],z[zt]);let H=[],tt,j=N.concat();for(let ft=0,St=F;ft<St;ft++){let bt=L[ft];tt=[];for(let zt=0,Et=bt.length,he=Et-1,jt=zt+1;zt<Et;zt++,he++,jt++)he===Et&&(he=0),jt===Et&&(jt=0),tt[zt]=U(bt[zt],bt[he],bt[jt]);H.push(tt),j=j.concat(tt)}let ot;if(g===0)ot=Ir.triangulateShape(z,L);else{let ft=[],St=[];for(let bt=0;bt<g;bt++){let zt=bt/g,Et=m*Math.cos(zt*Math.PI/2),he=p*Math.sin(zt*Math.PI/2)+_;for(let jt=0,me=z.length;jt<me;jt++){let Se=V(z[jt],N[jt],he);Mt(Se.x,Se.y,-Et),zt===0&&ft.push(Se)}for(let jt=0,me=F;jt<me;jt++){let Se=L[jt];tt=H[jt];let Me=[];for(let W=0,Q=Se.length;W<Q;W++){let J=V(Se[W],tt[W],he);Mt(J.x,J.y,-Et),zt===0&&Me.push(J)}zt===0&&St.push(Me)}}ot=Ir.triangulateShape(ft,St)}let Y=ot.length,_t=p+_;for(let ft=0;ft<A;ft++){let St=d?V(E[ft],j[ft],_t):E[ft];w?(x.copy(S.normals[0]).multiplyScalar(St.x),M.copy(S.binormals[0]).multiplyScalar(St.y),T.copy(b[0]).add(x).add(M),Mt(T.x,T.y,T.z)):Mt(St.x,St.y,0)}for(let ft=1;ft<=u;ft++)for(let St=0;St<A;St++){let bt=d?V(E[St],j[St],_t):E[St];w?(x.copy(S.normals[ft]).multiplyScalar(bt.x),M.copy(S.binormals[ft]).multiplyScalar(bt.y),T.copy(b[ft]).add(x).add(M),Mt(T.x,T.y,T.z)):Mt(bt.x,bt.y,f/u*ft)}for(let ft=g-1;ft>=0;ft--){let St=ft/g,bt=m*Math.cos(St*Math.PI/2),zt=p*Math.sin(St*Math.PI/2)+_;for(let Et=0,he=z.length;Et<he;Et++){let jt=V(z[Et],N[Et],zt);Mt(jt.x,jt.y,f+bt)}for(let Et=0,he=L.length;Et<he;Et++){let jt=L[Et];tt=H[Et];for(let me=0,Se=jt.length;me<Se;me++){let Me=V(jt[me],tt[me],zt);w?Mt(Me.x,Me.y+b[u-1].y,b[u-1].x+bt):Mt(Me.x,Me.y,f+bt)}}}Z(),dt();function Z(){let ft=s.length/3;if(d){let St=0,bt=A*St;for(let zt=0;zt<Y;zt++){let Et=ot[zt];Ct(Et[2]+bt,Et[1]+bt,Et[0]+bt)}St=u+g*2,bt=A*St;for(let zt=0;zt<Y;zt++){let Et=ot[zt];Ct(Et[0]+bt,Et[1]+bt,Et[2]+bt)}}else{for(let St=0;St<Y;St++){let bt=ot[St];Ct(bt[2],bt[1],bt[0])}for(let St=0;St<Y;St++){let bt=ot[St];Ct(bt[0]+A*u,bt[1]+A*u,bt[2]+A*u)}}i.addGroup(ft,s.length/3-ft,0)}function dt(){let ft=s.length/3,St=0;ut(z,St),St+=z.length;for(let bt=0,zt=L.length;bt<zt;bt++){let Et=L[bt];ut(Et,St),St+=Et.length}i.addGroup(ft,s.length/3-ft,1)}function ut(ft,St){let bt=ft.length;for(;--bt>=0;){let zt=bt,Et=bt-1;Et<0&&(Et=ft.length-1);for(let he=0,jt=u+g*2;he<jt;he++){let me=A*he,Se=A*(he+1),Me=St+zt+me,W=St+Et+me,Q=St+Et+Se,J=St+zt+Se;Ut(Me,W,Q,J)}}}function Mt(ft,St,bt){o.push(ft),o.push(St),o.push(bt)}function Ct(ft,St,bt){Dt(ft),Dt(St),Dt(bt);let zt=s.length/3,Et=y.generateTopUV(i,s,zt-3,zt-2,zt-1);te(Et[0]),te(Et[1]),te(Et[2])}function Ut(ft,St,bt,zt){Dt(ft),Dt(St),Dt(zt),Dt(St),Dt(bt),Dt(zt);let Et=s.length/3,he=y.generateSideWallUV(i,s,Et-6,Et-3,Et-2,Et-1);te(he[0]),te(he[1]),te(he[3]),te(he[1]),te(he[2]),te(he[3])}function Dt(ft){s.push(o[ft*3+0]),s.push(o[ft*3+1]),s.push(o[ft*3+2])}function te(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return lv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];i.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Rc[s.type]().fromJSON(s)),new n(i,t.options)}},ov={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],l=t[i*3],o=t[i*3+1],h=t[s*3],u=t[s*3+1];return[new wt(r,a),new wt(l,o),new wt(h,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],l=t[e*3+1],o=t[e*3+2],h=t[i*3],u=t[i*3+1],f=t[i*3+2],d=t[s*3],m=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],v=t[r*3+2];return Math.abs(l-u)<Math.abs(a-h)?[new wt(a,1-o),new wt(h,1-f),new wt(d,1-p),new wt(_,1-v)]:[new wt(l,1-o),new wt(u,1-f),new wt(m,1-p),new wt(g,1-v)]}};function lv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zr=class n extends Tc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Aa=class n extends pe{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],h=[],u=1/e,f=new B,d=new wt,m=new B,p=new B,_=new B,g=0,v=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,v=t[y+1].y-t[y].y,m.x=v*1,m.y=-g,m.z=v*0,_.copy(m),m.normalize(),o.push(m.x,m.y,m.z);break;case t.length-1:_.normalize(),o.push(_.x,_.y,_.z);break;default:g=t[y+1].x-t[y].x,v=t[y+1].y-t[y].y,m.x=v*1,m.y=-g,m.z=v*0,p.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),o.push(m.x,m.y,m.z),_.copy(p)}for(let y=0;y<=e;y++){let b=i+y*u*s,w=Math.sin(b),S=Math.cos(b);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*w,f.y=t[M].y,f.z=t[M].x*S,a.push(f.x,f.y,f.z),d.x=y/e,d.y=M/(t.length-1),l.push(d.x,d.y);let x=o[3*M+0]*w,T=o[3*M+1],R=o[3*M+0]*S;h.push(x,T,R)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let w=b+y*t.length,S=w,M=w+t.length,x=w+t.length+1,T=w+1;r.push(S,M,T),r.push(x,T,M)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2)),this.setAttribute("normal",new Vt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ri=class n extends pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(i),o=Math.floor(s),h=l+1,u=o+1,f=t/l,d=e/o,m=[],p=[],_=[],g=[];for(let v=0;v<u;v++){let y=v*d-a;for(let b=0;b<h;b++){let w=b*f-r;p.push(w,-y,0),_.push(0,0,1),g.push(b/l),g.push(1-v/o)}}for(let v=0;v<o;v++)for(let y=0;y<l;y++){let b=y+h*v,w=y+h*(v+1),S=y+1+h*(v+1),M=y+1+h*v;m.push(b,w,M),m.push(w,S,M)}this.setIndex(m),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},kr=class n extends pe{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let l=[],o=[],h=[],u=[],f=t,d=(e-t)/s,m=new B,p=new wt;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let v=r+g/i*a;m.x=f*Math.cos(v),m.y=f*Math.sin(v),o.push(m.x,m.y,m.z),h.push(0,0,1),p.x=(m.x/e+1)/2,p.y=(m.y/e+1)/2,u.push(p.x,p.y)}f+=d}for(let _=0;_<s;_++){let g=_*(i+1);for(let v=0;v<i;v++){let y=v+g,b=y,w=y+i+1,S=y+i+2,M=y+1;l.push(b,w,M),l.push(w,S,M)}}this.setIndex(l),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ls=class n extends pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),h=0,u=[],f=new B,d=new B,m=[],p=[],_=[],g=[];for(let v=0;v<=i;v++){let y=[],b=v/i,w=a+b*l,S=t*Math.cos(w),M=Math.sqrt(t*t-S*S),x=0;v===0&&a===0?x=.5/e:v===i&&o===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let R=T/e,E=s+R*r;f.x=-M*Math.cos(E),f.y=S,f.z=M*Math.sin(E),p.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(R+x,1-b),y.push(h++)}u.push(y)}for(let v=0;v<i;v++)for(let y=0;y<e;y++){let b=u[v][y+1],w=u[v][y],S=u[v+1][y],M=u[v+1][y+1];(v!==0||a>0)&&m.push(b,w,M),(v!==i-1||o<Math.PI)&&m.push(w,S,M)}this.setIndex(m),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var No=class n extends pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let o=[],h=[],u=[],f=[],d=new B,m=new B,p=new B;for(let _=0;_<=i;_++){let g=a+_/i*l;for(let v=0;v<=s;v++){let y=v/s*r;m.x=(t+e*Math.cos(g))*Math.cos(y),m.y=(t+e*Math.cos(g))*Math.sin(y),m.z=e*Math.sin(g),h.push(m.x,m.y,m.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(m,d).normalize(),u.push(p.x,p.y,p.z),f.push(v/s),f.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=s;g++){let v=(s+1)*_+g-1,y=(s+1)*(_-1)+g-1,b=(s+1)*(_-1)+g,w=(s+1)*_+g;o.push(v,y,w),o.push(y,b,w)}this.setIndex(o),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Uo=class n extends pe{constructor(t=new Co(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new B,o=new B,h=new wt,u=new B,f=[],d=[],m=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(m,2));function _(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),y(),v()}function g(b){u=t.getPointAt(b/e,u);let w=a.normals[b],S=a.binormals[b];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,T=Math.sin(x),R=-Math.cos(x);o.x=R*w.x+T*S.x,o.y=R*w.y+T*S.y,o.z=R*w.z+T*S.z,o.normalize(),d.push(o.x,o.y,o.z),l.x=u.x+i*o.x,l.y=u.y+i*o.y,l.z=u.z+i*o.z,f.push(l.x,l.y,l.z)}}function v(){for(let b=1;b<=e;b++)for(let w=1;w<=s;w++){let S=(s+1)*(b-1)+(w-1),M=(s+1)*b+(w-1),x=(s+1)*b+w,T=(s+1)*(b-1)+w;p.push(S,M,T),p.push(M,x,T)}}function y(){for(let b=0;b<=e;b++)for(let w=0;w<=s;w++)h.x=b/e,h.y=w/s,m.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Rc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Vr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ap(s))s.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ap(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function qn(n){let t={};for(let e=0;e<n.length;e++){let i=Vr(n[e]);for(let s in i)t[s]=i[s]}return t}function Ap(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function cv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Cf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var p0={clone:Vr,merge:qn},hv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends Dr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hv,this.fragmentShader=uv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=cv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(s.value);break;case"v2":this.uniforms[i].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ic=class extends Gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Lc=class extends Dr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dc=class extends Dr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ma(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ic(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ar=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nc=class extends ar{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yu,endingEnd:Yu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Zu:r=t,l=2*e-i;break;case Ju:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Zu:a=t,o=2*i-e;break;case Ju:a=1,o=i+s[1]-s[0];break;default:a=t-1,o=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(o-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,p=(i-e)/(s-e),_=p*p,g=_*p,v=-d*g+2*d*_-d*p,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,b=(-1-m)*g+(1.5+m)*_+.5*p,w=m*g-m*_;for(let S=0;S!==l;++S)r[S]=v*a[u+S]+y*a[h+S]+b*a[o+S]+w*a[f+S];return r}},Uc=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,u=(i-e)/(s-e),f=1-u;for(let d=0;d!==l;++d)r[d]=a[h+d]*f+a[o+d]*u;return r}},Fc=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zc=class extends ar{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,h=o-l,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-e)/(s-e),_=1-p;for(let g=0;g!==l;++g)r[g]=a[h+g]*_+a[o+g]*p;return r}let d=l*2,m=t-1;for(let p=0;p!==l;++p){let _=a[h+p],g=a[o+p],v=m*d+p*2,y=f[v],b=f[v+1],w=t*d+p*2,S=u[w],M=u[w+1],x=dv(i,e,y,S,s);r[p]=m0(x,_,b,M,g)}return r}};function m0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function fv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function dv(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let l=m0(r,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let o=fv(r,t,e,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var mi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ma(e,this.TimeBufferType),this.values=ma(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ma(t.times,Array),values:ma(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ic(t.settings)&&(i.settings={inTangents:ma(t.settings.inTangents,Array),outTangents:ma(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case uo:e=this.InterpolantFactoryMethodDiscrete;break;case gc:e=this.InterpolantFactoryMethodLinear;break;case oc:e=this.InterpolantFactoryMethodSmooth;break;case Xu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return fe("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return oc;case this.InterpolantFactoryMethodBezier:return Xu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ic(this.settings)&&(Ep(this.settings.inTangents,t),Ep(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ic(this.settings)&&(Cp(this.settings.inTangents,t),Cp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){ue("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){ue("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&d1(s))for(let l=0,o=s.length;l!==o;++l){let h=s[l];if(isNaN(h)){ue("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===oc,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,h=t[l],u=t[l+1];if(h!==u&&(l!==1||h!==t[0]))if(s)o=!0;else{let f=l*i,d=f-i,m=f+i;for(let p=0;p!==i;++p){let _=e[f+p];if(_!==e[d+p]||_!==e[m+p]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let f=l*i,d=a*i;for(let m=0;m!==i;++m)e[d+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,o=a*i,h=0;h!==i;++h)e[o+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ic(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ep(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Cp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=gc;var or=class extends mi{constructor(t,e,i){super(t,e,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=uo;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends mi{constructor(t,e,i,s){super(t,e,i,s)}};kc.prototype.ValueTypeName="color";var Oc=class extends mi{constructor(t,e,i,s){super(t,e,i,s)}};Oc.prototype.ValueTypeName="number";var Bc=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-e)/(s-e),h=t*l;for(let u=h+l;h!==u;h+=4)cn.slerpFlat(r,0,a,h-l,a,h,o);return r}},Fo=class extends mi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends mi{constructor(t,e,i){super(t,e,i)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=uo;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends mi{constructor(t,e,i,s){super(t,e,i,s)}};Gc.prototype.ValueTypeName="vector";var Vc=class{constructor(t,e,i){let s=this,r=!1,a=0,l=0,o,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let m=h[f],p=h[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},v0=new Vc,Hc=class{constructor(t){this.manager=t!==void 0?t:v0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var sc=new B,rc=new cn,Zi=new B,zo=class extends Ki{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(sc,rc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,rc,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(sc,rc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,rc,Zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},er=new B,Rp=new wt,Pp=new wt,Kn=class extends zo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xc*2*Math.atan(Math.tan(yu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(er.x,er.y).multiplyScalar(-t/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-t/er.z)}getViewSize(t,e){return this.getViewBounds(t,Rp,Pp),e.subVectors(Pp,Rp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*i/h,s*=a.width/o,i*=a.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ts=class extends zo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ai=class extends pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var va=-90,ga=1,Ea=class extends Ki{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(va,ga,t,e);s.layers=this.layers,this.add(s);let r=new Kn(va,ga,t,e);r.layers=this.layers,this.add(r);let a=new Kn(va,ga,t,e);a.layers=this.layers,this.add(a);let l=new Kn(va,ga,t,e);l.layers=this.layers,this.add(l);let o=new Kn(va,ga,t,e);o.layers=this.layers,this.add(o);let h=new Kn(va,ga,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,l,o]=e;for(let h of e)this.remove(h);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,h,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,m),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Wc=class extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rf="\\[\\]\\.:\\/",pv=new RegExp("["+Rf+"]","g"),Pf="[^"+Rf+"]",mv="[^"+Rf.replace("\\.","")+"]",vv=/((?:WC+[\/:])*)/.source.replace("WC",Pf),gv=/(WCOD+)?/.source.replace("WCOD",mv),xv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pf),_v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pf),yv=new RegExp("^"+vv+gv+xv+_v+"$"),Mv=["material","materials","bones","map"],ac=["__proto__","constructor","prototype"],Qu=class{constructor(t,e,i){let s=i||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Qe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pv,"")}static parseTrackName(t){let e=yv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Mv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=i(l.children);if(o)return o}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ac.includes(i)||ac.includes(e.objectIndex)||ac.includes(s)||ac.includes(r)){ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=Qu;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m3=new Float32Array(1);var Ff=class Ff{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Ff.prototype.isMatrix2=!0;var tf=Ff;var Es=wv();function wv(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let h=o-127;h<-27?(i[o]=0,i[o|256]=32768,s[o]=24,s[o|256]=24):h<-14?(i[o]=1024>>-h-14,i[o|256]=1024>>-h-14|32768,s[o]=-h-1,s[o|256]=-h-1):h<=15?(i[o]=h+15<<10,i[o|256]=h+15<<10|32768,s[o]=13,s[o|256]=13):h<128?(i[o]=31744,i[o|256]=64512,s[o]=24,s[o|256]=24):(i[o]=31744,i[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let h=o<<13,u=0;for(;(h&8388608)===0;)h<<=1,u-=8388608;h&=-8388609,u+=947912704,r[o]=h|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function bv(n){Math.abs(n)>65504&&fe("DataUtils.toHalfFloat(): Value out of range."),n=Ce(n,-65504,65504),Es.floatView[0]=n;let t=Es.uint32View[0],e=t>>23&511;return Es.baseTable[e]+((t&8388607)>>Es.shiftTable[e])}function Sv(n){let t=n>>10;return Es.uint32View[0]=Es.mantissaTable[Es.offsetTable[t]+(n&1023)]+Es.exponentTable[t],Es.floatView[0]}var Ca=class{static toHalfFloat(t){return bv(t)}static fromHalfFloat(t){return Sv(t)}};function If(n,t,e,i){let s=Tv(i);switch(e){case yf:return n*t;case dr:return n*t/s.components*s.byteLength;case Kc:return n*t/s.components*s.byteLength;case is:return n*t*2/s.components*s.byteLength;case Qc:return n*t*2/s.components*s.byteLength;case Mf:return n*t*3/s.components*s.byteLength;case ti:return n*t*4/s.components*s.byteLength;case th:return n*t*4/s.components*s.byteLength;case Vo:case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wo:case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nh:case sh:return Math.max(n,16)*Math.max(t,8)/4;case eh:case ih:return Math.max(n,8)*Math.max(t,8)/2;case rh:case ah:case lh:case ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oh:case Xo:case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _h:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case bh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Th:case Ah:case Eh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ch:case Rh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Yo:case Ph:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tv(n){switch(n){case Vn:case vf:return{byteLength:1,components:1};case Pa:case gf:case Wn:return{byteLength:2,components:1};case $c:case jc:return{byteLength:2,components:4};case Qn:case Jc:case Hn:return{byteLength:4,components:1};case xf:case _f:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function k0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ev(n){let t=new WeakMap;function e(o,h){let u=o.array,f=o.usage,d=u.byteLength,m=n.createBuffer();n.bindBuffer(h,m),n.bufferData(h,u,f),o.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,h,u){let f=h.array,d=h.updateRanges;if(n.bindBuffer(u,o),d.length===0)n.bufferSubData(u,0,f);else{d.sort(s);let m=0;for(let p=1;p<d.length;p++){let _=d[m],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++m,d[m]=g)}d.length=m+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];n.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o,h){return o.start-h.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(n.deleteBuffer(h.buffer),t.delete(o))}function l(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=t.get(o);if(u===void 0)t.set(o,e(o,h));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,h),u.version=o.version}}return{get:r,remove:a,update:l}}var Cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rv=`#ifdef USE_ALPHAHASH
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
#endif`,Pv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nv=`#ifdef USE_AOMAP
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
#endif`,Uv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fv=`#ifdef USE_BATCHING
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
#endif`,zv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ov=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gv=`#ifdef USE_IRIDESCENCE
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
#endif`,Vv=`#ifdef USE_BUMPMAP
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
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jv=`#define PI 3.141592653589793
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
} // validated`,Kv=`vec3 transformedNormal = objectNormal;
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
#endif`,Qv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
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
}`,mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_g=`#ifdef USE_ANISOTROPY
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
#endif`,yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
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
#endif`,Tg=`uniform sampler2D dfgLUT;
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
}`,Ag=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$g=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fx=`float getShadowMask() {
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
}`,dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,px=`#ifdef USE_SKINNING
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
#endif`,mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cx=`uniform sampler2D t2D;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform float backgroundBlurriness;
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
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
}`,Nx=`#if DEPTH_PACKING == 3200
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
}`,Ux=`#define DISTANCE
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
}`,Fx=`#define DISTANCE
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`uniform float scale;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Hx=`#define LAMBERT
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
}`,Wx=`#define LAMBERT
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
}`,qx=`#define MATCAP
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
}`,Xx=`#define MATCAP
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
}`,Yx=`#define NORMAL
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
}`,Zx=`#define NORMAL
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
}`,Jx=`#define PHONG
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
}`,$x=`#define PHONG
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
}`,jx=`#define STANDARD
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
}`,Kx=`#define STANDARD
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
}`,Qx=`#define TOON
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
}`,t_=`#define TOON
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
}`,e_=`uniform float size;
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#include <common>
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
}`,s_=`uniform vec3 color;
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
}`,r_=`uniform float rotation;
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
}`,a_=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:Cv,alphahash_pars_fragment:Rv,alphamap_fragment:Pv,alphamap_pars_fragment:Iv,alphatest_fragment:Lv,alphatest_pars_fragment:Dv,aomap_fragment:Nv,aomap_pars_fragment:Uv,batching_pars_vertex:Fv,batching_vertex:zv,begin_vertex:kv,beginnormal_vertex:Ov,bsdfs:Bv,iridescence_fragment:Gv,bumpmap_pars_fragment:Vv,clipping_planes_fragment:Hv,clipping_planes_pars_fragment:Wv,clipping_planes_pars_vertex:qv,clipping_planes_vertex:Xv,color_fragment:Yv,color_pars_fragment:Zv,color_pars_vertex:Jv,color_vertex:$v,common:jv,defaultnormal_vertex:Kv,displacementmap_pars_vertex:Qv,displacementmap_vertex:tg,emissivemap_fragment:eg,emissivemap_pars_fragment:ng,colorspace_fragment:ig,colorspace_pars_fragment:sg,envmap_fragment:rg,envmap_common_pars_fragment:ag,envmap_pars_fragment:og,envmap_pars_vertex:lg,envmap_physical_pars_fragment:_g,envmap_vertex:cg,fog_vertex:hg,fog_pars_vertex:ug,fog_fragment:fg,fog_pars_fragment:dg,gradientmap_pars_fragment:pg,lightmap_pars_fragment:mg,lights_lambert_fragment:vg,lights_lambert_pars_fragment:gg,lights_pars_begin:xg,lights_toon_fragment:yg,lights_toon_pars_fragment:Mg,lights_phong_fragment:wg,lights_phong_pars_fragment:bg,lights_physical_fragment:Sg,lights_physical_pars_fragment:Tg,lights_fragment_begin:Ag,lights_fragment_maps:Eg,lights_fragment_end:Cg,lightprobes_pars_fragment:Rg,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Lg,logdepthbuf_vertex:Dg,map_fragment:Ng,map_pars_fragment:Ug,map_particle_fragment:Fg,map_particle_pars_fragment:zg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Og,morphinstance_vertex:Bg,morphcolor_vertex:Gg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Hg,morphtarget_vertex:Wg,normal_fragment_begin:qg,normal_fragment_maps:Xg,normal_pars_fragment:Yg,normal_pars_vertex:Zg,normal_vertex:Jg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:Qg,iridescence_pars_fragment:tx,opaque_fragment:ex,packing:nx,premultiplied_alpha_fragment:ix,project_vertex:sx,dithering_fragment:rx,dithering_pars_fragment:ax,roughnessmap_fragment:ox,roughnessmap_pars_fragment:lx,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:hx,shadowmap_vertex:ux,shadowmask_pars_fragment:fx,skinbase_vertex:dx,skinning_pars_vertex:px,skinning_vertex:mx,skinnormal_vertex:vx,specularmap_fragment:gx,specularmap_pars_fragment:xx,tonemapping_fragment:_x,tonemapping_pars_fragment:yx,transmission_fragment:Mx,transmission_pars_fragment:wx,uv_pars_fragment:bx,uv_pars_vertex:Sx,uv_vertex:Tx,worldpos_vertex:Ax,background_vert:Ex,background_frag:Cx,backgroundCube_vert:Rx,backgroundCube_frag:Px,cube_vert:Ix,cube_frag:Lx,depth_vert:Dx,depth_frag:Nx,distance_vert:Ux,distance_frag:Fx,equirect_vert:zx,equirect_frag:kx,linedashed_vert:Ox,linedashed_frag:Bx,meshbasic_vert:Gx,meshbasic_frag:Vx,meshlambert_vert:Hx,meshlambert_frag:Wx,meshmatcap_vert:qx,meshmatcap_frag:Xx,meshnormal_vert:Yx,meshnormal_frag:Zx,meshphong_vert:Jx,meshphong_frag:$x,meshphysical_vert:jx,meshphysical_frag:Kx,meshtoon_vert:Qx,meshtoon_frag:t_,points_vert:e_,points_frag:n_,shadow_vert:i_,shadow_frag:s_,sprite_vert:r_,sprite_frag:a_},$o=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Mo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sr(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Or});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),l=e.minFilter;return e.minFilter===Ns&&(e.minFilter=rn),new Ea(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Nh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ea(1,10,null),this._boxMesh=new Ie(new sr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ds||t.mapping===fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=x0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=g0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=x0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=g0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Uh(n,t,e){return new $o(n,{minFilter:Ns,generateMipmaps:t,type:Wn,colorSpace:Lr,depthBuffer:e})}function Na(n,t,e){return new Gn({name:n,uniforms:t,vertexShader:Pe.cube_vert,fragmentShader:e,side:Ln,blending:Or,depthTest:!1,depthWrite:!1})}function g0(n){return Na(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function x0(n){return Na(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var o_=256,_0=256,l_=512,Of=class{constructor(t){this._cubeMapGenerator=new Nh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ih(6/r),16),o_),l=Math.min(2*a,_0),o=2/l,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-o*o/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Uh(a,!1,!1),i.texture.minFilter=rn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=c_());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ds||t.mapping===fr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ih(s),_0),l_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Uh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function c_(){return Na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xt={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},rs={basic:{uniforms:qn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:qn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:qn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:qn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:qn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Be(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:qn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:qn([Xt.points,Xt.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:qn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:qn([Xt.common,Xt.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:qn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:qn([Xt.sprite,Xt.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distance:{uniforms:qn([Xt.common,Xt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distance_vert,fragmentShader:Pe.distance_frag},shadow:{uniforms:qn([Xt.lights,Xt.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};rs.physical={uniforms:qn([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var Lh={r:0,b:0,g:0},h_=new Jt,O0=new ge;O0.set(-1,0,0,0,1,0,0,0,1);function u_(n,t,e,i,s,r){let a=new Be(0),l=s===!0?0:1,o,h,u=null,f=0,d=null,m=new WeakMap,p=null;function _(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Ds||x===fr||x===Bo||x===Go)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(S):M=t.get(M)}return M}function g(S){let M=S.background,x=m.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(S,x));let T=S.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==T){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Of(n)),x.renderTarget=p.fromTexture(M,T,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function v(S){let M=!1,x=_(S);x===null?b(a,l):x&&x.isColor&&(b(x,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(S,M){let x=_(M);x&&x.isCubeTexture?(h===void 0&&(h=new Ie(new sr(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Vr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h_.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(O0),h.material.toneMapped=Ue.getTransfer(x.colorSpace)!==He,(u!==x||f!==x.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new Ie(new ri(2,2),new Gn({name:"BackgroundMaterial",uniforms:Vr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.toneMapped=Ue.getTransfer(x.colorSpace)!==He,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==n.toneMapping)&&(o.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null))}function b(S,M){S.getRGB(Lh,Cf(n)),e.buffers.color.setClear(Lh.r,Lh.g,Lh.b,M,r)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),m=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),l=M,b(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,b(a,l)},render:v,addToRenderList:y,dispose:w}}function f_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function l(L,G,P,F,z){let V=!1,A=f(L,F,P,G);r!==A&&(r=A,h(r.object)),V=m(L,F,P,z),V&&p(L,F,P,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,w(L,G,P,F),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function o(){return n.createVertexArray()}function h(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function f(L,G,P,F){let z=F.wireframe===!0,V=i[G.id];V===void 0&&(V={},i[G.id]=V);let A=L.isInstancedMesh===!0?L.id:0,U=V[A];U===void 0&&(U={},V[A]=U);let N=U[P.id];N===void 0&&(N={},U[P.id]=N);let H=N[z];return H===void 0&&(H=d(o()),N[z]=H),H}function d(L){let G=[],P=[],F=[];for(let z=0;z<e;z++)G[z]=0,P[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:P,attributeDivisors:F,object:L,attributes:{},index:null}}function m(L,G,P,F){let z=r.attributes,V=G.attributes,A=0,U=P.getAttributes();for(let N in U)if(U[N].location>=0){let tt=z[N],j=V[N];if(j===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),tt===void 0||tt.attribute!==j||j&&tt.data!==j.data)return!0;A++}return r.attributesNum!==A||r.index!==F}function p(L,G,P,F){let z={},V=G.attributes,A=0,U=P.getAttributes();for(let N in U)if(U[N].location>=0){let tt=V[N];tt===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor));let j={};j.attribute=tt,tt&&tt.data&&(j.data=tt.data),z[N]=j,A++}r.attributes=z,r.attributesNum=A,r.index=F}function _(){let L=r.newAttributes;for(let G=0,P=L.length;G<P;G++)L[G]=0}function g(L){v(L,0)}function v(L,G){let P=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;P[L]=1,F[L]===0&&(n.enableVertexAttribArray(L),F[L]=1),z[L]!==G&&(n.vertexAttribDivisor(L,G),z[L]=G)}function y(){let L=r.newAttributes,G=r.enabledAttributes;for(let P=0,F=G.length;P<F;P++)G[P]!==L[P]&&(n.disableVertexAttribArray(P),G[P]=0)}function b(L,G,P,F,z,V,A){A===!0?n.vertexAttribIPointer(L,G,P,z,V):n.vertexAttribPointer(L,G,P,F,z,V)}function w(L,G,P,F){_();let z=F.attributes,V=P.getAttributes(),A=G.defaultAttributeValues;for(let U in V){let N=V[U];if(N.location>=0){let H=z[U];if(H===void 0&&(U==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),U==="instanceColor"&&L.instanceColor&&(H=L.instanceColor)),H!==void 0){let tt=H.normalized,j=H.itemSize,ot=t.get(H);if(ot===void 0)continue;let Y=ot.buffer,_t=ot.type,Z=ot.bytesPerElement,dt=_t===n.INT||_t===n.UNSIGNED_INT||H.gpuType===Jc;if(H.isInterleavedBufferAttribute){let ut=H.data,Mt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Ct=H.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Ut=0;Ut<N.locationSize;Ut++)v(N.location+Ut,ut.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ut=0;Ut<N.locationSize;Ut++)g(N.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Ut=0;Ut<N.locationSize;Ut++)b(N.location+Ut,j/N.locationSize,_t,tt,Mt*Z,(Ct+j/N.locationSize*Ut)*Z,dt)}else{if(H.isInstancedBufferAttribute){for(let ut=0;ut<N.locationSize;ut++)v(N.location+ut,H.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ut=0;ut<N.locationSize;ut++)g(N.location+ut);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ut=0;ut<N.locationSize;ut++)b(N.location+ut,j/N.locationSize,_t,tt,j*Z,j/N.locationSize*ut*Z,dt)}}else if(A!==void 0){let tt=A[U];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(N.location,tt);break;case 3:n.vertexAttrib3fv(N.location,tt);break;case 4:n.vertexAttrib4fv(N.location,tt);break;default:n.vertexAttrib1fv(N.location,tt)}}}}y()}function S(){R();for(let L in i){let G=i[L];for(let P in G){let F=G[P];for(let z in F){let V=F[z];for(let A in V)u(V[A].object),delete V[A];delete F[z]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let G=i[L.id];for(let P in G){let F=G[P];for(let z in F){let V=F[z];for(let A in V)u(V[A].object),delete V[A];delete F[z]}}delete i[L.id]}function x(L){for(let G in i){let P=i[G];for(let F in P){let z=P[F];if(z[L.id]===void 0)continue;let V=z[L.id];for(let A in V)u(V[A].object),delete V[A];delete z[L.id]}}}function T(L){for(let G in i){let P=i[G],F=L.isInstancedMesh===!0?L.id:0,z=P[F];if(z!==void 0){for(let V in z){let A=z[V];for(let U in A)u(A[U].object),delete A[U];delete z[V]}delete P[F],Object.keys(P).length===0&&delete i[G]}}}function R(){E(),a=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function d_(n,t,e){let i;function s(o){i=o}function r(o,h){n.drawArrays(i,o,h),e.update(h,i,1)}function a(o,h,u){u!==0&&(n.drawArraysInstanced(i,o,h,u),e.update(h,i,u))}function l(o,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function p_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ti&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let T=x===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Vn&&x!==Hn&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=o(h);u!==h&&(fe("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:w,maxSamples:S,samples:M}}function m_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Di,l=new ge,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||i!==0||s;return s=d,i=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,m){let p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,v=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):h();else{let y=r?0:i,b=y*4,w=v.clippingState||null;o.value=w,w=u(p,d,b,m);for(let S=0;S!==b;++S)w[S]=e[S];v.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function h(){o.value!==e&&(o.value=e,o.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,m,p){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=o.value,p!==!0||g===null){let v=m+_*4,y=d.matrixWorldInverse;l.getNormalMatrix(y),(g===null||g.length<v)&&(g=new Float32Array(v));for(let b=0,w=m;b!==_;++b,w+=4)a.copy(f[b]).applyMatrix4(y,l),a.normal.toArray(g,w),g[w+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var y0=256,v_=3,g_=20,B0=256,G0=16,x_=3,__=new B,y_=new Be,Fh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:l=__}=r,o=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,d=o.autoClearColor,m=o.autoClearDepth,p=o.autoClearStencil,_=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(t.background=o.getClearColor(y_));let g=new Ea(i,s,u);return g.position.copy(l),g.update(o,t),o.autoClear=f,o.autoClearColor=d,o.autoClearDepth=m,o.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(y0,Ih(t))}_fromTexture(t,e){t.mapping===Ds||t.mapping===fr?this._setSize(t.image.length===0?y0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Uh(t,!1,!1),i=Math.log2(t)-v_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Uh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=M_(),this._integrationMaterial=w_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/G0);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-x_)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(B0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function M_(){return Na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${B0}u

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
	`)}function w_(){return Na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:G0}},`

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
	`)}function b_(){return Na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g_}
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
	`)}function S_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Bo||m===Go)if(t.has(d)){let p=t.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new $o(p.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",h),l(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,p=m===Bo||m===Go,_=m===Ds||m===fr;if(p||_){let g=e.get(d),v=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return i===null&&(i=new Fh(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return p&&y&&y.height>0||_&&y&&o(y)?(i===null&&(i=new Fh(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function l(d,m){return m===Bo?d.mapping=Ds:m===Go&&(d.mapping=fr),d}function o(d){let m=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&m++;return m===p}function h(d){let m=d.target;m.removeEventListener("dispose",h);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function u(d){let m=d.target;m.removeEventListener("dispose",u);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function T_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ji("WebGLRenderer: "+i+" extension not supported."),s}}}function A_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let g in _)t.update(_[g],n.ARRAY_BUFFER)}function f(p){let _=p.index,g=p.attributes.position,v=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,b=g.count>=65535?yo:_o,w=new b(Math.ceil(y/3)*6,1),S=w.array;if(_!==null){let x=_.array;v=_.version;for(let T=0,R=0;T<y;T+=3){let E=x[T+0],L=x[T+1],G=x[T+2];S[R++]=E,S[R++]=L,S[R++]=L,S[R++]=G,S[R++]=G,S[R++]=E}}else{v=g.version;for(let x=0,T=0;x<y;x+=3){let R=x+0,E=x+1,L=x+2;S[T++]=R,S[T++]=E,S[T++]=E,S[T++]=L,S[T++]=L,S[T++]=R}}w.version=v;let M=r.get(p);M&&t.remove(M),r.set(p,w)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&f(p)}else f(p);return r.get(p)}function m(){for(let p in s){let _=s[p].deref();_!==void 0&&o(_)}}return{get:h,update:u,getWireframeAttribute:d,dispose:m}}function E_(n,t,e){let i;function s(f){i=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function h(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*a,m),e.update(d,i,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let _=0;for(let g=0;g<m;g++)_+=d[g];e.update(_,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=h,this.renderMultiDraw=u}function C_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function R_(n,t,e){let i=new WeakMap,s=new Re;function r(a,l,o){let h=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(l);if(d===void 0||d.count!==f){let R=function(){x.dispose(),i.delete(l),l.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let m=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],b=0;m===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let w=l.attributes.position.count*b,S=1;w>t.maxTextureSize&&(S=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let M=new Float32Array(w*S*4*f),x=new vo(M,w,S,f);x.type=Hn,x.needsUpdate=!0;let T=b*4;for(let E=0;E<f;E++){let L=g[E],G=v[E],P=y[E],F=w*S*4*E;for(let z=0;z<L.count;z++){let V=z*T;m===!0&&(s.fromBufferAttribute(L,z),M[F+V+0]=s.x,M[F+V+1]=s.y,M[F+V+2]=s.z,M[F+V+3]=0),p===!0&&(s.fromBufferAttribute(G,z),M[F+V+4]=s.x,M[F+V+5]=s.y,M[F+V+6]=s.z,M[F+V+7]=0),_===!0&&(s.fromBufferAttribute(P,z),M[F+V+8]=s.x,M[F+V+9]=s.y,M[F+V+10]=s.z,M[F+V+11]=P.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new wt(w,S)},i.set(l,d),l.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<h.length;_++)m+=h[_];let p=l.morphTargetsRelative?1:1-m;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",h)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function P_(n,t,e,i,s){let r=new WeakMap;function a(h){let u=s.render.frame,f=h.geometry,d=t.get(h,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),r.get(h)!==u&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return d}function l(){r=new WeakMap}function o(h){let u=h.target;u.removeEventListener("dispose",o),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:l}}var I_={[of]:"LINEAR_TONE_MAPPING",[lf]:"REINHARD_TONE_MAPPING",[cf]:"CINEON_TONE_MAPPING",[hf]:"ACES_FILMIC_TONE_MAPPING",[ff]:"AGX_TONE_MAPPING",[df]:"NEUTRAL_TONE_MAPPING",[uf]:"CUSTOM_TONE_MAPPING"};function L_(n,t,e,i,s,r){let a=new an(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,h=null,u=new pe;u.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let f=new Ic({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ie(u,f),m=new ts(-1,1,1,-1,0,1),p=null,_=null,g=!1,v,y=null,b=[],w=!1,S=performance.now();this.setSize=function(M,x){a.setSize(M,x),l!==null&&l.setSize(M,x),o!==null&&o.setSize(M,x);for(let T=0;T<b.length;T++){let R=b[T];R.setSize&&R.setSize(M,x)}},this.setEffects=function(M){b=M,w=b.length>0&&b[0].isRenderPass===!0;let x=a.width,T=a.height;b.length>0&&l===null&&(l=new an(x,T,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),o=new an(x,T,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&b.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&h===null&&(h=new di(x,T),r===!0&&(h.format=ns,h.type=Gr)),a.dispose(),a.depthTexture=R?h:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<b.length;E++){let L=b[E];L.setSize&&L.setSize(x,T),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(h)}},this.begin=function(M,x){if(g||M.toneMapping===Ti&&b.length===0)return!1;if(y=x,x!==null){let T=x.width,R=x.height;(a.width!==T||a.height!==R)&&this.setSize(T,R)}return w===!1&&M.setRenderTarget(a),v=M.toneMapping,M.toneMapping=Ti,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=v,g=!0;let x=performance.now(),T=(x-S)/1e3;S=x;let R=a,E=l;for(let L=0;L<b.length;L++){let G=b[L];G.enabled!==!1&&(G.render(M,E,R,T),G.needsSwap!==!1&&(R=E,E=E===l?o:l))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,f.defines={},Ue.getTransfer(p)===He&&(f.defines.SRGB_TRANSFER="");let L=I_[_];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(y),M.render(d,m),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),u.dispose(),f.dispose()}}var V0=new In,H0=new di(1,1),W0=new bo(1),q0=new vo,X0=new Mc,Y0=new Mo,M0=[],w0=[],b0=new Float32Array(16),S0=new Float32Array(9),T0=new Float32Array(4);function Ua(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=M0[s];if(r===void 0&&(r=new Float32Array(s),M0[s]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,n[a].toArray(r,l)}return r}function Sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function kh(n,t){let e=w0[t];e===void 0&&(e=new Int32Array(t),w0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function D_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function N_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;n.uniform2fv(this.addr,t),Tn(e,t)}}function U_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;n.uniform3fv(this.addr,t),Tn(e,t)}}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;n.uniform4fv(this.addr,t),Tn(e,t)}}function z_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(Sn(e,i))return;T0.set(i),n.uniformMatrix2fv(this.addr,!1,T0),Tn(e,i)}}function k_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(Sn(e,i))return;S0.set(i),n.uniformMatrix3fv(this.addr,!1,S0),Tn(e,i)}}function O_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(Sn(e,i))return;b0.set(i),n.uniformMatrix4fv(this.addr,!1,b0),Tn(e,i)}}function B_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function G_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;n.uniform2iv(this.addr,t),Tn(e,t)}}function V_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;n.uniform3iv(this.addr,t),Tn(e,t)}}function H_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;n.uniform4iv(this.addr,t),Tn(e,t)}}function W_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;n.uniform2uiv(this.addr,t),Tn(e,t)}}function X_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;n.uniform3uiv(this.addr,t),Tn(e,t)}}function Y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;n.uniform4uiv(this.addr,t),Tn(e,t)}}function Oh(n){return n.version===0&&(n.compareFunction=Sf,n.needsUpdate=!0),n}function Z_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Oh(H0):r=V0,e.setTexture2D(t||r,s)}function J_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||X0,s)}function $_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Oh(W0):r=Y0,e.setTextureCube(t||r,s)}function j_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||q0,s)}function K_(n){switch(n){case 5126:return D_;case 35664:return N_;case 35665:return U_;case 35666:return F_;case 35674:return z_;case 35675:return k_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return G_;case 35668:case 35672:return V_;case 35669:case 35673:return H_;case 5125:return W_;case 36294:return q_;case 36295:return X_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return j_}}function Q_(n,t){n.uniform1fv(this.addr,t)}function ty(n,t){let e=Ua(t,this.size,2);n.uniform2fv(this.addr,e)}function ey(n,t){let e=Ua(t,this.size,3);n.uniform3fv(this.addr,e)}function ny(n,t){let e=Ua(t,this.size,4);n.uniform4fv(this.addr,e)}function iy(n,t){let e=Ua(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function sy(n,t){let e=Ua(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ry(n,t){let e=Ua(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ay(n,t){n.uniform1iv(this.addr,t)}function oy(n,t){n.uniform2iv(this.addr,t)}function ly(n,t){n.uniform3iv(this.addr,t)}function cy(n,t){n.uniform4iv(this.addr,t)}function hy(n,t){n.uniform1uiv(this.addr,t)}function uy(n,t){n.uniform2uiv(this.addr,t)}function fy(n,t){n.uniform3uiv(this.addr,t)}function dy(n,t){n.uniform4uiv(this.addr,t)}function py(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Oh(H0):a=V0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function my(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||X0,r[a])}function vy(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Oh(W0):a=Y0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function gy(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||q0,r[a])}function xy(n){switch(n){case 5126:return Q_;case 35664:return ty;case 35665:return ey;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ry;case 5124:case 35670:return ay;case 35667:case 35671:return oy;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return hy;case 36294:return uy;case 36295:return fy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return gy}}var Bf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=K_(e.type)}},Gf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xy(e.type)}},Vf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},zf=/(\w+)(\])?(\[|\.)?/g;function A0(n,t){n.seq.push(t),n.map[t.id]=t}function _y(n,t,e){let i=n.name,s=i.length;for(zf.lastIndex=0;;){let r=zf.exec(i),a=zf.lastIndex,l=r[1],o=r[2]==="]",h=r[3];if(o&&(l=l|0),h===void 0||h==="["&&a+2===s){A0(e,h===void 0?new Bf(l,n,t):new Gf(l,n,t));break}else{let f=e.map[l];f===void 0&&(f=new Vf(l),A0(e,f)),e=f}}}var Da=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);_y(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function E0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var yy=37297,My=0;function wy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var C0=new ge;function by(n){Ue._getMatrix(C0,Ue.workingColorSpace,n);let t=`mat3( ${C0.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(n)){case fo:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function R0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+wy(n.getShaderSource(t),l)}else return r}function Sy(n,t){let e=by(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ty={[of]:"Linear",[lf]:"Reinhard",[cf]:"Cineon",[hf]:"ACESFilmic",[ff]:"AgX",[df]:"Neutral",[uf]:"Custom"};function Ay(n,t){let e=Ty[t];return e===void 0?(fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dh=new B;function Ey(){Ue.getLuminanceCoefficients(Dh);let n=Dh.x.toFixed(4),t=Dh.y.toFixed(4),e=Dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function Ry(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Py(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:l}}return e}function Jo(n){return n!==""}function P0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function I0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hf(n){return n.replace(Iy,Ly)}function Ly(n,t){let e=Pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hf(e)}var Dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L0(n){return n.replace(Dy,Ny)}function Ny(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function D0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Uy={[ko]:"SHADOWMAP_TYPE_PCF",[Ra]:"SHADOWMAP_TYPE_VSM"};function Fy(n){return Uy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zy={[fr]:"ENVMAP_MODE_REFRACTION"};function ky(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":zy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Oy={[af]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[Zp]:"ENVMAP_BLENDING_ADD"};function By(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Oy[n.combine]||"ENVMAP_BLENDING_NONE"}function Gy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=Fy(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ky(e),f=By(e),d=Cy(e),m=Ry(r),p=s.createProgram(),_,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Jo).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Jo).join(`
`),g.length>0&&(g+=`
`)):(_=[D0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),g=[D0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?Pe.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Ay("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,Sy("linearToOutputTexel",e.outputColorSpace),Ey(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jo).join(`
`)),a=Hf(a),a=P0(a,e),a=I0(a,e),l=Hf(l),l=P0(l,e),l=I0(l,e),a=L0(a),l=L0(l),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Fs?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=v+_+a,b=v+g+l,w=E0(s,s.VERTEX_SHADER,y),S=E0(s,s.FRAGMENT_SHADER,b);s.attachShader(p,w),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(E){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(S)||"",F=L.trim(),z=G.trim(),V=P.trim(),A=!0,U=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(A=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,w,S);else{let N=R0(s,w,"vertex"),H=R0(s,S,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+N+`
`+H)}else F!==""?fe("WebGLProgram: Program Info Log:",F):(z===""||V==="")&&(U=!1);U&&(E.diagnostics={runnable:A,programLog:F,vertexShader:{log:z,prefix:_},fragmentShader:{log:V,prefix:g}})}s.deleteShader(w),s.deleteShader(S),x=new Da(s,p),T=Py(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,yy)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=My++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=S,this}var Vy=0,Wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qf(t),e.set(t,i)),i}},qf=class{constructor(t){this.id=Vy++,this.code=t,this.usedTimes=0}};function Hy(n){return n===is||n===Xo||n===Yo}function Wy(n,t,e,i,s,r){let a=new go,l=new Wf,o=new Set,h=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return o.add(x),x===0?"uv":`uv${x}`}function p(x,T,R,E,L,G){let P=E.fog,F=L.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,A=t.get(x.envMap||z,V),U=d[x.type],N=i.precision;x.precision!==null&&(N=i.getMaxPrecision(x.precision),N!==x.precision&&fe("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));let H=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,tt=H!==void 0?H.length:0,j=0;F.morphAttributes.position!==void 0&&(j=1),F.morphAttributes.normal!==void 0&&(j=2),F.morphAttributes.color!==void 0&&(j=3);let ot,Y,_t,Z;if(U){let Ht=rs[U];ot=Ht.vertexShader,Y=Ht.fragmentShader}else{ot=x.vertexShader,Y=x.fragmentShader;let Ht=l.getVertexShaderStage(x),Ee=l.getFragmentShaderStage(x);l.update(x,Ht,Ee),_t=Ht.id,Z=Ee.id}let dt=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),Mt=L.isInstancedMesh===!0,Ct=L.isBatchedMesh===!0,Ut=!!x.map,Dt=!!x.matcap,te=!!A,ft=te&&A.isPMREMTexture===!0,St=!!x.aoMap,bt=!!x.lightMap,zt=!!x.bumpMap&&x.wireframe===!1,Et=!!x.normalMap,he=!!x.displacementMap,jt=!!x.emissiveMap,me=!!x.metalnessMap,Se=!!x.roughnessMap,Me=x.anisotropy>0,W=x.clearcoat>0,Q=x.diffuseRoughness>0,J=x.dispersion>0,pt=x.retroreflectivity>0,K=x.iridescence>0,kt=x.sheen>0,At=x.transmission>0,Ot=Me&&!!x.anisotropyMap,D=W&&!!x.clearcoatMap,C=W&&!!x.clearcoatNormalMap,q=W&&!!x.clearcoatRoughnessMap,it=Q&&!!x.diffuseRoughnessMap,$=K&&!!x.iridescenceMap,gt=K&&!!x.iridescenceThicknessMap,xt=kt&&!!x.sheenColorMap,st=kt&&!!x.sheenRoughnessMap,lt=!!x.specularMap,k=!!x.specularColorMap,mt=!!x.specularIntensityMap,O=At&&!!x.transmissionMap,ct=At&&!!x.thicknessMap,vt=!!x.gradientMap,yt=!!x.alphaMap,Lt=x.alphaTest>0,Ft=!!x.alphaHash,ce=!!x.extensions,Rt=Ti;x.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Rt=n.toneMapping);let Te=ft?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,ne={shaderID:U,shaderType:x.type,shaderName:x.name,vertexShader:ot,fragmentShader:Y,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:Z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:Ct,batchingColor:Ct&&L._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&L.instanceColor!==null,instancingMorph:Mt&&L.morphTexture!==null,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Ue.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ut,matcap:Dt,envMap:te,envMapMode:te&&A.mapping,envMapPMREM:ft,envMapMaxLod:ft?Te.length-1:null,envMapSize:ft?Te[0].width:null,aoMap:St,lightMap:bt,bumpMap:zt,normalMap:Et,displacementMap:he,emissiveMap:jt,normalMapObjectSpace:Et&&x.normalMapType===jp,normalMapTangentSpace:Et&&x.normalMapType===wf,packedNormalMap:Et&&x.normalMapType===wf&&Hy(x.normalMap.format),metalnessMap:me,roughnessMap:Se,anisotropy:Me,anisotropyMap:Ot,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:C,clearcoatRoughnessMap:q,diffuseRoughness:Q,diffuseRoughnessMap:it,dispersion:J,retroreflection:pt,iridescence:K,iridescenceMap:$,iridescenceThicknessMap:gt,sheen:kt,sheenColorMap:xt,sheenRoughnessMap:st,specularMap:lt,specularColorMap:k,specularIntensityMap:mt,transmission:At,transmissionMap:O,thicknessMap:ct,gradientMap:vt,opaque:x.transparent===!1&&x.blending===cr&&x.alphaToCoverage===!1,alphaMap:yt,alphaTest:Lt,alphaHash:Ft,combine:x.combine,mapUv:Ut&&m(x.map.channel),aoMapUv:St&&m(x.aoMap.channel),lightMapUv:bt&&m(x.lightMap.channel),bumpMapUv:zt&&m(x.bumpMap.channel),normalMapUv:Et&&m(x.normalMap.channel),displacementMapUv:he&&m(x.displacementMap.channel),emissiveMapUv:jt&&m(x.emissiveMap.channel),metalnessMapUv:me&&m(x.metalnessMap.channel),roughnessMapUv:Se&&m(x.roughnessMap.channel),anisotropyMapUv:Ot&&m(x.anisotropyMap.channel),clearcoatMapUv:D&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:$&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:st&&m(x.sheenRoughnessMap.channel),specularMapUv:lt&&m(x.specularMap.channel),specularColorMapUv:k&&m(x.specularColorMap.channel),specularIntensityMapUv:mt&&m(x.specularIntensityMap.channel),transmissionMapUv:O&&m(x.transmissionMap.channel),thicknessMapUv:ct&&m(x.thicknessMap.channel),alphaMapUv:yt&&m(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Et||Me),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Ut||yt),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Et===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ut,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:j,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Ht=>Ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Ut&&x.map.isVideoTexture===!0&&Ue.getTransfer(x.map.colorSpace)===He,decodeVideoTextureEmissive:jt&&x.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(x.emissiveMap.colorSpace)===He,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ye,flipSided:x.side===Ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ce&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&x.extensions.multiDraw===!0||Ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ne.vertexUv1s=o.has(1),ne.vertexUv2s=o.has(2),ne.vertexUv3s=o.has(3),o.clear(),ne}function _(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)T.push(R),T.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(T,x),v(T,x)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function v(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let T=d[x.type],R;if(T){let E=rs[T];R=p0.clone(E.uniforms)}else R=x.uniforms;return R}function b(x,T){let R=u.get(T);return R!==void 0?++R.usedTimes:(R=new Gy(n,T,x,s),h.push(R),u.set(T,R)),R}function w(x){if(--x.usedTimes===0){let T=h.indexOf(x);h[T]=h[h.length-1],h.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){l.remove(x)}function M(){l.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:M}}function qy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Xy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function N0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function U0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function l(d,m,p,_,g,v){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:m,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:v},n[t]=y):(y.id=d.id,y.object=d,y.geometry=m,y.material=p,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=g,y.group=v),t++,y}function o(d,m,p,_,g,v,y){y.reversedDepth===!0&&(g=-g);let b=l(d,m,p,_,g,v);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):e.push(b)}function h(d,m,p,_,g,v){let y=l(d,m,p,_,g,v);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function u(d,m){e.length>1&&e.sort(d||Xy),i.length>1&&i.sort(m||N0),s.length>1&&s.sort(m||N0)}function f(){for(let d=t,m=n.length;d<m;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:h,finish:f,sort:u}}function Yy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new U0,n.set(i,[a])):s>=r.length?(a=new U0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Zy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Be};break;case"SpotLight":e={position:new B,direction:new B,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":e={color:new Be,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function Jy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var $y=0;function jy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ky(n){let t=new Zy,e=Jy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Jt,a=new Jt;function l(h){let u=0,f=0,d=0,m=0,p=0,_=0,g=0,v=0,y=0,b=0,w=0,S=0,M=0,x=0,T=0,R=0;h.sort(jy);for(let L=0,G=h.length;L<G;L++){let P=h[L],F=P.color,z=P.intensity,V=P.distance,A=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===is?A=P.shadow.map.texture:A=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=F.r*z,f+=F.g*z,d+=F.b*z;else if(P.isSunLight){let U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let N=P.shadow,H=e.get(P);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),i.sunShadow[p]=H,i.sunShadowMap[p]=A;let tt=N.getViewportCount();for(let j=0;j<tt;j++)i.sunShadowMatrix[_+j]=N.getMatrix(j),i.sunShadowCascade[_+j]=N._cascadeData[j];_+=tt,p++}i.sun[m]=U,m++}else if(P.isDirectionalLight){let U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let N=P.shadow,H=e.get(P);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,i.directionalShadow[g]=H,i.directionalShadowMap[g]=A,i.directionalShadowMatrix[g]=P.shadow.matrix,S++}i.directional[g]=U,g++}else if(P.isSpotLight){let U=t.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(F).multiplyScalar(z),U.distance=V,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,i.spot[y]=U;let N=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,N.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[y]=N.matrix,P.castShadow){let H=e.get(P);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,i.spotShadow[y]=H,i.spotShadowMap[y]=A,x++}y++}else if(P.isRectAreaLight){let U=t.get(P);U.color.copy(F).multiplyScalar(z),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=U,b++}else if(P.isPointLight){let U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){let N=P.shadow,H=e.get(P);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,H.shadowCameraNear=N.camera.near,H.shadowCameraFar=N.camera.far,i.pointShadow[v]=H,i.pointShadowMap[v]=A,i.pointShadowMatrix[v]=P.shadow.matrix,M++}i.point[v]=U,v++}else if(P.isHemisphereLight){let U=t.get(P);U.skyColor.copy(P.color).multiplyScalar(z),U.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[w]=U,w++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let E=i.hash;(E.sunLength!==m||E.directionalLength!==g||E.pointLength!==v||E.spotLength!==y||E.rectAreaLength!==b||E.hemiLength!==w||E.numSunShadows!==p||E.numDirectionalShadows!==S||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==T)&&(i.sun.length=m,i.directional.length=g,i.spot.length=y,i.rectArea.length=b,i.point.length=v,i.hemi.length=w,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-R,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=R,E.sunLength=m,E.directionalLength=g,E.pointLength=v,E.spotLength=y,E.rectAreaLength=b,E.hemiLength=w,E.numSunShadows=p,E.numDirectionalShadows=S,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=T,i.version=$y++)}function o(h,u){let f=0,d=0,m=0,p=0,_=0,g=0,v=u.matrixWorldInverse;for(let y=0,b=h.length;y<b;y++){let w=h[y];if(w.isSunLight){let S=i.sun[f];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(v),f++}else if(w.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),d++}else if(w.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),p++}else if(w.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(v),a.identity(),r.copy(w.matrixWorld),r.premultiply(v),a.extractRotation(r),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let S=i.point[m];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(v),m++}else if(w.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(v),g++}}}return{setup:l,setupView:o,state:i}}function F0(n){let t=new Ky(n),e=[],i=[],s=[];function r(f){u.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){i.push(f)}function o(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:h,pushLight:a,pushShadow:l}}function Qy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new F0(n),t.set(s,[l])):r>=a.length?(l=new F0(n),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var t2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e2=`uniform sampler2D shadow_pass;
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
}`,n2=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],i2=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],z0=new Jt,Zo=new B,kf=new B;function s2(n,t,e){let i=new Ps,s=new wt,r=new wt,a=new Re,l=new Lc,o=new Dc,h={},u=e.maxTextureSize,f={[es]:Ln,[Ln]:es,[ye]:ye},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:t2,fragmentShader:e2}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let p=new pe;p.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ie(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ko;let v=this.type;this.render=function(M,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Dp&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ko);let R=n.getRenderTarget(),E=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Or),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let P=v!==this.type;P&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(z=>z.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,z=M.length;F<z;F++){let V=M[F],A=V.shadow;if(A===void 0){fe("WebGLShadowMap:",V,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let U=A.getFrameExtents();s.multiply(U),r.copy(A.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/U.x),s.x=r.x*U.x,A.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/U.y),s.y=r.y*U.y,A.mapSize.y=r.y));let N=n.state.buffers.depth.getReversed();if(A.camera._reversedDepth=N,A.map===null||P===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Ra){if(V.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new an(s.x,s.y,{format:is,type:Wn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),A.map.texture.name=V.name+".shadowMap",A.map.depthTexture=new di(s.x,s.y,Hn),A.map.depthTexture.name=V.name+".shadowMapDepth",A.map.depthTexture.format=$i,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Ze,A.map.depthTexture.magFilter=Ze}else V.isPointLight?(A.map=new $o(s.x),A.map.depthTexture=new bo(s.x,Qn)):(A.map=new an(s.x,s.y),A.map.depthTexture=new di(s.x,s.y,Qn)),A.map.depthTexture.name=V.name+".shadowMap",A.map.depthTexture.format=$i,this.type===ko?(A.map.depthTexture.compareFunction=N?bf:Ia,A.map.depthTexture.minFilter=rn,A.map.depthTexture.magFilter=rn):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Ze,A.map.depthTexture.magFilter=Ze);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let H=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();V.isPointLight!==!0&&A.updateMatrices(V,T);let tt=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:T.layers;for(let j=0;j<H;j++){let ot=A.getCamera(j);if(V.isPointLight){let Y=A.camera,_t=A.matrix,Z=V.distance||Y.far;Z!==Y.far&&(Y.far=Z,Y.updateProjectionMatrix()),Zo.setFromMatrixPosition(V.matrixWorld),Y.position.copy(Zo),kf.copy(Y.position),kf.add(n2[j]),Y.up.copy(i2[j]),Y.lookAt(kf),Y.updateMatrixWorld(),_t.makeTranslation(-Zo.x,-Zo.y,-Zo.z),z0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),A._frustum.setFromProjectionMatrix(z0,Y.coordinateSystem,Y.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)n.setRenderTarget(A.map,j),n.clear();else{j===0&&(n.setRenderTarget(A.map),n.clear());let Y=A.getViewport(j);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),G.viewport(a)}i=A.getFrustum(j),w(x,T,ot,V,tt,this.type)}A.isPointLightShadow!==!0&&this.type===Ra&&y(A,T),A.needsUpdate=!1}v=this.type,g.needsUpdate=!1,n.setRenderTarget(R,E,L)};function y(M,x){let T=t.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new an(s.x,s.y,{format:is,type:Wn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,T,d,_,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,T,m,_,null)}function b(M,x,T,R){let E=null,L=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)E=L;else if(E=T.isPointLight===!0?o:l,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let G=E.uuid,P=x.uuid,F=h[G];F===void 0&&(F={},h[G]=F);let z=F[P];z===void 0&&(z=E.clone(),F[P]=z,x.addEventListener("dispose",S)),E=z}if(E.visible=x.visible,E.wireframe=x.wireframe,R===Ra?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let G=n.properties.get(E);G.light=T}return E}function w(M,x,T,R,E,L){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Ra)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let F=t.update(M),z=M.material;if(Array.isArray(z)){let V=F.groups;for(let A=0,U=V.length;A<U;A++){let N=V[A],H=z[N.materialIndex];if(H&&H.visible){let tt=b(M,H,R,L);M.onBeforeShadow(n,M,x,T,F,tt,N),n.renderBufferDirect(T,null,F,tt,M,N),M.onAfterShadow(n,M,x,T,F,tt,N)}}}else if(z.visible){let V=b(M,z,R,L);M.onBeforeShadow(n,M,x,T,F,V,null),n.renderBufferDirect(T,null,F,V,M,null),M.onAfterShadow(n,M,x,T,F,V,null)}}let P=M.children;for(let F=0,z=P.length;F<z;F++)w(P[F],x,T,R,E,L)}function S(M){M.target.removeEventListener("dispose",S);for(let T in h){let R=h[T],E=M.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function r2(n,t){function e(){let O=!1,ct=new Re,vt=null,yt=new Re(0,0,0,0);return{setMask:function(Lt){vt!==Lt&&!O&&(n.colorMask(Lt,Lt,Lt,Lt),vt=Lt)},setLocked:function(Lt){O=Lt},setClear:function(Lt,Ft,ce,Rt,Te){Te===!0&&(Lt*=Rt,Ft*=Rt,ce*=Rt),ct.set(Lt,Ft,ce,Rt),yt.equals(ct)===!1&&(n.clearColor(Lt,Ft,ce,Rt),yt.copy(ct))},reset:function(){O=!1,vt=null,yt.set(-1,0,0,0)}}}function i(){let O=!1,ct=!1,vt=null,yt=null,Lt=null;return{setReversed:function(Ft){if(ct!==Ft){let ce=t.get("EXT_clip_control");Ft?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),ct=Ft;let Rt=Lt;Lt=null,this.setClear(Rt)}},getReversed:function(){return ct},setTest:function(Ft){Ft?ut(n.DEPTH_TEST):Mt(n.DEPTH_TEST)},setMask:function(Ft){vt!==Ft&&!O&&(n.depthMask(Ft),vt=Ft)},setFunc:function(Ft){if(ct&&(Ft=l0[Ft]),yt!==Ft){switch(Ft){case cc:n.depthFunc(n.NEVER);break;case hc:n.depthFunc(n.ALWAYS);break;case uc:n.depthFunc(n.LESS);break;case _a:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case dc:n.depthFunc(n.GEQUAL);break;case pc:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=Ft}},setLocked:function(Ft){O=Ft},setClear:function(Ft){Lt!==Ft&&(Lt=Ft,ct&&(Ft=1-Ft),n.clearDepth(Ft))},reset:function(){O=!1,vt=null,yt=null,Lt=null,ct=!1}}}function s(){let O=!1,ct=null,vt=null,yt=null,Lt=null,Ft=null,ce=null,Rt=null,Te=null;return{setTest:function(ne){O||(ne?ut(n.STENCIL_TEST):Mt(n.STENCIL_TEST))},setMask:function(ne){ct!==ne&&!O&&(n.stencilMask(ne),ct=ne)},setFunc:function(ne,Ht,Ee){(vt!==ne||yt!==Ht||Lt!==Ee)&&(n.stencilFunc(ne,Ht,Ee),vt=ne,yt=Ht,Lt=Ee)},setOp:function(ne,Ht,Ee){(Ft!==ne||ce!==Ht||Rt!==Ee)&&(n.stencilOp(ne,Ht,Ee),Ft=ne,ce=Ht,Rt=Ee)},setLocked:function(ne){O=ne},setClear:function(ne){Te!==ne&&(n.clearStencil(ne),Te=ne)},reset:function(){O=!1,ct=null,vt=null,yt=null,Lt=null,Ft=null,ce=null,Rt=null,Te=null}}}let r=new e,a=new i,l=new s,o={},h=new WeakMap,u={},f={},d={},m=new WeakMap,p=[],_=null,g=!1,v=null,y=null,b=null,w=null,S=null,M=null,x=null,T=new Be(0,0,0),R=0,E=!1,L=null,G=null,P=null,F=null,z=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,U=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(N)[1]),A=U>=1):N.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),A=U>=2);let H=null,tt={},j=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),Y=new Re().fromArray(j),_t=new Re().fromArray(ot);function Z(O,ct,vt,yt){let Lt=new Uint8Array(4),Ft=n.createTexture();n.bindTexture(O,Ft),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<vt;ce++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(ct+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return Ft}let dt={};dt[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ut(n.DEPTH_TEST),a.setFunc(_a),Et(!1),he(ef),ut(n.CULL_FACE),bt(Or);function ut(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function Mt(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Ct(O,ct){return O===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===ct&&d[n.READ_FRAMEBUFFER]===ct?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ct),d[n.DRAW_FRAMEBUFFER]=ct,d[n.READ_FRAMEBUFFER]=ct,!0):d[O]===ct?!1:(n.bindFramebuffer(O,ct),d[O]=ct,!0)}function Ut(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),d[O]||null}function Dt(O,ct){let vt=p,yt=!1;if(O){vt=m.get(ct),vt===void 0&&(vt=[],m.set(ct,vt));let Lt=O.textures;if(vt.length!==Lt.length||vt[0]!==n.COLOR_ATTACHMENT0){for(let Ft=0,ce=Lt.length;Ft<ce;Ft++)vt[Ft]=n.COLOR_ATTACHMENT0+Ft;vt.length=Lt.length,yt=!0}}else vt[0]!==n.BACK&&(vt[0]=n.BACK,yt=!0);yt&&n.drawBuffers(vt)}function te(O){return _!==O?(n.useProgram(O),_=O,!0):!1}let ft={[Ui]:n.FUNC_ADD,[Np]:n.FUNC_SUBTRACT,[Up]:n.FUNC_REVERSE_SUBTRACT};ft[Xc]=n.MIN,ft[Yc]=n.MAX;let St={[Oo]:n.ZERO,[Fi]:n.ONE,[Fp]:n.SRC_COLOR,[rf]:n.SRC_ALPHA,[Vp]:n.SRC_ALPHA_SATURATE,[Bp]:n.DST_COLOR,[kp]:n.DST_ALPHA,[zp]:n.ONE_MINUS_SRC_COLOR,[ur]:n.ONE_MINUS_SRC_ALPHA,[Gp]:n.ONE_MINUS_DST_COLOR,[Op]:n.ONE_MINUS_DST_ALPHA,[Hp]:n.CONSTANT_COLOR,[Wp]:n.ONE_MINUS_CONSTANT_COLOR,[qp]:n.CONSTANT_ALPHA,[Xp]:n.ONE_MINUS_CONSTANT_ALPHA};function bt(O,ct,vt,yt,Lt,Ft,ce,Rt,Te,ne){if(O===Or){g===!0&&(Mt(n.BLEND),g=!1);return}if(g===!1&&(ut(n.BLEND),g=!0),O!==Br){if(O!==v||ne!==E){if((y!==Ui||S!==Ui)&&(n.blendEquation(n.FUNC_ADD),y=Ui,S=Ui),ne)switch(O){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hr:n.blendFunc(n.ONE,n.ONE);break;case nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ue("WebGLState: Invalid blending: ",O);break}else switch(O){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nf:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sf:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",O);break}b=null,w=null,M=null,x=null,T.set(0,0,0),R=0,v=O,E=ne}return}Lt=Lt||ct,Ft=Ft||vt,ce=ce||yt,(ct!==y||Lt!==S)&&(n.blendEquationSeparate(ft[ct],ft[Lt]),y=ct,S=Lt),(vt!==b||yt!==w||Ft!==M||ce!==x)&&(n.blendFuncSeparate(St[vt],St[yt],St[Ft],St[ce]),b=vt,w=yt,M=Ft,x=ce),(Rt.equals(T)===!1||Te!==R)&&(n.blendColor(Rt.r,Rt.g,Rt.b,Te),T.copy(Rt),R=Te),v=O,E=!1}function zt(O,ct){O.side===ye?Mt(n.CULL_FACE):ut(n.CULL_FACE);let vt=O.side===Ln;ct&&(vt=!vt),Et(vt),O.blending===cr&&O.transparent===!1?bt(Or):bt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let yt=O.stencilWrite;l.setTest(yt),yt&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),me(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(O){L!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),L=O)}function he(O){O!==Ip?(ut(n.CULL_FACE),O!==G&&(O===ef?n.cullFace(n.BACK):O===Lp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Mt(n.CULL_FACE),G=O}function jt(O){O!==P&&(A&&n.lineWidth(O),P=O)}function me(O,ct,vt){O?(ut(n.POLYGON_OFFSET_FILL),(F!==ct||z!==vt)&&(F=ct,z=vt,a.getReversed()&&(ct=-ct,vt=-vt),n.polygonOffset(ct,vt))):Mt(n.POLYGON_OFFSET_FILL)}function Se(O){O?ut(n.SCISSOR_TEST):Mt(n.SCISSOR_TEST)}function Me(O){O===void 0&&(O=n.TEXTURE0+V-1),H!==O&&(n.activeTexture(O),H=O)}function W(O,ct,vt){vt===void 0&&(H===null?vt=n.TEXTURE0+V-1:vt=H);let yt=tt[vt];yt===void 0&&(yt={type:void 0,texture:void 0},tt[vt]=yt),(yt.type!==O||yt.texture!==ct)&&(H!==vt&&(n.activeTexture(vt),H=vt),n.bindTexture(O,ct||dt[O]),yt.type=O,yt.texture=ct)}function Q(){let O=tt[H];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function J(){try{n.compressedTexImage2D(...arguments)}catch(O){ue("WebGLState:",O)}}function pt(){try{n.compressedTexImage3D(...arguments)}catch(O){ue("WebGLState:",O)}}function K(){try{n.texSubImage2D(...arguments)}catch(O){ue("WebGLState:",O)}}function kt(){try{n.texSubImage3D(...arguments)}catch(O){ue("WebGLState:",O)}}function At(){try{n.compressedTexSubImage2D(...arguments)}catch(O){ue("WebGLState:",O)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(O){ue("WebGLState:",O)}}function D(){try{n.texStorage2D(...arguments)}catch(O){ue("WebGLState:",O)}}function C(){try{n.texStorage3D(...arguments)}catch(O){ue("WebGLState:",O)}}function q(){try{n.texImage2D(...arguments)}catch(O){ue("WebGLState:",O)}}function it(){try{n.texImage3D(...arguments)}catch(O){ue("WebGLState:",O)}}function $(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function gt(O,ct){f[O]!==ct&&(n.pixelStorei(O,ct),f[O]=ct)}function xt(O){Y.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Y.copy(O))}function st(O){_t.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),_t.copy(O))}function lt(O,ct){let vt=h.get(ct);vt===void 0&&(vt=new WeakMap,h.set(ct,vt));let yt=vt.get(O);yt===void 0&&(yt=n.getUniformBlockIndex(ct,O.name),n.uniformBlockBinding(ct,yt,yt),vt.set(O,yt))}function k(O,ct,vt){let Lt=h.get(ct).get(O);o[Lt]!==vt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Lt,vt),o[Lt]=vt)}function mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},H=null,tt={},d={},o={},m=new WeakMap,p=[],_=null,g=!1,v=null,y=null,b=null,w=null,S=null,M=null,x=null,T=new Be(0,0,0),R=0,E=!1,L=null,G=null,P=null,F=null,z=null,Y.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ut,disable:Mt,bindFramebuffer:Ct,getBoundFramebuffer:Ut,drawBuffers:Dt,useProgram:te,setBlending:bt,setMaterial:zt,setFlipSided:Et,setCullFace:he,setLineWidth:jt,setPolygonOffset:me,setScissorTest:Se,activeTexture:Me,bindTexture:W,unbindTexture:Q,compressedTexImage2D:J,compressedTexImage3D:pt,texImage2D:q,texImage3D:it,pixelStorei:gt,getParameter:$,updateUBOMapping:lt,uniformBlockBinding:k,texStorage2D:D,texStorage3D:C,texSubImage2D:K,texSubImage3D:kt,compressedTexSubImage2D:At,compressedTexSubImage3D:Ot,scissor:xt,viewport:st,reset:mt}}function a2(n,t,e,i,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new wt,u=new WeakMap,f=new Set,d,m=new WeakMap,p=new Set,_=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,C){return g?new OffscreenCanvas(D,C):mo("canvas")}function y(D,C,q){let it=1,$=Ot(D);if(($.width>q||$.height>q)&&(it=q/Math.max($.width,$.height)),it<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let gt=Math.floor(it*$.width),xt=Math.floor(it*$.height);d===void 0&&(d=v(gt,xt));let st=C?v(gt,xt):d;return st.width=gt,st.height=xt,st.getContext("2d").drawImage(D,0,0,gt,xt),fe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+gt+"x"+xt+")."),st}else return"data"in D&&fe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),D;return D}function b(D){return D.type===Hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function w(D){n.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(D,C,q,it,$,gt=!1){if(D!==null){if(n[D]!==void 0)return n[D];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let xt;it&&(xt=t.get("EXT_texture_norm16"),xt||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=C;if(C===n.RED&&(q===n.FLOAT&&(st=n.R32F),q===n.HALF_FLOAT&&(st=n.R16F),q===n.UNSIGNED_BYTE&&(st=n.R8),q===n.UNSIGNED_SHORT&&xt&&(st=xt.R16_EXT),q===n.SHORT&&xt&&(st=xt.R16_SNORM_EXT)),C===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.R8UI),q===n.UNSIGNED_SHORT&&(st=n.R16UI),q===n.UNSIGNED_INT&&(st=n.R32UI),q===n.BYTE&&(st=n.R8I),q===n.SHORT&&(st=n.R16I),q===n.INT&&(st=n.R32I)),C===n.RG&&(q===n.FLOAT&&(st=n.RG32F),q===n.HALF_FLOAT&&(st=n.RG16F),q===n.UNSIGNED_BYTE&&(st=n.RG8),q===n.UNSIGNED_SHORT&&xt&&(st=xt.RG16_EXT),q===n.SHORT&&xt&&(st=xt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.RG8UI),q===n.UNSIGNED_SHORT&&(st=n.RG16UI),q===n.UNSIGNED_INT&&(st=n.RG32UI),q===n.BYTE&&(st=n.RG8I),q===n.SHORT&&(st=n.RG16I),q===n.INT&&(st=n.RG32I)),C===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.RGB8UI),q===n.UNSIGNED_SHORT&&(st=n.RGB16UI),q===n.UNSIGNED_INT&&(st=n.RGB32UI),q===n.BYTE&&(st=n.RGB8I),q===n.SHORT&&(st=n.RGB16I),q===n.INT&&(st=n.RGB32I)),C===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),q===n.UNSIGNED_INT&&(st=n.RGBA32UI),q===n.BYTE&&(st=n.RGBA8I),q===n.SHORT&&(st=n.RGBA16I),q===n.INT&&(st=n.RGBA32I)),C===n.RGB&&(q===n.UNSIGNED_SHORT&&xt&&(st=xt.RGB16_EXT),q===n.SHORT&&xt&&(st=xt.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(st=n.R11F_G11F_B10F)),C===n.RGBA){let lt=gt?fo:Ue.getTransfer($);q===n.FLOAT&&(st=n.RGBA32F),q===n.HALF_FLOAT&&(st=n.RGBA16F),q===n.UNSIGNED_BYTE&&(st=lt===He?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&xt&&(st=xt.RGBA16_EXT),q===n.SHORT&&xt&&(st=xt.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(D,C){let q;return D?C===null||C===Qn||C===Gr?q=n.DEPTH24_STENCIL8:C===Hn?q=n.DEPTH32F_STENCIL8:C===Pa&&(q=n.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Qn||C===Gr?q=n.DEPTH_COMPONENT24:C===Hn?q=n.DEPTH_COMPONENT32F:C===Pa&&(q=n.DEPTH_COMPONENT16),q}function T(D,C){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ze&&D.minFilter!==rn?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function R(D){let C=new WeakRef(D);i.get(D).__ref=C,p.add(C),_.register(D,C,C)}function E(D){let C=i.get(D).__ref;C!==void 0&&(p.delete(C),_.unregister(C))}function L(D){P(D.target)}function G(D){F(D.target)}function P(D){D.removeEventListener("dispose",L),E(D),V(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&f.delete(D)}function F(D){D.removeEventListener("dispose",G),E(D),U(D)}function z(){for(let D of p){let C=D.deref();C!==void 0&&(C.isRenderTarget===!0?F(C):P(C))}p.clear(),f.clear()}function V(D){let C=i.get(D);if(C.__webglInit===void 0)return;let q=D.source,it=m.get(q);if(it){let $=it[C.__cacheKey];$.usedTimes--,$.usedTimes===0&&A(D),Object.keys(it).length===0&&m.delete(q)}i.remove(D)}function A(D){let C=i.get(D);n.deleteTexture(C.__webglTexture);let q=D.source,it=m.get(q);delete it[C.__cacheKey],a.memory.textures--}function U(D){let C=i.get(D);C.__depthDisposeCallback&&C.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&P(q),D.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(C.__webglFramebuffer[$]))for(let gt=0;gt<C.__webglFramebuffer[$].length;gt++)n.deleteFramebuffer(C.__webglFramebuffer[$][gt]);else n.deleteFramebuffer(C.__webglFramebuffer[$]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[$])}else{if(Array.isArray(C.__webglFramebuffer))for(let $=0;$<C.__webglFramebuffer.length;$++)n.deleteFramebuffer(C.__webglFramebuffer[$]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let $=0;$<C.__webglColorRenderbuffer.length;$++)C.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[$]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let it=D.textures;for(let $=0,gt=it.length;$<gt;$++){let xt=i.get(it[$]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(it[$])}i.remove(D)}let N=0;function H(){N=0}function tt(){return N}function j(D){N=D}function ot(){let D=N;return D>=s.maxTextures&&fe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,D}function Y(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.mipmapsAutoUpdate),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function _t(D,C){let q=i.get(D);if(D.isVideoTexture&&kt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let it=D.image;if(it===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(q,D,C);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+C)}function Z(D,C){let q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){bt(q,D,C);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+C)}function dt(D,C){let q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){bt(q,D,C);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+C)}function ut(D,C){let q=i.get(D);if(D.version>0&&q.__version!==D.version){zt(q,D,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+C)}let Mt={[nr]:n.REPEAT,[bi]:n.CLAMP_TO_EDGE,[vc]:n.MIRRORED_REPEAT},Ct={[Ze]:n.NEAREST,[Zc]:n.NEAREST_MIPMAP_NEAREST,[mf]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[Jp]:n.LINEAR_MIPMAP_NEAREST,[Ns]:n.LINEAR_MIPMAP_LINEAR},Ut={[Qp]:n.NEVER,[Sf]:n.ALWAYS,[t0]:n.LESS,[Ia]:n.LEQUAL,[e0]:n.EQUAL,[bf]:n.GEQUAL,[n0]:n.GREATER,[i0]:n.NOTEQUAL};function Dt(D,C){let q=C.magFilter,it=C.minFilter;if(C.type===Hn&&C.format!==$i&&C.format!==ns&&t.has("OES_texture_float_linear")===!1&&((q!==Ze||it!==Ze&&it!==Zc)&&Ji("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ze,it=it!==Ze&&it!==rn&&C.mipmaps.length>0?Zc:Ze),n.texParameteri(D,n.TEXTURE_WRAP_S,Mt[C.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Mt[C.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Mt[C.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Ct[q]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Ct[it]),C.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Ut[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ze||C.minFilter!==mf&&C.minFilter!==Ns||C.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function te(D,C){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",L),R(C));let it=C.source,$=m.get(it);$===void 0&&($={},m.set(it,$));let gt=Y(C);if(gt!==D.__cacheKey){$[gt]===void 0&&($[gt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),$[gt].usedTimes++;let xt=$[D.__cacheKey];xt!==void 0&&($[D.__cacheKey].usedTimes--,xt.usedTimes===0&&A(C)),D.__cacheKey=gt,D.__webglTexture=$[gt].texture}return q}function ft(D,C,q){return Math.floor(Math.floor(D/q)/C)}function St(D,C,q,it){let gt=D.updateRanges;if(gt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,q,it,C.data);else{gt.sort((mt,O)=>mt.start-O.start);let xt=0;for(let mt=1;mt<gt.length;mt++){let O=gt[xt],ct=gt[mt],vt=O.start+O.count,yt=ft(ct.start,C.width,4),Lt=ft(O.start,C.width,4);ct.start<=vt+1&&yt===Lt&&ft(ct.start+ct.count-1,C.width,4)===yt?O.count=Math.max(O.count,ct.start+ct.count-O.start):(++xt,gt[xt]=ct)}gt.length=xt+1;let st=e.getParameter(n.UNPACK_ROW_LENGTH),lt=e.getParameter(n.UNPACK_SKIP_PIXELS),k=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let mt=0,O=gt.length;mt<O;mt++){let ct=gt[mt],vt=Math.floor(ct.start/4),yt=Math.ceil(ct.count/4),Lt=vt%C.width,Ft=Math.floor(vt/C.width),ce=yt,Rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(n.TEXTURE_2D,0,Lt,Ft,ce,Rt,q,it,C.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,st),e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,k)}}function bt(D,C,q){let it=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(it=n.TEXTURE_3D);let $=te(D,C),gt=C.source;e.bindTexture(it,D.__webglTexture,n.TEXTURE0+q);let xt=i.get(gt);if(gt.version!==xt.__version||$===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Rt=Ue.getPrimaries(Ue.workingColorSpace),Te=C.colorSpace===zi?null:Ue.getPrimaries(C.colorSpace),ne=C.colorSpace===zi||Rt===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let lt=y(C.image,!1,s.maxTextureSize);lt=At(C,lt);let k=r.convert(C.format,C.colorSpace),mt=r.convert(C.type),O=M(C.internalFormat,k,mt,C.normalized,C.colorSpace,C.isVideoTexture);Dt(it,C);let ct,vt=C.mipmaps,yt=C.isVideoTexture!==!0,Lt=xt.__version===void 0||$===!0,Ft=gt.dataReady,ce=T(C,lt);if(C.isDepthTexture)O=x(C.format===ns,C.type),Lt&&(yt?e.texStorage2D(n.TEXTURE_2D,1,O,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,O,lt.width,lt.height,0,k,mt,null));else if(C.isDataTexture)if(vt.length>0){yt&&Lt&&e.texStorage2D(n.TEXTURE_2D,ce,O,vt[0].width,vt[0].height);for(let Rt=0,Te=vt.length;Rt<Te;Rt++)ct=vt[Rt],yt?Ft&&e.texSubImage2D(n.TEXTURE_2D,Rt,0,0,ct.width,ct.height,k,mt,ct.data):e.texImage2D(n.TEXTURE_2D,Rt,O,ct.width,ct.height,0,k,mt,ct.data);C.generateMipmaps=!1}else yt?(Lt&&e.texStorage2D(n.TEXTURE_2D,ce,O,lt.width,lt.height),Ft&&St(C,lt,k,mt)):e.texImage2D(n.TEXTURE_2D,0,O,lt.width,lt.height,0,k,mt,lt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){yt&&Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ce,O,vt[0].width,vt[0].height,lt.depth);for(let Rt=0,Te=vt.length;Rt<Te;Rt++)if(ct=vt[Rt],C.format!==ti)if(k!==null)if(yt){if(Ft)if(C.layerUpdates.size>0){let ne=If(ct.width,ct.height,C.format,C.type);for(let Ht of C.layerUpdates){let Ee=ct.data.subarray(Ht*ne/ct.data.BYTES_PER_ELEMENT,(Ht+1)*ne/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Rt,0,0,Ht,ct.width,ct.height,1,k,Ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Rt,0,0,0,ct.width,ct.height,lt.depth,k,ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Rt,O,ct.width,ct.height,lt.depth,0,ct.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Rt,0,0,0,ct.width,ct.height,lt.depth,k,mt,ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Rt,O,ct.width,ct.height,lt.depth,0,k,mt,ct.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{yt&&Lt&&e.texStorage2D(n.TEXTURE_2D,ce,O,vt[0].width,vt[0].height);for(let Rt=0,Te=vt.length;Rt<Te;Rt++)ct=vt[Rt],C.format!==ti?k!==null?yt?Ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,Rt,0,0,ct.width,ct.height,k,ct.data):e.compressedTexImage2D(n.TEXTURE_2D,Rt,O,ct.width,ct.height,0,ct.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Ft&&e.texSubImage2D(n.TEXTURE_2D,Rt,0,0,ct.width,ct.height,k,mt,ct.data):e.texImage2D(n.TEXTURE_2D,Rt,O,ct.width,ct.height,0,k,mt,ct.data)}else if(C.isDataArrayTexture)if(yt){if(Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ce,O,lt.width,lt.height,lt.depth),Ft)if(C.layerUpdates.size>0){let Rt=If(lt.width,lt.height,C.format,C.type);for(let Te of C.layerUpdates){let ne=lt.data.subarray(Te*Rt/lt.data.BYTES_PER_ELEMENT,(Te+1)*Rt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Te,lt.width,lt.height,1,k,mt,ne)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,k,mt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,lt.width,lt.height,lt.depth,0,k,mt,lt.data);else if(C.isData3DTexture)yt?(Lt&&e.texStorage3D(n.TEXTURE_3D,ce,O,lt.width,lt.height,lt.depth),Ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,k,mt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,O,lt.width,lt.height,lt.depth,0,k,mt,lt.data);else if(C.isFramebufferTexture){if(Lt)if(yt)e.texStorage2D(n.TEXTURE_2D,ce,O,lt.width,lt.height);else{let Rt=lt.width,Te=lt.height;for(let ne=0;ne<ce;ne++)e.texImage2D(n.TEXTURE_2D,ne,O,Rt,Te,0,k,mt,null),Rt>>=1,Te>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Rt=n.canvas;if(Rt.getAttribute("content")!=="drawable"&&Rt.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==Rt){Rt.appendChild(lt),f.add(C),Rt.onpaint=Ee=>{let _n=Ee.changedElements;for(let Ei of f)_n.includes(Ei.image)&&(Ei.needsUpdate=!0)},Rt.requestPaint();return}let Te;try{Te=Rt.getElementImageDefaultSize(lt)}catch(Ee){if(Ee.name!=="InvalidStateError")throw Ee;Rt.requestPaint();return}let ne=Math.ceil(Te.width),Ht=Math.ceil(Te.height);if(ne===0||Ht===0)return;(Lt||D.__width!==ne||D.__height!==Ht)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ne,Ht,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=ne,D.__height=Ht),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,lt,{width:ne,height:Ht}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(vt.length>0){if(yt&&Lt){let Rt=Ot(vt[0]);e.texStorage2D(n.TEXTURE_2D,ce,O,Rt.width,Rt.height)}for(let Rt=0,Te=vt.length;Rt<Te;Rt++)ct=vt[Rt],yt?Ft&&e.texSubImage2D(n.TEXTURE_2D,Rt,0,0,k,mt,ct):e.texImage2D(n.TEXTURE_2D,Rt,O,k,mt,ct);C.generateMipmaps=!1}else if(yt){if(Lt){let Rt=Ot(lt);e.texStorage2D(n.TEXTURE_2D,ce,O,Rt.width,Rt.height)}Ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,k,mt,lt)}else e.texImage2D(n.TEXTURE_2D,0,O,k,mt,lt);b(C)&&C.mipmapsAutoUpdate===!0&&w(it),xt.__version=gt.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function zt(D,C,q){if(C.image.length!==6)return;let it=te(D,C),$=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);let gt=i.get($);if($.version!==gt.__version||it===!0){e.activeTexture(n.TEXTURE0+q);let xt=Ue.getPrimaries(Ue.workingColorSpace),st=C.colorSpace===zi?null:Ue.getPrimaries(C.colorSpace),lt=C.colorSpace===zi||xt===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let k=C.isCompressedTexture||C.image[0].isCompressedTexture,mt=C.image[0]&&C.image[0].isDataTexture,O=[];for(let Ht=0;Ht<6;Ht++)!k&&!mt?O[Ht]=y(C.image[Ht],!0,s.maxCubemapSize):O[Ht]=mt?C.image[Ht].image:C.image[Ht],O[Ht]=At(C,O[Ht]);let ct=O[0],vt=r.convert(C.format,C.colorSpace),yt=r.convert(C.type),Lt=M(C.internalFormat,vt,yt,C.normalized,C.colorSpace),Ft=C.isVideoTexture!==!0,ce=gt.__version===void 0||it===!0,Rt=$.dataReady,Te=T(C,ct);Dt(n.TEXTURE_CUBE_MAP,C);let ne;if(C.isDepthTexture){if(Lt=x(C.format===ns,C.type),ce)if(Ft)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Lt,ct.width,ct.height);else for(let Ht=0;Ht<6;Ht++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Lt,ct.width,ct.height,0,vt,yt,null)}else if(k){Ft&&ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Lt,ct.width,ct.height);for(let Ht=0;Ht<6;Ht++){ne=O[Ht].mipmaps;for(let Ee=0;Ee<ne.length;Ee++){let _n=ne[Ee];C.format!==ti?vt!==null?Ft?Rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ee,0,0,_n.width,_n.height,vt,_n.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ee,Lt,_n.width,_n.height,0,_n.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ee,0,0,_n.width,_n.height,vt,yt,_n.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ee,Lt,_n.width,_n.height,0,vt,yt,_n.data)}}}else{if(ne=C.mipmaps,Ft&&ce){ne.length>0&&Te++;let Ht=Ot(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Lt,Ht.width,Ht.height)}for(let Ht=0;Ht<6;Ht++)if(mt){Ft?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,O[Ht].width,O[Ht].height,vt,yt,O[Ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Lt,O[Ht].width,O[Ht].height,0,vt,yt,O[Ht].data);for(let Ee=0;Ee<ne.length;Ee++){let Ei=ne[Ee].image[Ht].image;Ft?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ee+1,0,0,Ei.width,Ei.height,vt,yt,Ei.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ee+1,Lt,Ei.width,Ei.height,0,vt,yt,Ei.data)}}else{Ft?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,vt,yt,O[Ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Lt,vt,yt,O[Ht]);for(let Ee=0;Ee<ne.length;Ee++){let _n=ne[Ee];Ft?Rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ee+1,0,0,vt,yt,_n.image[Ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Ee+1,Lt,vt,yt,_n.image[Ht])}}}b(C)&&C.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),gt.__version=$.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function Et(D,C,q,it,$,gt){let xt=r.convert(q.format,q.colorSpace),st=r.convert(q.type),lt=M(q.internalFormat,xt,st,q.normalized,q.colorSpace),k=i.get(C),mt=i.get(q);if(mt.__renderTarget=C,!k.__hasExternalTextures){let O=Math.max(1,C.width>>gt),ct=Math.max(1,C.height>>gt);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,gt,lt,O,ct,C.depth,0,xt,st,null):e.texImage2D($,gt,lt,O,ct,0,xt,st,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),K(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,$,mt.__webglTexture,0,pt(C)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,$,mt.__webglTexture,gt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function he(D,C,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),C.depthBuffer){let it=C.depthTexture,$=it&&it.isDepthTexture?it.type:null,gt=x(C.stencilBuffer,$),xt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;K(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(C),gt,C.width,C.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(C),gt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,gt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,D)}else{let it=C.textures;for(let $=0;$<it.length;$++){let gt=it[$],xt=r.convert(gt.format,gt.colorSpace),st=r.convert(gt.type),lt=M(gt.internalFormat,xt,st,gt.normalized,gt.colorSpace);K(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(C),lt,C.width,C.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(C),lt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,lt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function jt(D,C,q){let it=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(C.depthTexture);$.__renderTarget=C;let gt=it?C.depthTexture.image[0]:C.depthTexture.image;(!$.__webglTexture||gt.width!==C.width||gt.height!==C.height)&&(gt.width=C.width,gt.height=C.height,C.depthTexture.needsUpdate=!0),it?ut(C.depthTexture,0):_t(C.depthTexture,0);let xt=$.__webglTexture,st=pt(C),lt=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,k=C.depthTexture.format===ns?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===$i)K(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,lt,xt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,k,lt,xt,0);else if(C.depthTexture.format===ns)K(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,lt,xt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,k,lt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(D){let C=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let it=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),it){let $=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,it.removeEventListener("dispose",$)};it.addEventListener("dispose",$),C.__depthDisposeCallback=$}C.__boundDepthTexture=it}if(D.depthTexture&&!C.__autoAllocateDepthBuffer)if(q)for(let it=0;it<6;it++)jt(C.__webglFramebuffer[it],D,it);else D.texture.mipmaps.length>0?jt(C.__webglFramebuffer[0],D,0):jt(C.__webglFramebuffer,D,0);else if(q){C.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[it]),C.__webglDepthbuffer[it]===void 0)C.__webglDepthbuffer[it]=n.createRenderbuffer(),he(C.__webglDepthbuffer[it],D,!1);else{let $=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=C.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,gt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),he(C.__webglDepthbuffer,D,!1);else{let $=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,gt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(D,C,q){let it=i.get(D);C!==void 0&&Et(it.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&me(D)}function Me(D){let C=D.texture,q=i.get(D),it=i.get(C);D.addEventListener("dispose",G),R(D);let $=D.textures,gt=D.isWebGLCubeRenderTarget===!0,xt=$.length>1;if(xt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=C.version,a.memory.textures++),gt){q.__webglFramebuffer=[];for(let st=0;st<6;st++)if(C.mipmaps.length>0){q.__webglFramebuffer[st]=[];for(let lt=0;lt<C.mipmaps.length;lt++)q.__webglFramebuffer[st][lt]=n.createFramebuffer()}else q.__webglFramebuffer[st]=n.createFramebuffer()}else{if(C.mipmaps.length>0){q.__webglFramebuffer=[];for(let st=0;st<C.mipmaps.length;st++)q.__webglFramebuffer[st]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(xt)for(let st=0,lt=$.length;st<lt;st++){let k=i.get($[st]);k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&K(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let st=0;st<$.length;st++){let lt=$[st];q.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[st]);let k=r.convert(lt.format,lt.colorSpace),mt=r.convert(lt.type),O=M(lt.internalFormat,k,mt,lt.normalized,lt.colorSpace,D.isXRRenderTarget===!0),ct=pt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,O,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,q.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),he(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(gt){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),Dt(n.TEXTURE_CUBE_MAP,C);for(let st=0;st<6;st++)if(C.mipmaps.length>0)for(let lt=0;lt<C.mipmaps.length;lt++)Et(q.__webglFramebuffer[st][lt],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,lt);else Et(q.__webglFramebuffer[st],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);b(C)?w(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let st=0,lt=$.length;st<lt;st++){let k=$[st],mt=i.get(k),O=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(O=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,mt.__webglTexture),Dt(O,k),Et(q.__webglFramebuffer,D,k,n.COLOR_ATTACHMENT0+st,O,0),b(k)&&w(O)}e.unbindTexture()}else{let st=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(st=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,it.__webglTexture),Dt(st,C),C.mipmaps.length>0)for(let lt=0;lt<C.mipmaps.length;lt++)Et(q.__webglFramebuffer[lt],D,C,n.COLOR_ATTACHMENT0,st,lt);else Et(q.__webglFramebuffer,D,C,n.COLOR_ATTACHMENT0,st,0);b(C)?w(st):C.mipmaps.length>0&&n.texParameteri(st,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&me(D)}function W(D){let C=D.textures;for(let q=0,it=C.length;q<it;q++){let $=C[q];if(b($)&&$.mipmapsAutoUpdate===!0){let gt=S(D),xt=i.get($).__webglTexture;e.bindTexture(gt,xt),w(gt),e.unbindTexture()}}}let Q=[];function J(D){if(D.samples>0){if(K(D)===!1){let C=D.textures,q=D.width,it=D.height,$=n.COLOR_BUFFER_BIT,gt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(D),st=C.length>1;if(st)for(let k=0;k<C.length;k++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let k=0;k<C.length;k++){if(D.resolveDepthBuffer&&(D.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),st){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[k]);let mt=i.get(C[k]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,q,it,0,0,q,it,$,n.NEAREST),o===!0&&(Q.length=0,Q.push(n.COLOR_ATTACHMENT0+k),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Q.push(gt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let k=0;k<C.length;k++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,xt.__webglColorRenderbuffer[k]);let mt=i.get(C[k]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&o){let C=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function pt(D){return Math.min(s.maxSamples,D.samples)}function K(D){let C=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function kt(D){let C=a.render.frame;u.get(D)!==C&&(u.set(D,C),D.update())}function At(D,C){let q=D.colorSpace,it=D.format,$=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Lr&&q!==zi&&(Ue.getTransfer(q)===He?(it!==ti||$!==Vn)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",q)),C}function Ot(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=ot,this.resetTextureUnits=H,this.getTextureUnits=tt,this.setTextureUnits=j,this.setTexture2D=_t,this.setTexture2DArray=Z,this.setTexture3D=dt,this.setTextureCube=ut,this.rebindTextures=Se,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=K,this.dispose=z}function o2(n,t){function e(i,s=zi){let r,a=Ue.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===$c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_f)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vf)return n.BYTE;if(i===gf)return n.SHORT;if(i===Pa)return n.UNSIGNED_SHORT;if(i===Jc)return n.INT;if(i===Qn)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===Wn)return n.HALF_FLOAT;if(i===yf)return n.ALPHA;if(i===Mf)return n.RGB;if(i===ti)return n.RGBA;if(i===$i)return n.DEPTH_COMPONENT;if(i===ns)return n.DEPTH_STENCIL;if(i===dr)return n.RED;if(i===Kc)return n.RED_INTEGER;if(i===is)return n.RG;if(i===Qc)return n.RG_INTEGER;if(i===th)return n.RGBA_INTEGER;if(i===Vo||i===Ho||i===Wo||i===qo)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eh||i===nh||i===ih||i===sh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rh||i===ah||i===oh||i===lh||i===ch||i===Xo||i===hh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rh||i===ah)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oh)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===lh)return r.COMPRESSED_R11_EAC;if(i===ch)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Xo)return r.COMPRESSED_RG11_EAC;if(i===hh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uh||i===fh||i===dh||i===ph||i===mh||i===vh||i===gh||i===xh||i===_h||i===yh||i===Mh||i===wh||i===bh||i===Sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uh)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fh)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dh)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vh)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xh)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_h)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mh)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wh)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bh)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sh)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Th||i===Ah||i===Eh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Th)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ch||i===Rh||i===Yo||i===Ph)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ch)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var l2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c2=`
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

}`,Xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new So(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Gn({vertexShader:l2,fragmentShader:c2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yf=class extends ji{constructor(t,e){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,h=null,u=null,f=null,d=null,m=null,p=null,_=typeof XRWebGLBinding<"u",g=new Xf,v={},y=e.getContextAttributes(),b=null,w=null,S=[],M=[],x=new wt,T=null,R=null,E=new Kn;E.viewport=new Re;let L=new Kn;L.viewport=new Re;let G=[E,L],P=new Wc,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let _t=S[Y];return _t===void 0&&(_t=new wa,S[Y]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(Y){let _t=S[Y];return _t===void 0&&(_t=new wa,S[Y]=_t),_t.getGripSpace()},this.getHand=function(Y){let _t=S[Y];return _t===void 0&&(_t=new wa,S[Y]=_t),_t.getHandSpace()};function V(Y){let _t=M.indexOf(Y.inputSource);if(_t===-1)return;let Z=S[_t];Z!==void 0&&(Z.update(Y.inputSource,Y.frame,h||a),Z.dispatchEvent({type:Y.type,data:Y.inputSource}))}function A(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",U);for(let Y=0;Y<S.length;Y++){let _t=M[Y];_t!==null&&(M[Y]=null,S[Y].disconnect(_t))}F=null,z=null,g.reset();for(let Y in v)delete v[Y];if(t.setRenderTarget(b),m=null,d=null,f=null,s=null,w=null,ot.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,i.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",A),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,dt=null,ut=null;y.depth&&(ut=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=y.stencil?ns:$i,dt=y.stencil?Gr:Qn);let Mt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new an(d.textureWidth,d.textureHeight,{format:ti,type:Vn,depthTexture:new di(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new an(m.framebufferWidth,m.framebufferHeight,{format:ti,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),h=null,a=await s.requestReferenceSpace(l),ot.setContext(s),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(Y){for(let _t=0;_t<Y.removed.length;_t++){let Z=Y.removed[_t],dt=M.indexOf(Z);dt>=0&&(M[dt]=null,S[dt].disconnect(Z))}for(let _t=0;_t<Y.added.length;_t++){let Z=Y.added[_t],dt=M.indexOf(Z);if(dt===-1){for(let Mt=0;Mt<S.length;Mt++)if(Mt>=M.length){M.push(Z),dt=Mt;break}else if(M[Mt]===null){M[Mt]=Z,dt=Mt;break}if(dt===-1)break}let ut=S[dt];ut&&ut.connect(Z)}}function N(Y,_t){_t===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(_t.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let _t=Y.near,Z=Y.far;g.texture!==null&&(g.depthNear>0&&(_t=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),P.near=L.near=E.near=_t,P.far=L.far=E.far=Z,(F!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,z=P.far),P.layers.mask=Y.layers.mask|6,E.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let dt=Y.parent,ut=P.cameras;N(P,dt);for(let Mt=0;Mt<ut.length;Mt++)N(ut[Mt],dt);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),H(Y,P,dt)};function H(Y,_t,Z){Z===null?Y.matrix.copy(_t.matrixWorld):(Y.matrix.copy(Z.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(_t.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(_t.projectionMatrix),Y.projectionMatrixInverse.copy(_t.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=xc*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&m===null))return o},this.setFoveation=function(Y){o=Y,d!==null&&(d.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Y){return v[Y]};let tt=null;function j(Y,_t){if(u=_t.getViewerPose(h||a),p=_t,u!==null){let Z=u.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let dt=!1;Z.length!==P.cameras.length&&(P.cameras.length=0,dt=!0);for(let Ut=0;Ut<Z.length;Ut++){let Dt=Z[Ut],te=null;if(m!==null)te=m.getViewport(Dt);else{let St=f.getViewSubImage(d,Dt);te=St.viewport,Ut===0&&(t.setRenderTargetTextures(w,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(w))}let ft=G[Ut];ft===void 0&&(ft=new Kn,ft.layers.enable(Ut),ft.viewport=new Re,G[Ut]=ft),ft.matrix.fromArray(Dt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Dt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(te.x,te.y,te.width,te.height),Ut===0&&(P.matrix.copy(ft.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),dt===!0&&P.cameras.push(ft)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Ut=f.getDepthInformation(Z[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(Ut,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let Ut=0;Ut<Z.length;Ut++){let Dt=Z[Ut].camera;if(Dt){let te=v[Dt];te||(te=new So,v[Dt]=te);let ft=f.getCameraImage(Dt);te.sourceTexture=ft}}}}for(let Z=0;Z<S.length;Z++){let dt=M[Z],ut=S[Z];dt!==null&&ut!==void 0&&ut.update(dt,_t,h||a)}tt&&tt(Y,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),p=null}let ot=new k0;ot.setAnimationLoop(j),this.setAnimationLoop=function(Y){tt=Y},this.dispose=function(){}}},h2=new Jt,Z0=new ge;Z0.set(-1,0,0,0,1,0,0,0,1);function u2(n,t){function e(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function i(g,v){v.color.getRGB(g.fogColor.value,Cf(n)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function s(g,v,y,b,w){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(g,v):v.isMeshLambertMaterial?(r(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(g,v),f(g,v)):v.isMeshPhongMaterial?(r(g,v),u(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(g,v),d(g,v),v.isMeshPhysicalMaterial&&m(g,v,w)):v.isMeshMatcapMaterial?(r(g,v),p(g,v)):v.isMeshDepthMaterial?r(g,v):v.isMeshDistanceMaterial?(r(g,v),_(g,v)):v.isMeshNormalMaterial?r(g,v):v.isLineBasicMaterial?(a(g,v),v.isLineDashedMaterial&&l(g,v)):v.isPointsMaterial?o(g,v,y,b):v.isSpriteMaterial?h(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,e(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,e(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===Ln&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,e(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===Ln&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,e(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,e(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let y=t.get(v),b=y.envMap,w=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(h2.makeRotationFromEuler(w)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Z0),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,g.aoMapTransform))}function a(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,e(v.map,g.mapTransform))}function l(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function o(g,v,y,b){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*y,g.scale.value=b*.5,v.map&&(g.map.value=v.map,e(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function h(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,e(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,e(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function u(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function f(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function d(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function m(g,v,y){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Ln&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,v){v.matcap&&(g.matcap.value=v.matcap)}function _(g,v){let y=t.get(v).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function f2(n,t,e,i){let s={},r={};function a(y,b){let w=b.program;i.uniformBlockBinding(y,w,s[y.id])}function l(y,b){let w=s[y.id];w===void 0&&(p(y),w=o(y),s[y.id]=w,y.addEventListener("dispose",g));let S=b.program;i.updateUBOMapping(y,S);let M=t.render.frame;r[y.id]!==M&&(h(y),r[y.id]=M)}function o(y){let b=n.createBuffer(),w=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,w,S),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function h(y){let b=s[y.id],w=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,x=w.length;M<x;M++){let T=w[M];if(Array.isArray(T))for(let R=0,E=T.length;R<E;R++)u(T[R],M,R,S);else u(T,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,b,w,S){if(d(y,b,w,S)===!0){let M=y.__offset,x=y.value;if(Array.isArray(x)){let T=0;for(let R=0;R<x.length;R++){let E=x[R],L=_(E,!0);f(E,y.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,y.__data)}}function f(y,b,w){typeof y=="number"||typeof y=="boolean"?b[w]=y:y.isMatrix3?(b[w]=y.elements[0],b[w+1]=y.elements[1],b[w+2]=y.elements[2],b[w+3]=0,b[w+4]=y.elements[3],b[w+5]=y.elements[4],b[w+6]=y.elements[5],b[w+7]=0,b[w+8]=y.elements[6],b[w+9]=y.elements[7],b[w+10]=y.elements[8],b[w+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-w),w):y.toArray(b,w)}function d(y,b,w,S){let M=y.value,x=b+"_"+w;if(Array.isArray(M)){S[x]===void 0&&(S[x]=[]);let T=S[x],R=!1;for(let E=0;E<M.length;E++)m(M[E],T,E)===!0&&(R=!0);return R}return m(M,S,x)}function m(y,b,w){if(b[w]===void 0)return typeof y=="number"||typeof y=="boolean"?b[w]=y:ArrayBuffer.isView(y)?b[w]=y.slice():b[w]=y.clone(),!0;{let S=b[w];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return b[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let b=y.uniforms,w=0,S=16;for(let x=0,T=b.length;x<T;x++){let R=Array.isArray(b[x])?b[x]:[b[x]];for(let E=0,L=R.length;E<L;E++){let G=R[E],P=Array.isArray(G.value)?G.value:[G.value],F=Array.isArray(b[x])||Array.isArray(G.value),z=w;for(let A=0,U=P.length;A<U;A++){let N=P[A],H=_(N,F),tt=w%S,j=tt%H.boundary,ot=tt+j;w+=j,ot!==0&&S-ot<H.storage&&(w+=S-ot),A===0&&(z=w),w+=H.storage}let V=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new V((w-z)/Float32Array.BYTES_PER_ELEMENT),G.__offset=z}}let M=w%S;return M>0&&(w+=S-M),y.__size=w,y.__cache={},this}function _(y,b){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(y){let b=y.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function v(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:v}}var d2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function p2(){return ss===null&&(ss=new ir(d2,16,16,is,Wn),ss.name="DFG_LUT",ss.minFilter=rn,ss.magFilter=rn,ss.wrapS=bi,ss.wrapT=bi,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var zh=class{constructor(t={}){let{canvas:e=r0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Vn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=m,g=new Set([th,Qc,Kc]),v=new Set([Vn,Qn,Pa,Gr,$c,jc]),y=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,x=[],T=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,G=null,P=null,F=null,z=null;this._outputColorSpace=fi;let V=0,A=0,U=null,N=-1,H=null,tt=new Re,j=new Re,ot=null,Y=new Be(0),_t=0,Z=e.width,dt=e.height,ut=1,Mt=null,Ct=null,Ut=new Re(0,0,Z,dt),Dt=new Re(0,0,Z,dt),te=!1,ft=new Ps,St=new Sc,bt=!1,zt=!1,Et=new Jt,he=new B,jt=new Re,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Me(){return U===null?ut:1}let W=i;function Q(I,X){return e.getContext(I,X)}let J,pt,K,kt,At,Ot,D,C,q,it,$,gt,xt,st,lt,k,mt,O,ct,vt,yt,Lt,Ft;try{let I={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Te,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),W===null){let X="webgl2";if(W=Q(X,I),W===null)throw Q(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(I){throw e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),ue("WebGLRenderer: "+I.message),I}function ce(){J=new T_(W),J.init(),yt=new o2(W,J),pt=new p_(W,J,t,yt),K=new r2(W,J),pt.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),P=W.createFramebuffer(),F=W.createFramebuffer(),z=W.createFramebuffer(),kt=new C_(W),At=new qy,Ot=new a2(W,J,K,At,pt,yt,kt),D=new S_(E),C=new Ev(W),Lt=new f_(W,C),q=new A_(W,C,kt,Lt),it=new P_(W,q,C,Lt,kt),O=new R_(W,pt,Ot),lt=new m_(At),$=new Wy(E,D,J,pt,Lt,lt),gt=new u2(E,At),xt=new Yy,st=new Qy(J),mt=new u_(E,D,K,it,p,o),k=new s2(E,it,pt),Ft=new f2(W,kt,pt,K),ct=new d_(W,J,kt),vt=new E_(W,J,kt),kt.programs=$.programs,E.capabilities=pt,E.extensions=J,E.properties=At,E.renderLists=xt,E.shadowMap=k,E.state=K,E.info=kt}_!==Vn&&(R=new L_(_,e.width,e.height,l,s,r));let Rt=new Yf(E,W);this.xr=Rt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let I=J.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=J.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(I){I===void 0||I===ut||(ut=I,this.setSize(Z,dt,!1))},this.getSize=function(I){return I.set(Z,dt)},this.setSize=function(I,X,ht=!0){if(Rt.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=I,dt=X,e.width=Math.floor(I*ut),e.height=Math.floor(X*ut),ht===!0&&(e.style.width=I+"px",e.style.height=X+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(Z*ut,dt*ut).floor()},this.setDrawingBufferSize=function(I,X,ht){Z=I,dt=X,ut=ht,e.width=Math.floor(I*ht),e.height=Math.floor(X*ht),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,I,X)},this.setEffects=function(I){if(_===Vn){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let X=0;X<I.length;X++)if(I[X].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(tt)},this.getViewport=function(I){return I.copy(Ut)},this.setViewport=function(I,X,ht,et){I.isVector4?Ut.set(I.x,I.y,I.z,I.w):Ut.set(I,X,ht,et),K.viewport(tt.copy(Ut).multiplyScalar(Me()).round())},this.getScissor=function(I){return I.copy(Dt)},this.setScissor=function(I,X,ht,et){I.isVector4?Dt.set(I.x,I.y,I.z,I.w):Dt.set(I,X,ht,et),K.scissor(j.copy(Dt).multiplyScalar(Me()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(I){K.setScissorTest(te=I)},this.setOpaqueSort=function(I){Mt=I},this.setTransparentSort=function(I){Ct=I},this.getClearColor=function(I){return I.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,ht=!0){let et=0;if(I){let rt=!1;if(U!==null){let Bt=U.texture.format;rt=g.has(Bt)}if(rt){let Bt=U.texture.type,Kt=v.has(Bt),Gt=mt.getClearColor(),Yt=mt.getClearAlpha(),ae=Gt.r,ve=Gt.g,Ne=Gt.b;Kt?(y[0]=ae,y[1]=ve,y[2]=Ne,y[3]=Yt,W.clearBufferuiv(W.COLOR,0,y)):(b[0]=ae,b[1]=ve,b[2]=Ne,b[3]=Yt,W.clearBufferiv(W.COLOR,0,b))}else et|=W.COLOR_BUFFER_BIT}X&&(et|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(et|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&W.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),G=I},this.dispose=function(){e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),R!==null&&R.dispose(),mt.dispose(),xt.dispose(),st.dispose(),Ot.dispose(),At.dispose(),D.dispose(),it.dispose(),q.dispose(),Lt.dispose(),Ft.dispose(),$.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",Hd),Rt.removeEventListener("sessionend",Wd),br.stop()};function Te(I){I.preventDefault(),Tf("WebGLRenderer: Context Lost."),L=!0}function ne(){Tf("WebGLRenderer: Context Restored."),L=!1;let I=kt.autoReset,X=k.enabled,ht=k.autoUpdate,et=k.needsUpdate,rt=k.type;ce(),kt.autoReset=I,k.enabled=X,k.autoUpdate=ht,k.needsUpdate=et,k.type=rt}function Ht(I){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ee(I){let X=I.target;X.removeEventListener("dispose",Ee),_n(X)}function _n(I){Ei(I),At.remove(I)}function Ei(I){let X=At.get(I).programs;X!==void 0&&(X.forEach(function(ht){$.releaseProgram(ht)}),(I.isShaderMaterial||I.isNodeMaterial)&&$.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,ht,et,rt,Bt){X===null&&(X=me);let Kt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Gt=l1(I,X,ht,et,rt);K.setMaterial(et,Kt);let Yt=ht.index,ae=1;if(et.wireframe===!0){if(Yt=q.getWireframeAttribute(ht),Yt===void 0)return;ae=2}let ve=ht.drawRange,Ne=ht.attributes.position,ee=ve.start*ae,De=(ve.start+ve.count)*ae;Bt!==null&&(ee=Math.max(ee,Bt.start*ae),De=Math.min(De,(Bt.start+Bt.count)*ae)),Yt!==null?(ee=Math.max(ee,0),De=Math.min(De,Yt.count)):Ne!=null&&(ee=Math.max(ee,0),De=Math.min(De,Ne.count));let ln=De-ee;if(ln<0||ln===1/0)return;Lt.setup(rt,et,Gt,ht,Yt);let je,Ye=ct;if(Yt!==null&&(je=C.get(Yt),Ye=vt,Ye.setIndex(je)),rt.isMesh)et.wireframe===!0?(K.setLineWidth(et.wireframeLinewidth*Me()),Ye.setMode(W.LINES)):Ye.setMode(W.TRIANGLES);else if(rt.isLine){let zn=et.linewidth;zn===void 0&&(zn=1),K.setLineWidth(zn*Me()),rt.isLineSegments?Ye.setMode(W.LINES):rt.isLineLoop?Ye.setMode(W.LINE_LOOP):Ye.setMode(W.LINE_STRIP)}else rt.isPoints?Ye.setMode(W.POINTS):rt.isSprite&&Ye.setMode(W.TRIANGLES);if(rt.isBatchedMesh)if(J.get("WEBGL_multi_draw"))Ye.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let zn=rt._multiDrawStarts,Qt=rt._multiDrawCounts,jn=rt._multiDrawCount,Ge=Yt?C.get(Yt).bytesPerElement:1,Sr=At.get(et).currentProgram.getUniforms();for(let kn=0;kn<jn;kn++)Sr.setValue(W,"_gl_DrawID",kn),Ye.render(zn[kn]/Ge,Qt[kn])}else if(rt.isInstancedMesh)Ye.renderInstances(ee,ln,rt.count);else if(ht.isInstancedBufferGeometry){let zn=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Qt=Math.min(ht.instanceCount,zn);Ye.renderInstances(ee,ln,Qt)}else Ye.render(ee,ln)};function Vd(I,X,ht,et){G!==null&&I.isNodeMaterial&&G.setObject(et,I),bt===!0&&lt.setState(I,ht,!1),I.transparent===!0&&I.side===ye&&I.forceSinglePass===!1?(I.side=Ln,I.needsUpdate=!0,eo(I,X,et),I.side=es,I.needsUpdate=!0,eo(I,X,et),I.side=ye):eo(I,X,et)}this.compile=function(I,X,ht=null){ht===null&&(ht=I),G!==null&&G.renderStart(I,X,ht),M=st.get(ht),M.init(X),T.push(M),ht.traverseVisible(function(rt){rt.isLight&&rt.layers.test(X.layers)&&(M.pushLight(rt),rt.castShadow&&M.pushShadow(rt))}),I!==ht&&I.traverseVisible(function(rt){rt.isLight&&rt.layers.test(X.layers)&&(M.pushLight(rt),rt.castShadow&&M.pushShadow(rt))}),M.setupLights(),G!==null&&G.updateLights(M.state.lightsArray),zt=this.localClippingEnabled,bt=lt.init(this.clippingPlanes,zt),bt===!0&&lt.setGlobalState(this.clippingPlanes,X),G!==null&&k.render(M.state.shadowsArray,ht,X);let et=new Set;return I.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Bt=rt.material;if(Bt)if(Array.isArray(Bt))for(let Kt=0;Kt<Bt.length;Kt++){let Gt=Bt[Kt];Vd(Gt,ht,X,rt),et.add(Gt)}else Vd(Bt,ht,X,rt),et.add(Bt)}),M=T.pop(),G!==null&&G.renderEnd(),et},this.compileAsync=function(I,X,ht=null){let et=this.compile(I,X,ht);return new Promise(rt=>{function Bt(){if(et.forEach(function(Kt){let Yt=At.get(Kt).currentProgram;(Yt===void 0||Yt.isReady())&&et.delete(Kt)}),et.size===0){rt(I);return}setTimeout(Bt,10)}J.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let xu=null;function a1(I){xu&&xu(I)}function Hd(){br.stop()}function Wd(){br.start()}let br=new k0;br.setAnimationLoop(a1),typeof self<"u"&&br.setContext(self),this.setAnimationLoop=function(I){xu=I,Rt.setAnimationLoop(I),I===null?br.stop():br.start()},Rt.addEventListener("sessionstart",Hd),Rt.addEventListener("sessionend",Wd),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;G!==null&&G.renderStart(I,X);let ht=Rt.enabled===!0&&Rt.isPresenting===!0,et=R!==null&&(U===null||ht)&&R.begin(E,U);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(X),X=Rt.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,X,U),M=st.get(I,T.length),M.init(X),M.state.textureUnits=Ot.getTextureUnits(),T.push(M),Et.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?St.setFromArrayCamera(X):ft.setFromProjectionMatrix(Et,Si,X.reversedDepth),zt=this.localClippingEnabled,bt=lt.init(this.clippingPlanes,zt),S=xt.get(I,x.length),S.init(),x.push(S),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let Kt=E.xr.getDepthSensingMesh();Kt!==null&&_u(Kt,X,-1/0,E.sortObjects)}_u(I,X,0,E.sortObjects),S.finish(),G!==null&&G.updateLights(M.state.lightsArray),E.sortObjects===!0&&S.sort(Mt,Ct),Se=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,Se&&mt.addToRenderList(S,I),this.info.autoReset===!0&&this.info.reset(),bt===!0&&lt.beginShadows();let rt=M.state.shadowsArray;if(k.render(rt,I,X),bt===!0&&lt.endShadows(),(et&&R.hasRenderPass())===!1){let Kt=S.opaque,Gt=S.transmissive;if(M.setupLights(),X.isArrayCamera){let Yt=X.cameras;if(Gt.length>0)for(let ae=0,ve=Yt.length;ae<ve;ae++){let Ne=Yt[ae];Xd(Kt,Gt,I,Ne)}Se&&mt.render(I);for(let ae=0,ve=Yt.length;ae<ve;ae++){let Ne=Yt[ae];qd(S,I,Ne,Ne.viewport)}}else Gt.length>0&&Xd(Kt,Gt,I,X),Se&&mt.render(I),qd(S,I,X)}U!==null&&A===0&&(Ot.updateMultisampleRenderTarget(U),Ot.updateRenderTargetMipmap(U)),et&&R.end(E),I.isScene===!0&&I.onAfterRender(E,I,X),Lt.resetDefaultState(),N=-1,H=null,T.pop(),T.length>0?(M=T[T.length-1],Ot.setTextureUnits(M.state.textureUnits),bt===!0&&lt.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,G!==null&&G.renderEnd()};function _u(I,X,ht,et){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)ht=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){let Kt=X.isArrayCamera?St:ft;if(!I.frustumCulled||I.intersectsFrustum(Kt)){et&&jt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Et);let Gt=it.update(I),Yt=I.material;Yt.visible&&S.push(I,Gt,Yt,ht,jt.z,null,X)}}else if(I.isMesh||I.isLine||I.isPoints){let Kt=X.isArrayCamera?St:ft;if(!I.frustumCulled||I.intersectsFrustum(Kt)){let Gt=it.update(I),Yt=I.material;if(et&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),jt.copy(I.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),jt.copy(Gt.boundingSphere.center)),jt.applyMatrix4(I.matrixWorld).applyMatrix4(Et)),Array.isArray(Yt)){let ae=Gt.groups;for(let ve=0,Ne=ae.length;ve<Ne;ve++){let ee=ae[ve],De=Yt[ee.materialIndex];De&&De.visible&&S.push(I,Gt,De,ht,jt.z,ee,X)}}else Yt.visible&&S.push(I,Gt,Yt,ht,jt.z,null,X)}}}let Bt=I.children;for(let Kt=0,Gt=Bt.length;Kt<Gt;Kt++)_u(Bt[Kt],X,ht,et)}function qd(I,X,ht,et){let{opaque:rt,transmissive:Bt,transparent:Kt}=I;M.setupLightsView(ht),bt===!0&&lt.setGlobalState(E.clippingPlanes,ht),et&&K.viewport(tt.copy(et)),rt.length>0&&Il(rt,X,ht),Bt.length>0&&Il(Bt,X,ht),Kt.length>0&&Il(Kt,X,ht),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Xd(I,X,ht,et){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[et.id]===void 0){let ee=J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[et.id]=new an(1,1,{generateMipmaps:!0,type:ee?Wn:Vn,minFilter:Ns,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}let Bt=M.state.transmissionRenderTarget[et.id],Kt=et.viewport||tt;Bt.setSize(Kt.z*E.transmissionResolutionScale,Kt.w*E.transmissionResolutionScale);let Gt=E.getRenderTarget(),Yt=E.getActiveCubeFace(),ae=E.getActiveMipmapLevel();E.setRenderTarget(Bt),E.getClearColor(Y),_t=E.getClearAlpha(),_t<1&&E.setClearColor(16777215,.5),E.clear(),Se&&mt.render(ht);let ve=E.toneMapping;E.toneMapping=Ti;let Ne=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),M.setupLightsView(et),bt===!0&&lt.setGlobalState(E.clippingPlanes,et),Il(I,ht,et),Ot.updateMultisampleRenderTarget(Bt),Ot.updateRenderTargetMipmap(Bt),J.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let De=0,ln=X.length;De<ln;De++){let je=X[De],{object:Ye,geometry:zn,material:Qt,group:jn}=je;if(Qt.side===ye&&Ye.layers.test(et.layers)){let Ge=Qt.side;Qt.side=Ln,Qt.needsUpdate=!0,Yd(Ye,ht,et,zn,Qt,jn),Qt.side=Ge,Qt.needsUpdate=!0,ee=!0}}ee===!0&&(Ot.updateMultisampleRenderTarget(Bt),Ot.updateRenderTargetMipmap(Bt))}E.setRenderTarget(Gt,Yt,ae),E.setClearColor(Y,_t),Ne!==void 0&&(et.viewport=Ne),E.toneMapping=ve}function Il(I,X,ht){let et=X.isScene===!0?X.overrideMaterial:null;for(let rt=0,Bt=I.length;rt<Bt;rt++){let Kt=I[rt],{object:Gt,geometry:Yt,group:ae}=Kt,ve=Kt.material;ve.allowOverride===!0&&et!==null&&(ve=et),Gt.layers.test(ht.layers)&&Yd(Gt,X,ht,Yt,ve,ae)}}function Yd(I,X,ht,et,rt,Bt){G!==null&&rt.isNodeMaterial&&G.setObject(I,rt),I.onBeforeRender(E,X,ht,et,rt,Bt),I.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),rt.onBeforeRender(E,X,ht,et,I,Bt),rt.transparent===!0&&rt.side===ye&&rt.forceSinglePass===!1?(rt.side=Ln,rt.needsUpdate=!0,E.renderBufferDirect(ht,X,et,rt,I,Bt),rt.side=es,rt.needsUpdate=!0,E.renderBufferDirect(ht,X,et,rt,I,Bt),rt.side=ye):E.renderBufferDirect(ht,X,et,rt,I,Bt),I.onAfterRender(E,X,ht,et,rt,Bt)}function Zd(I){let X=0;for(let ht of I)ht.texture!==null&&X++;return X}function eo(I,X,ht){X.isScene!==!0&&(X=me);let et=At.get(I),rt=M.state.lights,Bt=M.state.shadowsArray,Kt=rt.state.version,Gt=$.getParameters(I,rt.state,Bt,X,ht,M.state.lightProbeGridArray),Yt=$.getProgramCacheKey(Gt),ae=et.programs;et.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?X.environment:null,et.fog=X.fog;let ve=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;et.envMap=D.get(I.envMap||et.environment,ve),et.envMapRotation=et.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,ae===void 0&&(I.addEventListener("dispose",Ee),ae=new Map,et.programs=ae,et.programVariants=new Map);let Ne=ae.get(Yt);if(Ne!==void 0){if(et.currentProgram===Ne&&et.lightsStateVersion===Kt)return $d(I,Gt),Ne}else Gt.uniforms=$.getUniforms(I),G!==null&&I.isNodeMaterial&&G.build(I,ht,Gt),I.onBeforeCompile(Gt,E),Ne=$.acquireProgram(Gt,Yt),ae.set(Yt,Ne),et.uniforms=Gt.uniforms;let ee=et.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ee.clippingPlanes=lt.uniform),$d(I,Gt),et.needsLights=h1(I),et.lightsStateVersion=Kt,et.needsLights&&(ee.ambientLightColor.value=rt.state.ambient,ee.sunLights.value=rt.state.sun,ee.sunLightShadows.value=rt.state.sunShadow,ee.directionalLights.value=rt.state.directional,ee.directionalLightShadows.value=rt.state.directionalShadow,ee.spotLights.value=rt.state.spot,ee.spotLightShadows.value=rt.state.spotShadow,ee.rectAreaLights.value=rt.state.rectArea,ee.ltc_1.value=rt.state.rectAreaLTC1,ee.ltc_2.value=rt.state.rectAreaLTC2,ee.pointLights.value=rt.state.point,ee.pointLightShadows.value=rt.state.pointShadow,ee.hemisphereLights.value=rt.state.hemi,ee.sunShadowMatrix.value=rt.state.sunShadowMatrix,ee.sunShadowCascade.value=rt.state.sunShadowCascade,ee.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,ee.spotLightMatrix.value=rt.state.spotLightMatrix,ee.spotLightMap.value=rt.state.spotLightMap,ee.pointShadowMatrix.value=rt.state.pointShadowMatrix),et.numLightProbeGrids=Zd(M.state.lightProbeGridArray),et.currentProgram=Ne,et.uniformsList=null,Ne}function o1(I,X,ht,et,rt){let Bt=At.get(I),Kt=Bt.currentProgram.id+","+et+","+rt,Gt=Bt.programVariants.get(Kt);return Gt===void 0?(Gt=eo(I,X,ht),Bt.programVariants.set(Kt,Gt)):(Bt.currentProgram=Gt,Bt.uniformsList=null,Bt.outputColorSpace=et,Bt.toneMapping=rt),Gt}function Jd(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=Da.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function $d(I,X){let ht=At.get(I);ht.outputColorSpace=X.outputColorSpace,ht.batching=X.batching,ht.batchingColor=X.batchingColor,ht.instancing=X.instancing,ht.instancingColor=X.instancingColor,ht.instancingMorph=X.instancingMorph,ht.skinning=X.skinning,ht.morphTargets=X.morphTargets,ht.morphNormals=X.morphNormals,ht.morphColors=X.morphColors,ht.morphTargetsCount=X.morphTargetsCount,ht.numClippingPlanes=X.numClippingPlanes,ht.numIntersection=X.numClipIntersection,ht.vertexAlphas=X.vertexAlphas,ht.vertexTangents=X.vertexTangents,ht.toneMapping=X.toneMapping}function l1(I,X,ht,et,rt){X.isScene!==!0&&(X=me),Ot.resetTextureUnits();let Bt=X.fog,Kt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?X.environment:null,Gt=U===null?E.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ue.workingColorSpace,Yt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,ae=D.get(et.envMap||Kt,Yt),ve=et.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,Ne=!!ht.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),ee=!!ht.morphAttributes.position,De=!!ht.morphAttributes.normal,ln=!!ht.morphAttributes.color,je=Ti;et.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(je=E.toneMapping);let Ye=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,zn=Ye!==void 0?Ye.length:0,Qt=At.get(et),jn=M.state.lights;if(bt===!0&&(zt===!0||I!==H)){let Ke=I===H&&et.id===N;lt.setState(et,I,Ke)}let Ge=!1,Sr=!1;et.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==jn.state.version||rt.isBatchedMesh&&Qt.batching===!1||!rt.isBatchedMesh&&Qt.batching===!0||rt.isBatchedMesh&&Qt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Qt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Qt.instancing===!1||!rt.isInstancedMesh&&Qt.instancing===!0||rt.isSkinnedMesh&&Qt.skinning===!1||!rt.isSkinnedMesh&&Qt.skinning===!0||rt.isInstancedMesh&&Qt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Qt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Qt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Qt.instancingMorph===!1&&rt.morphTexture!==null||Qt.envMap!==ae||et.fog===!0&&Qt.fog!==Bt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==lt.numPlanes||Qt.numIntersection!==lt.numIntersection)||Qt.vertexAlphas!==ve||Qt.vertexTangents!==Ne||Qt.morphTargets!==ee||Qt.morphNormals!==De||Qt.morphColors!==ln||Qt.morphTargetsCount!==zn||Qt.numLightProbeGrids!==Zd(M.state.lightProbeGridArray)?Ge=!0:(Qt.outputColorSpace!==Gt||Qt.toneMapping!==je)&&(Sr=!0):(Ge=!0,Qt.__version=et.version);let kn=Qt.currentProgram;(Ge===!0||Sr===!0)&&(kn=Sr===!0?o1(et,X,rt,Gt,je):eo(et,X,rt),G&&et.isNodeMaterial&&G.onUpdateProgram(et,kn,Qt));let Ll=!1,js=!1,Tr=!1,Oe=kn.getUniforms(),Rn=Qt.uniforms;if(K.useProgram(kn.program)&&(Ll=!0,js=!0,Tr=!0),et.id!==N&&(N=et.id,js=!0),Ll||H!==I){K.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Oe.setValue(W,"projectionMatrix",I.projectionMatrix),Oe.setValue(W,"viewMatrix",I.matrixWorldInverse);let bn=Oe.map.cameraPosition;bn!==void 0&&bn.setValue(W,he.setFromMatrixPosition(I.matrixWorld)),pt.logarithmicDepthBuffer&&Oe.setValue(W,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Oe.setValue(W,"isOrthographic",I.isOrthographicCamera===!0),H!==I&&(H=I,js=!0,Tr=!0)}if(Qt.needsLights&&(jn.state.sunShadowMap.length>0&&Oe.setValue(W,"sunShadowMap",jn.state.sunShadowMap,Ot),jn.state.directionalShadowMap.length>0&&Oe.setValue(W,"directionalShadowMap",jn.state.directionalShadowMap,Ot),jn.state.spotShadowMap.length>0&&Oe.setValue(W,"spotShadowMap",jn.state.spotShadowMap,Ot),jn.state.pointShadowMap.length>0&&Oe.setValue(W,"pointShadowMap",jn.state.pointShadowMap,Ot)),rt.isSkinnedMesh){Oe.setOptional(W,rt,"bindMatrix"),Oe.setOptional(W,rt,"bindMatrixInverse");let Ke=rt.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Oe.setValue(W,"boneTexture",Ke.boneTexture,Ot))}rt.isBatchedMesh&&(Oe.setOptional(W,rt,"batchingTexture"),Oe.setValue(W,"batchingTexture",rt._matricesTexture,Ot),Oe.setOptional(W,rt,"batchingIdTexture"),Oe.setValue(W,"batchingIdTexture",rt._indirectTexture,Ot),Oe.setOptional(W,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Oe.setValue(W,"batchingColorTexture",rt._colorsTexture,Ot));let Ci=ht.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&O.update(rt,ht,kn),(js||Qt.receiveShadow!==rt.receiveShadow)&&(Qt.receiveShadow=rt.receiveShadow,Oe.setValue(W,"receiveShadow",rt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&X.environment!==null&&(Rn.envMapIntensity.value=X.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=p2()),js){if(Oe.setValue(W,"toneMappingExposure",E.toneMappingExposure),Qt.needsLights&&c1(Rn,Tr),Bt&&et.fog===!0&&gt.refreshFogUniforms(Rn,Bt),gt.refreshMaterialUniforms(Rn,et,ut,dt,M.state.transmissionRenderTarget[I.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let Ke=w,bn=0;for(let Xi of M.state.lightProbeGridArray)Xi.texture!==null&&(Ke.textures[bn]=Xi.texture,Ke.min[bn]=Xi.boundingBox.min,Ke.max[bn]=Xi.boundingBox.max,Ke.resolution[bn]=Xi.resolution,Ke.intensity[bn]=Xi.intensity,bn++);for(let Xi in Ke)Ke[Xi].length=bn;Rn.probesSH.value=Ke.textures,Rn.probesMin.value=Ke.min,Rn.probesMax.value=Ke.max,Rn.probesResolution.value=Ke.resolution,Rn.probesIntensity.value=Ke.intensity}Da.upload(W,Jd(Qt),Rn,Ot)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Da.upload(W,Jd(Qt),Rn,Ot),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Oe.setValue(W,"center",rt.center),Oe.setValue(W,"modelViewMatrix",rt.modelViewMatrix),Oe.setValue(W,"normalMatrix",rt.normalMatrix),Oe.setValue(W,"modelMatrix",rt.matrixWorld),et.uniformsGroups!==void 0){let Ke=et.uniformsGroups;for(let bn=0,Xi=Ke.length;bn<Xi;bn++){let Kd=Ke[bn];Ft.update(Kd,kn),Ft.bind(Kd,kn)}}return kn}function c1(I,X){I.ambientLightColor.needsUpdate=X,I.sunLights.needsUpdate=X,I.sunLightShadows.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function h1(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(I,X,ht){let et=At.get(I);et.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),At.get(I.texture).__webglTexture=X,At.get(I.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:ht,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let ht=At.get(I);ht.__webglFramebuffer=X,ht.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(I,X=0,ht=0){U=I,V=X,A=ht;let et=null,rt=!1,Bt=!1;if(I){let Gt=At.get(I);if(Gt.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(W.FRAMEBUFFER,Gt.__webglFramebuffer),tt.copy(I.viewport),j.copy(I.scissor),ot=I.scissorTest,K.viewport(tt),K.scissor(j),K.setScissorTest(ot),N=-1;return}else if(Gt.__webglFramebuffer===void 0)Ot.setupRenderTarget(I);else if(Gt.__hasExternalTextures)Ot.rebindTextures(I,At.get(I.texture).__webglTexture,At.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ve=I.depthTexture;if(Gt.__boundDepthTexture!==ve){if(ve!==null&&At.has(ve)&&(I.width!==ve.image.width||I.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(I)}}let Yt=I.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Bt=!0);let ae=At.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ae[X])?et=ae[X][ht]:et=ae[X],rt=!0):I.samples>0&&Ot.useMultisampledRTT(I)===!1?et=At.get(I).__webglMultisampledFramebuffer:Array.isArray(ae)?et=ae[ht]:et=ae,tt.copy(I.viewport),j.copy(I.scissor),ot=I.scissorTest}else tt.copy(Ut).multiplyScalar(ut).round(),j.copy(Dt).multiplyScalar(ut).round(),ot=te;if(ht!==0&&(et=P),K.bindFramebuffer(W.FRAMEBUFFER,et)&&K.drawBuffers(I,et),K.viewport(tt),K.scissor(j),K.setScissorTest(ot),rt){let Gt=At.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,Gt.__webglTexture,ht)}else if(Bt){let Gt=X;for(let Yt=0;Yt<I.textures.length;Yt++){let ae=At.get(I.textures[Yt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Yt,ae.__webglTexture,ht,Gt)}}else if(I!==null&&ht!==0){let Gt=At.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Gt.__webglTexture,ht)}N=-1};function jd(I){let X=At.get(I);return(X.__readFormat!==I.format||X.__readType!==I.type)&&(X.__readFormat=I.format,X.__readType=I.type,X.__formatReadable=pt.textureFormatReadable(I.format),X.__typeReadable=pt.textureTypeReadable(I.type)),X}this.readRenderTargetPixels=function(I,X,ht,et,rt,Bt,Kt,Gt=0){if(!(I&&I.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=At.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Kt!==void 0&&(Yt=Yt[Kt]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt){let ae=K.getBoundFramebuffer(W.READ_FRAMEBUFFER);K.bindFramebuffer(W.READ_FRAMEBUFFER,Yt);try{let ve=I.textures[Gt],Ne=ve.format,ee=ve.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Gt);let De=jd(ve);if(De.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-et&&ht>=0&&ht<=I.height-rt&&W.readPixels(X,ht,et,rt,yt.convert(Ne),yt.convert(ee),Bt)}finally{K.bindFramebuffer(W.READ_FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(I,X,ht,et,rt,Bt,Kt,Gt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=At.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Kt!==void 0&&(Yt=Yt[Kt]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt)if(X>=0&&X<=I.width-et&&ht>=0&&ht<=I.height-rt){let ae=K.getBoundFramebuffer(W.READ_FRAMEBUFFER);K.bindFramebuffer(W.READ_FRAMEBUFFER,Yt);let ve=I.textures[Gt],Ne=ve.format,ee=ve.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Gt);let De=jd(ve);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ln),W.bufferData(W.PIXEL_PACK_BUFFER,Bt.byteLength,W.STREAM_READ),W.readPixels(X,ht,et,rt,yt.convert(Ne),yt.convert(ee),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),K.bindFramebuffer(W.READ_FRAMEBUFFER,ae);let je=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await o0(W,je,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ln),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Bt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(ln),W.deleteSync(je),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,ht=0){let et=Math.pow(2,-ht),rt=Math.floor(I.image.width*et),Bt=Math.floor(I.image.height*et),Kt=X!==null?X.x:0,Gt=X!==null?X.y:0;Ot.setTexture2D(I,0),K.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ht,0,0,Kt,Gt,rt,Bt),K.unbindTexture()},this.copyTextureToTexture=function(I,X,ht=null,et=null,rt=0,Bt=0){let Kt,Gt,Yt,ae,ve,Ne,ee,De,ln,je=I.isCompressedTexture?I.mipmaps[Bt]:I.image;if(ht!==null)Kt=ht.max.x-ht.min.x,Gt=ht.max.y-ht.min.y,Yt=ht.isBox3?ht.max.z-ht.min.z:1,ae=ht.min.x,ve=ht.min.y,Ne=ht.isBox3?ht.min.z:0;else{let Oe=Math.pow(2,-rt);Kt=Math.floor(I.width*Oe),Gt=Math.floor(I.height*Oe),I.isDataArrayTexture?Yt=je.depth:I.isData3DTexture?Yt=Math.floor(je.depth*Oe):Yt=1,ae=0,ve=0,Ne=0}et!==null?(ee=et.x,De=et.y,ln=et.z):(ee=0,De=0,ln=0);let Ye=yt.convert(X.format),zn=yt.convert(X.type),Qt;X.isData3DTexture?(Ot.setTexture3D(X,0),Qt=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ot.setTexture2DArray(X,0),Qt=W.TEXTURE_2D_ARRAY):(Ot.setTexture2D(X,0),Qt=W.TEXTURE_2D),K.activeTexture(W.TEXTURE0),K.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),K.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),K.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);let jn=K.getParameter(W.UNPACK_ROW_LENGTH),Ge=K.getParameter(W.UNPACK_IMAGE_HEIGHT),Sr=K.getParameter(W.UNPACK_SKIP_PIXELS),kn=K.getParameter(W.UNPACK_SKIP_ROWS),Ll=K.getParameter(W.UNPACK_SKIP_IMAGES);K.pixelStorei(W.UNPACK_ROW_LENGTH,je.width),K.pixelStorei(W.UNPACK_IMAGE_HEIGHT,je.height),K.pixelStorei(W.UNPACK_SKIP_PIXELS,ae),K.pixelStorei(W.UNPACK_SKIP_ROWS,ve),K.pixelStorei(W.UNPACK_SKIP_IMAGES,Ne);let js=I.isDataArrayTexture||I.isData3DTexture,Tr=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let Oe=At.get(I),Rn=At.get(X),Ci=At.get(Oe.__renderTarget),Ke=At.get(Rn.__renderTarget);K.bindFramebuffer(W.READ_FRAMEBUFFER,Ci.__webglFramebuffer),K.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let bn=0;bn<Yt;bn++)js&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,At.get(I).__webglTexture,rt,Ne+bn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,At.get(X).__webglTexture,Bt,ln+bn)),W.blitFramebuffer(ae,ve,ae+Kt,ve+Gt,ee,De,ee+Kt,De+Gt,W.DEPTH_BUFFER_BIT,W.NEAREST);K.bindFramebuffer(W.READ_FRAMEBUFFER,null),K.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(rt!==0||I.isRenderTargetTexture||At.has(I)){let Oe=At.get(I),Rn=At.get(X);K.bindFramebuffer(W.READ_FRAMEBUFFER,F),K.bindFramebuffer(W.DRAW_FRAMEBUFFER,z);for(let Ci=0;Ci<Yt;Ci++)js?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Oe.__webglTexture,rt,Ne+Ci):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Oe.__webglTexture,rt),Tr?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Rn.__webglTexture,Bt,ln+Ci):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Rn.__webglTexture,Bt),rt!==0?W.blitFramebuffer(ae,ve,ae+Kt,ve+Gt,ee,De,ee+Kt,De+Gt,W.COLOR_BUFFER_BIT,W.NEAREST):Tr?W.copyTexSubImage3D(Qt,Bt,ee,De,ln+Ci,ae,ve,Kt,Gt):W.copyTexSubImage2D(Qt,Bt,ee,De,ae,ve,Kt,Gt);K.bindFramebuffer(W.READ_FRAMEBUFFER,null),K.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Tr?I.isDataTexture||I.isData3DTexture?W.texSubImage3D(Qt,Bt,ee,De,ln,Kt,Gt,Yt,Ye,zn,je.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(Qt,Bt,ee,De,ln,je.width,je.height,Yt,Ye,je.data):W.texSubImage3D(Qt,Bt,ee,De,ln,Kt,Gt,Yt,Ye,zn,je):I.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Bt,ee,De,Kt,Gt,Ye,zn,je.data):I.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Bt,ee,De,je.width,je.height,Ye,je.data):W.texSubImage2D(W.TEXTURE_2D,Bt,ee,De,Kt,Gt,Ye,zn,je);K.pixelStorei(W.UNPACK_ROW_LENGTH,jn),K.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ge),K.pixelStorei(W.UNPACK_SKIP_PIXELS,Sr),K.pixelStorei(W.UNPACK_SKIP_ROWS,kn),K.pixelStorei(W.UNPACK_SKIP_IMAGES,Ll),Bt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&W.generateMipmap(Qt),K.unbindTexture()},this.initRenderTarget=function(I){At.get(I).__webglFramebuffer===void 0&&Ot.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ot.setTextureCube(I,0):I.isData3DTexture?Ot.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ot.setTexture2DArray(I,0):Ot.setTexture2D(I,0),K.unbindTexture()},this.resetState=function(){V=0,A=0,U=null,K.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};var m2=(n,t)=>{for(let e in t)Object.defineProperty(n,e,{get:t[e],enumerable:!0})},Tm={};m2(Tm,{LEN:()=>v2,SAVES:()=>g2,SEG:()=>x2});var v2=5e3,g2=[2e3,4e3],x2=[["ridge",230,0,{b:[[60,-14,60],[150,14,60]]}],["spiral",772,.137,{sp:[1,90,22]}],["peak",62,.05,{b:[[0,66,20]],lv:1}],["bridge",150,-.055,{b:[[70,-22,60]]}],["slide",250,-.4,{b:[[10,-46,46],[84,78,52],[160,-64,50]],sd:[-1,-1]}],["lake",196,0,{b:[[60,20,90]]}],["ridge",90,.12,{b:[[0,-22,60]]}],["cave",196,.03,{b:[[24,34,50],[104,-52,54]]}],["ridge",100,.05,{b:[[24,18,54]],sd:[-1,-.4]}],["spiral",700,.14,{sp:[-1,88,22]}],["peak",60,.05,{b:[[0,-66,20]],lv:1}],["bridge",176,-.05,{b:[[60,26,70]]}],["down",214,-.21,{b:[[6,52,46],[84,-84,54],[160,40,46]],sd:[-1,-1]}],["cave",204,-.03,{b:[[20,-40,50],[96,62,56]],hall:1}],["bridge",112,-.02,{b:[[20,-16,60]]}],["spiral",484,-.195,{sp:[1,40,86],ice:1}],["ridge",62,-.05,{b:[[0,-20,50]]}],["lake",190,0,{b:[[50,-24,90]]}],["ridge",80,.05,{b:[[10,20,60]]}],["spiral",634,.15,{sp:[1,84,20]}],["peak",266,0,{b:[[0,70,18]],lv:1,end:1}]],{LEN:ke,SAVES:El,SEG:_2}=Tm,y2=1,M2=Math.PI/180,Cn=80,dn=5500,xn=()=>new Float64Array(dn),Cl=(n,t)=>{let e=Math.ceil(t*3),i=[],s=0;for(let a=-e;a<=e;a++){let l=Math.exp(-a*a/(2*t*t));i.push(l),s+=l}let r=xn();for(let a=0;a<dn;a++){let l=0;for(let o=-e;o<=e;o++)l+=n[Math.min(dn-1,Math.max(0,a+o))]*i[o+e];r[a]=l/s}return r},fn=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e)),Je=[];{let n=0;for(let[t,e,i,s]of _2)Je.push({a:n,b:n+e,k:t,m:i,o:s}),n+=e}var Za=xn(),Mr=xn(),cs=[];for(let n=0;n<dn;n++){let t=n-Cn,e=Je.find(a=>t<a.b)||Je[Je.length-1];cs.push(e);let i=t-e.a,s=0;if(t>=0){if(e.o.sp){let[a,l,o]=e.o.sp,h=Math.min(1,i/(e.b-e.a));s=a/Math.sqrt(l*l-(l*l-o*o)*h)}if(e.o.b)for(let[a,l,o]of e.o.b){let h=(i-a)/o;h>0&&h<1&&(s+=l*M2*6*h*(1-h)/o)}}(e.k==="ridge"||e.k==="down")&&(s+=.0011*Math.sin(t*.031+.4)),Za[n]=s;let r=t<0?0:e.m;if(e.k==="spiral"){let a=e.b-e.a,l=Math.max(1,Math.round(a/(e.o.ice?118:128)));r*=1+1*(e.o.ice?.34:.93)*Math.sin(6.283185*l*i/a)}e.k==="peak"&&e.o.end&&(r=i<30?.05:i<64?0:-1.25),Mr[n]=r}Za=Cl(Za,5.5);var Am=xn();for(let n=0;n<dn;n++)Am[n]=cs[n].k==="lake"||cs[n].k==="slide"||cs[n].k==="cave"||cs[n].k==="bridge"||cs[n].k==="peak"||cs[n].k==="spiral"||cs[n].o.end?0:1;var J0=Cl(Am,9);Mr=Cl(Mr,11);for(let n=0;n<dn;n++){let t=n-Cn;Mr[n]+=1*(3*.021*Math.cos(t*.021+.6)+1.2*.053*Math.cos(t*.053))*J0[n]*Math.min(1,J0[n])}var si=xn(),xs=xn(),_s=xn(),Ms=xn();for(let n=1;n<dn;n++){si[n]=si[n-1]+(Za[n]+Za[n-1])*.5;let t=(si[n]+si[n-1])*.5;xs[n]=xs[n-1]+Math.sin(t),_s[n]=_s[n-1]-Math.cos(t),Ms[n]=Ms[n-1]+(Mr[n]+Mr[n-1])*.5}{let n=si[Cn],t=xs[Cn],e=_s[Cn],i=Ms[Cn],s=Math.cos(n),r=Math.sin(n);for(let a=0;a<dn;a++){let l=xs[a]-t,o=_s[a]-e;xs[a]=l*s+o*r,_s[a]=-l*r+o*s,si[a]-=n,Ms[a]-=i}}var w2=Cl(si,26),al=xn(),fd=xn(),ol=xn(),dd=xn(),pd=xn(),xr=xn(),gl=xn(),xl=xn(),_r=xn();for(let n of Je)for(let t=0;t<dn;t++){let e=t-Cn,{a:i,b:s,k:r,o:a}=n;if(r==="lake"&&(al[t]=Math.max(al[t],fn(i+6,i+24,e)*(1-fn(s-24,s-6,e))),fd[t]=Math.max(fd[t],fn(i-40,i+30,e)*(1-fn(s-30,s+40,e)))),(r==="slide"||a.ice)&&(ol[t]=Math.max(ol[t],fn(i-4,i+22,e)*(1-fn(s-22,s+10,e)))),r==="cave"&&(dd[t]=Math.max(dd[t],fn(i,i+8,e)*(1-fn(s-8,s,e)))),r==="bridge"){let l=Je[Je.indexOf(n)-1]?.k==="peak";pd[t]=Math.max(pd[t],(l?fn(i-25,i-11,e):fn(i+2,i+16,e))*(1-fn(s-16,s-2,e)))}if(r==="spiral"&&(xr[t]=Math.max(xr[t],fn(i-70,i-8,e)*(1-fn(s+(a.ice?6:900),s+(a.ice?60:901),e)))),a.lv&&(xr[t]=Math.max(xr[t],(e>=i-30?1:0)*(a.end?1:1-fn(s-6,s+6,e)))),a.sd&&e>=i-10&&e<s+10){let l=fn(i-10,i+14,e)*(1-fn(s-14,s+10,e));gl[t]+=a.sd[0]*l,xl[t]+=a.sd[1]*l,_r[t]+=l}}for(let n of Je)if(n.k==="bridge")for(let t=0;t<dn;t++){let e=t-Cn,i=fn(n.a-34,n.a-8,e)*(1-fn(n.b+8,n.b+40,e));if(i>0){let s=1-i;gl[t]=gl[t]*s-i,xl[t]=xl[t]*s-i,_r[t]=_r[t]*s+i}}for(let n=0;n<dn;n++)_r[n]>1&&(gl[n]/=_r[n],xl[n]/=_r[n],_r[n]=1);for(let n of Je)if(n.k==="spiral"&&!n.o.ice)for(let t=0;t<dn;t++)t-Cn>n.b+80&&(xr[t]=Math.min(xr[t],0));for(let n=0;n<dn;n++){let t=n-Cn,e=0;for(let i=0;i<Je.length;i++){let s=Je[i];if(s.k!=="spiral")continue;let r=Je[i+1],a=r&&r.o.lv,l=a?r.o.end?1e9:r.b:s.b;e=Math.max(e,s.o.ice?fn(s.a-10,s.a+6,t)*(1-fn(s.b+4,s.b+64,t)):fn(s.a-70,s.a-8,t)*(1-fn(l-4,l+8,t)))}xr[n]=e}var _l=[];for(let n=0;n<Je.length;n++){let t=Je[n];if(t.k!=="spiral")continue;let[e,i,s]=t.o.sp,r=t.b-t.a,a=0,l=0,o=0;for(let b=t.a+20;b<t.b-20;b+=2){let w=b+Cn|0,S=(b-t.a)/r,M=Math.sqrt(i*i-(i*i-s*s)*S);M<24&&s<i||M<30&&s>i||(a+=xs[w]+e*Math.cos(si[w])*M,l+=_s[w]+e*Math.sin(si[w])*M,o++)}a/=o,l/=o;let h=360,u=[...Array(h)].map(()=>[]),f=Je[n+1]?.o.lv?Je[n+1]:null,d=!!t.o.ice,m=t.a-(d?6:120),p=t.b+(d?110:f?16:0),_=null,g=-1e9,v=1e9;for(let b=m;b<=p;b++){let w=b+Cn,S=xs[w]-a,M=_s[w]-l,x=Math.hypot(S,M),T=Math.atan2(M,S),R=Ms[w];if(g=Math.max(g,R),v=Math.min(v,R),_){let E=T-_.a;E-=Math.round(E/6.283185)*6.283185;let L=_.a/6.283185*h,G=L+E/6.283185*h,P=Math.min(L,G),F=Math.max(L,G);for(let z=Math.ceil(P);z<=F;z++){let V=(z-L)/(G-L||1),A=_.r+(x-_.r)*V;A>170||u[(z%h+h)%h].push([A,_.y+(R-_.y)*V,b])}}_={a:T,r:x,y:R}}for(let b of u){b.sort((S,M)=>S[2]-M[2]);let w=[];for(let S of b){let M=w[w.length-1];M&&Math.abs(M[2]-S[2])<12||w.push(S)}w.sort((S,M)=>M[0]-S[0]),b.length=0,b.push(...w)}let y=f?Ms[Math.min(dn-1,Math.round(f.a+(f.o.end?46:40)+Cn))]:g;_l.push({cx:a,cz:l,bin:u,top:d?g+44:y,ys:v,a:t.a,b:t.b,s0:m,s1:p,ic:d,d:e,R0:i,R1:s,pk:f})}var Em=xn();for(let n=0;n<dn;n++){let t=n-Cn,e=99;if(t>200)for(let i=Math.max(Cn,n-460);i<n-60;i+=2){let s=Math.hypot(xs[i]-xs[n],_s[i]-_s[n]);if(s<34){let r=Ms[n]-Ms[i];r>3&&(e=Math.min(e,r+Math.max(0,s-15)*2))}}Em[n]=e}var hn=(n,t)=>{let e=Math.min(dn-2,Math.max(0,t+Cn)),i=Math.floor(e);return n[i]+(n[i+1]-n[i])*(e-i)},Zf=(n,t,e)=>{let i=Math.min(dn-2,Math.max(0,e+Cn)),s=Math.floor(i),r=i-s,a=n[s],l=n[s+1],o=t[s],h=t[s+1],u=r*r,f=u*r;return a*(2*f-3*u+1)+o*(f-2*u+r)+l*(3*u-2*f)+h*(f-u)},Cm=xn(),Rm=xn();for(let n=0;n<dn;n++)Cm[n]=Math.sin(si[n]),Rm[n]=-Math.cos(si[n]);var b2=(()=>{let n=xn();for(let t=0;t<dn;t++){let e=1e9;for(let i=-420;i<=420;i+=12)e=Math.min(e,Ms[Math.min(dn-1,Math.max(0,t+i))]);n[t]=e-22}return Cl(n,60)})(),Ws=Je.filter(n=>n.k==="cave").map(n=>({a:n.a,b:n.b,hall:!!n.o.hall})),Ja=[...Ws.map(n=>[n.a-14,n.b+8]),...Je.filter((n,t)=>n.k==="bridge"&&Je.slice(0,t).filter(e=>e.k==="bridge").length===1).map(n=>[n.a-20,n.b+10]),...Je.filter(n=>n.k==="cable").map(n=>[n.a-14,n.b+4])].sort((n,t)=>n[0]-t[0]),Zn=[];for(let n=0;n<Je.length;n++){let t=Je[n],e=t.a+4;if(t.k==="spiral"?Zn.push({s:e,k:t.o.ice?"helix":"climb"}):t.k==="peak"?Zn.push({s:e+(t.o.end?20:30),k:"peak"}):t.k!=="ridge"&&Zn.push({s:e,k:t.k}),t.o.b&&!["peak","cave","lake","bridge"].includes(t.k))for(let[i,s]of t.o.b)Math.abs(s)>=46&&Zn.push({s:t.a+i+4,k:s>0?"right":"left"})}for(let n of El)Zn.push({s:n+4,k:"save"});for(let n of Ja)!Ws.some(t=>Math.abs(t.a-14-n[0])<1)&&!Je.some(t=>t.k==="cable"&&t.a-14===n[0])&&Zn.push({s:n[0],k:"nofly"});Zn.push({s:ke+4,k:"end"});Zn.sort((n,t)=>n.s-t.s);var Wa=Je.find(n=>n.k==="cable")||null,nt={cable:n=>Wa&&n>Wa.a+3&&n<Wa.b-3?1:0,X:n=>Zf(xs,Cm,n),Z:n=>Zf(_s,Rm,n),th:n=>hn(si,n),ths:n=>hn(w2,n),yaw:n=>Math.PI-hn(si,n),k:n=>hn(Za,n),Y:n=>Zf(Ms,Mr,n),dY:n=>hn(Mr,n),lake:n=>hn(al,n),slide:n=>hn(ol,n),ice:n=>Math.max(hn(al,n),hn(ol,n)),deck:n=>hn(b2,n),lakeW:n=>hn(fd,n),cave:n=>hn(dd,n),bridge:n=>hn(pd,n),room:n=>hn(Em,n),mtn:n=>hn(xr,n),sL:n=>hn(gl,n),sR:n=>hn(xl,n),sF:n=>hn(_r,n),seg:n=>cs[Math.min(dn-1,Math.max(0,Math.round(n+Cn)))],zone:n=>{let t=cs[Math.min(dn-1,Math.max(0,Math.round(n+Cn)))];return t.k==="spiral"?t.o.ice?"slide":"climb":t.k==="peak"?"ridge":t.k},nofly:n=>{for(let t of Ja)if(n>=t[0]&&n<t[1])return 1;return 0},bump:(n,t)=>y2*(.055*Math.sin(n*.61+t*.8)*Math.sin(t*1.1+n*.17)+.03*Math.sin(n*1.7+t*1.3))*(1-Math.max(hn(al,n),hn(ol,n))),near(n,t,e){let i=e;for(let r=0;r<4;r++){let a=hn(si,i),l=n-nt.X(i),o=t-nt.Z(i);i+=l*Math.sin(a)-o*Math.cos(a)}let s=hn(si,i);return[i,(n-nt.X(i))*Math.cos(s)+(t-nt.Z(i))*Math.sin(s)]}},$0=`
precision highp float;precision highp int;precision highp sampler2DShadow;
uniform vec3 uSun,uSunC,uCam,uUp,uSH[9];uniform float uTime,uLb,uMS;uniform vec4 uGpl;uniform sampler2D uSky,uNoise;
uniform highp sampler2DShadow uSh0,uSh1,uSh2;uniform mat4 uShM0,uShM1,uShM2;uniform float uCloudY,uShOn;uniform int uTaps;uniform vec4 uCA,uCB,uCT;uniform vec4 uPipP,uFire;
#define sat(x) clamp(x,0.,1.)
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 skyTex(vec3 d){float el=asin(clamp(d.y,-1.,1.));float a=atan(d.x,-d.z)-atan(uSun.x,-uSun.z);return texture(uSky,vec2(.5+a/6.2831853,clamp((1.5707963-el)/1.6567,.005,.985))).rgb;}
vec3 irr(vec3 n){vec3 c=uSH[0]*.282095+uSH[1]*.488603*n.y+uSH[2]*.488603*n.z+uSH[3]*.488603*n.x+uSH[4]*1.092548*n.x*n.y+uSH[5]*1.092548*n.y*n.z+uSH[6]*.315392*(3.*n.z*n.z-1.)+uSH[7]*1.092548*n.x*n.z+uSH[8]*.546274*(n.x*n.x-n.y*n.y);return max(c,0.);}
// mirror world: real sky above, bright snow below
vec3 envSpec(vec3 r,float ro){vec3 s=skyTex(normalize(vec3(r.x,abs(r.y)*.9+.06+ro*.1,r.z)));vec3 g=irr(vec3(0,1,0))*.30+uSunC*.075;return mix(g,s,smoothstep(-.12-ro*.3,.06+ro*.3,r.y));}
vec3 airCol(vec3 v){float c=max(dot(v,uSun),0.);vec3 h=skyTex(normalize(vec3(v.x,max(v.y,.0)+.045,v.z)));return min(h,vec3(2.6))*mix(vec3(.72,.86,1.10),vec3(1.),pow(c,2.));}
float caveF(vec3 p){if(uCA.w<.5)return 0.;vec3 a=p-uCA.xyz,b=p-uCB.xyz;vec2 q=uCB.xz-uCA.xz;float h=clamp(dot(a.xz,q)/dot(q,q),0.,1.);float d=length(a.xz-q*h);return smoothstep(-3.,16.,dot(a.xz,uCT.xy))*smoothstep(-3.,16.,-dot(b.xz,uCT.zw))*smoothstep(40.,32.,d)*step(abs(p.y-mix(uCA.y,uCB.y,h)),22.);}
// crystals stand every 11 m along a cave, left and right in turn; their light falls on walls and floor
vec3 cvGlow(float s,float x,float h){vec3 c=vec3(0.);float k0=floor(s/11.);for(int i=-1;i<2;i++){float k=k0+float(i),ds=s-(k+.5)*11.,sd=mod(k,2.)*2.-1.;float dx=x-sd*6.6;c+=(mod(k,3.)<.5?vec3(.10,.62,1.25):vec3(.42,.10,1.35))*exp(-ds*ds*.075-dx*dx*.040-h*h*.045);}return c;}
vec3 air(vec3 col,vec3 p){
#ifndef NOCAVE
  float cv=caveF(p);
#ifdef CAVED
  if(cv>.001)col*=mix(vec3(1.),vec3(.115,.135,.185),cv);
#else
  if(cv>.001)col*=mix(vec3(1.),vec3(.62,.66,.98),cv);
#endif
#else
  float cv=0.;
#endif
  vec3 d=p-uCam;float l=length(d);vec3 v=d/max(l,1e-3);
  float hf=exp(-max((p.y+uCam.y)*.5-uCloudY,0.)*.0062);
  vec3 ex=exp(-l*vec3(.000082,.000112,.000155)*(.42+1.35*hf));vec3 ac=airCol(v);float cc=caveF(uCam);ex=mix(ex,vec3(1.),cv*cc);col=col*ex+ac*(1.-ex);
  if(p.y>uCloudY+58.)return col;
  float cf=smoothstep(uCloudY+24.,uCloudY-30.,p.y+(texture(uNoise,p.xz*.0021).r-.5)*44.+(texture(uNoise,p.xz*.009+p.y*.004).r-.5)*22.)*smoothstep(20.,160.,l);
  cf*=1.-cv;return mix(col,mix(irr(vec3(0,1,0))*.235+uSunC*.115,ac,1.-exp(-l*.00013)),cf);}
vec3 gP=vec3(0.);vec3 nLight(vec3 p,vec3 n){return vec3(0.);}
#ifndef VS
float shTap(highp sampler2DShadow s,vec3 c){return texture(s,c);}
float sunFast(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 c=(uShM0*vec4(p+n*.05,1.)).xyz*.5+.5;float r=ign(gl_FragCoord.xy+fract(uTime)*17.)*6.2831853,s=0.;for(int i=0;i<3;i++){float t=r+float(i)*2.0944;s+=shTap(uSh0,vec3(c.xy+vec2(cos(t),sin(t))*.0016,c.z-.00011));}return s/3.;}
// the fixed shadow of the whole world: drawn once, so far mountains never change their light
float shWorld(vec3 p,vec3 n){vec3 c=(uShM2*vec4(p+n*1.5+uSun*1.6,1.)).xyz*.5+.5;if(any(greaterThan(abs(c-.5),vec3(.499))))return 1.;vec2 px=.75/vec2(textureSize(uSh2,0));/* even steps, no dots: the edge is soft by itself */float s=shTap(uSh2,vec3(c.xy,c.z))*2.;s+=shTap(uSh2,vec3(c.xy+px,c.z))+shTap(uSh2,vec3(c.xy-px,c.z))+shTap(uSh2,vec3(c.xy+vec2(px.x,-px.y),c.z))+shTap(uSh2,vec3(c.xy+vec2(-px.x,px.y),c.z));return s/6.;}
float sunVis(vec3 p,vec3 n,float rad){
  if(uShOn<.5)return 1.;float nl=dot(n,uSun);vec3 q=p+n*(.018+.05*(1.-sat(nl)));
  vec4 a=uShM0*vec4(q,1.);vec3 c=a.xyz*.5+.5;float r=ign(gl_FragCoord.xy+fract(uTime)*17.)*6.2831853;mat2 R=mat2(cos(r),sin(r),-sin(r),cos(r));
  vec4 b=uShM1*vec4(p+n*.25,1.);vec3 e=b.xyz*.5+.5;float far=0.;vec2 eq=abs(e.xy-.5);float wk=e.z<1.?smoothstep(.34,.485,max(eq.x,eq.y)):1.;
  if(wk<1.){int m=uTaps>8?6:3;if(dot(p-uCam,p-uCam)>4900.)m=2;for(int i=0;i<6;i++){if(i>=m)break;float k=sqrt((float(i)+.5)/float(m)),t=float(i)*2.39996;vec2 o=vec2(cos(t),sin(t))*k;far+=shTap(uSh1,vec3(e.xy+(m>3?R*o*.0022:o*.0008),e.z-.00045));}far/=float(m);}
  if(wk>0.)far=mix(far,shWorld(p,n),wk);
  float ed=max(abs(c.x-.5),abs(c.y-.5));if(ed>.5||c.z>1.)return far;float s=0.;
  for(int i=0;i<9;i++){if(i>=uTaps)break;float k=sqrt((float(i)+.5)/float(uTaps)),t=float(i)*2.39996;s+=shTap(uSh0,vec3(c.xy+R*vec2(cos(t),sin(t))*k*rad,c.z-.00011));}
  return mix(s/float(uTaps),far,smoothstep(.40,.5,ed));}
#endif
float ggx(float nh,float ro){float a=ro*ro;a*=a;float d=nh*nh*(a-1.)+1.;return a/(3.14159*d*d);}
vec3 lit(vec3 alb,vec3 n,vec3 v,float ro,float f0,float sv,float ao){float nl=max(dot(n,uSun),0.);vec3 h=normalize(uSun+v);float nh=max(dot(n,h),0.),nv=max(dot(n,v),.02),vh=max(dot(v,h),0.);
  float f=f0+(1.-f0)*pow(1.-vh,5.);float k=(ro+1.);k=k*k/8.;float g=1./((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.);float sp=ggx(nh,max(ro,.05))*f*g;
  float fa=f0+(max(1.-ro,f0)-f0)*pow(1.-nv,5.);vec3 r=reflect(-v,n);
  return uSunC*sv*nl*(alb/3.14159*(1.-f)+min(sp,40.))+irr(n)*alb/3.14159*ao+envSpec(r,ro)*fa*mix(1.,.35,ro)*ao;}
`,j0=`
float bump(float s,float x){return .055*sin(s*.61+x*.8)*sin(x*1.1+s*.17)+.03*sin(s*1.7+x*1.3);}
`,qs=new B(-.7469,.3584,-.5601).normalize(),ie={uUp:{value:new B},uSun:{value:qs},uCA:{value:new Re},uCB:{value:new Re},uCT:{value:new Re},uTaps:{value:9},uFire:{value:new Re(0,0,0,0)},uSunC:{value:new B(1,.8,.585).multiplyScalar(7.2)},uCam:{value:new B},uSH:{value:[...Array(9)].map(()=>new B)},uTime:{value:0},uSky:{value:null},uNoise:{value:null},uSh0:{value:null},uSh1:{value:null},uSh2:{value:null},uShM2:{value:new Jt},uShM0:{value:new Jt},uShM1:{value:new Jt},uCloudY:{value:-64},uShOn:{value:1},uLb:{value:0},uMS:{value:0},uGpl:{value:new Re(0,1,0,1e4)},uPipP:{value:new Re}},S2=Math.atan2(qs.x,-qs.z).toFixed(7),K0=n=>n.replaceAll("irr(vec3(0,1,0))","uUp").replaceAll("atan(uSun.x,-uSun.z)","("+S2+")"),le=n=>{let t=new Gn({glslVersion:Fs,vertexShader:K0(`#define VS
`+$0+(n.track?j0:"")+n.v),fragmentShader:K0($0+(n.track?j0:"")+`layout(location=0) out highp vec4 oC;
`+n.f),uniforms:Object.assign({},ie,n.u||{}),side:n.side??es,transparent:!!n.tr,depthWrite:n.dw??!0,depthTest:n.dt??!0,blending:n.bl??cr,defines:n.def||{}});return n.a2c&&(t.alphaToCoverage=!0),t};ie.uFwd=new B(0,0,-1);Object.defineProperty(ie,"uFwd",{enumerable:!1});function T2(n){let t=new Uint16Array(n),e=256,i=96,s=new Float32Array(e*i*3);for(let v=0;v<t.length;v++)s[v]=Ca.fromHalfFloat(t[v]);for(let v=0;v<i;v++)for(let y=0;y<e;y++){let b=(v*e+y)*3,w=Math.pow(1-v/i,.8),S=(s[b]+s[b+1]+s[b+2])/3;s[b]=(S+(s[b]-S)*(1+1.25*w))*(1-.34*w),s[b+1]=(S+(s[b+1]-S)*(1+1*w))*(1-.12*w),s[b+2]=S+(s[b+2]-S)*(1+1.15*w);for(let M=0;M<3;M++)s[b+M]=Math.max(s[b+M],.004);{let M=1-Math.min(1,Math.abs((1-v/i)*95-5)/16),x=Math.max(0,M)*Math.min(1,Math.abs(y/e-.5)*3.2),T=[.5,.6,.78],R=Math.max((s[b]+s[b+1]+s[b+2])/3,.5);for(let E=0;E<3;E++)s[b+E]=s[b+E]*(1-x*.85)+T[E]*R*1.55*x*.85}}let r=new Float32Array(e*i*4);for(let v=0;v<e*i;v++)r[v*4]=s[v*3],r[v*4+1]=s[v*3+1],r[v*4+2]=s[v*3+2],r[v*4+3]=1;let a=new Uint16Array(r.length);for(let v=0;v<a.length;v++)a[v]=Ca.toHalfFloat(r[v]);let l=new ir(a,e,i,ti,Wn);l.wrapS=nr,l.minFilter=l.magFilter=rn,l.needsUpdate=!0,ie.uSky.value=l;let o=ie.uSH.value,h=Math.atan2(qs.x,-qs.z),u=v=>[.282095,.488603*v.y,.488603*v.z,.488603*v.x,1.092548*v.x*v.y,1.092548*v.y*v.z,.315392*(3*v.z*v.z-1),1.092548*v.x*v.z,.546274*(v.x*v.x-v.y*v.y)],f=new B,d=new B,m=(v,y)=>{let b=u(f);for(let w=0;w<9;w++)o[w].addScaledVector(v,b[w]*y)},p=new B;for(let v=0;v<90;v+=2)for(let y=0;y<e;y+=4){let b=Math.PI/2-(v+1)/i*1.6567,w=(y+.5)/e*Math.PI*2-Math.PI+h;if(b<0)continue;f.set(Math.sin(w)*Math.cos(b),Math.sin(b),-Math.cos(w)*Math.cos(b));let S=(v*e+y)*3;d.set(s[S],s[S+1],s[S+2]);let M=2/i*1.6567*(4/e*Math.PI*2)*Math.cos(b);m(d,M),p.addScaledVector(d,M*f.y)}let _=p.clone().addScaledVector(ie.uSunC.value,qs.y).multiplyScalar(.8/Math.PI*.62);for(let v=0;v<24;v++)for(let y=0;y<48;y++){let b=-(v+.5)/24*Math.PI/2,w=y/48*Math.PI*2;f.set(Math.sin(w)*Math.cos(b),Math.sin(b),Math.cos(w)*Math.cos(b)),m(_,Math.PI/48*(Math.PI*2/48)*Math.cos(b))}let g=[Math.PI,2.094395,2.094395,2.094395,.785398,.785398,.785398,.785398,.785398];for(let v=0;v<9;v++)o[v].multiplyScalar(g[v]);{let v=o[0].clone().multiplyScalar(.282095).addScaledVector(o[1],.488603).addScaledVector(o[6],-.315392).addScaledVector(o[8],-.546274);ie.uUp.value.set(Math.max(0,v.x),Math.max(0,v.y),Math.max(0,v.z))}}function A2(){let n=le({side:Ln,dw:!1,v:"out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",f:`in vec3 vD;
float N(vec2 p){return texture(uNoise,p).r;}
void main(){vec3 d=normalize(vD);vec3 c=skyTex(d);float s=max(dot(d,uSun),0.);
 if(d.y>-.02){vec2 p=d.xz/(d.y+.16);p=mat2(.82,.57,-.57,.82)*p;vec2 w=vec2(N(p*.021+uTime*.00022),N(p*.021+.37))-.5;
  vec2 q=p*vec2(.028,.105)+w*.16+vec2(uTime*.00030,0.);float a=N(q)*.62+N(q*2.7+.3)*.26+texture(uNoise,q*7.1).b*.16;float m=N(p*.013+.61);
  float ci=smoothstep(.40,.92,a+(m-.5)*.8);vec2 q2=p*vec2(.06,.02)+w*.3+.2;ci+=.42*smoothstep(.55,1.,N(q2)*.7+texture(uNoise,q2*5.).b*.4+(m-.5)*.4);
  ci*=smoothstep(-.02,.14,d.y);vec3 cc=skyTex(normalize(d+vec3(0,.12,0)))*.9+uSunC*(.085+.34*pow(s,10.)+.09*pow(s,3.));c=mix(c,cc,sat(ci)*.80);}
 float disc=smoothstep(.99985,.99996,s);c+=uSunC*(disc*26.+pow(s,900.)*2.6+pow(s,90.)*.16);
 c=mix(c,irr(vec3(0,1,0))*.30+uSunC*.12+airCol(d)*.15,smoothstep(.0,-.05,d.y));oC=vec4(c,1.);}`}),t=new Ie(new Ls(10,48,32),n);return t.frustumCulled=!1,t.renderOrder=3,t}function E2(n){let t=[],e=[];for(let a=0;a<=84;a++){let l=a?9*Math.pow(1.0905,a)+a*5:0;for(let o=0;o<=144;o++){let h=o/144*Math.PI*2+(a&1?Math.PI/144:0);t.push(Math.cos(h)*l,0,Math.sin(h)*l)}}for(let a=0;a<84;a++)for(let l=0;l<144;l++){let o=a*145+l,h=o+1,u=o+144+1,f=u+1;a&1?e.push(o,f,u,o,h,f):e.push(o,h,u,h,f,u)}let i=new pe;i.setAttribute("position",new Vt(t,3)),i.setIndex(e);let s=le({side:ye,def:{NOCAVE:1},u:{uCl:{value:n.ck}},v:"uniform sampler2D uCl;out vec3 vW;out float vH;void main(){vec3 w=position;w.xz+=uCam.xz;float r=length(position.xz);float e=1.-smoothstep(5200.,11000.,r);float h=textureLod(uCl,w.xz/3000.,clamp(log2(r*.018),0.,6.)).b;vH=h;w.y=uCloudY-62.+h*78.*e+30.*(1.-e)-r*r*.0000009;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",f:`uniform sampler2D uCl;in vec3 vW;in float vH;void main(){vec3 d=vW-uCam;float l=length(d);vec3 v=d/l;vec2 u=vW.xz/3000.;vec3 t=texture(uCl,u).rgb;vec3 b=texture(uCl,u*.37+.31).rgb;float fa=smoothstep(1400.,5200.,l);float L=mix(t.r*t.r,mix(t.r*t.r,b.r*b.r,.6),fa)*1.25,ao=mix(t.g,.9,fa*.5);
 float mu=max(dot(v,uSun),0.);float si=1.+1.1*pow(mu,5.)*(1.-ao*.4);float sh=clamp((L-.42)*1.9,0.,1.15);vec3 c=uSunC*vec3(.96,1.06,1.30)*(.022+.118*sh)*si+irr(vec3(0,1,0))*vec3(.235,.275,.335)*ao*ao*(.70+.45*vH);
 vec3 ex=exp(-l*vec3(.000105,.000135,.000175));c=mix(airCol(v),c,ex);float hz=smoothstep(4200.,10500.,l);c=mix(c,min(skyTex(normalize(vec3(v.x,max(v.y,.004),v.z))),vec3(2.6)),hz);oC=vec4(c,1.);}`}),r=new Ie(i,s);return r.frustumCulled=!1,r.renderOrder=1,r}var jr=`uniform sampler2D uRd,uRn;
vec3 triW(vec3 n){vec3 w=pow(abs(n),vec3(5.));return w/(w.x+w.y+w.z);}
vec3 triD(vec3 p,vec3 w,float k){return texture(uRd,p.zy*k).rgb*w.x+texture(uRd,p.xz*k).rgb*w.y+texture(uRd,p.xy*k).rgb*w.z;}
vec3 triN(vec3 p,vec3 n,vec3 w,float k,float a){vec3 x=texture(uRn,p.zy*k).xyz*2.-1.,y=texture(uRn,p.xz*k).xyz*2.-1.,z=texture(uRn,p.xy*k).xyz*2.-1.;return normalize(n+a*(vec3(0.,x.y,x.x)*w.x+vec3(y.x,0.,y.y)*w.y+vec3(z.x,z.y,0.)*w.z));}
`;function C2(n){let t=[];for(let l=0;l<3;l++){let o=new Uint16Array(n["mh"+l]),h=new pe,u=new Float32Array(37249*3),f=[];for(let d=0;d<193;d++)for(let m=0;m<193;m++){let p=(d*193+m)*3;u[p]=m/192,u[p+1]=o[d*193+m]/65535,u[p+2]=d/192}for(let d=0;d<192;d+=2)for(let m=0;m<192;m+=2){let p=d*193+m,_=p+2,g=p+386,v=g+2;u[p*3+1]<.03&&u[v*3+1]<.03&&u[_*3+1]<.03&&u[g*3+1]<.03||(m+d&2?f.push(p,g,_,_,g,v):f.push(p,g,v,p,v,_))}h.setAttribute("position",new de(u,3)),h.setIndex(f),t.push(h)}let e=new Pn,i=l=>le({def:{NOCAVE:1},u:{uM:{value:n["mt"+l]},uO:{value:n["mo"+l]},uRd:{value:n.rk_d},uRn:{value:n.rk_n},uS:{value:new B}},v:"uniform vec3 uS;out vec3 vW;out vec2 vU;void main(){vU=position.xz;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",f:`uniform sampler2D uM,uO;uniform vec3 uS;${jr}in vec3 vW;in vec2 vU;
void main(){vec4 m=texture(uM,vU);float ao=texture(uO,vU).r;vec2 g=(m.xy*2.-1.);float ny=sqrt(max(1.-dot(g,g),.004));vec3 n=normalize(vec3(g.x,ny*uS.z,g.y));float sv=m.z;
 float l=length(vW-uCam);float fz=smoothstep(3400.,900.,l);vec3 w=triW(n);vec3 q=vW-uS*vec3(1,0,0);float f1=smoothstep(5200.,900.,l),f2=smoothstep(900.,160.,l);
 vec3 dn=triN(vW,n,w,.0135,.85*f1*(.35+.65*fz));if(f2>0.)dn=triN(vW,dn,w,.052,.8*f2);
 float nz=texture(uNoise,vW.xz*.004).b-.5+(texture(uNoise,vW.xz*.017+vW.y*.01).b-.5)*.8;
 float snow=smoothstep(.36,.54,n.y+nz*.30+(dn.y-n.y)*(.30+.7*fz)+(1.-ao)*.30);
 vec3 r=triD(vW,w,.0135)*.62;if(f2>0.)r*=mix(vec3(1.),triD(vW,w,.052)*2.1,f2*.8);r=mix(vec3(.105),r,.35+.65*fz);r=mix(r,vec3(dot(r,vec3(.33))),.25)*vec3(.84,.93,1.08);
 vec3 al=mix(r*.95,vec3(.90,.93,.97),snow);vec3 nn=normalize(mix(dn,normalize(mix(n,dn,.32)),snow));
 float nl=max(dot(nn,uSun),0.);nl=mix(nl,sat(nl*.88+.10),snow);float sun=smoothstep(.0,1.,sv);
 vec3 c=uSunC*sun*nl*al/3.14159+irr(nn)*al/3.14159*mix(.45,1.,ao);oC=vec4(air(c,vW),1.);}`}),s=[i(0),i(1),i(2)],r=[[1,8,3e3,3e3,800],[0,38,2500,2300,620],[2,62,3900,3600,1050],[1,92,2700,2600,700],[0,122,3500,3300,930],[2,150,2600,2600,720],[1,176,3900,3700,1080],[2,205,2700,2700,760],[0,232,3300,3e3,880],[1,258,2500,2400,640],[2,284,3700,3500,1040],[0,312,2700,2600,740],[1,338,4300,4e3,1180],[2,22,5200,4200,1250],[0,108,5200,4200,1260],[1,215,5300,4300,1280],[2,300,5400,4400,1300],[1,136,3300,2900,860]],a=[860,-420];for(let[l,o,h,u,f]of r){let d=new Ie(t[l],s[l].clone());d.material.uniforms=Object.assign({},s[l].uniforms,{uS:{value:new B(u,f,u/3e3*700/f)}}),d.scale.set(u,f,u);let m=a[0]+Math.sin(o*Math.PI/180)*h,p=a[1]-Math.cos(o*Math.PI/180)*h;d.userData={x:m,z:p,w:u,h:f},d.renderOrder=.9,e.add(d)}return e.userData.up=()=>{for(let l of e.children){let o=l.userData;l.position.set(o.x-o.w/2,ie.uCloudY.value-120,o.z-o.w/2)}},e}var Pm=0,Bh=null,xe,ks,pr,md,vi,tl,zs,Fa,Gh=0,ps={},Jf={},ls=!0,eu={},Vs=null,Q0=0,tm=null,Kr={m0:0,m1:0,m2:0};try{ls=localStorage.getItem("md_sound")!=="0"}catch{}var R2=n=>{let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e.buffer},em=null,P2=n=>new Promise((t,e)=>{let i=(xe||(em=em||new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,64,44100))).decodeAudioData(n,t,e);i&&i.catch&&i.catch(()=>{})}),I2=()=>new Promise(n=>setTimeout(n,12));async function nm(n){for(let t of Object.keys(n)){if(Pm)return;try{ps[t]=await P2(R2(n[t]))}catch{}Im(),await I2()}}var L2=n=>n==="m0"||n==="m1"||n==="m2";function Im(){if(!xe)return;let n=Object.assign({},window.SNL,null,window.SNN);for(let t in n)if(!L2(t)&&ps[t]&&!eu[t]){let e=xe.createGain(),i=xe.createBufferSource(),s=xe.createBiquadFilter();s.type="lowpass",s.frequency.value=6e3,i.buffer=ps[t],i.loop=!0,i.loopStart=.1,i.loopEnd=.1+n[t],e.gain.value=0,i.connect(s),s.connect(e),e.connect(ks),i.start(0,.1+Math.random()*n[t]*.5),eu[t]={g:e,s:i,f:s}}!Vs&&ps.m0&&ps.m1&&ps.m2&&Lm()}function Lm(){if(Vs)for(let s in Vs.g)try{Vs.s[s].stop(xe.currentTime+.05)}catch{}let n=xe.currentTime+.06,t=window.SNN.m0,e={},i={};for(let s of["m0","m1","m2"])e[s]=xe.createBufferSource(),i[s]=xe.createGain(),i[s].gain.value=0,e[s].buffer=ps[s],e[s].loop=!0,e[s].loopStart=.1,e[s].loopEnd=.1+t,e[s].connect(i[s]),i[s].connect(md),e[s].start(n,.1);Vs={s:e,g:i,t0:n,len:t},Kr.m0=Kr.m1=Kr.m2=-1}function D2(){let n=xe.sampleRate,t=Math.floor(n*2.4),e=xe.createBuffer(2,t,n);for(let i=0;i<2;i++){let s=e.getChannelData(i),r=0;for(let a=0;a<t;a++){let l=a/n,o=.55*Math.exp(-l*1.3)+.06;r+=(Math.random()*2-1-r)*o,s[a]=l<.02?0:r*Math.exp(-l*2.6)}}return e}var It={get on(){return ls},prep(){return tm||(tm=(async()=>{window.SND&&await nm(window.SND);let n="SNM";window[n]||await new Promise(t=>{window.SNMOK=t;let e=document.createElement("script");e.src="m.js",e.onerror=t,document.head.appendChild(e)}),window[n]&&await nm(window[n]),Q0=1})())},async start(){if(xe){xe.state==="suspended"&&xe.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{xe=new n({sampleRate:44100})}catch{try{xe=new n}catch{return}}pr=xe.createGain(),pr.gain.value=ls?1:0,pr.connect(xe.destination),ks=xe.createGain(),ks.gain.value=.36*Ya.g("e");let t=xe.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.attack.value=.004,t.release.value=.18,ks.connect(t),t.connect(pr),md=xe.createGain(),vi=xe.createBiquadFilter(),vi.type="lowpass",vi.frequency.value=16e3,vi.Q.value=.3,tl=xe.createGain(),tl.gain.value=.58*Ya.g("m"),md.connect(vi),vi.connect(tl),tl.connect(pr),zs=xe.createConvolver(),zs.buffer=D2(),Fa=xe.createGain(),Fa.gain.value=0,zs.connect(Fa),Fa.connect(pr),xe.resume(),Im(),It.prep()},play(n,t=1,e=1,i=0,s=.03,r=0){if(!xe||!ls||!ps[n]||xe.state!=="running")return;let a=xe.currentTime;if(Jf[n]&&a-Jf[n]<s)return;Jf[n]=a;let l=xe.createBufferSource(),o=xe.createGain();if(l.buffer=ps[n],l.playbackRate.value=e,o.gain.value=t,l.connect(o),i&&xe.createStereoPanner){let h=xe.createStereoPanner();h.pan.value=i,o.connect(h),h.connect(ks)}else o.connect(ks);l.start(a+r),n==="home"&&(Bh=o)},loop(n,t,e=1,i=6e3,s=.12){let r=eu[n];if(!r)return;let a=xe.currentTime;r.g.gain.setTargetAtTime(t,a,s),r.s.playbackRate.setTargetAtTime(e,a,s),r.f.frequency.setTargetAtTime(i,a,s)},music(n,t,e,i,s,r=.35){if(!xe||!Vs)return;let a=xe.currentTime,l={m0:n,m1:t,m2:e};for(let h in l)(Math.abs(l[h]-Kr[h])>.015||l[h]===0&&Kr[h]!==0)&&(Kr[h]=l[h],Vs.g[h].gain.setTargetAtTime(l[h],a,r));Math.abs(i-(vi.v0||0))>40&&(vi.v0=i,vi.frequency.setTargetAtTime(i,a,.25));let o=s>.02?1:0;o!==Gh&&(Gh=o,o?(clearTimeout(zs.off),ks.connect(zs),vi.connect(zs)):(Fa.gain.setTargetAtTime(0,a,.5),zs.off=setTimeout(()=>{if(!Gh)try{ks.disconnect(zs),vi.disconnect(zs)}catch{}},2600))),o&&Fa.gain.setTargetAtTime(.55*s,a,.2)},again(){xe&&Vs&&Lm()},stop(){Pm=1;try{xe&&xe.close()}catch{}xe=null},cut(){Bh&&xe&&(Bh.gain.setTargetAtTime(0,xe.currentTime,.25),Bh=null)},note(n){return[1,1.122,1.26,1.498,1.682,2,2.245,2.52,2.997,2.997][Math.min(9,n)]},get info(){return{state:xe&&xe.state,ready:Q0,n:Object.keys(ps).length,loops:Object.keys(eu),music:!!Vs,L0:{...Kr},f:vi&&vi.v0,cave:Gh}},toggle(){ls=!ls;try{localStorage.setItem("md_sound",ls?"1":"0")}catch{}return xe&&pr.gain.setTargetAtTime(ls?1:0,xe.currentTime,.05),ls},hush(n){xe&&pr.gain.setTargetAtTime(n||!ls?0:1,xe.currentTime,.08)}},Hs=6,Dm=(n,t)=>({uA:{value:n.sn_n},uB:{value:n.sw_n},uGr:{value:n.sg_n},uRd:{value:n.rk_d},uRn:{value:n.rk_n},uTr:t.uTr,uTrO:t.uTrO}),N2=(n,t)=>({uA:{value:n.sn_n},uB:{value:n.sw_n},uGr:{value:n.sg_n},uTr:t.uTr,uTrO:t.uTrO}),yl=`uniform sampler2D uA,uB,uGr,uTr;uniform vec4 uTrO;
vec3 nmap(sampler2D t,vec2 u){return texture(t,u).xyz*2.-1.;}
float glint(vec3 p,vec3 n,vec3 v,float l){vec3 h=normalize(uSun+v);float o=0.;for(int k=0;k<2;k++){float sc=k==0?120.:38.;float w=k==0?smoothstep(6.,1.5,l)*.8:smoothstep(30.,5.,l)*.55;if(w<=0.)continue;vec2 q=mat2(.8,.6,-.6,.8)*p.xz*sc;vec2 c=floor(q),f=fract(q)-.5;c=mod(c,4096.);float r=hash(c*.0173+.31),r2=hash(c*.0291+.77),r3=hash(c*.0117+.13);vec3 m=normalize(n+vec3(r-.5,0.,r2-.5)*1.5);float s=pow(max(dot(m,h),0.),260.);float d=smoothstep(.42,.08,length(f-vec2(r2-.5,r3-.5)*.4));o+=s*d*w*step(.80,r3);}return o;}
vec3 snow(vec3 p,vec3 n,vec3 v,float sv,float ao,float gr,float tn){float l=length(p-uCam);float f=smoothstep(130.,18.,l),f0=smoothstep(420.,80.,l);
 vec3 m=vec3(0.);if(f0>0.)m.xz+=nmap(uB,p.xz*vec2(.052,.052)+.3).xy*vec2(1,-1)*.62*f0*tn;if(f>0.)m.xz+=nmap(uA,p.xz*.115).xy*vec2(1,-1)*.32*f*tn;/* real grain: two layers of fine snow, with their height, so the small pits are darker */float fd=smoothstep(48.,6.,l),ht=.5;if(fd>0.){vec3 g1=texture(uGr,p.xz*1.05).xyz,g2=texture(uGr,mat2(.6,.8,-.8,.6)*p.xz*.29+.37).xyz;m.xz+=((g1.xy*2.-1.)*.62*smoothstep(26.,4.,l)+(mat2(.6,-.8,.8,.6)*(g2.xy*2.-1.))*.62*fd)*vec2(1,-1)*tn;ht=mix(.5,g1.b*.45+g2.b*.55,fd);}vec3 nn=normalize(n+m);
 float nl=dot(nn,uSun);float d=sat(nl*.93+.07);vec3 alb=vec3(.93,.945,.96)*gr*mix(vec3(1.),vec3(.70,.78,.88),smoothstep(.46,.14,ht));ao*=mix(1.,.80+.40*ht,.8);
 vec3 sss=uSunC*vec3(.62,.80,1.)*.020*sat(.5+.5*dot(n,uSun))*(.25+.75*sv);
 vec3 col=uSunC*sv*d*alb/3.14159+irr(nn)*alb/3.14159*ao+sss*ao;
 vec3 h=normalize(uSun+v);float fr=pow(1.-max(dot(v,h),0.),5.);float nv=max(dot(nn,v),0.);col+=uSunC*sv*(.03+.5*fr)*ggx(max(dot(nn,h),0.),.62)*sat(nl*3.)*.35;
 if(l<160.)col+=envSpec(reflect(-v,nn),.7)*pow(1.-nv,4.)*.10*ao*smoothstep(160.,110.,l);if(l<30.)col+=uSunC*glint(p,n,v,l)*sv*4.5;return col;}

float crk(vec2 u,float w){float n=texture(uNoise,u).r;return smoothstep(w,0.,abs(n-.5));}
// lake ice: dark and clear, white cracks at two depths, a mirror at low angles; w = how bare the ice is
vec4 iceC(vec3 p,vec3 v,float sv,vec3 nb,float cl){vec2 q=p.xz;float l=length(p-uCam);float a=texture(uNoise,q*.017).b,b=texture(uNoise,q*.085+.3).b,g=texture(uNoise,q*.33).g;vec2 o=-v.xz/max(v.y,.22);
 float sn=texture(uNoise,q*vec2(.0105,.024)).r*.62+texture(uNoise,q*vec2(.045,.10)+.5).b*.38;sn=smoothstep(.50,.60,sn+(g-.5)*.16)*(1.-cl);
 vec3 up=irr(vec3(0,1,0));vec3 deep=mix(vec3(.012,.070,.105),vec3(.055,.235,.300),smoothstep(.30,.72,a*.55+texture(uNoise,(q+o*.5)*.05).b*.45));
 vec3 c=deep*(up*.30+uSunC*(.10+.22*sv));float w=.012+l*.00035;float k=crk(q*.031,w)*.9+crk(q*.074+.4,w*1.6)*.55+crk((q+o*.45)*.052+.7,w*2.)*.40+crk((q+o*.9)*.115+.2,w*3.)*.22;k*=smoothstep(.25,.6,b+.15);
 c+=min(k,1.)*vec3(.55,.80,.92)*(up*.13+uSunC*(.02+.045*sv));c+=smoothstep(.62,.80,texture(uNoise,(q+o*.3)*.42).g*b*1.7)*vec3(.4,.65,.75)*(up*.05+uSunC*sv*.02)*smoothstep(40.,6.,l);
 vec3 n=normalize(nb+vec3((b-.5)*.035+(g-.5)*.030,0.,(a-.5)*.035+(texture(uNoise,q*.33+.5).b-.5)*.030));float nv=max(dot(n,v),0.),fr=.030+.97*pow(1.-nv,5.);vec3 r=reflect(-v,n);r.y=abs(r.y)+.002;
 vec3 e=skyTex(normalize(r));float az=atan(r.x,-r.z);float si=.030+.105*texture(uNoise,vec2(az*.21,.23)).r+.05*texture(uNoise,vec2(az*.9,.61)).b;e=mix(mix(airCol(r)*.55,vec3(.20,.27,.38),.35),e,smoothstep(si-.012,si+.016,r.y));
 c=mix(c,e,fr*.90);vec3 h=normalize(uSun+v);c+=uSunC*sv*min(ggx(max(dot(n,h),0.),.085),60.)*(.02+.4*pow(1.-max(dot(v,h),0.),5.));return vec4(c,1.-sn);}
`,vd=jr+`in vec3 vW,vN;in vec4 vA;in vec2 vP;
vec3 iceWall(vec3 p,vec3 n,vec3 v,float sv,float ao,vec2 sp,float cave){vec3 w=triW(n);float z=texture(uNoise,p.zy*.07).b*w.x+texture(uNoise,p.xz*.07).b*w.y+texture(uNoise,p.xy*.07).b*w.z,z2=texture(uNoise,p.zy*.33).g*w.x+texture(uNoise,p.xz*.33).g*w.y+texture(uNoise,p.xy*.33).g*w.z;vec3 rn=triN(p,n,w,.10,1.15);rn=triN(p,rn,w,.42,.45);float nv=max(dot(rn,v),0.),fr=.03+.97*pow(1.-nv,5.);
 vec3 par=refract(-v,rn,.76);float d1=texture(uNoise,(p.zy+par.zy)*.19*vec2(1.,1.)+p.x*.05).b;vec3 ice=mix(vec3(.020,.13,.30),vec3(.20,.54,.80),sat(z*.75+d1*.55-.15));ice=mix(ice,vec3(.62,.84,.95),smoothstep(.56,.86,z2)*.35);float rk=smoothstep(.56,.66,z*.65+z2*.35+(1.-ao)*.16);
 vec3 am=irr(rn)*.55+irr(vec3(0,1,0))*.32;vec3 c=ice*(am*.55*ao+uSunC*sv*(.06+.09*sat(dot(rn,uSun))));float ck=smoothstep(.026,.0,abs(texture(uNoise,p.zy*.045+p.x*.03).r-.5))*(1.-rk);c+=ck*am*vec3(.35,.60,.80)*.55;vec3 ro=triD(p,w,.12)*vec3(.52,.60,.74);c=mix(c,ro*(am*.55*ao+uSunC*sv*sat(dot(rn,uSun))*.30),rk*.85);c+=envSpec(reflect(-v,rn),.2)*fr*.35*(1.-rk*.7)*ao;
 float sn=smoothstep(.55,.80,n.y+(z-.5)*.5);c=mix(c,vec3(.80,.88,.97)*(am*.62*ao+uSunC*sv*.24*sat(dot(n,uSun)+.1)),sn);
 if(cave>.02&&vP.x>-9000.){vec3 g=cvGlow(vP.x,sp.x,sp.y);c+=g*mix(ice*1.9+.10,ro*1.5,rk)*(.55+.45*nv)*ao*cave*15.;c+=ice*vec3(.10,.30,.55)*cave*1.6*ao;}return c;}
vec3 ground(){vec3 n=normalize(vN);vec3 v=normalize(uCam-vW);float l=length(uCam-vW);float sv=sunVis(vW,n,.0016);float ao=vA.x;vec3 c=vec3(0.);
 float nz=texture(uNoise,vW.xz*.021+vW.y*.02).b-.5+(texture(uNoise,vW.xz*.11+vW.y*.1).b-.5)*.6;float rk=smoothstep(.66,.54,n.y+nz*.30),cv=smoothstep(.05,.45,vA.z);
 if(vA.y>.01)rk*=1.-vA.y;
 // each kind of ground is only worked out where it shows
 if(rk<.985&&cv<.985){c=snow(vW,n,v,sv,ao,1.,1.);if(vA.y>.01){vec4 i=iceC(vW,v,sv,n,0.);c=mix(c,i.rgb,smoothstep(.35,.75,vA.y+(nz)*.30)*i.a);}}
 if(rk>.015&&cv<.985){vec3 w=triW(n);vec3 rn=triN(vW,n,w,.024,1.35);float big=rn.y-n.y;vec3 al=triD(vW,w,.021);float f=smoothstep(260.,110.,l);if(f>0.){rn=normalize(mix(rn,triN(vW,rn,w,.11,.95),f));al=mix(al*.80,triD(vW,w,.11)*mix(vec3(.75),al*2.1,.85),f);}else al*=.80;
  // a second, much larger, layer hides that the stone repeats. It is the same from near and far, so nothing changes while he comes closer
  float br=0.;{vec3 q=vec3(vW.x*.83+vW.z*.56,vW.y*.9+vW.x*.21,vW.z*.83-vW.x*.56);vec3 r2=triN(q+37.,n,w,.0067,1.9);rn=normalize(rn+(r2-n)*.55);big=big*.55+(r2.y-n.y)*.62;vec2 u=vec2(vW.x+vW.z*.6,vW.y*1.3+vW.z*.35-vW.x*.2);br=(texture(uNoise,u*.0043).r-.5)*.62+(texture(uNoise,u*.0137+.37).b-.5)*.44;al*=1.+br*.6;}
  al*=.62*vec3(.86,.94,1.05);al*=.72+.62*texture(uNoise,vW.xz*.0063+vW.y*.0021).b;float sl=smoothstep(.13,.27,big*1.55+nz*.20+br*.42+n.y*.42);float k=1.-sl*.92;vec3 r=lit(al,rn,v,.85,.04,sv,ao*mix(.55,1.,smoothstep(-.3,.3,big)));if(rk>=.985){float nl=dot(rn,uSun);vec3 s2=(uSunC*sv*sat(nl*.9+.1)+irr(rn)*ao)*vec3(.93,.945,.96)/3.14159;c=mix(s2,r,k);}else c=mix(c,r,rk*k);}
 if(cv>.01)c=mix(c,iceWall(vW,n,v,sv,ao,vec2(vP.y,vA.w),smoothstep(.56,.9,vA.z)),cv);return c;}`,U2=`uniform vec4 uHo[${Hs}];uniform float uHt[${Hs}];uniform float uLane;in vec3 vW;in vec2 vP;in vec4 vR;in vec3 vC;float dep(vec2 p){float e=smoothstep(5.,4.2,abs(p.x))*smoothstep(uTrO.x-29.,uTrO.x-26.,p.y)*smoothstep(uTrO.x+11.,uTrO.x+8.,p.y);return texture(uTr,vec2(p.x/10.+.5,p.y/40.)).r*e*(1.-vR.y);}
 float hh(vec2 p){return bump(p.y,p.x)*(1.-smoothstep(3.5,8.,abs(p.x)))*(1.-vR.y)-dep(p)*.34;}
 float hole(vec2 p,vec4 h){vec2 q=abs(p-h.yx)-h.zw+.55;float e=texture(uNoise,p*.23+h.x*.13).b-.5,f=texture(uNoise,p*.95+h.x*.07).g-.5;return length(max(q,0.))+min(max(q.x,q.y),0.)-.55+e*.85+f*.30;}
 void main(){float e=.035;float h=hh(vP);float hx=(hh(vP+vec2(e,0))-hh(vP-vec2(e,0)))/(2.*e),hs=(hh(vP+vec2(0,e))-hh(vP-vec2(0,e)))/(2.*e);
 vec2 Nn=vC.xy,Tt=vec2(vC.y,-vC.x);hs+=vR.x;vec3 n=normalize(vec3(-(Nn.x*hx+Tt.x*hs),1.,-(Nn.y*hx+Tt.y*hs)));vec3 v=normalize(uCam-vW);
 float D=dep(vP);{float k=smoothstep(.02,.25,abs(D))*smoothstep(14.,3.,length(vW-uCam));vec2 b=(texture(uNoise,vP*2.1).rb-.5)*1.1+(texture(uNoise,vP*6.3+.4).gb-.5)*.9;n=normalize(n+vec3(b.x,0.,b.y)*k*.62);}float ao=1.;
 // a groomed way: fine grooves along the run, loose snow blown over them here and there, and a small ridge of pressed snow between the lanes
 {float ax=abs(vP.x),D2=length(vW-uCam),gm=(1.-vR.y)*smoothstep(3.10,2.85,ax)*(1.-smoothstep(.01,.08,abs(D)));vec3 B0=vec3(Nn.x,0.,Nn.y);if(gm>.01){float bk=texture(uNoise,vP*vec2(.16,.055)).b*.55+texture(uNoise,vP*.83+.3).g*.30+texture(uNoise,vP*3.1).b*.15;float cw=smoothstep(.60,.47,bk)*gm,f=vP.x*17.+(texture(uNoise,vP*vec2(.25,.035)).b-.5)*1.4,fq=fwidth(f);float am=cw*smoothstep(.40,.10,fq);float s1,c1;s1=sin(f*6.28318);c1=cos(f*6.28318);n=normalize(n+B0*s1*.42*am);ao*=1.-.20*am*(.5-.5*c1);
   float tx=ax-(ax<1.75?.875:2.625),w=.062+.018*texture(uNoise,vP*.6).g,q=tx/w,hq=exp(-q*q)*(.45+.95*texture(uNoise,vP*vec2(1.3,.7)+.2).b)*(1.-smoothstep(.05,.16,fwidth(vP.x)));n=normalize(n+B0*sign(vP.x)*q*hq*1.05*gm);ao*=1.-.22*gm*exp(-pow(abs(q)-1.7,2.)*2.);}}
 {float a=0.;for(int i=0;i<6;i++){float t=float(i)*1.047;a+=max(D-dep(vP+vec2(cos(t),sin(t))*.16),0.);}ao=1.-sat(a*.23)*.62;}
 float sv=sunVis(vW,n,.0011);float sv0=sv;{float o=0.;vec2 sp=vec2(dot(uSun.xz,Nn),dot(uSun.xz,Tt));float tn=uSun.y/length(uSun.xz);sp=normalize(sp);for(int i=1;i<6;i++){float t=float(i)*.075;o=max(o,(hh(vP+sp*t)-h-tn*t)*9.);}sv*=1.-sat(o)*.9;}
 float df=abs(length(vP-uPipP.xy));ao*=1.-.55*exp(-df*df*7.)*uPipP.w;
 vec3 c=snow(vW,n,v,sv,ao,mix(1.,.965,sat(D*1.5)),1.);
 if(vR.y>.01){vec4 i=iceC(vW,v,sv0,n,vR.z);i.rgb*=mix(1.,ao,.8);c=mix(c,i.rgb,smoothstep(.35,.75,vR.y+(texture(uNoise,vW.xz*.021+vW.y*.02).b-.5)*.30)*i.a);}
 {float ax=abs(vP.x),fw=fwidth(vP.x)*.8,D2=length(vW-uCam);float fa=smoothstep(75.,28.,D2);float a=1.-smoothstep(.030,.052+fw,abs(ax-.875)),b=1.-smoothstep(.038,.064+fw,abs(ax-2.625));float ds=smoothstep(.30,.34,abs(fract(vP.y*.25)-.5));float ln=(a*(.35+.65*ds)*.80+b*.92)*fa;ln*=mix(1.,.04/(.04+fw),.35);vec3 lc=mix(c*vec3(.60,.74,.95),vec3(.80,.95,1.)*(irr(vec3(0,1,0))*.30+uSunC*sv*.10),smoothstep(.4,.7,vR.y));c=mix(c,lc,ln*mix(.62,.80,vR.y));
  float me=1.-smoothstep(.62,.88,abs(vP.x-uLane));float ah=vP.y-uPipP.y;me*=smoothstep(.2,2.,ah)*smoothstep(17.,5.,ah);c+=c*vec3(.55,.24,-.10)*me*.22;}
 /* hm: no lamp or fire light on what is not there; hr: the broken edge, light, so a hole is seen from far away */float hm=1.,hr=0.;vec3 hw=vec3(0.);
 for(int i=0;i<${Hs};i++){vec4 H=uHo[i];if(abs(vP.y-H.x)>H.w+1.4||abs(vP.x-H.y)>H.z+1.4)continue;float q=hole(vP,H);float wt=uHt[i];hm=min(hm,smoothstep(-.03,.03,q));{float w=fwidth(q)*1.2;hr=max(hr,smoothstep(.40+w,.10,q+(texture(uNoise,vP*1.3).b-.5)*.22)*smoothstep(-.05-w,.05,q));}
  if(q<.85){float rim=smoothstep(.80,.22,q+(texture(uNoise,vP*.7).b-.5)*.30);vec3 rn=normalize(vec3(n.x,1.,n.z)+vec3(texture(uNoise,vP*1.7).b-.5,0.,texture(uNoise,vP*1.7+.5).b-.5)*.9);vec3 rc=(uSunC*sv*sat(dot(rn,uSun)*.8+.2)*.31+irr(rn)*.30)*mix(vec3(1.02,1.03,1.05),vec3(.95,1.02,1.06),wt)*1.12;rc*=mix(1.,.55,smoothstep(.10,.0,q));c=mix(c,rc,rim*.95);}
  if(q<0.){vec3 r=-v;float rx=dot(r.xz,Nn),rs=dot(r.xz,Tt),ry=min(r.y-vR.x*rs,-.03);vec2 dir=vec2(rx,rs)/-ry;vec3 up=irr(vec3(0,1,0));
   if(wt>.5){float z=.24;vec2 p2=vP+dir*z;float q2=hole(p2,H);if(q2>-.02){float f=sat(-q/max(q2-q,.001));vec3 ic=mix(vec3(.62,.86,.95),vec3(.10,.36,.47),f);c=ic*(up*.20+uSunC*(.03+.05*sv));}
     else{vec2 u=p2;float t=uTime*.35;vec2 g=(texture(uNoise,u*.35+vec2(t*.11,t*.07)).rb-.5)*.30+(texture(uNoise,u*1.1-vec2(t*.13,-t*.09)).gb-.5)*.16;vec3 wn=normalize(vec3(g.x,1.,g.y));float nv=max(dot(wn,v),0.),fr=.02+.98*pow(1.-nv,5.);vec3 rr=reflect(-v,wn);rr.y=abs(rr.y);
       vec3 w=vec3(.002,.012,.022)*(up*.5+uSunC*sv*.30)+vec3(.01,.06,.08)*(up*.18+uSunC*sv*.06)*smoothstep(-.45,-.05,q2);w=mix(w,skyTex(normalize(rr+vec3(0,.03,0))),fr*.22);w*=.62;vec3 h=normalize(uSun+v);w+=uSunC*sv*min(ggx(max(dot(wn,h),0.),.12),30.)*.05;w*=mix(.55,1.,smoothstep(0.,-.35,q2));
       float fl=smoothstep(.665,.69,texture(uNoise,u*.075+H.x*.3).b+(texture(uNoise,u*.31).g-.5)*.16);c=mix(w,vec3(.86,.93,.97)*(up*.28+uSunC*sv*.20),fl);}}
   else{float y=0.,st=.16;vec2 u=vP;for(int k=0;k<14;k++){y+=st;u=vP+dir*y;if(hole(u,H)-y*.05>0.){float a=y-st,b=y;for(int j=0;j<4;j++){y=(a+b)*.5;u=vP+dir*y;if(hole(u,H)-y*.05>0.)b=y;else a=y;}break;}st*=1.22;}float dk=exp(-y*1.25);float sr=texture(uNoise,vec2(u.x*.16,y*.55)).b;vec3 wl=mix(vec3(.004,.030,.10),vec3(.10,.40,.72),dk)*(.5+.8*sr);hw=wl*dk*smoothstep(1.6,.1,y);c=wl*(up*.18*mix(.05,1.,dk)+uSunC*(.008+.045*sv*smoothstep(.7,.0,y)))*mix(.30,1.,dk);}
  }}
 if(vR.w>.01){vec3 g=cvGlow(vP.y,vP.x,.1);c+=(g*vec3(.75,.82,.95)*ao*5.5*hm*(1.+.7*hr)+g*hw*4.+vec3(.012,.040,.075)*hm)*vR.w;}
 if(uFire.w>.01){float q=vP.y-uFire.y,rg=uFire.z-uFire.y;float w=exp(-pow((vP.x-uFire.x)/mix(.7,1.7,sat(q/9.)),2.))*smoothstep(-1.2,1.0,q)*smoothstep(rg+2.5,rg-2.,q);float fl=.75+.5*texture(uNoise,vP*.12+vec2(0.,-uTime*1.9)).b;c=c*(1.-.10*w*uFire.w)+vec3(1.25,.55,.10)*w*fl*uFire.w*(.35+.65*ao);}
 oC=vec4(air(c,vW),1.);}`,xi=new Uint8Array(512);{let n=7,t=()=>(n=n*16807%2147483647)/2147483647;for(let e=0;e<256;e++)xi[e]=e;for(let e=255;e>0;e--){let i=t()*(e+1)|0;[xi[e],xi[i]]=[xi[i],xi[e]]}for(let e=0;e<256;e++)xi[e+256]=xi[e]}var Vh=(n,t,e)=>(n&=7,n<4?(n&1?-t:t)+(n&2?-e:e):n<6?(n&1?-t:t)*1.41:(n&1?-e:e)*1.41),qi=(n,t)=>{let e=Math.floor(n),i=Math.floor(t);n-=e,t-=i;let s=n*n*n*(n*(n*6-15)+10),r=t*t*t*(t*(t*6-15)+10),a=xi[e&255]+(i&255),l=xi[e+1&255]+(i&255),o=Vh(xi[a],n,t),h=Vh(xi[l],n-1,t),u=Vh(xi[a+1],n,t-1),f=Vh(xi[l+1],n-1,t-1);return o+(h-o)*s+(u+(f-u)*s-(o+(h-o)*s))*r},Xs=(n,t,e)=>{let i=0,s=.5;for(let r=0;r<e;r++)i+=s*qi(n,t),n=n*2.03+17,t=t*2.03+9,s*=.5;return i},ze=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e)),Nm=(n,t,e)=>{let i=nt.sF(e);return n*(1-i)+t},Um=n=>Nm(Math.max(-1,Math.min(1,.62+1.25*qi(n*.0062+3.3,1.7))),nt.sR(n),n),Fm=n=>Nm(Math.max(-1,Math.min(1,-.86+1.1*qi(n*.0071+9.1,5.2))),nt.sL(n),n),Hh=6.35,$f=(n,t,e,i,s)=>{let r=t.length;if(!r)return n.ys-1.2*Math.max(0,e-n.R1)-60;let a=t[0];if(e>=a[0]-7.4){let u=e-a[0]-Hh;return u<=0?a[1]:a[1]-1.75*u-.007*u*u+s*(1.32*Math.min(u,11)+.62*Math.min(Math.max(0,u-11),46))+i*Math.min(u*.42,9)}for(let u=0;u<r-1;u++){let f=t[u+1],d=t[u][0]-7.8,m=f[0]+Hh;if(e>d)return t[u][1];if(e>m){let p=(d-e)/Math.max(1,d-m),_=f[1]-t[u][1],g=Math.pow(p,1+.55*(s-.5));return t[u][1]+_*(g<.1?g*g*5:.05+(g-.1)*1.0556)+i*Math.sin(p*3.1416)*Math.min(4.6,_*.12)}if(e>f[0]-7.8)return f[1]-(e>f[0]+Hh?.9*(e-f[0]-Hh):0)}let l=t[r-1],o=l[0]-7.8,h=Math.min(1,Math.max(0,(o-e)/Math.max(6,n.pk?o*.55:o*.96)));return l[1]+(n.top+(n.pk?.4:0)-l[1])*(n.pk?h*h*(3-2*h):Math.pow(h,.85))+i*Math.sin(h*3.1416)*(n.pk?1.2:4.5)};function Ed(n,t,e){let i=t-n.cx,s=e-n.cz,r=Math.hypot(i,s),a=Math.atan2(s,i)/6.283185*360;a=(a+360)%360;let l=Math.floor(a),o=a-l,h=Xs(t*.052+n.cx,e*.052,4)*1.6+Xs(t*.17,e*.17+n.cz,2)*.5,u=i/(r||1),f=s/(r||1),d=3.1,m=r*.0042,p=Xs(u*d+n.cx*.01+f*m,f*d-u*m,4),_=qi(u*9+3,f*9+m*3),g=1-Math.abs(p)*2.1-Math.abs(_)*.28;g=g<0?0:g>1?1:g;let v=$f(n,n.bin[l%360],r,h,g),y=$f(n,n.bin[(l+1)%360],r,h,g),b=v+(y-v)*o;if(!n.chg){n.chg=[];for(let S=0;S<360;S++){let M=99;for(let x=-22;x<=22;x++)n.bin[(S+x+360)%360].length!==n.bin[(S+x+361)%360].length&&(M=Math.min(M,Math.abs(x)));n.chg.push(M)}}let w=n.chg[l%360];if(w<22){let S=99;for(let x of n.bin[l%360])S=Math.min(S,Math.abs(x[0]-r));let M=ze(7.6,15,S)*(1-ze(12,22,w));if(M>0){let x=0;for(let T=-20;T<=20;T+=5)x+=$f(n,n.bin[(l+T+360)%360],r,h,g);b+=(x/9-b)*M}}return b}var zm=n=>{for(let t of _l)if(n>=t.s0-60&&n<=(t.pk?t.pk.b:t.b)+130)return t;return null},Ys=new B,km=(n,t,e)=>{let i=Math.abs(t),s=0;for(let r=-6;r<=6;r+=3)s=Math.max(s,nt.k(n+r)*Math.sign(t));return Math.min(i,Math.max(9,Math.min(1/Math.max(.001,s)-1.5,e.pk&&!e.pk.o.end&&n>e.pk.a?F2(e,n,t<0?0:1):99)))},F2=(n,t,e)=>{if(!n.rc){n.rc=[];let a=Math.ceil(n.pk.b-n.pk.a)+14,l=[[],[]],o=[];for(let h=n.pk.a-420;h<n.pk.a-50;h+=2)o.push([nt.X(h),nt.Z(h),nt.Y(h)]);for(let h=0;h<a;h++){let u=n.pk.a+h,f=nt.Y(u)-4;for(let d of[0,1]){let m=9;for(;m<78&&(Zt(u,d?m:-m,0,Ys),!o.some(p=>p[2]<f&&Math.hypot(p[0]-Ys.x,p[1]-Ys.z)<8.2));m+=1.5);l[d].push(m-1.5)}}for(let h of[0,1])n.rc.push(l[h].map((u,f)=>{let d=99;for(let m=-3;m<=3;m++)d=Math.min(d,l[h][Math.min(a-1,Math.max(0,f+m))]);return d+(78-d)*(1-ze(0,8,f))}))}let i=n.rc[e],s=Math.min(i.length-1.001,Math.max(0,t-n.pk.a)),r=Math.floor(s);return i[r]+(i[r+1]-i[r])*(s-r)};function yi(n,t){let e=nt.mtn(n),i=e<1?z2(n,t):0;if(e>0){let s=zm(n),r=Math.abs(t);if(s){let a=0,l=nt.slide(n);if(r>5){let f=km(n,t,s);Zt(n,Math.sign(t)*f,0,Ys),a=Ed(s,Ys.x,Ys.z)-nt.Y(n)}let o=ze(5.1,8.6,r),h=s.d*Math.sign(t)<0,u=nt.bump(n,t)*(1-ze(3.5,8,r));if(u+=h?.42*Math.exp(-((r-5.9)**2)/.55)*(.7+.6*qi(n*.23,t)):.1*ze(5,8,r),u=u*(1-o)+(a+(h?.42*Math.exp(-((r-5.9)**2)/.55):0))*o,l>0){let f=Math.max(0,r-4.7),d=2.3*ze(0,3.2,f)+.3*qi(n*.11,t*.2),m=h?1-ze(3.4,6.4,f):1-ze(3.6,7,f);u=u*(1-l*m)+d*l*m}i=i*(1-e)+u*e}}if(i>5)for(let s of Ws)n>s.a-20&&n<s.b+20&&(i=5+(i-5)*(1-.94*ze(s.a-20,s.a-3,n)*(1-ze(s.b+3,s.b+20,n))));return i}function z2(n,t){let e=Math.abs(t),i=t<0?Fm(n):Um(n),s=Math.max(0,e-4.8),r=nt.bump(n,t)*(1-ze(3.5,8,e)),a=ze(-.15,.45,i),l=1-a,o=Xs(n*.045+(t<0?40:0),t*.06,4),h=qi(n*.13,t*.16),u=.75*Math.exp(-((e-6.6)**2)/3.2)*(.6+.9*o)-ze(7,13,e)*(s*.55)-Math.pow(Math.max(0,e-10),1.45)*.62*(1+o*.7),f=.55*ze(.2,3.5,s)+s*.1+Math.pow(Math.max(0,e-9),1.55)*.115*(.7+.6*i)*(1+o*1.1)-Math.pow(Math.max(0,e-40-o*14),1.62)*1.05;r+=u*l+f*a,r+=o*Math.min(s*.22,5)*(.6+a*.6)+h*Math.min(s*.05,.5),r+=Math.pow(1-Math.abs(qi(n*.21+t*.1,t*.05+3)),4)*Math.min(s*.05,.34);let d=nt.lakeW(n);if(d>0){let p=Cd(n,t),_=Math.max(0,e-p),g=1.5*ze(0,7,_)+_*.1+Math.pow(Math.max(0,_-9),1.35)*.1*(1+o)+o*Math.min(_*.2,2.2)-Math.pow(Math.max(0,e-46-o*8),1.5)*.62;r=r*(1-d)+g*d}let m=nt.slide(n);if(m>0){let p=Math.max(0,e-4.7),_=2.6*ze(0,3.6,p)+.35*o*ze(.5,4,p),g=1-ze(6,15,p);r=r*(1-m*g)+_*m*g}return r}var Cd=(n,t)=>(27+9*qi(n*.021+(t<0?7:0),2.2)+3*qi(n*.09,t<0?5:1))*(.3+.7*nt.lakeW(n)),Zt=(n,t,e,i=new B)=>{let s=nt.th(n),r=Math.abs(t);return r>9&&(s+=(nt.ths(n)-s)*ze(9,42,r)),i.set(nt.X(n)+t*Math.cos(s),nt.Y(n)+e,nt.Z(n)+t*Math.sin(s))},k2=n=>-nt.th(n),Wh=[],Om=n=>{if(!Wh.length)for(let i=0;i<=ke+160;i++){let s=i-60;Wh.push(Math.max(ze(.05,.5,nt.mtn(s)),nt.bridge(s)>.02?1:0,Ws.some(r=>s>r.a-6&&s<r.b+6)?1:0))}let t=Math.round(n)+60,e=0;for(let i=-75;i<=75;i+=3){let s=Wh[Math.max(0,Math.min(Wh.length-1,t+i))];s>0&&(e=Math.max(e,s*(1-ze(0,75,Math.abs(i)))))}return 14.6+63.4*(1-e)},za=40,Hr=80,Ga=[];{for(let n=0;n<4.4;n+=1.1)Ga.push(n);for(let n=4.4;n<9;n+=.38)Ga.push(n);for(let n=9;n<20;n+=.8)Ga.push(n);for(let n=20;n<78;n*=1.075)Ga.push(n)}var Oa=[...Ga.slice(1).reverse().map(n=>-n),...Ga],ki=Oa.length,gd=n=>{let t=Ws.find(r=>n>r.a-20&&n<r.b+20);if(!t)return[7.2,7.4];let e=(n-t.a)/(t.b-t.a),i=t.hall?ze(.16,.34,e)*(1-ze(.7,.88,e)):.35*ze(.3,.5,e)*(1-ze(.5,.7,e)),s=qi(n*.071,4.4);return[7.3+i*7.5+s*.8,7.4+i*9+s*1.1]},qh=[0,0,0];function O2(n,t,e){let i=Math.abs(t),s=t<0?-1:1,r=yi(n,t),a=i,l=0,o=nt.mtn(n);if(o>0&&i>9){let h=zm(n);h&&(a+=(km(n,t,h)-i)*ze(0,.4,o))}if(e>0){let h=nt.cave(n),u=ze(.3,.5,h),f=ze(.5,.72,h);if(u>0){let[m,p]=gd(n),_,g;if(e<.1){let v=e/.1;_=4.4+(m*.985-4.4)*v,g=.55*v*v}else{let v=(e-.1)/.9*1.5708,y=1+.13*Xs(n*.13+s*31,v*2.6+s*7,3)*Math.min(1,v*3)*(e>.97?(1-e)/.03:1);_=Math.cos(v)*m*y*.985,g=.55+Math.sin(v)*(p-.55)*y}a=i+(_-i)*f,r=r+(g-r)*u,l=f}let d=nt.bridge(n);if(d>0){let m=nt.seg(n),p=m.k==="bridge"?(n-m.a)/(m.b-m.a):n<m.a+60?1:0,_=Math.abs(p-.5)*2,g=Math.min(2.6+15*Math.pow(_,2.6),Math.max(3,nt.room(n)-12)),v,y,b=Xs(n*.1+s*9,e*5,3);if(e<.26){let w=e/.26;v=4.6+1.7*Math.sin(w*1.5708)+b*.5*w,y=.55*Math.sin(Math.min(1,w*2.2)*3.1416)*(1-w)-1.5*w*w}else{let w=(e-.26)/.74;v=(6.3+b*.5)*Math.pow(1-w,.62),y=-1.5-(g-1.5)*Math.pow(w,.72)*(1+.16*b)}a=a+(v-a)*d,r=r+(y-r)*d,l=Math.max(l,d*.55*ze(-46,-18,r))}}if(n>ke+9){let h=ze(ke+9,ke+15,n),u=_l[_l.length-1];Zt(n,s*a,0,Ys);let f=Ed(u,Ys.x,Ys.z)-nt.Y(n)-3.2;r+=(Math.min(r,f)-r)*h,n>ke+15&&(r=f)}return qh[0]=s*a,qh[1]=r,qh[2]=l,qh}var xd=`in vec4 ex;
#ifdef PK
in vec3 sp;
#else
in vec2 sp;
#endif
out vec3 vW,vN;out vec4 vA;out vec2 vP;void main(){vA=ex;vP=sp.xy;
#ifdef PK
vA.w=sp.z;
#endif
vN=normal;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;function B2(n,t){let e=Dm(n,t),i=le({track:1,def:{CAVED:1,PK:1},u:e,v:xd,f:yl+vd+"void main(){oC=vec4(air(ground(),vW),1.);}"}),s=null,r=new Pn,a=[];r.userData.TU=e;let l=new B,o=Oa.map((y,b)=>{let w=Math.min(b,ki-1-b),S=Oa.findIndex(M=>M>=-4.401)-0;return Math.max(0,(S-w)/S)}),h=(y,b)=>{let w=[];for(let S=0;S<Hr;S+=y)for(let M=0;M<b.length-1;M++){let x=S*ki+b[M],T=S*ki+b[M+1],R=x+y*ki,E=T+y*ki;S/y+M&1?w.push(x,T,R,T,E,R):w.push(x,T,E,x,E,R)}return new de(new Uint16Array(w),1)},u=[],f=[],d=[];for(let y=0;y<ki;y++){let b=Math.min(y,ki-1-y);d.push(y),(y%2===0||y===ki-1)&&u.push(y),(b===0||b%3===0||y===(ki-1)/2)&&f.push(y)}let m=[h(1,d),h(4,u),h(8,f)],p=(y,b)=>{let w=Math.abs(y);return w<=9?y:Math.sign(y)*(9+(w-9)*(b-9)/(Oa[ki-1]-9))},_=y=>{let b=ki,w=(Hr+3)*b,S=new Float32Array(w*3),M=new Float32Array(w*4),x=new Float32Array(w);for(let _t=-1;_t<=Hr+1;_t++){let Z=y*za+_t*za/Hr,dt=nt.lake(Z),ut=nt.slide(Z),Mt=Math.max(nt.cave(Z),nt.bridge(Z)),Ct=ze(0,.5,nt.mtn(Z)),Ut=Om(Z);for(let Dt=0;Dt<b;Dt++){let te=(_t+1)*b+Dt,ft=p(Oa[Dt],Ut),St=Math.abs(ft),bt=O2(Z,ft,o[Dt]),zt=bt[0],Et=bt[1],he=Ct>0?Ct*ze(12.6,14.6,Math.abs(Oa[Dt])>9?St:0):0;Et-=he*2.2,x[te]=he,M[te*4+1]=Math.max(dt*(1-ze(-2.5,.8,St-Cd(Z,ft))),ut*(1-ze(4.4,5.3,St))),M[te*4+2]=St<4.3?0:bt[2],M[te*4+3]=Et,M[te*4]=zt,Zt(Z,zt,Et-(St<4.2?.6:St<5.2&&Mt>.5?.12:0),l),S[te*3]=l.x,S[te*3+1]=l.y,S[te*3+2]=l.z}}let T=b*(Hr+1),R=new Float32Array(T*3),E=new Int8Array(T*4),L=new Uint8Array(T*4),G=new Float32Array(T*3),P=1e9,F=-1e9,z=1e9,V=-1e9,A=1e9,U=-1e9,N=_t=>Math.max(0,Math.min(255,Math.round(_t*255)));for(let _t=0;_t<=Hr;_t++){let Z=y*za+_t*za/Hr;for(let dt=0;dt<b;dt++){let ut=_t*b+dt,Mt=(_t+1)*b+dt,Ct=Mt-(dt?1:0),Ut=Mt+(dt<b-1?1:0),Dt=Mt+b,te=Mt-b,ft=S[Ut*3]-S[Ct*3],St=S[Ut*3+1]-S[Ct*3+1],bt=S[Ut*3+2]-S[Ct*3+2],zt=S[Dt*3]-S[te*3],Et=S[Dt*3+1]-S[te*3+1],he=S[Dt*3+2]-S[te*3+2],jt=St*he-bt*Et,me=bt*zt-ft*he,Se=ft*Et-St*zt,Me=127/(Math.hypot(jt,me,Se)||1);E[ut*4]=jt*Me,E[ut*4+1]=me*Me,E[ut*4+2]=Se*Me;let W=R[ut*3]=S[Mt*3],Q=R[ut*3+1]=S[Mt*3+1],J=R[ut*3+2]=S[Mt*3+2];W<P&&(P=W),W>F&&(F=W),Q<z&&(z=Q),Q>V&&(V=Q),J<A&&(A=J),J>U&&(U=J);let pt=(_t+1)*b+Math.min(b-1,dt+4),K=(_t+1)*b+Math.max(0,dt-4),kt=M[Mt*4+2],At=kt>.5?.06:(M[K*4+3]+M[pt*4+3]-2*M[Mt*4+3])/Math.max(1,Math.abs(M[pt*4]-M[K*4])*.5),Ot=kt>.5?.62+.38*Math.min(1,Math.abs(o[dt]-.12)*3):Math.max(.45,Math.min(1,1-At*.8));Ot+=(.92-Ot)*Math.min(1,x[Mt]*1.4),L[ut*4]=N(Ot),L[ut*4+1]=N(M[Mt*4+1]),L[ut*4+2]=N(kt),G[ut*3]=Z,G[ut*3+1]=M[Mt*4],G[ut*3+2]=M[Mt*4+3]}}let H={position:new de(R,3),normal:new de(E,4,!0),ex:new de(L,4,!0),sp:new de(G,3)},tt=new Ni(new B((P+F)/2,(z+V)/2,(A+U)/2),Math.hypot(F-P,V-z,U-A)/2+1),j=m.map(_t=>{let Z=new pe;for(let dt in H)Z.setAttribute(dt,H[dt]);return Z.setIndex(_t),Z.boundingSphere=tt,Z}),ot=new pe;ot.setAttribute("position",H.position),ot.setIndex(m[1]),ot.boundingSphere=tt;let Y=new Ie(j[0],i);return Y.frustumCulled=!0,Y.matrixAutoUpdate=!1,Y.userData.G=j,Y.userData.sg=ot,Y.userData.c=y,r.add(Y),a.push(Y),Y},g=-1,v=Math.ceil((ke+34)/za);return r.userData.build=async y=>{let b=performance.now();for(let w=g;w<=v;w++)_(w),y&&performance.now()-b>28&&(y((w-g+1)/(v-g+1)),await new Promise(S=>setTimeout(S,0)),b=performance.now())},r.userData.up=y=>{for(let b of a){let w=b.geometry.boundingSphere,S=w.center.distanceTo(y)-w.radius,M=S<230?0:S<620?1:2;b.geometry!==b.userData.G[M]&&(b.geometry=b.userData.G[M]),b.renderOrder=.3+.4*Math.min(1,Math.max(0,S)/1200)}},r.userData.CH=za,r}function G2(n,t){let e=new Float32Array(6144),i=new ir(e,512,3,ti,Hn);i.minFilter=i.magFilter=Ze,i.needsUpdate=!0;let s=[...Array(Hs)].map(()=>new Re(-999,0,1,1)),r=new Float32Array(Hs),a=le({track:1,def:{CAVED:1},u:{...N2(t,n),uS0:{value:0},uRow:{value:i},uHo:{value:s},uHt:{value:r},uLane:{value:0}},v:`uniform float uS0;uniform sampler2D uTr,uRow;uniform vec4 uTrO;out vec3 vW;out vec2 vP;out vec4 vR;out vec3 vC;
float dep(vec2 p){float e=smoothstep(5.,4.2,abs(p.x))*smoothstep(uTrO.x-29.,uTrO.x-26.,p.y)*smoothstep(uTrO.x+11.,uTrO.x+8.,p.y);return texture(uTr,vec2(p.x/10.+.5,p.y/40.)).r*e;}
void main(){vec4 ro=texelFetch(uRow,ivec2(int(position.z+.5),0),0),rx=texelFetch(uRow,ivec2(int(position.z+.5),1),0);vec4 rz=texelFetch(uRow,ivec2(int(position.z+.5),2),0);vR=vec4(ro.yzw,rz.x);vC=vec3(rx.zw,rz.y);vec2 p=vec2(position.x,position.y+uS0);vP=p;float ed=smoothstep(4.3,5.3,abs(p.x));float h=(bump(p.y,p.x)*(1.-smoothstep(3.5,8.,abs(p.x)))-dep(p)*.34)*(1.-ro.z)-ed*.10*(1.-ro.z)+.012;vec3 w=vec3(rx.x+p.x*rx.z,ro.x+h,rx.y+p.x*rx.w);vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,f:yl+U2}),l=new pe,o=[],h=[],u=[];for(let _=-5.3;_<=5.31;_+=Math.abs(_+.02)<2.5?.074:.2)u.push(_);let f=[],d=-12;for(;d<170;)f.push(d),d+=d<-5?.2:d<1.6?.075:d<9?.17:d<24?.34:d<60?1:3.4;f.forEach((_,g)=>{for(let v of u)o.push(v,_,g)});let m=u.length;for(let _=0;_<f.length-1;_++)for(let g=0;g<m-1;g++){let v=_*m+g;h.push(v,v+1,v+m+1,v,v+m+1,v+m)}l.setAttribute("position",new de(new Float32Array(o),3)),l.setIndex(h);let p=new Ie(l,a);return p.frustumCulled=!1,console.log("rows",f.length),p.userData.up=_=>{let g=Math.floor(_/.1)*.1;a.uniforms.uS0.value=g;for(let v=0;v<f.length;v++){let y=g+f[v];e[v*4]=nt.Y(y),e[v*4+1]=nt.dY(y),e[v*4+2]=nt.ice(y),e[v*4+3]=nt.slide(y);let b=nt.th(y);e[2048+v*4]=nt.X(y),e[2049+v*4]=nt.Z(y),e[2050+v*4]=Math.cos(b),e[2051+v*4]=Math.sin(b),e[4096+v*4]=nt.cave(y),e[4097+v*4]=nt.bridge(y)}i.needsUpdate=!0},p.userData.HO=s,p.userData.lane=_=>{a.uniforms.uLane.value=_},p.userData.holes=_=>{let g=0;for(let v of _)g<Hs&&(s[g].set(v.s,v.x,v.hw,v.hl),r[g++]=v.wt);for(;g<Hs;g++)s[g].set(-999,0,1,1)},console.log("strip",o.length/3),p}function V2(n){let t=new an(320,1280,{type:Wn,format:dr,depthBuffer:!1,wrapT:nr,wrapS:bi,minFilter:rn,magFilter:rn}),e=new Rs,i=new ts(-5,5,40,0,-1,1),s=64,r=new ai;r.setAttribute("position",new de(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]);let a=new qe(new Float32Array(s*4),4),l=new qe(new Float32Array(s*2),2);r.setAttribute("q",a),r.setAttribute("k",l);let o=new Gn({glslVersion:Fs,vertexShader:"in vec4 q;in vec2 k;out vec2 u;out vec2 K;void main(){u=position.xy;K=k;gl_Position=projectionMatrix*viewMatrix*vec4(q.xy+position.xy*q.zw,0.,1.);}",fragmentShader:"in vec2 u;in vec2 K;out vec4 o;void main(){float r=length(u);if(r>1.)discard;float h=K.x*smoothstep(.72,.35,r)-K.y*smoothstep(1.,.84,r)*smoothstep(.60,.80,r);o=vec4(h,0,0,1);}",blending:Br,blendEquation:Yc,blendSrc:Fi,blendDst:Fi,depthTest:!1,depthWrite:!1,transparent:!0}),h=new Ie(r,o);h.frustumCulled=!1,e.add(h);let u=o.clone();u.blendEquation=Xc,u.fragmentShader="in vec2 u;in vec2 K;out vec4 o;void main(){float r=length(u);if(r>1.)discard;o=vec4(-K.y*smoothstep(1.,.86,r)*smoothstep(.62,.84,r)+(r<.72?9.:0.),0,0,1);}";let f=new Ie(r,u);f.frustumCulled=!1,f.renderOrder=1,e.add(f);let d=new Ie(new ri(1,1),new Gn({glslVersion:Fs,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"out vec4 o;void main(){o=vec4(0,0,0,1);}",depthTest:!1,depthWrite:!1})),m=new Rs;m.add(d);let p=[],_=0,g={uTr:{value:t.texture},uTrO:{value:new Re},reset(){_=0,p=[]},stamp(v,y,b,w,S,M){p.length<s/2&&p.push([v,y,b,w,S,M])},flush(v){g.uTrO.value.x=v;let y=n.getRenderTarget(),b=n.autoClear;if(n.autoClear=!1,n.setRenderTarget(t),_||(n.setClearColor(0,1),n.clear(),_=v+8),v+9>_){let w=_,S=v+12,M=(w%40+40)%40,x=S-w;for(let T of[M,M-40])d.position.set(0,T+x/2,0),d.scale.set(10,x,1),d.updateMatrixWorld(),n.render(m,i);_=S}if(p.length){let w=0;for(let[S,M,x,T,R,E]of p){let L=(M%40+40)%40;for(let G of L<T?[L,L+40]:L>40-T?[L,L-40]:[L])w<s&&(a.setXYZW(w,S,G,x,T),l.setXY(w,R,E),w++)}r.instanceCount=w,a.needsUpdate=l.needsUpdate=!0,n.render(e,i),p=[]}n.setRenderTarget(y),n.autoClear=b}};return g}var H2={coastal_cliff_02:[[0,14850],[14850,5400],[20250,1350],[21600,375]],mountainside:[[21975,14847],[36822,5397],[42219,1344],[43563,375]],namaqualand_cliff_02:[[43938,13194],[57132,4797],[61929,1191],[63120,330]],rock_face_01:[[63450,7197],[70647,2871],[73518,840],[74358,237]],namaqualand_boulder_02:[[74595,6300],[80895,2307],[83202,627],[83829,210]],namaqualand_boulder_04:[[84039,6300],[90339,2310],[92649,630],[93279,210]],arch:[[93489,44703],[138192,17877],[156069,4875]],gi:[[160944,48516],[209460,16980],[226440,6063]],fl:[[232503,24060],[256563,8418],[264981,3006]],lamb:[[267987,87012],[354999,36540],[391539,8688]]},W2=Math.ceil((ke+34)/40),fs=(n,t,e,i)=>{let[s,r]=H2[t][i],a=new pe;for(let l in e.attributes)a.setAttribute(l,e.attributes[l]);return a.setIndex(new de(new Uint16Array(n.lod,s*2,r),1)),a},Bm=n=>{let t=new Uint32Array(n,0,2),e=t[0],i=t[1],s=8,r=new Float32Array(n,s,e*3);s+=e*12;let a=new Float32Array(n,s,e*2);s+=e*8;let l=new Int8Array(n,s,e*4);s+=e*4;let o=new Uint16Array(n,s,i),h=new pe;return h.setAttribute("position",new de(r,3)),h.setAttribute("uv",new de(a,2)),h.setAttribute("normal",new de(l,4,!0)),h.setIndex(new de(o,1)),h},jf={A:"mountainside",B:"namaqualand_cliff_02",C:"coastal_cliff_02",D:"namaqualand_boulder_02",E:"namaqualand_boulder_04",F:"rock_face_01"};function q2(n){let t=new Pn,e={},i=420;for(let y in jf){let b=jf[y],w=le({def:{CAVED:1},side:ye,u:{uD:{value:n[b+"_d"]},uN:{value:n[b+"_n"]},uO:{value:n[b+"_o"]},uRd:{value:n.rk_d},uRn:{value:n.rk_n}},v:"in vec2 uv2;in vec4 fd;flat out vec2 vF;out vec3 vW,vN;out vec2 vU;out float vS;void main(){mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);{float d=distance(uCam,m[3].xyz);vF=vec2(fd.y>0.?sat((d-fd.x)/(fd.y-fd.x)):1.,1.-sat((d-fd.z)/(fd.w-fd.z)));}vW=w.xyz;vN=mat3(m)*normal;vS=length(m[1].xyz);vU=uv;gl_Position=projectionMatrix*viewMatrix*w;}".replace("in vec2 uv2;",""),f:`uniform sampler2D uD,uN,uO;${jr}in vec3 vW,vN;in vec2 vU;in float vS;flat in vec2 vF;
 void main(){if(vF.x<1.||vF.y<1.){float q=ign(gl_FragCoord.xy);if(q>=vF.y||q<1.-vF.x)discard;}vec3 v=normalize(uCam-vW);vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float l=length(vW-uCam);
  vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 t=dx*uy.y-dy*ux.y,b=-dx*uy.x+dy*ux.x;float im=1./sqrt(max(max(dot(t,t),dot(b,b)),1e-16));
  float flip=sign(dot(cross(dx,dy),n));vec3 mn=texture(uN,vU).xyz*2.-1.;float dt=sign(ux.x*uy.y-ux.y*uy.x);vec3 nn=normalize((t*mn.x+b*mn.y)*im*dt+n*mn.z);
  vec3 al=texture(uD,vU).rgb;float ao=texture(uO,vU).r;vec3 w=triW(n);float big=smoothstep(1.2,3.5,vS);float f=smoothstep(120.,16.,l);
  nn=normalize(mix(n,nn,mix(.55,1.,smoothstep(90.,12.,l))));if(f>0.){nn=triN(vW,nn,w,mix(.55,.16,big),.75*f);al*=mix(vec3(1.),triD(vW,w,mix(.55,.16,big))*1.9,.62*f);}al=mix(al,vec3(dot(al,vec3(.333))),.35)*vec3(.80,.80,.83);
  float nz=texture(uNoise,vW.xz*.13+vW.y*.07).b-.5+(texture(uNoise,vW.xz*.9+vW.y*.5).b-.5)*.5;
  float sn=smoothstep(.40,.56,n.y*.62+nn.y*.38+nz*.26);float dust=smoothstep(.05,.7,nn.y+nz*.5)*.26;float sv=sunVis(vW,n,.0014);
  vec3 c=lit(mix(al,vec3(.86,.89,.93),dust),nn,v,.86,.04,sv,ao);
  vec3 sN=normalize(mix(n,nn,.22)+vec3(0,.35,0));vec3 sc=uSunC*sv*sat(dot(sN,uSun)*.9+.1)*vec3(.93,.945,.96)/3.14159+irr(sN)*.3*mix(.6,1.,ao);c=mix(c,sc,sn);
  oC=vec4(air(c,vW),1.);}`}),S=Bm(n[b]),M=le({side:ye,v:"void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}",f:"void main(){oC=vec4(1.);}"});for(let x=0;x<4;x++){let T=new Mn(fs(n,b,S,x),w,i);{let R=new qe(new Float32Array(i*4),4);R.setUsage(Us),T.geometry.setAttribute("fd",R),T.instanceMatrix.setUsage(Us)}T.frustumCulled=!1,T.layers.enable(2),T.userData.dm=M,T.userData.sg=fs(n,b,S,x>2?3:x?2:1),t.add(T),e[y+x]=T}}let s=new cn,r=new pn,a=new B,l=new B,o=new Jt,h=40,u=y=>{let b=[],w=nt.cave(y*h+h/2+60)>0||nt.cave(y*h-20)>0,S=(y*7919+13)%233280;S<0&&(S+=233280);let M=()=>(S=(S*9301+49297)%233280)/233280,x=(T,R,E,L,G,P,F=0,z=0,V=1,A)=>{if(!(R>ke-34&&Math.abs(E)<11||nt.cave(R-6)>0||nt.cave(R+6)>0||nt.cave(R)>0||nt.bridge(R)>.02||nt.bridge(R+L*6)>.02||nt.bridge(R-L*6)>.02||A===void 0&&(nt.mtn(R)>.25||Math.abs(E)>Om(R)-2-L)||nt.slide(R)>.1&&Math.abs(E)<(A===void 0?15:9))){if(nt.lake(R)>.05){let U=Cd(R,E)+2+L*1.5;if(Math.abs(E)<U){if(Math.abs(E)<8&&M()<.8)return;E=Math.sign(E)*(U+M()*5)}}Zt(R,E,(A??yi(R,E))-P,a),r.set(F,G-nt.th(R),z,"YXZ"),o.compose(a,s.setFromEuler(r),l.set(L,L*V,L)),b.push([T,o.clone()])}};for(let T=0;T<6;T++){let R=y*h+M()*h,E=nt.seg(R);if(E.k!=="spiral"&&E.k!=="peak")continue;let L=E.k==="spiral"?E.o.sp[0]:M()<.5?1:-1,G=.35+M()*M()*.9;yi(R,-L*7.2)<-1.6||x(M()<.5?"D":"E",R,-L*(6.2+M()*.5),G,M()*6.3,G*.25,(M()-.5)*.5,(M()-.5)*.5,1,.35)}if(!w)for(let T=0;T<2;T++){let R=y*h+(T+.2+M()*.6)*h/2;if(Um(R)>.12){if(Math.abs(yi(R,29)-yi(R,15))>7||Math.abs(yi(R-8,22)-yi(R+8,22))>5)continue;let E=M();E<.45?x("A",R,19+M()*9,2+M()*1.5,-Math.PI/2+(M()-.5)*.7,3.5,0,(M()-.5)*.25):E<.75?x("B",R,17+M()*7,1.5+M()*.9,-Math.PI/2+(M()-.5)*.5,1.6,0,(M()-.5)*.16,1.25):x("C",R,26+M()*8,1+M()*.7,-Math.PI/2+(M()-.5)*.4,1.4,0,0,1.5)}if(M(),M(),M(),M(),Fm(R)>.1)x(M()<.5?"C":"B",R,-(18+M()*8),1.5+M()*1,Math.PI/2+(M()-.5)*.6,2,0,(M()-.5)*.2);else if(M()<.5){let E=2.2+M()*2.6;x(M()<.5?"D":"E",R,-(8.5+M()*5+E*.8),E,M()*6.3,E*(.2+M()*.25),(M()-.5)*.6,(M()-.5)*.6,.8+M()*.6)}}for(let T=0;T<7;T++){let R=y*h+M()*h,E=M()<.5?-1:1,L=E*(5.7+M()*M()*9),G=.45+M()*M()*1.5;x(M()<.5?"D":"E",R,L,G,M()*6.3,G*(.25+M()*.3),(M()-.5)*.5,(M()-.5)*.5)}return b},f=[],d=(y,b,w)=>{let S=b.elements,M=Math.hypot(S[0],S[1],S[2]),x=y<"D"||y==="F",T=M*(x?5:1.1);w.push({k:y,m:b,x:S[12],y:S[13],z:S[14],r:M*(x?9:1.6),D1:T*5.5+6,D2:T*17+12,D3:T*46+30,far:x?1e5:70+T*150})};for(let y=-1;y<=W2;y++)for(let[b,w]of u(y))d(b,w,f);t.userData.all=()=>{let y=new Pn;for(let b in jf){let w=f.filter(M=>M.k===b);if(!w.length)continue;let S=new Mn(e[b+2].geometry,e[b+2].userData.dm,w.length);w.forEach((M,x)=>S.setMatrixAt(x,M.m)),S.frustumCulled=!1,S.layers.enable(2),y.add(S)}return y};let m=new Ps,p=new Jt,_=new Ni,g=[],v={};return t.userData.up=(y,b)=>{for(let M in e)v[M]=0;m.setFromProjectionMatrix(p.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse));let w=b.position,S=M=>{let x=Math.hypot(M.x-w.x,M.y-w.y,M.z-w.z);if(x>M.far||x>130&&(_.center.set(M.x,M.y,M.z),_.radius=M.r,!m.intersectsSphere(_)))return;let T=[0,M.D1,M.D2,M.D3,1e6];for(let R=0;R<4;R++){let E=T[R],L=E*1.16,G=T[R+1],P=G*1.16;if((R===3||G>M.far*.84)&&(G=M.far*.84,P=M.far),x<E||x>P||E>=P)continue;let F=M.k+R,z=v[F];z>=i||(e[F].setMatrixAt(z,M.m),e[F].geometry.attributes.fd.setXYZW(z,E,R?L:0,G,P),v[F]=z+1)}};for(let M of f)S(M);if(y){g.length=0;for(let M in y)for(let x of y[M])d(M,x,g);for(let M of g)S(M)}for(let M in e){let x=e[M],T=v[M],R=x.instanceMatrix,E=x.geometry.attributes.fd;x.count=T,x.visible=T>0,T&&(R.clearUpdateRanges(),R.addUpdateRange(0,T*16),R.needsUpdate=!0,E.clearUpdateRanges(),E.addUpdateRange(0,T*4),E.needsUpdate=!0)}},t.userData.n=()=>f.length,t}var as=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e)),el=(n,t,e,i,s)=>{let r=new Float32Array(n*t*3),a=new Float32Array(n*t*3),l=new Float32Array(n*t*4),o=new Float32Array(n*t*2).fill(-9999),h=[],u=new B;for(let m=0;m<t;m++)for(let p=0;p<n;p++){e(p,m,u);let _=(m*n+p)*3;r[_]=u.x,r[_+1]=u.y,r[_+2]=u.z}for(let m=0;m<t;m++)for(let p=0;p<n;p++){let _=m*n+p,g=m*n+(p?p-1:s?n-2:0),v=m*n+(p<n-1?p+1:s?1:p),y=Math.max(0,m-1)*n+p,b=Math.min(t-1,m+1)*n+p,w=r[v*3]-r[g*3],S=r[v*3+1]-r[g*3+1],M=r[v*3+2]-r[g*3+2],x=r[b*3]-r[y*3],T=r[b*3+1]-r[y*3+1],R=r[b*3+2]-r[y*3+2],E=S*R-M*T,L=M*x-w*R,G=w*T-S*x,P=(L<0?-1:1)/(Math.hypot(E,L,G)||1);if(a[_*3]=E*P,a[_*3+1]=L*P,a[_*3+2]=G*P,l[_*4]=.92,p<n-1&&m<t-1){let F=_,z=_+1,V=_+n,A=V+1,U=el.flip;p+m&1?U?h.push(F,V,z,z,V,A):h.push(F,z,V,z,A,V):U?h.push(F,A,z,F,V,A):h.push(F,z,A,F,A,V)}}let f=new pe;for(let[m,p,_]of[["position",r,3],["normal",a,3],["ex",l,4],["sp",o,2]])f.setAttribute(m,new de(p,_));f.setIndex(h),f.computeBoundingSphere();let d=new Ie(f,i);return d.frustumCulled=!0,d};function X2(n,t){let e=new Pn,i=t.userData.TU,s=le({side:ye,track:1,def:{NOCAVE:1},u:i,v:xd,f:yl+vd+"void main(){oC=vec4(air(ground(),vW),1.);}"}),r=[];for(let u=0;u<112;u+=2.35)r.push(u);for(let u=112;u<520;u*=1.17)r.push(u);let a=189;for(let u of _l){el.flip=!1;let f=el(a,r.length,(d,m,p)=>{let _=d/(a-1)*6.283185,g=r[m],v=u.cx+Math.cos(_)*g,y=u.cz+Math.sin(_)*g,b=Ed(u,v,y),w=u.bin[Math.floor(_/6.283185*360)%360],S=9;for(let M of w)S=Math.min(S,Math.abs(M[0]-g));p.set(v,b-1.1-3.2*(1-as(6.5,9,S))-(u.pk&&g<16?2.6*(1-as(11,16,g)):0),y)},s,1);f.userData.m=u,f.userData.far=1;{let d=[],m=r.length;for(let _=0;_<m-1;_+=2)for(let g=0;g<a-1;g+=2){let v=_*a+g,y=v+2,b=Math.min(m-1,_+2)*a+g,w=b+2;d.push(v,y,b,y,w,b)}let p=new pe;p.setAttribute("position",f.geometry.attributes.position),p.setIndex(d),p.boundingSphere=f.geometry.boundingSphere,f.userData.sg=p}e.add(f)}let l=[...Array(2)].map(()=>new Re),o=[];for(let u of Ws){let f=Zt(u.a,0,0),d=Zt(u.b,0,0),m=d.clone().sub(f),p=Math.hypot(m.x,m.z),_=m.x/p,g=m.z/p,v={uM0:{value:new Re(f.x,f.y,f.z,nt.th(u.a))},uM1:{value:new Re(d.x,d.y,d.z,nt.th(u.b))}},y=le({side:ye,track:1,def:{NOCAVE:1},u:Object.assign({},i,v),v:xd,f:yl+vd+"uniform vec4 uM0,uM1;bool hole(vec4 m){vec3 q=vW-m.xyz;vec2 N=vec2(cos(m.w),sin(m.w)),D=vec2(m.w*0.+sin(m.w),-cos(m.w));float a=dot(q.xz,D),l=dot(q.xz,N);return abs(a)<26.&&q.y>-3.&&(l*l)/56.+(q.y*q.y)/64.<1.;}void main(){if(hole(uM0)||hole(uM1))discard;oC=vec4(air(ground(),vW),1.);}"}),b=[];for(let L=-76;L<-16;L+=5)b.push(L);for(let L=-16;L<26;L+=1.6)b.push(L);let w=b.map(L=>p-L).reverse();for(let L=26;L<p-26;L+=6)b.push(L);let S=[...b,...w.filter(L=>L>p-26)],M=[];for(let L=0;L<30;L+=2)M.push(L);for(let L=30;L<190;L*=1.12)M.push(L);let x=[...M.slice(1).reverse().map(L=>-L),...M],T=nt.th(u.a),R=nt.th(u.b);el.flip=!0;let E=el(S.length,x.length,(L,G,P)=>{let F=S[L],z=x[G],V=f.x+_*F-g*z,A=f.z+g*F+_*z,U=f.y+(d.y-f.y)*Math.min(1,Math.max(0,F/p)),N=(V-f.x)*Math.sin(T)-(A-f.z)*Math.cos(T),H=-((V-d.x)*Math.sin(R)-(A-d.z)*Math.cos(R)),tt=Xs(V*.045,A*.045,4),j=Xs(V*.13+9,A*.13,3),ot=Math.abs(z),Y=z<0?-1:1,_t=as(14,40,ot),Z=Xs(ot*.021+Y*5.3+(N<H?0:9),(N<H?N:H)*.012+3.1,3),dt=Math.min(N,H)-Math.pow(Math.max(0,ot-18),1.42)*.115+Z*26*_t+tt*(5+9*_t)*as(6,20,ot)+j*1.6,ut=(34+tt*26)*Math.pow(as(-2,9+13*_t,dt),.8)+j*3*as(0,8,dt);ut*=1-.55*as(20,90,ot),ut-=Math.pow(Math.max(0,ot-60),1.28)*.9,ut-=as(1,-9,dt)*(2+Math.max(0,ot-9)*1.1)+Math.max(0,-dt-3)*2.1*as(11,26,ot)*(1+tt*.6)+Math.max(0,-dt-9)*1.7*(1-as(11,26,ot)),P.set(V,U+ut-.5,A)},y);e.add(E)}e.traverse(u=>{u.isMesh&&u.layers.enable(2)});{let u=[],f=[],d=[],m=V=>new B(...V),p=(V,A,U,N,H,tt,j)=>{let ot=m([H,1,tt]).normalize(),Y=m([1,0,0]).addScaledVector(ot,-ot.x).normalize(),_t=ot.clone().cross(Y),Z=[[1,0],[1.05,.3],[.66,.76],[0,1]],dt=(Mt,Ct)=>{let Ut=(Ct+j)/6*6.28318,Dt=N*Z[Mt][0]*(1+.22*Math.sin(Ct*2.4+V*9));return m([V,-.12,A]).addScaledVector(ot,Z[Mt][1]*U+(Mt===2?.1*U*Math.sin(Ct*1.9+A*7):0)).addScaledVector(Y,Math.cos(Ut)*Dt).addScaledVector(_t,Math.sin(Ut)*Dt)},ut=(Mt,Ct,Ut,Dt,te,ft)=>{let St=Ct.clone().sub(Mt).cross(Ut.clone().sub(Mt)).normalize();[[Mt,Dt],[Ct,te],[Ut,ft]].forEach(([bt,zt])=>{u.push(bt.x,bt.y,bt.z),f.push(St.x,St.y,St.z),d.push(zt)})};for(let Mt=0;Mt<6;Mt++)for(let Ct=0;Ct<3;Ct++)ut(dt(Ct,Mt),dt(Ct+1,Mt),dt(Ct,Mt+1),Z[Ct][1],Z[Ct+1][1],Z[Ct][1]),Ct<2&&ut(dt(Ct,Mt+1),dt(Ct+1,Mt),dt(Ct+1,Mt+1),Z[Ct][1],Z[Ct+1][1],Z[Ct+1][1])};p(0,0,1.5,.2,.05,-.05,.1),p(.26,.06,1.05,.15,.4,.08,.4),p(-.26,.04,1.15,.155,-.36,-.06,.7),p(.1,.25,.75,.12,.18,.48,.2),p(-.12,-.24,.85,.13,-.12,-.44,.5);let _=new pe;_.setAttribute("position",new Vt(u,3)),_.setAttribute("normal",new Vt(f,3)),_.setAttribute("k",new Vt(d,1));let g=[],v=new Jt,y=new cn,b=new pn,w=new B,S=new B,M=(V,A,U,N,H,tt,j)=>{Zt(V,A,U,S),y.setFromEuler(b.set(H<0?Math.PI:0,j*6.28,A*H*-.05,"XYZ")),g.push([v.compose(S,y,w.set(N[0],N[1],N[0])).clone(),tt])},x=5,T=()=>(x=x*16807%2147483647)/2147483647;for(let V of Ws){for(let A=Math.ceil((V.a+6)/11-.5);(A+.5)*11<V.b-5;A++){let U=(A+.5)*11,N=A%2?1:-1,H=A%3===0?[.1,.72,1.5]:[.5,.12,1.6],[tt]=gd(U);M(U,N*(tt*.86),.12,[1+T()*.5,1+T()*.7],1,[...H,1],T()),M(U+1.1,N*(tt*.9),.15,[.6,.7],1,[...H,.8],T()),T()<.6&&M(U-1.3,N*(tt*.88),.15,[.5,.55],1,[...H,.8],T())}for(let A=V.a+7;A<V.b-6;A+=2.4){let[U,N]=gd(A),H=(T()-.5)*U*1.5,tt=Math.sqrt(Math.max(.05,1-(H/U)**2));M(A,H,N*tt*1+.3,[.55+T()*.7,.6+T()*1.1*(N>10?1.6:1)],-1,[.2,.5,.8,0],T())}}let R=new qe(new Float32Array(g.length*4),4);_.setAttribute("gl",R);let E=new Mn(_,le({side:ye,u:{uRn:{value:n.rk_n},uRd:{value:n.rk_d}},v:"in float k;in vec4 gl;out vec3 vW,vN;out float vK;flat out vec4 vG;void main(){vK=k;vG=gl;mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);vW=w.xyz;vN=mat3(m)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",f:"in vec3 vW,vN;in float vK;flat in vec4 vG;void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);if(dot(n,v)<0.)n=-n;float nv=max(dot(n,v),0.),fr=.04+.96*pow(1.-nv,5.);vec3 par=refract(-v,n,.76);float z=texture(uNoise,vW.xy*.9+par.xy*.3+vW.z*.4).b;vec3 ice=mix(vec3(.10,.38,.62),vec3(.62,.86,.97),sat(z*.8+(1.-vK)*.2));vec3 c=ice*(irr(n)*.5+irr(vec3(0,1,0))*.4);c+=envSpec(reflect(-v,n),.1)*fr*.8;c+=vG.rgb*vG.w*(1.6+3.2*pow(nv,1.6)*(.5+z)+1.4*(1.-vK))*(1.+.12*sin(uTime*1.7+vW.z))*1.5;c+=vG.w<.5?ice*(.05+.22*pow(1.-nv,2.))*vec3(.45,.7,1.1):vec3(0.);oC=vec4(air(c,vW),1.);}"}),g.length);g.forEach(([V,A],U)=>{E.setMatrixAt(U,V),R.setXYZW(U,...A)}),E.frustumCulled=!1,e.add(E),e.userData.cx=E;let L=V=>{let A=new pe;for(let U of["position","normal","k"]){let N=_.attributes[U];A.setAttribute(U,new de(N.array.slice(0,V*N.itemSize),N.itemSize))}return A},G=u.length/3/5;g.length=0;for(let V of Je)if(V.k==="bridge")for(let A=V.a+5;A<V.b-3;A+=3.1)for(let U of[-1,1]){let N=T();M(A+N*.8,U*(5.95+T()*.15),.18,[.62+N*.35,.5+N*N*.75],1,[.1,.38,.75,.16],N)}for(let[V,A,U]of[[-15,6,3.4],[-12,6.9,2.5],[-18,6.7,1.9]])for(let N of[-1,1])M(ke+4+V,N*A,-.1,[1.6,U],1,N>0?[.1,.72,1.5,1]:[.5,.12,1.6,1],T());let P=L(G),F=new qe(new Float32Array(g.length*4),4);P.setAttribute("gl",F);let z=new Mn(P,E.material,g.length);g.forEach(([V,A],U)=>{z.setMatrixAt(U,V),F.setXYZW(U,...A)}),z.frustumCulled=!1,e.add(z)}let h=new B;return e.userData.up=u=>{for(let d of e.children)if(d.isMesh&&!d.isInstancedMesh){let m=d.geometry.boundingSphere;d.renderOrder=.3+.4*Math.min(1,Math.max(0,h.copy(m.center).distanceTo(ie.uCam.value)-m.radius)/1200)+(d.userData.m?.02:0)}let f=null;for(let d of Ws)!f&&u<d.b+60&&(f=d);if(ie.uCA.value.w=f?1:0,e.userData.cx.visible=!!f,f){let d=Zt(f.a,0,0),m=Zt(f.b,0,0),p=nt.th(f.a),_=nt.th(f.b);ie.uCA.value.set(d.x,d.y,d.z,1),ie.uCB.value.set(m.x,m.y,m.z,0),ie.uCT.value.set(Math.sin(p),-Math.cos(p),Math.sin(_),-Math.cos(_))}},e}var Dn={LU:.47,bones:["pel","spi","che","nk1","nk2","head","jaw","fuL","flL","fpL","fuR","flR","fpR","huL","hlL","hmL","hpL","huR","hlR","hmR","hpR"],J:{pel:[0,.2632,-.1598],spi:[0,.2726,-.047],che:[0,.2914,.0564],nk1:[0,.3666,.094],nk2:[0,.4183,.1222],head:[0,.47,.1457],jaw:[0,.47,.2115],fuL:[.0776,.2444,.094],flL:[.086,.141,.0916],fpL:[.0893,.0611,.1104],fuR:[-.0776,.2444,.094],flR:[-.086,.141,.0916],fpR:[-.0893,.0611,.1104],huL:[.0799,.235,-.1551],hlL:[.1001,.1692,-.1175],hmL:[.0978,.1057,-.1951],hpL:[.0978,.0564,-.1716],huR:[-.0799,.235,-.1551],hlR:[-.1001,.1692,-.1175],hmR:[-.0978,.1057,-.1951],hpR:[-.0978,.0564,-.1716]},eye:[[-.1049,.5039,.3104],[.1052,.5044,.3103]],eyeD:[[-.2273,.0617,.9719],[.2207,.0484,.9741]],er:.068,nose:[0,.4665,.3956],mouth:[0,.4416,.4084],H:[0,.517,.1692],hr:1.13,top:[0,.7,.125]},Y2=[{id:"mag",n:"Magnet",t:"Coins fly to him for longer",v:[9,10.5,12,13.5,15,17],u:" s"},{id:"fly",n:"Wings",t:"He stays in the air for longer",v:[6.2,6.8,7.4,8,8.6,9.4],u:" s"},{id:"horn",n:"Golden horns",t:"The charge lasts longer",v:[2.3,2.6,2.9,3.2,3.5,3.9],u:" s"},{id:"wool",n:"Golden wool",t:"Fewer coins until he can fly",v:[90,84,78,72,66,60],u:" coins"},{id:"luck",n:"Lucky bell",t:"Extra coins after every run",v:[0,10,20,30,40,50],u:"%"}],Z2=2,J2=(n,t)=>Math.round(((t<2e3?400:t<3e3?800:1e3)+200*n)*(1+.25*Math.min(4,en.k))/50)*50,at=n=>[n>>16&255,n>>8&255,n&255].map(t=>Math.pow(t/255,2.2)),im={hero:[{id:"pip",n:"Pip the lamb",sn:"Pip",p:0,k:0},{id:"goat",n:"Chunnu the goat",sn:"Chunnu",p:3e3,k:1,c:[at(16050907),at(7622714),at(4008482)],i:[at(8018462),at(14727228)],no:at(12024428)},{id:"bunny",n:"Momo the bunny",sn:"Momo",p:4e3,k:2,c:[at(13081202),at(16511976),at(15784388)],i:[at(3810326),at(10115628)],no:at(14977682)},{id:"cat",n:"Billi the kitten",sn:"Billi",p:6e3,k:3,c:[at(10920870),at(16315631),at(5065298)],i:[at(2058826),at(10477674)],no:at(14715536)},{id:"bear",n:"Bhalu the bear",sn:"Bhalu",p:8e3,k:4,c:[at(9394739),at(14464392),at(4860954)],i:[at(3021326),at(9065510)],no:at(3350812)},{id:"fox",n:"Rusty the fox",sn:"Rusty",p:1e4,k:5,c:[at(15234858),at(16643562),at(3942434)],i:[at(6962448),at(15771706)],no:at(2759706)},{id:"panda",n:"Dodo the panda",sn:"Dodo",p:12e3,k:6,c:[at(16315628),at(16315628),at(2828848)],i:[at(2759186),at(8014374)],no:at(2761766)},{id:"tiger",n:"Sheru the tiger",sn:"Sheru",p:16e3,k:7,c:[at(15766318),at(16643302),at(2759962)],i:[at(5917200),at(15913546)],no:at(14250618)},{id:"uni",n:"Stella the unicorn",sn:"Stella",p:25e3,k:8,c:[at(16512763),at(14271732),at(12033e3)],i:[at(4864666),at(11060479)],no:at(15114428)}],boot:[{id:"none",n:"No boots",p:0,k:0,a:[0,0,0],b:[0,0,0]},{id:"rain",n:"Rain boots",p:700,k:1,a:at(16040476),b:at(16774344)},{id:"red",n:"Red boots",p:700,k:1,a:at(13115436),b:at(16777215)},{id:"snowb",n:"Winter boots",p:1200,k:2,a:at(6965812),b:at(16050904)},{id:"run",n:"Running shoes",p:1800,k:3,a:at(1929184),b:at(16777215)},{id:"neonb",n:"Neon steps",p:3200,k:4,a:at(1446943),b:at(2424784)},{id:"lava",n:"Fire steps",p:4500,k:4,a:at(1839632),b:at(16738842)},{id:"goldb",n:"Golden boots",p:7500,k:5,a:at(15906362),b:at(16773304)}],scarf:[{id:"red",n:"Pip’s own",p:0,k:0,a:[.78,.055,.055],b:[.86,.8,.7],e:[.86,.8,.7]},{id:"sea",n:"Deep sea",p:600,k:0,a:at(1337016),b:at(15266559),e:at(15266559)},{id:"moss",n:"Moss",p:600,k:0,a:at(3112254),b:at(15919044),e:at(15919044)},{id:"candy",n:"Candy cane",p:1200,k:1,a:at(14164012),b:at(16774894),e:at(14164012)},{id:"bee",n:"Honey bee",p:1200,k:1,a:at(16167452),b:at(2824980),e:at(2824980)},{id:"night",n:"Starry night",p:2400,k:2,a:at(1451102),b:at(16763210),e:at(16763210)},{id:"rainbow",n:"Rainbow",p:4e3,k:3,a:at(15220794),b:at(16777215),e:at(16777215)},{id:"peaks",n:"Summit knit",win:"snow",k:4,a:at(1916792),b:at(16186111),e:at(14164012)},{id:"tuki",n:"Tuki’s feathers",win:"jungle",k:5,a:at(954246),b:at(16742942),e:at(16765786)},{id:"spark",n:"City lights",win:"neon",k:6,a:at(1315366),b:at(2679039),e:at(16727976)},{id:"cloud",n:"Cloud and rainbow",win:"sky",k:7,a:at(4891366),b:at(16777215),e:at(16777215)},{id:"scale",n:"Fish scales",win:"coral",k:8,a:at(814982),b:at(5824716),e:at(16741216)},{id:"ember",n:"Living lava",win:"volcano",k:9,a:at(2760734),b:at(16730634),e:at(16757800)},{id:"moon",n:"Moon and leaves",win:"forest",k:10,a:at(1394236),b:at(16183240),e:at(8378762)},{id:"kilim",n:"Desert weave",win:"desert",k:11,a:at(12142634),b:at(16113846),e:at(2075046)},{id:"lantern",n:"Lantern silk",win:"wall",k:12,a:at(10359328),b:at(16171599),e:at(16742942)},{id:"berry",n:"Blueberry",p:600,k:0,a:at(4861839),b:at(15787775),e:at(15787775)},{id:"peach",n:"Peach",p:600,k:0,a:at(15895132),b:at(16774374),e:at(16774374)},{id:"minty",n:"Mint candy",p:1200,k:1,a:at(2074762),b:at(16187385),e:at(2074762)},{id:"rosy",n:"Rose stripes",p:1200,k:1,a:at(14703242),b:at(16773365),e:at(14703242)},{id:"desk",n:"Red stars",p:2400,k:2,a:at(9049120),b:at(16771504),e:at(16771504)},{id:"dawnst",n:"Dawn stars",p:2400,k:2,a:at(3108746),b:at(16761048),e:at(16761048)}],wool:[{id:"white",n:"Snow white",p:0,a:[1,1,1],s:0},{id:"honey",n:"Honey cream",p:900,a:at(16766362),s:0,g:[1,.25,.03]},{id:"rose",n:"Rose",p:1800,a:at(16755132),s:0,g:[.9,.08,.25]},{id:"storm",n:"Storm grey",p:1800,a:at(9147558),s:0,g:[.05,.38,.95]},{id:"mint",n:"Sea mint",p:2600,a:at(9429967),s:0,g:[.03,.58,.38]},{id:"cocoa",n:"Cocoa",p:2600,a:at(8014384),s:0,g:[1,.4,.03]},{id:"galaxy",n:"Midnight stars",p:8e3,a:at(2897527),s:1,g:[.4,.11,.95]},{id:"sky",n:"Sky blue",p:1800,a:at(11064567),s:0,g:[.05,.45,1]},{id:"lilac",n:"Lilac",p:2600,a:at(13480690),s:0,g:[.45,.15,.95]},{id:"coal",n:"Coal",p:3500,a:at(3816002),s:0,g:[1,.3,.03]},{id:"sunset",n:"Sunset stars",p:9e3,a:at(14710874),s:1,g:[1,.35,.05]},{id:"frost",n:"Frost stars",p:9e3,a:at(13626111),s:1,g:[.1,.6,1]}],wing:[{id:"dawn",n:"Golden tips",p:0,a:[.9,.86,.78],b:[.98,.6,.2],g:[1,.55,.12]},{id:"dove",n:"White dove",p:900,a:[.92,.92,.92],b:[.96,.97,1],g:[.25,.3,.4]},{id:"ice",n:"Ice crystal",p:2200,a:at(13495295),b:at(3121407),g:[.1,.62,1.5]},{id:"parrot",n:"Parrot",p:2200,a:at(1615192),b:at(15877420),g:[.7,.12,.05]},{id:"raven",n:"Raven",p:3500,a:at(2762048),b:at(8077284),g:[.55,.18,1.5]},{id:"phoenix",n:"Phoenix",p:6e3,a:at(16761402),b:at(15743500),g:[2.6,.62,.04]},{id:"rosew",n:"Rose gold",p:3500,a:at(16242383),b:at(14250108),g:[.8,.2,.2]},{id:"forestw",n:"Forest spirit",p:4500,a:at(13625512),b:at(3115594),g:[.15,1.1,.3]},{id:"night",n:"Night sky",p:8e3,a:at(2304618),b:at(8376575),g:[.2,.7,2.4]}],trail:[{id:"none",n:"No trail",p:0,k:0},{id:"gold",n:"Gold dust",p:900,k:3},{id:"snowf",n:"Snow stars",p:1500,k:4},{id:"petal",n:"Rose petals",p:1500,k:8},{id:"glow",n:"Fireflies",p:2400,k:5},{id:"star",n:"Shooting stars",p:3600,k:6},{id:"arc",n:"Rainbow dust",p:5500,k:7}]},$2=n=>{let t=[],e=[],i=[],s=[],r=[],a=[],l=(P,F,z)=>Math.min(F,Math.max(P,z)),o=(P,F,z)=>P.map((V,A)=>V+(F[A]-V)*z),h=n.k,[u,f,d]=n.c,m=(P,F,z)=>(z=l(0,1,(z-P)/(F-P)),z*z*(3-2*z)),p=(P,F,z,V,A,U,N)=>{let H=t.length/3;for(let tt=0;tt<=P;tt++)for(let j=0;j<=F;j++){let ot=tt/P,Y=j/F*6.283185,_t=z(ot,Y),Z=V(ot,Y,_t),dt=l(0,1,A?A(ot,Y):0);t.push(..._t),s.push(...Z.map(ut=>Math.round(255*Math.sqrt(l(0,1,ut)))),N),i.push(Math.round(dt*255),255,N>150?0:255,255),r.push(U)}for(let tt=0;tt<P;tt++)for(let j=0;j<F;j++){let ot=H+tt*(F+1)+j,Y=[ot,ot+1,ot+F+1,ot+1,ot+F+2,ot+F+1];e.push(...Y),A&&a.push(...Y)}p.L.push([H,P,F])};p.L=[];let _=(...P)=>new B(...P),g=5,v=0,y=(P,F)=>{let z=_(Math.sin(F.tilt)*P,Math.cos(F.tilt)*Math.cos(F.bk),-Math.sin(F.bk)).normalize(),V=_(Math.cos(F.tilt),-Math.sin(F.tilt)*P,0).normalize(),A=_().crossVectors(V,z).normalize();A.z<0&&A.negate(),V.applyAxisAngle(z,-(F.turn||0)*P),A.applyAxisAngle(z,-(F.turn||0)*P);let U=(N,H)=>{let tt=F.w(N),j=Math.sin(H),ot=Math.cos(H),Y=j>0?j*F.t*(1-(F.cup??1.7)*(1-ot*ot))*Math.min(1,N*8):j*F.t*1.1,_t=ot*tt,Z=N*F.L,dt=(F.curl||0)*N*N;return[F.at[0]*P+z.x*Z+V.x*_t+A.x*(Y+dt),F.at[1]+z.y*Z+V.y*_t+A.y*(Y+dt),F.at[2]+z.z*Z+V.z*_t+A.z*(Y+dt)]};p(F.nu||16,20,U,(N,H)=>{let tt=m(.3,.55,Math.sin(H))*m(.04,.16,N)*(1-m(.86,.95,N)),j=F.tip?o(F.col,F.tip,m(.62,.8,N)):F.col;return o(j,F.inn,tt)},(N,H)=>(F.fur??.5)*(Math.sin(H)>.4?.25:1),g,77)},b=(P,F,z,V,A,U,N=26,H=14)=>{let tt=new Nr(P.map(ot=>_(...ot))),j=tt.computeFrenetFrames(N,!1);p(N,H,(ot,Y)=>{let _t=Math.round(ot*N),Z=tt.getPoint(ot),dt=F(ot,Y),ut=j.normals[_t],Mt=j.binormals[_t],Ct=Math.cos(Y)*dt,Ut=Math.sin(Y)*dt;return[Z.x+ut.x*Ct+Mt.x*Ut,Z.y+ut.y*Ct+Mt.y*Ut,Z.z+ut.z*Ct+Mt.z*Ut]},z,V,A,U)},w=(P,F,z,V,A,U)=>p(12,16,(N,H)=>{let tt=N*Math.PI;return[P[0]+F[0]*Math.sin(tt)*Math.cos(H),P[1]+F[1]*Math.cos(tt),P[2]+F[2]*Math.sin(tt)*Math.sin(H)]},()=>z,V,A,U),S=P=>F=>P*Math.pow(Math.max(0,1-F),.62)*(1+.35*Math.sin(F*3.1))+.0015,M=P=>F=>P*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,F*1.35-.35),2)))*(.82+.18*Math.min(1,F*3)),x=at(15774892),T=(P,F,z)=>V=>Math.max(8e-4,(P+(F-P)*m(0,.45,V))*(1-m(z,1,V)*.985));if(h===1){for(let P of[1,-1])b([[P*.062,.735,.17],[P*.078,.8,.15],[P*.1,.85,.105],[P*.112,.868,.05]],F=>.024*(1-F*.9)*(1+.08*Math.sin(F*46)),F=>o(at(9271910),at(4010538),F),0,g,160);b([[0,.385,.375],[0,.35,.392],[0,.318,.385],[0,.3,.372]],T(.026,.022,.35),()=>f,()=>.9,g,77,14,12),b([[0,.3,-.29],[0,.345,-.34],[0,.395,-.355]],T(.034,.034,.4),P=>o(u,f,m(.3,.7,P)),()=>.9,v,102)}if(h===2){for(let P of[1,-1])y(P,{at:[.092,.72,.075],L:.36,w:F=>.056*Math.pow(Math.sin(Math.PI*(.1+.9*F)),.62)+.001,t:.018,tilt:.2,bk:.16,curl:-.05,turn:.25,col:u,inn:at(15907248),fur:.4,nu:24});w([0,.3,-.35],[.072,.07,.068],f,()=>1,v,102)}if(h===3){for(let P of[1,-1])y(P,{at:[.122,.705,.085],L:.165,w:S(.074),t:.024,tilt:.3,bk:.02,turn:.3,col:u,tip:d,inn:x,fur:.42});b([[0,.29,-.29],[.02,.335,-.41],[.05,.455,-.485],[.035,.585,-.47],[-.015,.65,-.41]],P=>.027*(1-.25*P)*Math.sqrt(Math.max(0,1-Math.pow(m(.93,1,P),2))),P=>o(u,d,m(.1,.4,Math.sin(P*34))*.8*(P<.86?1:0)+(P>=.86?1:0)),()=>.62,v,102,40)}if(h===4){for(let P of[1,-1])y(P,{at:[.15,.695,.075],L:.125,w:M(.07),t:.026,tilt:.52,bk:0,turn:.25,cup:1.35,col:u,inn:f,fur:.6});w([0,.31,-.335],[.042,.042,.04],u,()=>1,v,102)}if(h===5){for(let P of[1,-1])y(P,{at:[.118,.7,.085],L:.205,w:S(.08),t:.026,tilt:.26,bk:.02,turn:.3,col:u,tip:d,inn:f,fur:.5});b([[0,.285,-.28],[0,.3,-.4],[0,.375,-.515],[0,.505,-.575],[0,.64,-.555]],P=>(.026+.066*m(.05,.55,P))*Math.sqrt(Math.max(0,1-Math.pow(m(.6,1,P),2)))+6e-4,(P,F)=>o(u,f,m(.66,.74,P+.02*Math.sin(F*5))),()=>1,v,102,34,18)}if(h===6){for(let P of[1,-1])y(P,{at:[.152,.69,.07],L:.135,w:M(.076),t:.028,tilt:.56,bk:0,turn:.2,cup:1.2,col:d,inn:o(d,[.12,.11,.12],.5),fur:.7});w([0,.31,-.335],[.046,.044,.042],u,()=>1,v,102)}if(h===7){for(let P of[1,-1])y(P,{at:[.146,.695,.075],L:.128,w:M(.07),t:.026,tilt:.5,bk:0,turn:.25,cup:1.35,col:d,inn:f,fur:.55});b([[0,.29,-.29],[0,.315,-.42],[.03,.42,-.525],[.03,.56,-.535],[-.01,.65,-.475]],P=>.031*Math.sqrt(Math.max(0,1-Math.pow(m(.92,1,P),2)))+4e-4,P=>P>.86?d:o(u,d,m(.15,.45,Math.sin(P*38))),()=>.6,v,102,44)}if(h===8){let P=at(16169274),F=at(16773312),z=[15891112,16228962,16178282,8314012,7124212,10979566].map(at),V=A=>{A=(A%1+1)%1*6;let U=Math.floor(A);return o(z[U],z[(U+1)%6],m(.25,.75,A-U))};b([[0,.725,.205],[0,.805,.255],[0,.885,.305],[0,.965,.355]],(A,U)=>.036*(1-A*.94)*(1+.1*Math.sin(A*34-U)),(A,U)=>o(P,F,.5+.5*Math.sin(A*34-U)),0,g,160,44,16);for(let A of[1,-1])y(A,{at:[.118,.705,.07],L:.13,w:U=>.04*Math.pow(Math.sin(Math.PI*(.18+.82*U)),.8)+.001,t:.018,tilt:.32,bk:.02,turn:.35,col:u,inn:x,fur:.4});b([[0,.775,.15],[0,.822,.075],[0,.815,-.02],[0,.745,-.105],[0,.63,-.15],[0,.5,-.15],[0,.4,-.125]],(A,U)=>(.012+.05*m(0,.16,A))*(1-m(.62,1,A)*.93)*(1+.13*Math.sin(U*7+A*16)),(A,U)=>V(A*1.15+.06*Math.sin(U*3)),()=>1,g,77,46,22),b([[0,.3,-.28],[0,.35,-.38],[.01,.33,-.5],[.02,.24,-.565],[.03,.15,-.575]],A=>(.022+.05*m(.05,.45,A))*(1-m(.45,1,A)*.93),(A,U)=>V(U/6.283+A*.35),()=>1,v,102,34,20)}let R=new pe;R.setAttribute("position",new de(new Float32Array(t),3)),R.setIndex(new de(new Uint16Array(e),1)),R.computeVertexNormals();{let P=R.attributes.normal,F=R.attributes.position,z=_(),V=_();for(let[A,U,N]of p.L)for(let H=0;H<=U;H++){let tt=A+H*(N+1),j=tt+N;z.fromBufferAttribute(P,tt).add(V.fromBufferAttribute(P,j)).normalize(),P.setXYZ(tt,z.x,z.y,z.z),P.setXYZ(j,z.x,z.y,z.z)}for(let[A,U,N]of p.L){let H=_(),tt=(U+1)*(N+1),j=0;for(let ot=0;ot<tt;ot++)H.add(z.fromBufferAttribute(F,A+ot));H.multiplyScalar(1/tt);for(let ot=0;ot<tt;ot++)j+=z.fromBufferAttribute(F,A+ot).sub(H).dot(V.fromBufferAttribute(P,A+ot));if(j<0){for(let Y=0;Y<tt;Y++)V.fromBufferAttribute(P,A+Y),P.setXYZ(A+Y,-V.x,-V.y,-V.z);p.L.flip=1;let ot=R.index.array;for(let Y=0;Y<ot.length;Y+=3)if(ot[Y]>=A&&ot[Y]<A+tt){let _t=ot[Y+1];ot[Y+1]=ot[Y+2],ot[Y+2]=_t}for(let Y=0;Y<a.length;Y+=3)if(a[Y]>=A&&a[Y]<A+tt){let _t=a[Y+1];a[Y+1]=a[Y+2],a[Y+2]=_t}}}}let E=r.length,L=new Uint8Array(E*4),G=new Uint8Array(E*4);for(let P=0;P<E;P++)L[P*4]=r[P],G[P*4]=255;return R.setAttribute("ex",new de(new Uint8Array(i),4,!0)),R.setAttribute("col",new de(new Uint8Array(s),4,!0)),R.setAttribute("bi",new de(L,4,!1)),R.setAttribute("bw",new de(G,4,!0)),R.userData.fi=new de(new Uint16Array(a),1),R},Os=(n,t)=>im[n].find(e=>e.id===t)||im[n][0],on=(n=0,t=0,e=0)=>new B(n,t,e),ka=Dn.bones,An=Dn.LU,Gm={pel:null,spi:"pel",che:"spi",nk1:"che",nk2:"nk1",head:"nk2",jaw:"head"};for(let n of["L","R"])Object.assign(Gm,{["fu"+n]:"che",["fl"+n]:"fu"+n,["fp"+n]:"fl"+n,["hu"+n]:"pel",["hl"+n]:"hu"+n,["hm"+n]:"hl"+n,["hp"+n]:"hm"+n});var un=n=>n*n*(3-2*n),nn=n=>Math.min(1,Math.max(0,n)),Tt=(n,t,e)=>n+(t-n)*e,oi=(n,t,e,i)=>Tt(n,t,1-Math.exp(-e*i)),oe=Math.sin,os=Math.cos,nl=Math.PI,mr=nl*2,ll=n=>n.toFixed(5),Rd=n=>`vec3(${n.map(ll).join()})`,Xr=n=>[n>>16&255,n>>8&255,n&255].map(t=>Math.pow(t/255,2.2)),PS=Rd(Xr(16757575)),j2=`float erK(vec3 p){return uHk>1.5?0.:smoothstep(.185,.250,abs(p.x))*smoothstep(.36,.42,p.y)*smoothstep(-.14,-.06,p.z);}
vec3 erR(vec3 q,float s,float k){float a=uEr.x*s*k+uEr.z*k,b=uEr.y*s*k;float c=cos(a),d=sin(a);q.xy=vec2(q.x*c-q.y*d,q.x*d+q.y*c);c=cos(b);d=sin(b);q.xz=vec2(q.x*c-q.z*d,q.x*d+q.z*c);return q;}
vec3 rest(vec3 p,vec4 c,vec3 n,vec4 e){{float k=erK(p);if(k>0.){float s=sign(p.x);vec3 o=vec3(s*.19,.56,.10);k*=.55+.45*smoothstep(.22,.40,abs(p.x));p=o+erR(p-o,s,k);}else if(uHk>1.5){float h=max(p.y-.68,0.);p.z-=uEr.y*h*1.1;p.x+=uEr.z*h*1.2;p.y+=uEr.x*h*.35;}
p+=uWl*e.z*smoothstep(.10,.34,p.y)*(.55+.9*sin(p.x*17.+p.y*23.+p.z*13.)*sin(p.x*17.+p.y*23.+p.z*13.));}if(uHk>.5){if(c.a<.25||c.a>.75){float hd=1.-smoothstep(.27,.33,length(p-vec3(0.,.55,.14)));if(uHk>1.5&&p.y>.36&&p.z>-.12){float k=smoothstep(.205,.25,abs(p.x));p=mix(p,vec3(sign(p.x)*.215,.56,.10),k);}if(p.y<.44)p.z=max(p.z,-.318);p-=n*(e.w-.50)*uFz*e.z*mix(.8,1.,hd);}else if(c.a>.36&&c.a<.45){float d=length(p-vec3(0.,.30,-.30));p.x+=sin(uTime*4.2-d*7.)*d*d*.85;p.y+=sin(uTime*2.7-d*5.)*d*d*.22;}}
if(uBk>.5&&p.y<.092&&c.a<.25||uBk>.5&&p.y<.092&&c.a>.75){float s=smoothstep(.092,.080,p.y);p+=n*(.0085*s+.0045*smoothstep(.066,.078,p.y));}return p;}
vec3 restN(vec3 p,vec4 c,vec3 n,vec4 e){float ek=erK(p);if(ek>0.)n=erR(n,sign(p.x),ek);if(uHk>.5&&c.a<.25){float hd=1.-smoothstep(.27,.33,length(p-vec3(0.,.55,.14)));vec3 h=normalize(p-vec3(0.,.55,.14)),b=normalize((p-vec3(0.,.26,-.09))*vec3(1.,1.,.45));n=normalize(mix(n,mix(b,h,hd),.72*e.z*smoothstep(.10,.18,p.y)));}return n;}`,Kf="uniform mat4 uB[21];uniform float uHk,uFz,uBk;uniform vec3 uEr,uWl;in vec4 bi,bw;"+j2+"mat4 skin(){vec4 k=bw/(bw.x+bw.y+bw.z+bw.w);return uB[int(bi.x+.5)]*k.x+uB[int(bi.y+.5)]*k.y+uB[int(bi.z+.5)]*k.z+uB[int(bi.w+.5)]*k.w;}",sm=`uniform float uGold,uFl,uBr,uWs;uniform vec3 uWc,uGc;
#define GOLD uGc

uniform float uHk,uBk;uniform vec3 uH1,uH2,uH3,uBa,uBb;
float bar(float x,float w){return smoothstep(w,w+.25,sin(x));}
vec3 coat(vec3 p,vec4 c,vec3 al){if(c.a>.25&&c.a<.75)return c.rgb*c.rgb*.92;float ax=abs(p.x),hd=1.-smoothstep(.28,.32,length(p-vec3(0.,.55,.14)));float nz=texture(uNoise,p.xy*1.7+p.z*1.1).b,nf=texture(uNoise,p.xy*7.+p.z*5.).g-.5;
 float mz=1.-smoothstep(.088,.118,length((p-vec3(0.,.440,.375))*vec3(.80,1.12,.75))+nf*.03),ck=1.-smoothstep(.085,.135,length(vec3(ax,p.yz)-vec3(.150,.405,.290))+nf*.04),ch=(1.-hd)*smoothstep(.05,.17,p.z)*(1.-smoothstep(.07,.13,ax+nf*.05)),be=(1.-hd)*(1.-smoothstep(.135,.175,p.y+nf*.03))*(1.-smoothstep(.09,.15,ax)),lg=(1.-hd)*(1.-smoothstep(.080,.115,p.y+nf*.03));vec3 o=uH1;
 if(uHk<1.5){float k=smoothstep(.50,.56,texture(uNoise,p.zy*.27+vec2(.33,.1)+p.x*.17).b+nf*.05);o=mix(uH1,uH2,k*(1.-mz));o=mix(o,uH2,(1.-smoothstep(.02,.055,length(vec2(max(ax-.0,0.),0.))+nf*.03))*0.);}
 else if(uHk<2.5){o=mix(o,uH2,max(max(mz,ck*.8),max(ch,max(be,lg))));o*=.90+.2*nz;}
 else if(uHk<3.5||uHk>6.5&&uHk<7.5){float tg=step(6.5,uHk);float s=(1.-hd)*bar(p.z*mix(52.,46.,tg)+sin(p.y*17.+nz*4.)*1.1+nz*4.,mix(.18,.05,tg))*smoothstep(.10,.16,p.y)*(1.-ch);float fr=hd*smoothstep(.60,.64,p.y)*bar(p.x*mix(62.,56.,tg)+1.57,.25)*smoothstep(-.12,.0,p.z)*(1.-smoothstep(.11,.14,ax));float sd=hd*smoothstep(.165,.20,ax)*bar(p.y*58.+p.z*12.,.15)*(1.-ck);float bk=hd*smoothstep(-.02,-.07,p.z)*bar(p.y*44.+sin(p.x*16.)*1.2,.10);s=max(max(s,fr),max(sd,bk));float w=max(max(mz,ck*tg),max(ch,max(be,lg*(1.-tg*.7))));o=mix(o,uH3,s*mix(.72,.94,tg)*(1.-w));o=mix(o,uH2,w);}
 else if(uHk<4.5){o=mix(o,uH2,max(mz,(1.-smoothstep(.012,.03,abs(length(vec2(ax*.9,p.y-.40))-.13)))*ch*step(p.y,.345)));o*=.86+.3*nz;}
 else if(uHk<5.5){float up=(1.-hd)*(1.-smoothstep(.105,.150,p.y+nf*.04));o=mix(o,uH2,max(max(mz,ck),max(ch,be)));o=mix(o,uH3,up*(1.-be));o*=.92+.16*nz;}
 else if(uHk<6.5){float fl=(1.-hd)*max((1.-smoothstep(.055,.085,abs(p.z-.075)+nf*.03)),(1.-smoothstep(.155,.19,p.y+nf*.03))*(1.-be*.0));vec2 e=vec2(ax-.112,p.y-.492);e=vec2(e.x*.82+e.y*.57,e.y*.82-e.x*.57);float ey=hd*(1.-smoothstep(.074,.092,length(e*vec2(1.12,.86))+nf*.012))*smoothstep(.12,.2,p.z);o=mix(o,uH3,max(fl,ey));}
 else{o=mix(o,uH2,max(lg,hd*smoothstep(.36,.42,p.z)*.55));o=mix(o,uH3,(1.-hd)*(1.-smoothstep(.055,.08,p.y)));o*=mix(vec3(1.),vec3(1.0,.95,1.03),nz);}
 /* warm cheeks stay */o=mix(o,vec3(.86,.30,.26),sat((al.r-al.g-.16)*2.2)*.42*hd*step(.2,p.z)*(uHk>5.5&&uHk<6.5?.5:1.));return o*.94;}
vec3 boot(vec3 p){float cu=smoothstep(.066,.070,p.y);if(uBk<1.5)return mix(uBa,uBb,cu);if(uBk<2.5)return mix(uBa*(.8+.4*texture(uNoise,p.xz*9.).g),uBb,cu);if(uBk<3.5)return mix(mix(uBb,uBa,smoothstep(.016,.019,p.y)),uBb,smoothstep(.35,.6,sin(p.y*150.+p.z*90.))*step(.03,p.y)*(1.-cu));if(uBk<4.5)return mix(uBa,uBb,max(cu,1.-smoothstep(.004,.008,abs(p.y-.018))));return mix(uBa,uBb,cu);}
vec3 bootGl(vec3 p){if(uBk<3.5||uBk>4.5)return vec3(0.);float l=max(smoothstep(.066,.070,p.y),1.-smoothstep(.003,.009,abs(p.y-.018)));return uBb*l*(1.6+.5*sin(uTime*5.+p.z*40.));}
vec3 wool(vec3 al,vec3 n,vec3 v,float sv,float ao,float m,float fz){float nl=dot(n,uSun),nv=max(dot(n,v),0.);float g=m*uGold;float w=sat(nl*.62+.38);vec3 b=al/3.14159;
 vec3 c=uSunC*sv*b*w*mix(.94,1.06,fz);vec3 sh=mix(vec3(1.),al*.55+.45,.7);c+=irr(normalize(n+vec3(0.,.25,0.)))*b*ao*1.06*sh;c+=irr(vec3(0.,1.,0.))*b*.16*ao;
 float rm=pow(1.-nv,3.);float th=pow(sat(dot(-v,uSun)*.5+.5),2.);c+=(irr(n)*.10+uSunC*mix(sv,1.,.35)*th*.085)*mix(vec3(1.),al,.6)*rm*ao;
 if(g>.01){vec3 h=normalize(uSun+v);c+=g*GOLD*(uSunC*sv*min(ggx(max(dot(n,h),0.),.46),4.)*.13+envSpec(reflect(-v,n),.5)*.20*ao)+g*al*uSunC*.004+g*uGc*mix(.30,.36,step(uGc.r,.9))*(.45+.55*ao);}
 if(false)c+=nLight(gP,n)*b*ao*1.15+nLight(gP,normalize(n+v))*rm*.10;
 {/* the lamps and fires of a cave shine on him too */float cq=caveF(uCam);if(cq>.01){vec3 L=cvGlow(uPipP.y,uPipP.x,.5);c+=L*al*cq*ao*(.55+.45*n.y+.35*(1.-nv))*4.4;}}
 return c+uFl*vec3(3.4,1.9,.55)*(.25+rm);}`,K2=`// a small smile drawn on the muzzle
float smile(vec3 r){vec3 q=(r-${Rd(Dn.mouth)})/${ll(An*Dn.hr)};if(q.z<-.12)return 1.;float x=abs(q.x);float l=length(vec2(q.x,max(abs(q.y-.022)-.022,0.)));vec2 p=vec2(x-.036,q.y)/vec2(.036,.026);float a=q.y<.004?abs(length(p)-1.)*.027:length(vec2(x-.072,q.y-.002));return min(l,a);}`,Qf=class{constructor(n,t=8){this.grp=new Pn,this.shells=-1,this.W=ka.map(()=>new Jt),this.S=ka.map(()=>new Jt),this.JM={};for(let h of ka)this.JM[h]=new Jt;this.rot={};for(let h of ka)this.rot[h]=new pn(0,0,0,"YXZ");this.root=new Jt,this.hip=on(),this.gs=1,this.age=.35,this.pop=1,this.stage=0,this.face={blink:0,gx:0,gy:0,lid:1.1},this.wing={open:0,flap:0,lag:0},this.jaw=0,this.jawF=0,this.mouth=on(),this.fwd=on(),this.flash=0,this.gold=0,this.wo=0,this.hn=0,this.a={J:Dn.J,gs:1.27,top:.79},this.u={uHk:{value:0},uFz:{value:.03},uBk:{value:0},uH1:{value:new B(1,1,1)},uH2:{value:new B(1,1,1)},uH3:{value:new B(1,1,1)},uBa:{value:new B},uBb:{value:new B},uB:{value:this.S},uGold:{value:0},uBr:{value:1},uWc:{value:new B(1,1,1)},uWs:{value:0},uGc:{value:new B(...Xr(16757575))},uW1:{value:new B},uW2:{value:new B},uW3:{value:new B},uSc:{value:0},uS1:{value:new B},uS2:{value:new B},uS3:{value:new B},uFl:{value:0},uSh:{value:t},uWo:{value:0},uFp:{value:0},uLg:{value:0},uHn:{value:0},uHg:{value:0},uM:{value:new Jt},uEr:{value:new B},uWl:{value:new B}};let e=n.lamb,[i,s]=new Uint32Array(e,0,2),r=8,a=new pe;for(let[h,u,f,d,m]of[["position",Float32Array,3,!1,4],["normal",Int8Array,4,!0,1],["ex",Uint8Array,4,!0,1],["col",Uint8Array,4,!0,1],["bi",Uint8Array,4,!1,1],["bw",Uint8Array,4,!0,1]])a.setAttribute(h,new de(new u(e,r,i*f),f,d)),r+=i*f*m;a.setIndex(new de(new Uint16Array(e.slice(r,r+s*2)),1)),this.geo0=a;let l=(h,u,f)=>{let d=new Ie(h,u);return d.frustumCulled=!1,d.renderOrder=-1,f&&(d.layers.enable(2),d.userData.dm=f),this.grp.add(d),d};this.add=l,l(a,le({side:ye,u:this.u,v:Kf+"in vec4 ex,col;out vec3 vR,vW,vN;out vec4 vE,vC;void main(){mat4 M=skin();vR=position;vE=ex;vC=col;vec4 w=M*vec4(rest(position,col,normal,ex),1.);vW=w.xyz;vN=mat3(M)*restN(position,col,normal,ex);gl_Position=projectionMatrix*viewMatrix*w;}",f:sm+K2+`in vec3 vR,vW,vN;in vec4 vE,vC;void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);if(!gl_FrontFacing)n=normalize(v+uSun*.55+vec3(0.,.35,0.));float m=vE.z,cav=vE.w;vec3 al=vC.rgb*vC.rgb*.90;if(uHk>.5)al=coat(vR,vC,al);float z=texture(uNoise,vR.xy*4.6+vR.z*2.9).g,z2=texture(uNoise,vR.zy*13.+vR.x*7.).b,z3=texture(uNoise,vR.xz*13.+vR.y*5.).g;
    float cv=smoothstep(.10,.62,cav+(z-.5)*.12);if(uHk>.5)cv=mix(cv,1.,.85);al=mix(al,mix(al*vec3(1.,.985,.955)*uWc,uGc*(.86+.3*cav),uGold)*mix(vec3(.74,.66,.60),vec3(1.),cv),m);al*=.93+.14*z2;
    vec3 nn=normalize(n+(vec3(z2,z,z3)-.5)*mix(.22,.42,m));float sv=sunVis(gl_FrontFacing?vW:vW+v*.25,n,.0016);vec3 c;if(uBk>.5&&vR.y<.092&&(vC.a<.25||vC.a>.75)){float gb=step(4.5,uBk);vec3 bc=boot(vR);c=lit(bc,n,v,mix(uBk<1.5?.22:uBk<2.5?.8:.45,.26,gb),mix(.05,.7,gb),sv,.55+.45*vE.y);c+=gb*bc*envSpec(reflect(-v,n),.3)*.8+bootGl(vR);}else if(vC.a>.5){c=lit(uHk>.5&&vC.a>.75?uH3*.9:vC.rgb*vC.rgb,n,v,.30,.05,sv,vE.y);if(vC.a<.75)c+=vC.rgb*vC.rgb*envSpec(reflect(-v,n),.3)*.55;}else{c=wool(al,nn,v,sv,vE.y*mix(1.,.55+.45*cv,m),m,z2);float d=smile(vR);c=mix(c,vec3(.115,.022,.024)*(irr(n)*.4+uSunC*sv*.12),smoothstep(.0078,.0052,d));}c*=uBr;oC=vec4(air(c,vW),.5);}`}),le({u:this.u,v:Kf+"in vec4 ex,col;void main(){vec4 w=skin()*vec4(rest(position,col,normal,ex),1.);gl_Position=projectionMatrix*viewMatrix*w;}",f:"void main(){oC=vec4(1.);}"})).userData.sg=fs(n,"lamb",a,2);let o=this.geo=new ai;for(let h in a.attributes)o.setAttribute(h,a.attributes[h]);{let h=a.attributes.ex.array,u=fs(n,"lamb",a,1).index.array,f=[];for(let d=0;d<u.length;d+=3)h[u[d]*4]+h[u[d+1]*4]+h[u[d+2]*4]>150&&f.push(u[d],u[d+1],u[d+2]);o.setIndex(new de(new Uint16Array(f),1))}this.fz=l(o,le({a2c:1,u:this.u,v:Kf+"uniform float uSh;in vec4 ex,col;out vec3 vR,vW,vN;out vec4 vE,vC;out float vT;void main(){mat4 M=skin();float t=(float(gl_InstanceID)+1.)/uSh;vT=t;vR=position;vE=ex;vC=col;mat3 m=mat3(M);vec3 n=m*restN(position,col,normal,ex);vec4 w=M*vec4(rest(position,col,normal,ex),1.);w.xyz+=(n+vec3(0.,-.35*t*length(m[0]),0.)+m*uWl*18.*t)*t*ex.x*.0245*(uHk>.5&&col.a<.25?.62:1.)*(uBk>.5?smoothstep(.092,.100,position.y):1.);vW=w.xyz;vN=n;gl_Position=projectionMatrix*viewMatrix*w;}",f:sm+`uniform float uSh;in vec3 vR,vW,vN;in vec4 vE,vC;in float vT;void main(){vec3 q=vR*175.;vec3 c0=floor(q);vec3 h=fract(c0*vec3(.1031,.1030,.0973));h+=dot(h,h.yxz+33.33);h=fract((h.xxy+h.yxx)*h.zyx);float r=length(q-c0-.5-(h-.5)*.45);float hm=.42+.58*h.x;float fw=length(fwidth(q));float a=1.-smoothstep(.0,.52,r/(max(1.-vT/hm,0.)+.001)*.62);a=mix(a,step(h.y,.62*(1.-vT*.8)),smoothstep(.9,2.2,fw));float cov=1.;if(uMS>.5){cov=sat((a-.36)/max(fwidth(a),.10)+.5);if(cov<.08)discard;}else if(a<.38)discard;
    vec3 n=normalize(vN),v=normalize(uCam-vW);float m=vE.z,cv=smoothstep(.10,.62,vE.w);vec3 al=vC.rgb*vC.rgb*.92;if(uHk>.5){al=coat(vR,vC,al);cv=mix(cv,1.,.85);}al=mix(al,mix(al*vec3(1.,.988,.962)*uWc,uGc,uGold)*mix(vec3(.78,.71,.66),vec3(1.),cv),m)*(.90+.18*h.z);float sv=sunFast(vW,n);vec3 wc=wool(al,normalize(n+(h-.5)*.35),v,sv,mix(.80,1.,vT)*vE.y*mix(1.,.6+.4*cv,m),m,h.y)*(.93+.12*vT)*uBr;if(uWs>.01)wc+=uWs*(1.-uGold)*m*step(.968,h.x)*vec3(2.6,2.9,3.8)*(.35+.65*pow(.5+.5*sin(uTime*2.2+h.y*60.),3.))*vT;oC=vec4(air(wc,vW),cov>.98?1.5:cov);}`})),this.eyes(),this.horns(),this.wings(),this.scarf(),this.look({}),this.coatN(t)}look(n){let t=this.u,e=Os("scarf",n.scarf),i=Os("wool",n.wool),s=Os("wing",n.wing);t.uSc.value=e.k,t.uS1.value.fromArray(e.a),t.uS2.value.fromArray(e.b),t.uS3.value.fromArray(e.e),t.uWc.value.fromArray(i.a),t.uWs.value=i.s,t.uGc.value.fromArray(i.g||Xr(16757575)),t.uW1.value.fromArray(s.a),t.uW2.value.fromArray(s.b),t.uW3.value.fromArray(s.g),this.trail=Os("trail",n.trail).k,this.boots_(Os("boot",n.boot)),this.hero_(Os("hero",n.hero))}boots_(n){let t=this.u;t.uBk.value=n.k,t.uBa.value.fromArray(n.a),t.uBb.value.fromArray(n.b)}hero_(n){if(this.eK===n.k)return;let t=this.u,e=this.grp.children;this.eK=n.k,t.uHk.value=n.k;for(let h of this.eP||[])this.grp.remove(h);if(this.eG&&(this.eG.dispose(),this.eB.dispose()),this.eP=null,this.eG=null,this.eu.uI1.value.fromArray(n.i?n.i[0]:Xr(7226658)),this.eu.uI2.value.fromArray(n.i?n.i[1]:Xr(16763776)),this.no.value.fromArray(n.no||[.74,.27,.27]),!n.k)return;["uH1","uH2","uH3"].forEach((h,u)=>t[h].value.fromArray(n.c[u]));let i=$2(n),s=e[0],r=this.eB=i,a=this.eG=new ai;for(let h in r.attributes)a.setAttribute(h,r.attributes[h]);a.setIndex(r.userData.fi),a.instanceCount=this.shells>0?this.shells:3;let l=this.add(r,s.material,s.userData.dm),o=this.add(a,this.fz.material);l.visible=s.visible,o.visible=this.fz.visible,this.eP=[l,o]}coatN(n){n=n>14?9:n>9?5:3,n!==this.shells&&(this.shells=n,this.u.uSh.value=n,this.geo.instanceCount=n,this.eG&&(this.eG.instanceCount=n))}setStage(){}grown(n,t=.7){this.big=n,this.adult=1,this.len={nk1:1.12,nk2:1.3,head:1.25},this.fat={head:t,jaw:t,nk2:.92,che:1.06,spi:1.08,pel:1.06};for(let e of["L","R"])for(let[i,s]of[["fl",1.22],["fp",1.22],["hl",1.18],["hm",1.18],["hp",1.18]])this.len[i+e]=s;return this}eyes(){this.head=new Pn,this.head.matrixAutoUpdate=!1,this.grp.add(this.head),this.eu={uEye:{value:new Re(0,0,1.1,0)},uI1:{value:new B(...Xr(7226658))},uI2:{value:new B(...Xr(16763776))}},this.no={value:new B(.74,.27,.27)};let n=new Ls(1,32,24),t=le({u:Object.assign({uHg:this.u.uHg},this.eu),v:"out vec3 vP,vW,vN;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*position);gl_Position=projectionMatrix*viewMatrix*w;}",f:`uniform vec4 uEye;uniform vec3 uI1,uI2;uniform float uHg;in vec3 vP,vW,vN;void main(){vec3 p=normalize(vP),n=normalize(vN),v=normalize(uCam-vW);vec2 q=p.xy-uEye.xy*.5;float R=length(q),y=p.y;vec3 c1=uI1,c2=mix(uI2,vec3(1.7,1.05,.25),uHg);vec3 ir=mix(c1,c2,smoothstep(.38,-.72,q.y));float ry=texture(uNoise,vec2(atan(q.y,q.x)*1.1,R*.2)).g;ir*=.84+.34*ry;ir=mix(ir,c1*.18,smoothstep(.62,.84,R));ir=mix(ir,c1*.30,smoothstep(.22,.74,y)*.85);
    ir=mix(ir,vec3(.006,.004,.008),1.-smoothstep(.50,.58,length(q*vec2(1.07,1.))));vec3 al=mix(vec3(.022,.014,.018),ir,1.-smoothstep(.80,.88,R));float sv=sunFast(vW,n);vec3 c=al*(irr(vec3(0.,1.,0.))*.34+uSunC*(.10+.10*sv*max(dot(n,uSun),0.)));
    float k=1.-smoothstep(.17,.205,length(q-vec2(-.27,.36)));k=max(k,.85*(1.-smoothstep(.075,.105,length(q-vec2(.30,-.30)))));k=max(k,.5*(1.-smoothstep(.04,.065,length(q-vec2(.06,-.52)))));c+=vec3(2.5,2.4,2.3)*k;c+=envSpec(reflect(-v,n),.06)*(.03+.5*pow(1.-max(dot(n,v),0.),4.))*.5;
    float ld=smoothstep(uEye.z-.02,uEye.z+.02,y);c*=1.-smoothstep(uEye.z-.35,uEye.z,y)*.5;vec3 lc=lit(vec3(.93,.80,.70),n,v,.8,.03,sv,1.)*1.12;c=mix(c,lc,ld);c*=1.-.8*ld*smoothstep(uEye.z+.07,uEye.z,y);/* closed: a soft dark lash line that curves like a smile */{float cl=smoothstep(.0,-.45,uEye.z);if(cl>0.){float ay=-.30+.42*p.x*p.x;float d=abs(y-ay)*.92;float w=.085*smoothstep(.98,.55,abs(p.x));c=mix(c,vec3(.050,.022,.020)*(irr(n)*.6+uSunC*sv*.12),cl*smoothstep(w+.05,w,d)*step(.05,p.z));}}
    oC=vec4(air(c,vW),.5);}`});for(let i=0;i<2;i++){let s=new Ie(n,t);s.frustumCulled=!1,s.renderOrder=-1,s.position.fromArray(Dn.eye[i]);let r=Dn.er;s.scale.set(r,r*1.1,r),s.quaternion.setFromRotationMatrix(new Jt().lookAt(on(...Dn.eyeD[i]),on(),on(0,1,0))),this.head.add(s)}let e=new Ie(n,le({v:"out vec3 vW,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*position);gl_Position=projectionMatrix*viewMatrix*w;}",u:{uNo:this.no},f:"uniform vec3 uNo;in vec3 vW,vN;void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);oC=vec4(air(lit(uNo,n,v,.32,.05,sunFast(vW,n),1.),vW),.5);}"}));e.frustumCulled=!1,e.renderOrder=-1,e.position.fromArray(Dn.nose),e.position.z-=.002,e.scale.set(.046*Dn.hr*An,.032*Dn.hr*An,.028*Dn.hr*An),this.head.add(e)}horns(){let n=[],t=[];for(let s of[1,-1]){let r=n.length/3;for(let a=0;a<=34;a++)for(let l=0;l<=10;l++)n.push(a/34,l/10*mr,s);for(let a=0;a<34;a++)for(let l=0;l<10;l++){let o=r+a*11+l;s>0?t.push(o,o+10+1,o+1,o+1,o+10+1,o+10+2):t.push(o,o+1,o+10+1,o+1,o+10+2,o+10+1)}}let e=new pe;e.setAttribute("position",new Vt(n,3)),e.setIndex(t);let i=`uniform float uHn;uniform mat4 uM;vec3 ce(float u,float s){float a=2.05-u*5.9,R=.285*(1.-u*.52)*mix(.6,1.,uHn);return ${Rd(Dn.H)}+${ll(An)}*vec3(s*(.40+.25*u),.165+sin(a)*R,-.105-cos(a)*R);}
   void hp(out vec3 p,out vec3 n,out float u){float t=position.x,s=position.z;u=t*uHn;vec3 c=ce(u,s),d=normalize(ce(u+.01,s)-c);vec3 x=normalize(cross(d,vec3(1.,0.,0.))),y=cross(d,x);float r=${ll(An)}*(.118*(1.-u*.78)+.004)*mix(.5,1.,uHn)*(1.+.075*sin(u*74.))*sqrt(max(1.-pow(t,14.),0.));n=cos(position.y)*x+sin(position.y)*y;p=c+n*r;n=normalize(n-d*.45*cos(u*74.));}`;this.hr=this.add(e,le({side:ye,u:this.u,v:i+"out vec3 vW,vN;out float vU;void main(){vec3 p,n;hp(p,n,vU);vec4 w=uM*vec4(p,1.);vW=w.xyz;vN=mat3(uM)*n;gl_Position=projectionMatrix*viewMatrix*w;}",f:"uniform float uHg;in vec3 vW,vN;in float vU;void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);if(dot(n,v)<0.)n=-n;float rd=.5+.5*sin(vU*74.);vec3 al=mix(vec3(.62,.24,.035),vec3(1.,.56,.13),rd);vec3 f=al;float sv=sunFast(vW,n);vec3 h=normalize(uSun+v);vec3 c=al*(irr(n)*.13+uSunC*sv*max(dot(n,uSun),0.)*.10)+f*(uSunC*sv*min(ggx(max(dot(n,h),0.),.30),9.)*.20+envSpec(reflect(-v,n),.28)*.62*mix(.55,1.,rd));c+=uHg*(vec3(3.2,1.35,.18)*(.35+.65*rd)+vec3(2.,1.1,.3)*pow(1.-max(dot(n,v),0.),2.));oC=vec4(air(c,vW),.5);}"}),le({side:ye,u:this.u,v:i+"void main(){vec3 p,n;float u;hp(p,n,u);gl_Position=projectionMatrix*viewMatrix*uM*vec4(p,1.);}",f:"void main(){oC=vec4(1.);}"})),this.hr.visible=!1;for(let s of[this.hr.material,this.hr.userData.dm])s.uniforms.uM={value:this.S[5]}}wings(){let n=[],t=[],e=[],i=[10,8,6],s=6;for(let l of[1,-1])i.forEach((o,h)=>{for(let u=0;u<o;u++){let f=n.length/3;for(let d=0;d<=s;d++)for(let m=0;m<3;m++)n.push(d/s,m-1,l),t.push(u/(o-1),h,(u*.37+h*.21)%1);for(let d=0;d<s;d++)for(let m=0;m<2;m++){let p=f+d*3+m;e.push(p,p+1,p+3,p+1,p+4,p+3)}}});let r=new pe;r.setAttribute("position",new Vt(n,3)),r.setAttribute("q",new Vt(t,3)),r.setIndex(e);let a=`uniform float uWo,uFp,uLg;uniform mat4 uM;in vec3 q;
   vec3 dr(float a,float s,float f){float c=cos(f),b=sin(f);return vec3(s*cos(a)*c,cos(a)*b+.10-.46*sin(a),-.88*sin(a));}
   void ft(out vec3 p,out vec3 n){float s=position.z,u=position.x,w=position.y,t=q.x,r=q.y;float op=.25+.75*uWo,fo=(1.-op)*1.15;float L=uWo*(r<.5?mix(1.30,.62,pow(t,.8)):r<1.5?mix(.74,.44,t):mix(.44,.30,t));float f=uFp+uLg*u*(1.-.6*t)*1.1;float a0=.04+fo,a=mix(a0,1.26,t)+(q.z-.5)*.03;
    vec3 st=vec3(s*.17,.94,.05)+normalize(dr(a0,s,uFp))*(.40*uWo*(1.-t));vec3 d=normalize(dr(a,s,f));n=normalize(vec3(-s*sin(f)*.86,cos(f)*.86,-.44));n=normalize(n-d*dot(n,d));vec3 x=cross(d,n);float wd=(r<.5?.105:r<1.5?.092:.080)*mix(.5,1.,uWo)*(.30+.70*smoothstep(0.,.30,u))*sqrt(max(1.-pow(u,5.),0.));p=st+d*L*u-n*(.10*L*u*u+.22*wd*w*w)+n*(r*.024+q.z*.006)+x*w*wd;p*=${ll(An)};n=normalize(n+x*w*.45+d*.2*u);}`;this.wg=this.add(r,le({side:ye,u:this.u,v:a+"out vec3 vW,vN,vQ;out vec2 vU;void main(){vec3 p,n;ft(p,n);vU=position.xy;vQ=q;vec4 w=uM*vec4(p,1.);vW=w.xyz;vN=mat3(uM)*n;gl_Position=projectionMatrix*viewMatrix*w;}",f:`uniform float uGold,uFl;uniform vec3 uW1,uW2,uW3;in vec3 vW,vN,vQ;in vec2 vU;void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);if(dot(n,v)<0.)n=-n;float fw=fwidth(vU.x);float ba=sin((vU.x*46.-abs(vU.y)*9.)*1.6)*smoothstep(.06,.02,fw);float gt=smoothstep(.45,1.,vU.x+vQ.z*.12)*(vQ.y<.5?1.:vQ.y<1.5?.75:.45);vec3 al=mix(uW1,uW2,gt)*(.94+.06*ba);al*=1.-.20*smoothstep(.75,1.,abs(vU.y));float sv=sunVis(vW,n,.0016);float nl=dot(n,uSun);vec3 c=uSunC*sv*al/3.14159*sat(nl*.75+.25)+irr(n)*al/3.14159*(.80+.2*vU.x);
    float bk=max(-nl,0.);c+=uSunC*al*mix(vec3(1.),vec3(1.,.82,.55),.7)*bk*.13*sunFast(vW,-n);float ql=smoothstep(.10+fw,.03,abs(vU.y))*(1.-vU.x);c=mix(c,c*1.18+.02,ql);vec3 h=normalize(uSun+v);c+=al*uSunC*sv*min(ggx(max(dot(n,h),0.),.42),3.)*.035;c+=gt*uW3*(.10+.5*pow(1.-max(dot(n,v),0.),3.));c+=uFl*vec3(3.,1.8,.6)*.4;oC=vec4(air(c,vW),.5);}`}),le({side:ye,u:this.u,v:a+"void main(){vec3 p,n;ft(p,n);gl_Position=projectionMatrix*viewMatrix*uM*vec4(p,1.);}",f:"void main(){oC=vec4(1.);}"})),this.wg.visible=!1;for(let l of[this.wg.material,this.wg.userData.dm])l.uniforms.uM={value:this.S[2]}}scarf(){let n=`uniform float uSc;uniform vec3 uS1,uS2,uS3;in vec3 vW,vN;in vec3 vK;vec3 hue(float h){return .10+.80*pow(sat(abs(fract(h+vec3(0.,.667,.333))*6.-3.)-1.),vec3(1.7));}
   vec3 knit(vec3 k,out vec3 gl){gl=vec3(0.);float aa=max(fwidth(k.x),fwidth(k.y));vec3 c=uS1;if(uSc<.5)return c;
    if(uSc<1.5){float s=abs(fract(k.x/7.+k.y*.045)-.5)*7.;return mix(uS2,uS1,smoothstep(1.75-aa,1.75+aa,s));}
    if(uSc<2.5){vec2 q=k.xy/vec2(5.4,3.8);vec2 i=floor(q),f=fract(q)-.5;float r1=fract(sin(dot(i,vec2(12.7,78.2)))*437.5),r2=fract(r1*17.3);f-=(vec2(r1,r2)-.5)*.42;f*=vec2(5.4,3.8);float r=length(f),a=atan(f.y,f.x);float R=(.62+.62*r2)*(1.+.34*cos(a*5.+r1*6.));float m=(1.-smoothstep(R-aa*.8,R+aa*.8,r))*step(.22,r1);gl=uS2*m*(.18+.16*sin(uTime*2.+r1*40.));return mix(c,uS2,m);}
    if(uSc<3.5)return hue(k.z>.5?(k.z-.5)*1.72+.0:k.x/31.);
    if(uSc<4.5){float z=abs(fract(k.x/6.)-.5)*2.,y=fract(k.y/6.)*6.;float d=abs(y-1.6-z*1.9)-.52;float e=max(abs(fract(k.x/6.)-.5)*6.-.62,abs(y-5.05)-.62);return mix(uS2,uS1,smoothstep(-aa,aa,min(d,e)));}
    if(uSc<5.5){float w=abs(fract(k.y/3.5)-.5)*2.;float u=fract((k.x+w*w*2.6)/6.2);vec3 q=mix(uS1*.55,uS1*1.25,u);q=mix(q,uS2,smoothstep(.62-aa*.2,.62+aa*.2,u));q=mix(q,uS3,smoothstep(.84-aa*.2,.84+aa*.2,u));return q*(1.-.35*smoothstep(.9,1.,u));}
    if(uSc<6.5){float y=fract(k.y/4.)*4.;float l1=1.-smoothstep(.30,.42+aa,abs(y-1.)),l2=1.-smoothstep(.30,.42+aa,abs(y-3.));float p1=.45+.55*pow(.5+.5*sin(k.x*.40-uTime*5.),3.),p2=.45+.55*pow(.5+.5*sin(k.x*.40+uTime*4.+2.),3.);gl=uS2*l1*p1*2.6+uS3*l2*p2*2.6;return c;}
    if(uSc<7.5){k.xy*=1.75;aa*=1.75;float ro=floor(k.y/5.2);vec2 q=vec2(fract((k.x+ro*4.3)/8.6)*8.6-4.3,fract(k.y/5.2)*5.2-2.2);float d=min(min(length(q-vec2(-1.35,.15))-.95,length(q-vec2(.15,.55))-1.35),length(q-vec2(1.55,.10))-.90);d=max(d,-(q.y+.55));c=mix(uS1*1.12,uS1*.80,fract(k.y/5.2));float li=smoothstep(.16,.02,abs(q.y+1.55));c=mix(c,hue(k.x/22.)*1.1,li*.85);return mix(uS2,c,smoothstep(-aa,aa,d));}
    if(uSc<8.5){vec2 q=k.xy/vec2(4.4,2.2);float m=9.;vec3 o=c;for(int j=1;j>=0;j--){float ro=floor(q.y)+float(j);float u=fract(q.x+mod(ro,2.)*.5)-.5;float v=(q.y-ro)*.5;float r=length(vec2(u,v));if(r<.5&&v>-.5){float ed=smoothstep(.40-aa*.2,.44,r);vec3 sc=mix(uS1*.62,uS1*1.15,sat(r*2.));sc=mix(sc,uS2,ed);sc=mix(sc,uS3,(1.-smoothstep(.09,.13+aa*.1,r))*step(.5,fract(ro*.5+floor(q.x+mod(ro,2.)*.5)*.5)));o=sc;}}return o;}
    if(uSc<9.5){vec2 q=k.xy/3.6;vec2 i=floor(q),f=fract(q);float a1=9.,a2=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(float(x),float(y)),id=i+g;vec2 o=vec2(fract(sin(dot(id,vec2(12.7,78.2)))*437.5),fract(sin(dot(id,vec2(39.3,11.1)))*917.3));float d=length(g+o*.85-f);if(d<a1){a2=a1;a1=d;}else a2=min(a2,d);}float e=1.-smoothstep(.04,.17+aa*.12,a2-a1);float pu=.55+.45*sin(uTime*1.7+k.x*.5+k.y*.3);gl=mix(uS2,uS3,pu*.5)*e*(.75+1.1*pu);return c*(.8+.4*a1);}
    if(uSc<10.5){k.xy*=1.6;aa*=1.6;vec2 q=k.xy/vec2(5.2,5.2);float ro=floor(q.y);vec2 f=(fract(vec2(q.x+mod(ro,2.)*.5,q.y))-.5)*5.2;float id=mod(floor(q.x+mod(ro,2.)*.5)+ro,2.);float d;if(id<.5){d=max(length(f)-1.25,-(length(f-vec2(.62,.30))-1.05));gl=uS2*(1.-smoothstep(-aa,aa,d))*.16;return mix(uS2,c,smoothstep(-aa,aa,d));}float st=abs(f.x)-.12;float lf=9.;for(int j=0;j<3;j++){vec2 p=f-vec2(0.,-1.1+float(j)*.95);p.x=abs(p.x);p=mat2(.707,-.707,.707,.707)*p;p.x-=.0;lf=min(lf,length(vec2(max(abs(p.x-.72)-.36,0.),p.y))-.24);}d=min(max(st,abs(f.y)-1.7),lf);return mix(uS3,c,smoothstep(-aa,aa,d));}
    if(uSc>11.5){/* silk with small golden lanterns that glow */k.xy*=1.45;aa*=1.45;vec2 q=k.xy/vec2(5.4,6.4);float ro=floor(q.x);vec2 f=(fract(vec2(q.x,q.y+mod(ro,2.)*.5))-.5)*vec2(5.4,6.4);f.y+=.35;float id=fract(sin(ro*12.7+floor(q.y+mod(ro,2.)*.5)*78.2)*437.5);float e=(length(f/vec2(1.62,1.38))-1.)*1.38;float cp=max(abs(f.x)-.62,abs(abs(f.y)-1.55)-.20);float ts=max(abs(f.x)-.20,abs(f.y+2.45)-.75);float st1=max(abs(f.x)-.11,abs(f.y-2.4)-.75);float rib=smoothstep(.30,.12,abs(abs(f.x)/max(.2,sqrt(max(.05,1.-f.y*f.y/1.95)))-.82));vec3 o=c*(.88+.18*smoothstep(-aa,aa,abs(abs(q.x-ro-.5)-.5)-.04));float m=1.-smoothstep(-aa,aa,e);float pu=.6+.4*sin(uTime*1.4+id*40.);o=mix(o,mix(uS3,uS2,.25+.5*rib),m);gl=mix(uS3,uS2,.4)*m*(1.-.6*rib)*(.22+.42*pu);o=mix(o,uS2,1.-smoothstep(-aa,aa,min(cp,min(ts,st1))));return o;}
    {vec2 q=vec2(abs(fract(k.x/7.)-.5)*7.,abs(fract(k.y/7.)-.5)*7.);float d=q.x+q.y;float w=aa*1.2;vec3 o=mix(uS3,uS1*.45,smoothstep(.75-w,.75+w,d));o=mix(o,uS2,smoothstep(1.35-w,1.35+w,d));o=mix(o,uS1,smoothstep(2.0-w,2.0+w,d));float d2=abs(d-3.5);o=mix(uS2,o,smoothstep(.26-w,.26+w,d2));float tr=step(3.9,d)*smoothstep(5.2+w,5.2-w,d);o=mix(o,uS3*.9,tr*0.);o=mix(o,uS3,smoothstep(5.9-w,5.9+w,d));return o;}}
   void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);if(dot(n,v)<0.)n=-n;float fw=fwidth(vK.y)*3.;float rb=sin(vK.y*6.2831)*(1.-smoothstep(.2,.6,fw)),st=sin(vK.x*6.2831+cos(vK.y*6.2831)*1.4);vec3 gl;vec3 al=knit(vK,gl);al*=mix(vec3(.78,.70,.72),vec3(1.),.5+.5*rb*.8);al*=.86+.14*st*(1.-smoothstep(.2,.6,fw));if(vK.z>.5)al=mix(al,uS3,smoothstep(.02,.0,abs(abs(vK.z-.86)-.05)-.022)*(uSc>4.5||uSc>2.5&&uSc<3.5?0.:1.));float sv=sunFast(vW,n);vec3 c=lit(al,n,v,.85,.03,sv,.9)+al*uSunC*pow(1.-max(dot(n,v),0.),2.5)*.035;c+=al*uSunC*max(dot(-n,uSun),0.)*.05;{float cq=caveF(uCam);if(cq>.01)c+=cvGlow(uPipP.y,uPipP.x,.5)*al*cq*(.6+.4*n.y)*4.4;}c+=gl*(.75+.25*st);oC=vec4(air(c,vW),.5);}`,t=[],e=[],i=[],s=[],r=on(0,.86,.5).normalize(),a=on(1,0,0),l=on().crossVectors(r,a);for(let g=0;g<=44;g++){let v=g/44*mr,y=a.clone().multiplyScalar(os(v)).addScaledVector(l,oe(v));for(let b=0;b<=10;b++){let w=b/10*mr,S=y.clone().multiplyScalar(.366+.09*os(w)+.008*oe(v*5)).addScaledVector(r,.1*oe(w)+.012*oe(v*3+1));t.push(S.x*An,(.87+S.y)*An,(.25+S.z)*An);let M=y.clone().multiplyScalar(os(w)).addScaledVector(r,oe(w)*.75).normalize();e.push(M.x,M.y,M.z),i.push(g/44*62,b/10*12,0)}}for(let g=0;g<44;g++)for(let v=0;v<10;v++){let y=g*11+v;s.push(y,y+1,y+10+1,y+1,y+10+2,y+10+1)}let o=new pe;o.setAttribute("position",new Vt(t,3)),o.setAttribute("normal",new Vt(e,3)),o.setAttribute("k",new Vt(i,3)),o.setIndex(s);let h=g=>`uniform mat4 uM;in vec3 k;${g?"out vec3 vW,vN,vK;":""}void main(){vec4 w=uM*vec4(position,1.);${g?"vK=k;vW=w.xyz;vN=mat3(uM)*normal;":""}gl_Position=projectionMatrix*viewMatrix*w;}`,u={uM:{value:this.S[3]},uSc:this.u.uSc,uS1:this.u.uS1,uS2:this.u.uS2,uS3:this.u.uS3};this.add(o,le({side:ye,u,v:h(1),f:n}),le({side:ye,u,v:h(0),f:"void main(){oC=vec4(1.);}"}));let f=this.rn=13,d=new pe,m=[],p=[];this.rP=new Float32Array(2*f*3*3);for(let g=0;g<2;g++)for(let v=0;v<f;v++)for(let y=0;y<3;y++)m.push(v*1.6,y*3.5,.5+v/(f-1)*.5);for(let g=0;g<2;g++)for(let v=0;v<f-1;v++)for(let y=0;y<2;y++){let b=g*f*3+v*3+y;p.push(b,b+1,b+3,b+1,b+4,b+3)}d.setAttribute("position",new de(this.rP,3)),d.setAttribute("k",new Vt(m,3)),d.setIndex(p),d.computeVertexNormals(),this.rg=d;let _=g=>`in vec3 k;${g?"out vec3 vW,vN,vK;":""}void main(){${g?"vK=k;vW=position;vN=normal;":""}gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;this.add(d,le({side:ye,u:{uSc:this.u.uSc,uS1:this.u.uS1,uS2:this.u.uS2,uS3:this.u.uS3},v:_(1),f:n}),le({side:ye,v:_(0),f:"void main(){oC=vec4(1.);}"})),this.rp=[0,1].map(()=>[...Array(f)].map(()=>({p:on(),o:on()})))}ribbons(n,t){let e=this.rn,i=this.gs,s=this.S[3],r=on(0,1,0),a=on(0,0,-1).transformDirection(this.root),l=on(1,0,0).transformDirection(this.root),o=on(0,.6*An,-.14*An).applyMatrix4(this.S[1]),h=.43*An*i,u=this.vel||0,f=nn(u/9);n=Math.min(n,1/30);let d=on(),m=on();this.rp.forEach((p,_)=>{let g=(_?.8:1.02)*An*i/(e-1),v=on((_?-.1:.12)*An,1.06*An,(-.1-.02*_)*An).applyMatrix4(s);if(!this.rI||p[0].p.distanceTo(v)>2.5*i)for(let M=0;M<e;M++)p[M].p.copy(v).addScaledVector(a,g*M*.7).addScaledVector(r,-g*M*.5),p[M].o.copy(p[M].p);let y=d.copy(v).sub(p[0].p).clone();p[0].p.copy(v),p[0].o.copy(v);for(let M=1;M<e;M++){let x=p[M],T=M/(e-1);x.p.add(y),x.o.add(y),m.copy(x.p).sub(x.o).multiplyScalar(.9),x.o.copy(x.p),x.p.add(m);let R=f*T;x.p.addScaledVector(r,-(5.5*(1-f*.86))*n*n*60*n*1),x.p.addScaledVector(r,-(7*(1-f*.8))*n*n),x.p.addScaledVector(a,(16*f+.3)*n*n*i),x.p.addScaledVector(r,R*oe(t*17-T*6.5+_*1.9)*.9*n*i*.16),x.p.addScaledVector(l,(R*oe(t*13-T*5+_*2.4)*.9*i*.13-(this.lean||0)*.6*T)*n)}for(let M=0;M<4;M++)for(let x=1;x<e;x++){let T=p[x].p,R=p[x-1].p;m.copy(T).sub(R);let E=m.length()||1e-5;m.multiplyScalar((E-g)/E),x===1?T.sub(m):(T.addScaledVector(m,-.5),R.addScaledVector(m,.5)),m.copy(T).sub(o);let L=m.length();L<h&&T.addScaledVector(m,(h-L)/(L||1))}p[0].p.copy(v);let b=this.rP,w=on(),S=on();for(let M=0;M<e;M++){let x=M/(e-1),T=p[M].p;m.copy(p[Math.min(e-1,M+1)].p).sub(p[Math.max(0,M-1)].p).normalize(),S.copy(l).addScaledVector(r,.35*oe(t*9-x*4+_*2)*f).addScaledVector(m,-l.dot(m)).normalize();let R=(.08+.044*x)*An*i,E=(_*e+M)*9;w.crossVectors(m,S);for(let L=0;L<3;L++){let G=(L-1)*R,P=L===1?.012*An*i:0;b[E+L*3]=T.x+S.x*G+w.x*P,b[E+L*3+1]=T.y+S.y*G+w.y*P,b[E+L*3+2]=T.z+S.z*G+w.z*P}}}),this.rI=1,this.rg.attributes.position.needsUpdate=!0,this.rg.computeVertexNormals()}pose(n,t,e){let i=this.rot,s=this.a,r=this.stage,a=n.t,l=r/4;for(let A in i)i[A].set(0,0,0);let o=s.J.pel[1];this.hip.set(0,0,0);let h=n.v,u=nn(h/2.2),f=nn((h-5.5)/2.5),d=n.ph,m=oe(a*1.9),p=un(n.fly),_=n.ai4=oi(n.ai4||0,n.air,16,t)*(1-p),g=n.dk4=oi(n.dk4||0,n.roll>0?1:0,20,t),v=un(n.sld||0)*(1-p)*(1-_),y=u*(1-_)*(1-g)*(1-v)*(1-p),b=.1+.05*m*(1-u),w=.03*m,S=0,M=0,x=0;i.che.x+=.015*m,i.nk1.x+=-.03*m,i.head.y+=(1-u)*(.16*oe(a*.7)+.05*oe(a*1.9)),i.head.z+=(1-u)*(.1*oe(a*.53+1)+(r<2?.05:0)),i.nk2.y+=(1-u)*.1*oe(a*.7);let T=A=>{let U=(A%mr+mr)%mr,N=2.35;return[U<N?Tt(-1,1,U/N):Tt(1,-1,un((U-N)/(mr-N))),U<N?0:oe((U-N)/(mr-N)*nl)]},R=Tt(.42,Tt(.86,.74,l),f)*y,E=Tt(.75,1,f)*y,L={L:Tt(nl,3.35,f),R:Tt(0,3.85,f)},G={L:Tt(0,-.15,f),R:Tt(nl,.35,f)};for(let[A,U]of[["L",1],["R",-1]]){let[N,H]=T(d-L[A]),[tt,j]=T(d-G[A]);i["fu"+A].x+=N*R*.92-H*E*.25,i["fl"+A].x+=-H*E*1.2+(N>0?N*R*.15:0),i["fp"+A].x+=H*E*1.35-N*R*.45*(H>0?.3:1),i["hu"+A].x+=tt*R*.88-j*E*.35-.1*R,i["hl"+A].x+=j*E*.95+(tt<0?-tt*R*.1:0),i["hm"+A].x+=-j*E*.8+(tt>.2?(tt-.2)*R*.35:0),i["hp"+A].x+=j*E*.7-tt*R*.35*(j>0?.3:1)}if(y>0){let A=f*y,U=os(d-.35);i.pel.x+=(.1*oe(d-1.9)-.16*U)*A,i.spi.x+=.2*U*A,i.che.x+=.17*U*A-.05*oe(d-1.9)*A,M+=-.2*U*A,this.hip.y+=o*(.1*os(2*d-1.5)*.5+.055)*A+.018*Math.abs(oe(d))*(1-f)*y,i.pel.z+=.03*oe(d)*y,i.che.z+=-.02*oe(d)*y,b+=.1*A+.07*A*os(d-1),w+=.12*A*oe(d-2.2),S+=-.1*A*os(d-2.2),M+=.16*A*(1-l*.2),x+=.06*A*oe(d)}if(this.tLift=Tt(.15,.55,f*y)+(1-u)*.05,this.tSw=Tt(1,.55,f),_>.01){let A=_,U=Math.max(-1,Math.min(1,n.vy/7)),N=nn(U*.5+.5);i.pel.x+=-.3*U*A,M+=.24*U*A;for(let[H,tt]of[["L",1],["R",-1]])i["fu"+H].x+=Tt(-.7,-1.05,N)*A+tt*.08*A,i["fl"+H].x+=Tt(-.25,-.85,N)*A,i["fp"+H].x+=.6*A*N,i["hu"+H].x+=Tt(-.35,1.05,N)*A-tt*.08*A,i["hl"+H].x+=Tt(.5,0,N)*A,i["hm"+H].x+=Tt(-.2,.55,N)*A,i["hp"+H].x+=.6*A*N;b=Tt(b,.62+.2*(1-l),A),w=Tt(w,.3*oe(a*15)*.6+.12,A),this.tLift=Tt(this.tLift,.5-.4*U,A)}if(n.ld&&p<.5){let A=Math.max(-.25,n.ld)*(1-v)*(1-p)*(1-un(g));this.hip.y-=o*.3*A,A*=1.6-.6*A,i.pel.x+=.05*A,i.nk1.x+=.16*A,i.head.x+=.16*A;for(let U of["L","R"])i["fu"+U].x+=.58*A,i["fl"+U].x+=-1.42*A,i["fp"+U].x+=.84*A,i["hu"+U].x+=-.27*A,i["hl"+U].x+=.78*A,i["hm"+U].x+=-.55*A,i["hp"+U].x+=.04*A}if(g>.01||v>.01){let A=Math.max(un(g),v);this.hip.y=Tt(this.hip.y,-o*(.6-.05*l)+.006*oe(a*23),A);for(let[U,N]of[["L",1],["R",-1]])i["fu"+U].set(Tt(i["fu"+U].x,-1.25,A),0,Tt(i["fu"+U].z,N*.42,A)),i["fl"+U].x=Tt(i["fl"+U].x,-.15,A),i["fp"+U].x=Tt(i["fp"+U].x,.9,A),i["hu"+U].set(Tt(i["hu"+U].x,.92,A),0,Tt(i["hu"+U].z,N*.35,A)),i["hl"+U].x=Tt(i["hl"+U].x,-.25,A),i["hm"+U].x=Tt(i["hm"+U].x,.85,A),i["hp"+U].x=Tt(i["hp"+U].x,.7,A);M=Tt(M,.42+.22*l,A),x=Tt(x,-.1,A),b=Tt(b,v>g?.34:0,A),w=Tt(w,.04*oe(a*13),A),this.tLift=Tt(this.tLift,.1,A),v>.1&&(i.pel.y+=n.lean*.3*v,i.head.y+=-n.lean*.3*v)}if(p>.01){let A=a*Tt(9,6.2,l),U=p;this.hip.y=Tt(this.hip.y,.06*oe(A+2.6),U),i.pel.x=Tt(i.pel.x,-.1,U);for(let[N,H]of[["L",1],["R",-1]])i["fu"+N].x=Tt(i["fu"+N].x,.62,U),i["fl"+N].x=Tt(i["fl"+N].x,-1.35,U),i["fp"+N].x=Tt(i["fp"+N].x,1.2,U),i["hu"+N].x=Tt(i["hu"+N].x,1+.05*oe(A),U),i["hl"+N].x=Tt(i["hl"+N].x,.1,U),i["hm"+N].x=Tt(i["hm"+N].x,.55,U),i["hp"+N].x=Tt(i["hp"+N].x,.8,U);M=Tt(M,.3,U),x=Tt(x,-.16,U),b=Tt(b,1,U),w=Tt(w,.1+.62*oe(A),U),S=Tt(S,-.36*os(A),U),this.tLift=Tt(this.tLift,0,U)}{let A=this.hk=oi(this.hk||0,n.sw?1:0,n.sw?22:9,t);if(this.big||(this.len=A>.01?this.ln||(this.ln={}):null,A>.01?(this.ln.flL=this.ln.fpL=1+3*A,this.ln.flR=this.ln.fpR=1+.55*A,this.fat={fpR:1+.15*A,fpL:1+.45*A,flL:1+.3*A}):this.fat=null),A>.01){let U=A,N=n.sw,H=N?nn((n.s-N.s0)/(N.s1-N.s0)):1,tt=Tt(.95,-.75,un(H));i.pel.x=Tt(i.pel.x,-.92,U),i.spi.x=Tt(i.spi.x,-.14,U),i.che.x=Tt(i.che.x,-.16,U);for(let[j,ot]of[["L",1],["R",-1]])i["fu"+j].set(Tt(i["fu"+j].x,ot>0?-1.58:-.55+.35*oe(H*6.3+.6),U),0,(ot>0?.06:-.95-.25*oe(H*9))*U),i["fl"+j].set(Tt(i["fl"+j].x,ot>0?.05:-.35,U),0,0),i["fp"+j].set(Tt(i["fp"+j].x,ot>0?-.45:.5,U),0,0),i["hu"+j].x=Tt(i["hu"+j].x,tt+.92+ot*.22*oe(H*7),U),i["hl"+j].x=Tt(i["hl"+j].x,.25,U),i["hm"+j].x=Tt(i["hm"+j].x,.15,U),i["hp"+j].x=Tt(i["hp"+j].x,.6,U);i.pel.z=-.12*U,i.head.z=Tt(i.head.z,-.1,U);{let j=U*un(nn(H/.18))*(1-un(nn((H-.66)/.16)));i.head.y=Tt(i.head.y,-.62,j),i.nk2.y=Tt(i.nk2.y,-.24,j),i.nk1.y=Tt(i.nk1.y,-.14,j)}i.nk2.z=-.12*U,i.nk1.z=-.1*U,b=Tt(b,.3,U),w=Tt(w,.06*oe(a*11),U)}}let P=i.pel.x+i.spi.x+i.che.x,F=[.5,.5];if(i.nk1.x+=M*.55-P*.35,i.nk2.x+=M*.45-P*.25,i.head.x+=-M*.8-P*.38+x,n.state==="crash"&&n.sink){let A=un(nn(n.et/.3));i.pel.x=Tt(i.pel.x,-.75,A);for(let[U,N]of[["L",1],["R",-1]])i["fu"+U].set(-.55*A,0,N*(.75+.1*oe(a*7+N))*A),i["fl"+U].x=-.9*A,i["fp"+U].x=.6*A,i["hu"+U].x=.3*A+.4*oe(a*6+N)*A;i.nk1.x+=.35*A,i.head.x+=.25*A,i.head.y+=.3*oe(n.et*3)*A,b=Tt(b,.55,A),w=Tt(w,.25*oe(a*9),A)}else if(n.state==="crash"){let A=un(nn(n.et/.4)),U=Math.exp(-n.et*.9);i.pel.set(-.62*A,0,0),i.spi.x=Tt(i.spi.x,.1,A),i.che.x=Tt(i.che.x,.05,A),this.hip.y=Tt(this.hip.y,-o*.36,A),this.hip.z=-.05*A;for(let[N,H]of[["L",1],["R",-1]])i["fu"+N].set(Tt(i["fu"+N].x,.38,A),0,H*.14*A),i["fl"+N].x=Tt(i["fl"+N].x,-.02,A),i["fp"+N].x=Tt(i["fp"+N].x,.1,A),i["hu"+N].set(Tt(i["hu"+N].x,-.42,A),0,H*.3*A),i["hl"+N].x=Tt(i["hl"+N].x,.92,A),i["hm"+N].x=Tt(i["hm"+N].x,-.42,A),i["hp"+N].x=Tt(i["hp"+N].x,.52,A);i.nk1.x=Tt(i.nk1.x,.1,A),i.nk2.x=Tt(i.nk2.x,.1,A),i.head.set(Tt(i.head.x,.42,A),.38*oe(n.et*6)*U*A,(.26*os(n.et*6)*U+.06)*A),b=Tt(b,.22,A),w=Tt(w,.03*m,A)}if(n.state==="won"){let A=un(nn((n.et-2.2)/.5))*(1-un(nn((n.et-3.9)/.3))),U=un(nn((n.et-n.hug)/.9)),N=n.et*2.1;i.nk1.x+=-.16*A,i.nk2.x+=-.16*A,i.head.x+=.1*A,i.head.z+=.16*oe(n.et*3)*A,U>0&&(i.pel.x=Tt(i.pel.x,-.1,U),i.nk1.x=Tt(i.nk1.x,-.34,U),i.nk2.x=Tt(i.nk2.x,-.26+.03*oe(N),U),i.head.x=Tt(i.head.x,.06+.05*oe(N),U),i.head.y=Tt(i.head.y,(n.sideH||1)*(.42+.1*oe(N*.8)),U),i.head.z=Tt(i.head.z,(n.sideH||1)*(-.24+.1*oe(N)),U),this.hip.y+=.01*oe(N*1.3)*U,b=Tt(b,.12,U))}n.state==="intro"&&e>0&&(i.fuR.x=Tt(i.fuR.x,-1.35,e),i.fuR.z=-.12*e,i.flR.x=Tt(i.flR.x,-.55+.3*oe(a*12),e),i.fpR.x=Tt(i.fpR.x,.3+.3*oe(a*12),e),i.head.z+=.14*e,b=Tt(b,.55,e),w+=.12*oe(a*9)*e);{let A=-(n.crv||0)*(1-g*.5);i.pel.y+=-A*.3,i.spi.y+=A*.34,i.che.y+=A*.4,i.nk1.y+=A*.3,i.nk2.y+=A*.26,i.head.y+=A*.34,i.head.z+=-A*.1;for(let[U,N]of[["L",1],["R",-1]])i["fu"+U].z+=A*.2,i["hu"+U].z+=A*.12;this.tC=oi(this.tC||0,A,5,t)}if(this.jawF=oi(this.jawF,n.hot>0?1:0,10,t),this.jawF>.01){let A=this.jawF;i.nk1.x+=.2*A,i.nk2.x+=.16*A,i.head.x+=-.24*A+.03*oe(a*31)*A,i.head.y*=1-A,i.head.z*=1-A}let z=Math.max(this.jawT||0,n.joy>0?.35:0,n.state==="won"&&(n.et>2.75&&n.et<3.35||n.et>5&&n.et<n.hug)?.8:0,n.hot>0?1:0);this.jaw=oi(this.jaw,z,14,t),i.jaw.x=this.jaw*.34+0,this.jaw>.05&&r>1&&(i.head.x-=this.jaw*.14),this.wing.open=oi(this.wing.open,nn(b),13,t),this.wing.flap=w,this.wing.lag=S;let V=(a+1.2)%3.9;if(this.face.blink=V<.13?oe(V/.13*nl):0,this.face.lid=n.state==="won"&&n.et>n.hug&&!(n.flyT>0)?Tt(1.1,-.9,un(nn((n.et-n.hug-.1)/.22))):n.state==="crash"?Tt(1.1,.18,un(nn(n.et*3))*un(nn((3.4-n.et)/.8))):1.1-.05*r,this.face.gx=.1*oe(a*.7),this.face.gy=.02,n.state==="crash"&&!n.sink&&n.et>.3){let A=un(nn((3.6-n.et)/.8));this.face.gx=Tt(this.face.gx,.34*os(n.et*6.5),A),this.face.gy=Tt(this.face.gy,.26*oe(n.et*6.5),A)}}crown(n,t){return n.fromArray(Dn.top).applyMatrix4(this.S[5]).add(on(0,t,0))}parent(n,t,e,i){let s=this.rot,r=this.is||(this.is={v:0,ph:0,fly:0,air:0,roll:0,lean:0,state:"idle",crv:0,joy:0});r.t=e+n.off,this.pose(r,t,0);let a=i.state==="won",l=i.et,o=this.a.J.pel[1];this.hip.y+=o*.125;let h=a?un(nn((l-3-n.lag)/.5)):0,u=a?un(nn((l-i.hug+.35-n.lag*.3)/1)):0,f=e*1.7+n.off,d=1-h;s.nk1.x+=.16*d-.05*h*(1-u),s.nk2.x+=.14*d-.06*h*(1-u),s.head.x+=.05*d,s.head.y=Tt(s.head.y,n.hy*.2,h*(1-u)),u>0&&(s.nk1.x=Tt(s.nk1.x,n.n1+.02*oe(f),u),s.nk2.x=Tt(s.nk2.x,n.n2+.03*oe(f),u),s.nk1.y=Tt(s.nk1.y,n.ny,u),s.nk2.y=Tt(s.nk2.y,n.ny*.8,u),s.head.x=Tt(s.head.x,n.hx+.03*oe(f+1),u),s.head.y=Tt(s.head.y,n.hy+.05*oe(f*.7),u),s.head.z=Tt(s.head.z,n.hz+.05*oe(f),u));let m=a&&l>3.35+n.lag*1.2&&l<4.05+n.lag*1.2?1:0;this.jaw=oi(this.jaw,m*.8,12,t),s.jaw.x=this.jaw*.34,this.face.lid=Tt(1.05,-.9,a?un(nn((l-i.hug-.45-n.lag)/.24)):0),this.gold=oi(this.gold,a?un(nn((l-i.hug-.9-n.lag*.5)/3))*.55:0,4,t),this.won=a&&l>i.hug,this.vel=0,this.lean=0,this.hn=this.eK?0:n.horn||0,this.hg=0,this.solve(t,r.t)}grip(n){return n.set(.0893,.02,.118).applyMatrix4(this.S[9]).addScaledVector(on(1,0,0).transformDirection(this.root),.055)}extra(n,t){let e=n.wait?n.shop:"";this.won=n.state==="won";let i=n.state==="won"?un(nn((n.et-n.hug-.3)/2.6)):0,s=n.flyT>.12||n.gl>0&&n.gl<10&&n.y>.5||e==="wing"||e==="fly"?1:0;(e==="wing"||e==="fly")&&(this.wing.flap=.24+.3*Math.sin(n.t*3.2)),this.wo=oi(this.wo,s,s?11:7,t),this.wo<.012&&!s&&(this.wo=0);let r=n.hot>0;this.hn=oi(this.hn,r||n.hornT>0||e==="horn"?1:0,r?15:7,t),this.hn<.02&&!r&&(this.hn=0),this.hg=oi(this.hg||0,r?1:0,r?12:6,t);let a=i||e==="gold"?1:n.flyT>0?nn(n.flyT/.9):Math.pow(nn((n.en||0)/(n.need||90)),1.7);if(this.gold=oi(this.gold,a,n.flyT>0?9:4,t),this.vel=e==="scarf"||e==="trail"?8.5:e==="wing"||e==="fly"?5:n.v,this.lean=n.lean,r){let l=this.hg,o=this.rot;o.nk1.x+=.2*l,o.nk2.x+=.16*l,o.head.x+=.1*l,o.head.z*=1-l}}solve(n,t){let e=this.a,i=e.J,s=new Jt,r=new Jt;this.gs=e.gs*(this.pop||1)*(this.big||1);let a=this.len,l=this.fat,o=this.root.clone().multiply(s.makeScale(this.gs,this.gs,this.gs));for(let f=0;f<ka.length;f++){let d=ka[f],m=Gm[d],p=i[d];if(m){let _=i[m],g=a&&a[d]||1;this.W[f].copy(this.JM[m]).multiply(s.makeTranslation(p[0]-_[0],(p[1]-_[1])*g,(p[2]-_[2])*g))}else this.W[f].copy(o).multiply(s.makeTranslation(p[0]+this.hip.x,p[1]+this.hip.y,p[2]+this.hip.z));this.W[f].multiply(r.makeRotationFromEuler(this.rot[d])),this.JM[d].copy(this.W[f]),this.S[f].copy(this.W[f]),l&&l[d]&&this.S[f].multiply(s.makeScale(l[d],l[d],l[d])),this.S[f].multiply(s.makeTranslation(-p[0],-p[1],-p[2]))}this.head.matrix.copy(this.S[5]),this.head.matrixWorldNeedsUpdate=!0,this.mouth.set(Dn.mouth[0],Dn.mouth[1],Dn.mouth[2]+.02).applyMatrix4(this.S[5]),this.fwd=on(0,-.06,1).transformDirection(this.S[5]);let h=this.face,u=this.u;this.eu.uEye.value.set(h.gx,h.gy,h.lid*(1-h.blink)-h.blink*1.05,0),this.flash=Math.max(0,this.flash-n*1.6),u.uFl.value=Math.min(1,this.flash)*.5,this.top=e.top*this.gs,u.uBr.value=oi(u.uBr.value,this.won?1.3:1,1.2,n),u.uGold.value=this.gold,u.uWo.value=this.wo,u.uFp.value=this.wing.flap,u.uLg.value=this.wing.lag,u.uHn.value=this.hn,u.uHg.value=this.hg||0,this.wg.visible=this.wo>0,this.hr.visible=this.hn>0,this.ribbons(n,t)}};function Q2(n=72){let t=new zr(1,0);{let d=t.attributes.position,m=(p,_,g)=>1+.34*Math.sin(p*5.1+_*3.7)+.22*Math.sin(g*6.3-p*2.1);for(let p=0;p<d.count;p++){let _=d.getX(p),g=d.getY(p),v=d.getZ(p),y=m(_,g,v);d.setXYZ(p,_*y*.8,g*y*1.25,v*y*.62)}t.computeVertexNormals()}let e=new qe(new Float32Array(n),1);e.setUsage(Us),t.setAttribute("kd",e);let i=d=>`in float kd;${d?"out vec3 vW,vN,vP;flat out float vK;":""}void main(){vec4 w=instanceMatrix*vec4(position,1.);${d?"vW=w.xyz;vN=mat3(instanceMatrix)*normal;vP=position+kd;vK=kd;":""}gl_Position=projectionMatrix*viewMatrix*w;}`,s=new Mn(t,le({v:i(1),f:"in vec3 vW,vN,vP;flat in float vK;void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);float z=texture(uNoise,vP.xy*.42+vP.z*.3).b,z2=texture(uNoise,vP.zy*1.4).g;float sv=sunFast(vW,n),nv=max(dot(n,v),0.);vec3 c;if(false){vec3 al=vK<.5?mix(vec3(.80,.33,.04),vec3(.70,.72,.78),step(.5,z)):mix(vec3(.07,.075,.095),vec3(.22,.23,.28),z2);c=lit(al,n,v,.34,.30,sv,1.)+al*.10+vec3(3.2,.75,.12)*smoothstep(.62,.80,texture(uNoise,vP.xz*1.9+vP.y).g)*step(vK,.5);}else if(vK<.5){vec3 i=mix(vec3(.10,.42,.66),vec3(.66,.88,.97),sat(z*.9+z2*.3-.1));c=i*(irr(n)*.36+irr(vec3(0.,1.,0.))*.20+uSunC*sv*(.05+.10*max(dot(n,uSun),0.)))+envSpec(reflect(-v,n),.12)*(.05+.7*pow(1.-nv,4.))+i*uSunC*pow(sat(dot(-v,uSun)*.5+.5),3.)*.06;}else if(vK<1.5){c=lit(mix(vec3(.085,.088,.10),vec3(.27,.27,.29),z*.7+z2*.4)*mix(1.,2.6,smoothstep(.55,.9,n.y)),n,v,.85,.04,sv,1.);}else c=lit(vec3(.86,.90,.96),n,v,.8,.03,sv,1.);oC=vec4(air(c,vW),1.);}"}),n);s.frustumCulled=!1,s.count=0,s.renderOrder=-1,s.layers.enable(2),s.userData.dm=le({v:i(0),f:"void main(){oC=vec4(1.);}"});let r=[],a=new Jt,l=new cn,o=new pn,h=new B,u=new B,f=Math.random;return s.userData.L=r,Object.assign(s.userData,{clear(){r.length=0},add(d,m,p,_,g,v,y,b){r.length>=n&&r.shift(),r.push({s:d,x:m,h:p,vs:_,vx:g,vh:v,z:y,k:b,l:0,a:f()*6,b:f()*6,c:f()*6,wa:(f()-.5)*15,wb:(f()-.5)*15})},up(d){let m=0;for(let p=r.length-1;p>=0;p--){let _=r[p];if(_.l+=d,_.l>1.7){r.splice(p,1);continue}_.vh-=13*d,_.s+=_.vs*d,_.x+=_.vx*d,_.h+=_.vh*d;let g=_.z*.4;_.h<g&&Math.abs(_.x)<5.4&&(_.h=g,_.vh=Math.abs(_.vh)*.34,_.vx*=.62,_.vs*=.62,_.wa*=.5,_.wb*=.5),_.a+=_.wa*d,_.b+=_.wb*d}for(let p of r){let _=p.z*(p.l>1.3?1-(p.l-1.3)/.4:1);Zt(p.s,p.x,p.h+(Math.abs(p.x)<5?nt.bump(p.s,p.x):0),h),a.compose(h,l.setFromEuler(o.set(p.a,p.b,p.c)),u.setScalar(_)),s.setMatrixAt(m,a),e.setX(m,p.k),m++}s.count=m,s.visible=m>0,m&&(s.instanceMatrix.needsUpdate=!0,e.needsUpdate=!0)}}),s}var tM={value:new Re(.52,.42,.3,.38)};function eM(n=900){let t=new ai;t.setAttribute("position",new de(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let e=new qe(new Float32Array(n*4),4),i=new qe(new Float32Array(n*4),4);e.setUsage(Us),i.setUsage(Us),t.setAttribute("p",e),t.setAttribute("q",i);let s=le({tr:!0,dw:!1,v:"in vec4 p,q;out vec2 vU;out vec3 vW;out vec4 vQ;void main(){vU=position.xy;vQ=q;vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);float c=cos(q.z),s=sin(q.z);vec2 k=vec2(c*position.x-s*position.y,s*position.x+c*position.y);vW=p.xyz+(r*k.x+u*k.y)*p.w;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",u:{uDu:tM},f:`in vec2 vU;in vec3 vW;in vec4 vQ;void main(){float r=length(vU);if(r>1.)discard;float al;vec3 n;vec3 v=normalize(uCam-vW);
   if(vQ.y<.5){vec2 u=vU*.055+vec2(vQ.w,vQ.w*3.7);float a=texture(uNoise,u*1.6).g*.5+texture(uNoise,u*4.3).b*.5;float d=smoothstep(1.02,.10,r+(a-.5)*1.9);float gr=texture(uNoise,vU*.42+vec2(vQ.w*5.1,vQ.w)).a;al=d*(.25+.8*smoothstep(.35,.75,a))*(.86+.30*gr*gr)*vQ.x*.85;al*=smoothstep(1.,.62,r)*smoothstep(.7,1.7,length(vW-uCam))*smoothstep(-.03,.24,dot(uGpl.xyz,vW)+uGpl.w);}
   else{al=smoothstep(1.,.45,r)*vQ.x;}
   float fw=max(dot(-v,uSun),0.);float sh=.55+.45*vU.y*.5+.25*vU.x*sign(uSun.x)*-.3;vec3 c=uSunC*(.31*sh+.30*pow(fw,5.)+.10*pow(fw,1.5))+irr(vec3(0,1,0))*.31;float cv=caveF(vW);c*=mix(vec3(1.),vec3(.62,.66,.98),cv);oC=vec4(c,al);if(al<.004)discard;}`}),r=new Ie(t,s);r.frustumCulled=!1,r.renderOrder=5;let a=[],l=1,o=()=>(l=l*16807%2147483647)/2147483647;return r.userData={R:o,clear(){a.length=0},add(h,u,f,d,m,p,_,g,v=0,y=.5,b=1.6,w=-3.2,S=2.2){a.length>=n&&a.shift(),a.push({x:h,y:u,z:f,vx:d,vy:m,vz:p,s:_,l:g,L:g,k:v,o:y,g:b,G:w,d:S,r:o()*6.28,w:(o()-.5)*2,u:o()})},shift(h){for(let u of a)u.x+=h.x,u.y+=h.y,u.z+=h.z},up(h,u){let f=0;for(let p=a.length-1;p>=0;p--){let _=a[p];if(_.l-=h,_.l<=0){a.splice(p,1);continue}let g=Math.exp(-_.d*h);_.vx*=g,_.vy=_.vy*g+_.G*h,_.vz*=g,_.x+=_.vx*h,_.y+=_.vy*h,_.z+=_.vz*h,_.r+=_.w*h}let d=ie.uCam.value;a.sort((p,_)=>(_.x-d.x)**2+(_.y-d.y)**2+(_.z-d.z)**2-((p.x-d.x)**2+(p.y-d.y)**2+(p.z-d.z)**2));let m=ie.uFwd;for(let p of a){let _=p.x-d.x,g=p.y-d.y,v=p.z-d.z;if(!p.k&&_*_+g*g+v*v<.5||_*m.x+g*m.y+v*m.z<-.3)continue;let y=1-p.l/p.L;e.setXYZW(f,p.x,p.y,p.z,p.s*(1+y*p.g)),i.setXYZW(f,p.o*(p.k?Math.min(1,p.l*6):Math.min(1,y*14)*Math.pow(1-y,1.5)),p.k,p.r,p.u),f++}t.instanceCount=f,e.needsUpdate=i.needsUpdate=!0}},r}function nM(n=420){let t=new ai;t.setAttribute("position",new de(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let e=new Float32Array(n*4);for(let s=0;s<n*4;s++)e[s]=Math.random();t.setAttribute("p",new qe(e,4)),t.instanceCount=n;let i=new Ie(t,le({tr:!0,dw:!1,bl:hr,v:"in vec4 p;out vec2 vU;out float vA;void main(){vU=position.xy;vec3 B=vec3(26.,11.,30.);vec3 q=p.xyz*B+uTime*vec3(1.5,-.30,.7)*(.5+p.w)+vec3(sin(uTime*.7+p.w*40.),cos(uTime*.5+p.x*30.),0.)*.3;q=mod(q-uCam+B*.5,B)-B*.5;float l=length(q);vA=smoothstep(.7,2.,l)*smoothstep(15.,7.,l)*(.35+.65*pow(.5+.5*sin(uTime*(2.+5.*p.y)+p.x*60.),6.));vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec3 w=uCam+q+(r*position.x+u*position.y)*(.006+.010*p.w*p.w)*(1.+l*.07);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",f:"in vec2 vU;in float vA;void main(){float r=length(vU);oC=vec4(uSunC*.42*smoothstep(1.,.0,r)*vA,1.);}"}));return i.frustumCulled=!1,i.renderOrder=6,i}function iM(n){let t=new ts(-1,1,1,-1,0,1),e=new Ie(new ri(2,2)),i=new Rs;e.frustumCulled=!1,i.add(e);let s="out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",r=(U,N)=>new Gn({glslVersion:Fs,vertexShader:s,fragmentShader:`in vec2 u;layout(location=0) out highp vec4 o;
`+U,uniforms:N,depthTest:!1,depthWrite:!1}),a,l=[],o=0,h=0,u="",f={type:Wn,format:ti,minFilter:rn,magFilter:rn,depthBuffer:!1},d=r("uniform sampler2D t;uniform vec2 p,S;uniform float f;vec3 s(vec2 d){vec3 c=min(texture(t,min(u*S+d*p,S-p*.5)).rgb,vec3(40.));return f>.5?c/(1.+max(c.r,max(c.g,c.b))*.25):c;}void main(){vec3 a=s(vec2(0.))*.125+(s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125+(s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,2))+s(vec2(0,-2)))*.0625+(s(vec2(-2,-2))+s(vec2(2,-2))+s(vec2(-2,2))+s(vec2(2,2)))*.03125;if(f>.5){float l=max(a.r,max(a.g,a.b));a*=smoothstep(.75,1.7,l)*.9+.10;}o=vec4(a,1.);}",{t:{value:null},p:{value:new wt},S:{value:new wt(1,1)},f:{value:0}}),m=r("uniform sampler2D t,k;uniform vec2 p,S,p2,S2;uniform float a;vec3 g(vec2 d){return texture(t,min(u*S+d*p,S-p*.5)).rgb;}void main(){vec3 c=g(vec2(0.))*4.;c+=(g(vec2(1,0))+g(vec2(-1,0))+g(vec2(0,1))+g(vec2(0,-1)))*2.;c+=g(vec2(1,1))+g(vec2(-1,-1))+g(vec2(1,-1))+g(vec2(-1,1));o=vec4(texture(k,min(u*S2,S2-p2*.5)).rgb+c/16.*a,1.);}",{t:{value:null},k:{value:null},p:{value:new wt},S:{value:new wt(1,1)},p2:{value:new wt},S2:{value:new wt(1,1)},a:{value:1}}),p=r(`uniform int dt;uniform sampler2D t,bl;uniform vec2 p,S,pb,Sb,Sd,pd;vec2 lm(vec2 q){return min(q,S-p*.5);}uniform float tm,ex,as,dof,zf,rz,sh,cl;uniform highp sampler2D dp;uniform vec2 foc;uniform float hz;float lz(vec2 q){float d=texture(dp,min(q/S*Sd,Sd-pd*.5)).r*2.-1.;return 2.*.08*9000./(9000.+.08-d*(9000.-.08));}float coc(float z){return clamp(abs(1./z-1./zf)*zf*1.25-.10,0.,1.);}float h(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
 vec3 agx(vec3 v){const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=A*v;v=clamp(log2(max(v,1e-6)),-12.47393,4.026069);v=(v+12.47393)/16.5;vec3 x2=v*v,x4=x2*x2;v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
  float l=dot(v,vec3(.2126,.7152,.0722));v=pow(v,vec3(1.26))*1.02;v=l*0.+mix(vec3(dot(v,vec3(.2126,.7152,.0722))),v,1.36);const mat3 B=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return max(B*v,0.);}
 vec3 cr(vec2 q){vec2 sz=1./p,x=q*sz-.5,f=fract(x);x=(floor(x)+.5)*p;vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,b=x+w2/w*p,a=x-p,d=x+2.*p;vec3 c=min(texture(t,lm(b)).rgb,vec3(40.))*w.x*w.y+min(texture(t,lm(vec2(a.x,b.y))).rgb,vec3(40.))*w0.x*w.y+min(texture(t,lm(vec2(d.x,b.y))).rgb,vec3(40.))*w3.x*w.y+min(texture(t,lm(vec2(b.x,a.y))).rgb,vec3(40.))*w.x*w0.y+min(texture(t,lm(vec2(b.x,d.y))).rgb,vec3(40.))*w.x*w3.y;return max(c/(w.x*w.y+(w0.x+w3.x)*w.y+w.x*(w0.y+w3.y)),0.);}
 void main(){vec2 x=u*S;if(hz>.01&&lz(x)>7.){float w=0.;for(int i=0;i<3;i++){float k=i==0?.035:i==1?.10:.20;vec3 h=texture(bl,min(max(u-vec2(0.,k),vec2(0.))*Sb,Sb-pb*.5)).rgb;w=max(w,smoothstep(.05,.55,h.r-h.b*1.7)*(1.-k*2.6));}w*=smoothstep(7.,15.,lz(x));if(w>.01){float T=mod(tm,600.);vec2 e=vec2(sin(u.y*95.-T*6.3+sin(u.x*31.+T*1.7)*1.6)+.6*sin(u.y*171.-T*9.1+u.x*47.),.55*sin(u.x*70.+T*4.1+u.y*60.));vec2 z=x+e*vec2(.0046/as,.0046)*S*w*hz;if(lz(z)>6.)x=z;}}vec3 c=rz>.5?cr(x):texture(t,x).rgb;if(dof>.01){float z0=lz(x),c0=coc(z0);vec3 a=c;float w=1.;float r0=h(u*vec2(917.,713.))*6.283;float mr=dof*.0135;for(int i=0;i<26;i++){if(i>=dt)break;float k=sqrt((float(i)+.5)/float(dt)),q=float(i)*2.39996+r0;vec2 o2=vec2(cos(q)/as,sin(q))*k*mr*S;float zi=lz(x+o2),ci=coc(zi);float g=zi<z0?ci:min(ci,c0);float ww=smoothstep(k-.25,k+.05,g);a+=min(texture(t,lm(x+o2)).rgb,vec3(9.))*ww;w+=ww;}c=a/w;}vec3 n=(texture(t,lm(x+p*vec2(1,0))).rgb+texture(t,x-p*vec2(1,0)).rgb+texture(t,lm(x+p*vec2(0,1))).rgb+texture(t,x-p*vec2(0,1)).rgb)*.25;vec3 d=c-n;if(dof<.01)c+=clamp(d*sh,-.05-.10*min(c,vec3(.5)),vec3(.10));
  vec3 b=texture(bl,min(u*Sb,Sb-pb*.5)).rgb;{vec3 lw=vec3(.2126,.7152,.0722);float lb=dot(b,lw)+.02,lc=dot(c,lw)+.02;c*=mix(1.,pow(clamp(lc/lb,.35,2.4),.16),cl*(1.-min(dof*8.,1.)));}c=mix(c,b,mix(.055,.028,cl))+b*mix(.022,.012,cl);vec2 q=(u-.5)*vec2(as,1.);c*=ex*(1.-dot(q,q)*.34);
  c*=vec3(1.02,1.,.985);c=agx(c);c=mix(c,c*vec3(.95,1.0,1.06),smoothstep(.45,.0,dot(c,vec3(.33)))*.8);c+=(h(u*vec2(917.,713.)+fract(tm))-.5)*.016;o=vec4(clamp(c,0.,1.),1.);}`,{t:{value:null},bl:{value:null},p:{value:new wt},S:{value:new wt(1,1)},pb:{value:new wt},Sd:{value:new wt(1,1)},pd:{value:new wt},Sb:{value:new wt(1,1)},dt:{value:26},tm:{value:0},ex:{value:1},rz:{value:0},sh:{value:.3},cl:{value:0},as:{value:1},dof:{value:0},zf:{value:2},dp:{value:null},foc:{value:new wt(.5,.45)},hz:{value:se.id==="volcano"?1:0}}),_=r(`uniform sampler2D t,hs;uniform highp sampler2D dp;uniform vec2 p,N,O;uniform vec2 j;uniform mat4 A,B;uniform float rst;
vec3 yc(vec3 c){c/=1.+max(c.r,max(c.g,c.b));return vec3(dot(c,vec3(.25,.5,.25)),(c.r-c.b)*.5,dot(c,vec3(-.25,.5,-.25)));}vec3 cy(vec3 y){float a=y.x-y.z;vec3 c=vec3(a+y.y,y.x+y.z,a-y.y);c=clamp(c,0.,.985);return c/(1.-max(c.r,max(c.g,c.b)));}
vec3 hb(vec2 q){vec2 x=q*O-.5,f=fract(x);x=(floor(x)+.5)/O;vec2 e=1./O;vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,b=x+w2/w*e,a=x-e,d=x+2.*e;vec4 c=vec4(yc(texture(hs,b).rgb),1.)*w.x*w.y+vec4(yc(texture(hs,vec2(a.x,b.y)).rgb),1.)*w0.x*w.y+vec4(yc(texture(hs,vec2(d.x,b.y)).rgb),1.)*w3.x*w.y+vec4(yc(texture(hs,vec2(b.x,a.y)).rgb),1.)*w.x*w0.y+vec4(yc(texture(hs,vec2(b.x,d.y)).rgb),1.)*w.x*w3.y;return c.rgb/c.a;}
void main(){vec2 q=u*N;ivec2 mx=ivec2(N)-1,k=ivec2(floor(q+j));vec2 f=vec2(k)+.5-j-q;vec3 m=vec3(0.),s=vec3(0.),c=vec3(0.),lo=vec3(9.),hi=vec3(-9.);float ws=0.,zn=2.,al=1.;vec2 dn=vec2(0.);
 for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ivec2 i=clamp(k+ivec2(x,y),ivec2(0),mx);vec4 r=texelFetch(t,i,0);vec3 v=yc(min(r.rgb,vec3(60.)));vec2 d=f+vec2(x,y);float w=exp(-dot(d,d)*1.75);c+=v*w;ws+=w;m+=v;s+=v*v;lo=min(lo,v);hi=max(hi,v);if((x+y&1)==0){float z=texelFetch(dp,i,0).r;if(z<zn){zn=z;dn=d;al=r.a;}}}
 c/=ws;m/=9.;s=sqrt(max(s/9.-m*m,0.));
 vec2 un=(q+dn)/N;vec4 g=vec4(vec3(un,zn)*2.-1.,1.);vec4 h0=(abs(fract(al)-.5)<.06?B:A)*g;vec2 uh=u-(un-(h0.xy/h0.w*.5+.5));
 vec2 px=(u-uh)*O;float mv=length(px);float cf=exp(-dot(f,f)*(O.x*O.x)/(N.x*N.x)*.9);float a=mix(.030,.16,cf);a=max(a,min(.10,mv*.0022)*cf);
 if(rst>.5||any(lessThan(uh,vec2(0.)))||any(greaterThan(uh,vec2(1.)))){o=vec4(cy(c),1.);return;}
 vec3 h=hb(uh);float ga=mix(1.35,.95,min(1.,mv*.06));vec3 e=s*ga+.0015,b0=max(m-e,lo-.002),b1=min(m+e,hi+.002);/* the old picture must fit between the neighbours of now */vec3 ce=(b0+b1)*.5,ex=(b1-b0)*.5+1e-4,d=h-ce;vec3 un2=abs(d/ex);float mu=max(un2.x,max(un2.y,un2.z));if(mu>1.){h=ce+d/mu;a=max(a,min(.35,.05*(mu-1.)+.02)*(.35+.65*cf));}
 float wc=a/(1.+c.x*3.),wh=(1.-a)/(1.+h.x*3.);o=vec4(cy((c*wc+h*wh)/(wc+wh)),1.);}`,{t:{value:null},hs:{value:null},dp:{value:null},p:{value:new wt},N:{value:new wt},O:{value:new wt},j:{value:new wt},A:{value:new Jt},B:{value:new Jt},rst:{value:1}}),g=[],v=0,y=0,b="uniform highp sampler2D dp;uniform vec2 S,F;uniform vec2 N;float lz(float d){d=d*2.-1.;return 2.*.08*9000./(9000.+.08-d*(9000.-.08));}vec3 vp(vec2 q){float z=lz(textureLod(dp,q*S,0.).r);return vec3((q*2.-1.)*F*z,z);}",w=r(b+`uniform float fr,rad;uniform sampler2D x0;
float ig(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){vec3 P=vp(u);if(P.z>170.){o=vec4(1.,P.z,0.,1.);return;}vec2 e=1./N;vec3 a=vp(u+vec2(e.x,0.))-P,b=P-vp(u-vec2(e.x,0.)),c=vp(u+vec2(0.,e.y))-P,d=P-vp(u-vec2(0.,e.y));vec3 dx=abs(a.z)<abs(b.z)?a:b,dy=abs(c.z)<abs(d.z)?c:d;vec3 n=normalize(cross(dy,dx));vec3 v=-normalize(P);if(dot(n,v)<0.)n=-n;
 float R=rad*(1.+P.z*.035);float pr=min(R/(P.z*F.y)*.5,.16);if(pr<e.y*1.5){o=vec4(1.,P.z,0.,1.);return;}float asp=F.y/F.x;float r0=ig(gl_FragCoord.xy+fr*5.588238),r1=fract(ig(gl_FragCoord.yx+fr*3.1)+fr*.618);float vis=0.;
 for(int s=0;s<2;s++){float ph=(float(s)+r0)*1.5707963;vec2 w=vec2(cos(ph),sin(ph));vec3 D=vec3(w,0.),od=D-v*dot(D,v),ax=normalize(cross(D,v));vec3 pn=n-ax*dot(n,ax);float pl=length(pn)+1e-4;float cn=clamp(dot(pn,v)/pl,-1.,1.);float g=sign(dot(od,pn))*acos(cn);float h0=-1.,h1=-1.;h0=cos(g-1.5707963);h1=cos(g+1.5707963);float l0=h0,l1=h1;
  for(int k=0;k<5;k++){float t=(float(k)+r1)/5.;t=t*t+.012;vec2 of=vec2(w.x*asp,w.y)*pr*t;vec3 A=vp(u+of)-P,B=vp(u-of)-P;float la=length(A),lb=length(B);float fa=smoothstep(R,R*.35,la),fb=smoothstep(R,R*.35,lb);h1=max(h1,mix(l1,dot(A/la,v),fa));h0=max(h0,mix(l0,dot(B/lb,v),fb));}
  float a0=-acos(clamp(h0,-1.,1.)),a1=acos(clamp(h1,-1.,1.));a0=g+max(a0-g,-1.5707963);a1=g+min(a1-g,1.5707963);vis+=pl*.25*((-cos(2.*a0-g)+cn+2.*a0*sin(g))+(-cos(2.*a1-g)+cn+2.*a1*sin(g)));}
 /* flat ground seen at a very low angle: the steps of the depth picture would show as lines */o=vec4(mix(1.,clamp(vis*.5,0.,1.),smoothstep(.025,.13,dot(n,v))),P.z,0.,1.);}`,{dp:{value:null},S:{value:new wt(1,1)},F:{value:new wt(1,1)},N:{value:new wt(1,1)},fr:{value:0},rad:{value:.55},x0:{value:null}}),S=r("uniform sampler2D t;uniform vec2 d,S;void main(){vec2 c=texture(t,u*S).rg;float s=c.r,w=1.;for(int i=-3;i<4;i++){if(i==0)continue;vec2 r=texture(t,(u+d*float(i))*S).rg;float k=exp(-float(i*i)*.11)*smoothstep(.030,.004,abs(r.g-c.g)/c.g);s+=r.r*k;w+=k;}o=vec4(s/w,c.g,0.,1.);}",{t:{value:null},d:{value:new wt},S:{value:new wt(1,1)}}),M=r(b+`uniform sampler2D t,ax;uniform vec2 Sa,H;uniform float k;void main(){vec4 c=texture(t,u*S);float z=lz(texture(dp,u*S).r);vec2 h=u*H-.5,f=fract(h);h=(floor(h)+.5)/H;float s=0.,w=0.;for(int i=0;i<4;i++){vec2 q=vec2(i&1,i>>1);vec2 r=texture(ax,(h+q/H)*Sa).rg;float b=(q.x>.5?f.x:1.-f.x)*(q.y>.5?f.y:1.-f.y)*exp(-abs(r.g-z)/z*60.)+1e-5;s+=r.r*b;w+=b;}float a=s/w;a=mix(1.,a,k*smoothstep(170.,60.,z));
 /* bright sunlit places are lit by the sun, not by the sky: less shade there; a little colour bounces back */float l=dot(c.rgb,vec3(.25,.6,.15));a=mix(a,1.,smoothstep(.6,3.2,l)*.45);if(abs(fract(c.a)-.5)<.06)a=mix(a,1.,.62);vec3 al=clamp(c.rgb/(l+.25),0.,1.6)*.55;vec3 m=max(vec3(a),((a*2.04*al-.33)+(-4.79*al+.64)*0.)*0.+vec3(a)+(1.-a)*a*al*.55);o=vec4(c.rgb*m,c.a);}`,{t:{value:null},ax:{value:null},dp:{value:null},S:{value:new wt(1,1)},Sa:{value:new wt(1,1)},F:{value:new wt(1,1)},N:{value:new wt(1,1)},H:{value:new wt(1,1)},k:{value:1}}),x=[],T=null,R=0,E=0,L=(U,N)=>{e.material=U,n.setRenderTarget(N),n.render(i,t)},G=0,P=0,F=0,z=(U,N,H)=>{U.vx=N,U.vy=H,U.viewport.set(0,0,N,H),U.scissor.set(0,0,N,H),U.scissorTest=!0},V=(U,N,H="p",tt="S")=>{U[H].value.set(1/N.width,1/N.height),U[tt].value.set(N.vx/N.width,N.vy/N.height)},A=U=>{G=Math.max(2,Math.round(o*U/2)*2),P=Math.max(2,Math.round(h*U/2)*2),G=Math.min(o,G),P=Math.min(h,P),p.uniforms.rz.value=!y&&F>G?1:0,z(a,G,P);let N=y?o:G,H=y?h:P;for(let tt of l)N=Math.max(2,N>>1),H=Math.max(2,H>>1),N=Math.min(N,tt[0].width),H=Math.min(H,tt[0].height),z(tt[0],N,H),z(tt[1],N,H);if(R){z(T,G,P);for(let tt of x)z(tt,Math.max(2,G>>1),Math.max(2,P>>1))}};return{wet(U,N){let H=g[v],tt=l[1]&&l[1][1],j=x[0];N=N&&y&&R&&H&&j&&H.vx,U.uSsr.value=N?1:0,N&&(U.uPc.value=H.texture,U.uPb.value=tt.texture,U.uPz.value=j.texture,U.uPS.value.set(tt.vx/tt.width,tt.vy/tt.height,j.vx/j.width,j.vy/j.height))},ex:p.uniforms.ex,u:p.uniforms,scale:A,get wh(){return[G,P]},get ta(){return y},reset(){_.uniforms.rst.value=1},size(U,N,H=4,tt=U,j=0,ot=0){let Y=[U,N,H,j,ot].join();if(F=tt,Y===u)return;u=Y,o=U,h=N,y=j;for(let dt of g)dt.dispose();g=y?[0,1].map(()=>new an(o,h,f)):[],_.uniforms.rst.value=1,a?.dispose();for(let dt of l)dt[0].dispose(),dt[1].dispose();a=new an(o,h,{...f,depthBuffer:!0,samples:H}),R=ot;for(let dt of x)dt.dispose();if(T?.dispose(),x=[],T=null,R){let dt={type:Wn,format:is,minFilter:Ze,magFilter:Ze,depthBuffer:!1};x=[0,1].map(()=>new an(o>>1,h>>1,dt)),T=new an(o,h,f)}a.depthTexture=new di(o,h,Qn),p.uniforms.dp.value=a.depthTexture,l=[];let _t=o,Z=h;for(let dt=0;dt<6;dt++)_t=Math.max(2,_t>>1),Z=Math.max(2,Z>>1),l.push([new an(_t,Z,f),new an(_t,Z,f)]);A(1)},get rt(){return a},draw(U,N,H){let tt=a;if(a.vx=a.vx||G,R&&H){let ot=Math.tan(H.fov*Math.PI/360),Y=w.uniforms,_t=a.vx/a.width,Z=a.vy/a.height;E=(E+1)%32,Y.dp.value=a.depthTexture,Y.S.value.set(_t,Z),Y.F.value.set(ot*H.aspect,ot),Y.N.value.set(x[0].vx,x[0].vy),Y.fr.value=E,L(w,x[0]);let dt=S.uniforms;dt.S.value.set(x[0].vx/x[0].width,x[0].vy/x[0].height),dt.t.value=x[0].texture,dt.d.value.set(1/x[0].vx,0),L(S,x[1]),dt.t.value=x[1].texture,dt.d.value.set(0,1/x[0].vy),L(S,x[0]);let ut=M.uniforms;ut.t.value=a.texture,ut.ax.value=x[0].texture,ut.dp.value=a.depthTexture,ut.S.value.set(_t,Z),ut.Sa.value.copy(dt.S.value),ut.H.value.set(x[0].vx,x[0].vy),ut.k.value=this.aok??1,L(M,T),tt=T}if(y){let ot=_.uniforms;ot.t.value=tt.texture,ot.dp.value=a.depthTexture,ot.hs.value=g[v].texture,ot.N.value.set(G,P),ot.O.value.set(o,h),ot.j.value.set(N.jx,N.jy),ot.A.value.copy(N.A),ot.B.value.copy(N.B),N.cut&&(ot.rst.value=1),v^=1;let Y=g[v];Y.vx=o,Y.vy=h,L(_,Y),ot.rst.value=0,tt=Y}let j=tt;for(let ot=0;ot<l.length;ot++)d.uniforms.t.value=tt.texture,V(d.uniforms,tt),d.uniforms.f.value=ot===0?1:0,L(d,l[ot][0]),tt=l[ot][0];for(let ot=l.length-2;ot>=0;ot--){let Y=ot===l.length-2?l[ot+1][0]:l[ot+1][1];m.uniforms.t.value=Y.texture,m.uniforms.k.value=l[ot][0].texture,V(m.uniforms,Y),V(m.uniforms,l[ot][0],"p2","S2"),L(m,l[ot][1])}p.uniforms.t.value=j.texture,p.uniforms.sh.value=y?this.shp??.42:F>G?.42:.22,p.uniforms.cl.value=y?1:0,V(p.uniforms,a,"pd","Sd"),p.uniforms.bl.value=l[0][1].texture,V(p.uniforms,j),V(p.uniforms,l[0][1],"pb","Sb"),p.uniforms.tm.value=U,p.uniforms.as.value=o/h,L(p,null)}}}function sM(n=420){let t=new ai;t.setAttribute("position",new de(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let e=new qe(new Float32Array(n*4),4),i=new qe(new Float32Array(n*4),4);e.setUsage(Us),i.setUsage(Us),t.setAttribute("p",e),t.setAttribute("q",i);let s=le({tr:!0,dw:!1,v:"in vec4 p,q;out vec2 vU;out vec4 vQ;out vec3 vW;void main(){vU=position.xy;vQ=q;vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);float c=cos(q.z),s=sin(q.z);vec2 k=vec2(c*position.x-s*position.y,s*position.x+c*position.y);float Z=p.w;if(q.y>2.5)Z*=smoothstep(.9,2.6,distance(p.xyz,uCam));vW=p.xyz+(r*k.x+u*k.y)*Z;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",f:`in vec2 vU;in vec4 vQ;in vec3 vW;void main(){float r=length(vU);if(r>1.)discard;float t=vQ.x,sd=vQ.w;
   if(vQ.y>2.5){/* what trails behind him: gold dust, snow stars, fireflies, shooting stars, rainbow dust, petals */float K=vQ.y,fd=smoothstep(0.,.10,t)*pow(1.-t,.8);vec2 p=vU;
    if(K>7.5){p.x*=1.75;p.y+=p.x*p.x*.25;float q=length(p);float a=smoothstep(.95,.80,q)*smoothstep(0.,.08,t)*smoothstep(1.,.75,t);if(a<.02)discard;vec3 al=mix(vec3(.93,.30,.42),vec3(1.,.72,.76),sat(.5+p.y*.6+(sd-.5)*.5));vec3 c=al*(irr(vec3(0.,1.,0.))*.34+uSunC*.13);oC=vec4(air(c,vW)*a,a);return;}
    float a,co;vec3 C;if(K<3.5){a=pow(1.-r,1.5);co=.85;C=mix(vec3(3.4,1.45,.16),vec3(6.,4.2,1.6),pow(1.-r,4.));}
    else if(K<4.5){float an=atan(p.y,p.x);float arm=pow(abs(cos(an*3.)),14.);a=max(smoothstep(.95,.1,r)*arm,smoothstep(.34,.12,r));co=.9;C=mix(vec3(.75,1.5,3.2),vec3(3.2,3.6,4.2),smoothstep(.7,.1,r));}
    else if(K<5.5){float b=.35+.65*pow(.5+.5*sin(t*16.+sd*40.),2.);a=(pow(1.-r,3.)*.75+smoothstep(.30,.16,r))*b;co=.55;C=mix(vec3(.75,2.3,.16),vec3(3.4,4.6,1.2),smoothstep(.4,.1,r));}
    else{vec2 s=abs(p);float st=pow(max(0.,1.-pow(s.x,.55)-pow(s.y,.55)*.9),1.)*2.2;a=sat(st+pow(1.-r,5.)*.8);co=.85;vec3 h=.12+.88*sat(abs(fract(sd*3.+vec3(0.,.667,.333))*6.-3.)-1.);C=K<6.5?mix(vec3(3.2,1.9,.5),vec3(6.,5.6,4.6),sat(st)):mix(h*2.6,vec3(4.),smoothstep(.6,1.,a)*.55);}
    a*=fd;if(a<.01)discard;oC=vec4(C*a,a*co);return;}
   if(vQ.y>1.5){float a=smoothstep(1.,.0,r);a*=a;oC=vec4(mix(vec3(13.,8.5,3.4),vec3(6.,1.9,.18),t)*a*(1.-t),a*(1.-t)*.6);return;}
   vec2 u=vU*.17+vec2(sd*3.1,sd*7.7);float w0=texture(uNoise,vU*.09+sd*5.+vec2(t*.2,-t*.3)).b-.5;u+=w0*.16;float n=texture(uNoise,u+vec2(0.,-t*.30)).b*.72+texture(uNoise,u*2.3+vec2(t*.25,-t*.55)).b*.28;
   float e=mix(-.02,.55,t);float d=1.0-r*1.02+(n-.5)*1.9;float s=smoothstep(e,e+.55,d);if(s<.01)discard;float h=sat((d-e)*1.05)*(1.-t*.80);
   vec3 c=mix(vec3(.55,.09,.004),vec3(3.0,.75,.05),smoothstep(.04,.40,h));c=mix(c,vec3(6.2,2.5,.30),smoothstep(.38,.76,h));c=mix(c,vec3(11.,7.6,3.2),smoothstep(.74,1.05,h));
   if(vQ.y>.5){c=mix(vec3(.030,.022,.045),vec3(.16,.04,.55),smoothstep(.3,.9,h)*(1.-t));s*=.42*(1.-t);}
   float a=s*pow(1.-t,.55)*smoothstep(0.,.05,t+.02);oC=vec4(air(c,vW)*a,a*mix(.92,.55,h));}`});s.blending=Br,s.blendEquation=Ui,s.blendSrc=Fi,s.blendDst=ur,s.blendSrcAlpha=Fi,s.blendDstAlpha=ur;let r=new Ie(t,s);r.frustumCulled=!1,r.renderOrder=6;let a=[],l=7,o=()=>(l=l*16807%2147483647)/2147483647,h=new B;return r.userData={R:o,L:a,clear(){a.length=0},add(u,f,d,m,p,_,g,v,y=0,b=3,w=1.5,S=1.2){a.length>=n&&a.shift(),a.push({s:u,x:f,h:d,vs:m,vx:p,vh:_,z:g,l:v,L:v,k:y,g:b,d:w,u:S,r:o()*6.28,w:(o()-.5)*5,q:o()})},up(u,f){let d=0;for(let m=a.length-1;m>=0;m--){let p=a[m];if(p.l-=u,p.l<=0){a.splice(m,1);continue}let _=Math.exp(-p.d*u);p.vs*=_,p.vx*=_,p.vh=p.vh*_+p.u*u,p.s+=p.vs*u,p.x+=p.vx*u,p.h+=p.vh*u;let g=p.k<2?p.z*(1+(1-p.l/p.L)*p.g)*.45:.03;p.h<g&&(p.h=g,p.vh=Math.abs(p.vh)*.25,p.vx*=1+u*3),p.r+=p.w*u}for(let m of a)Zt(m.s,m.x,m.h,h),m.a=h.x,m.b=h.y,m.c=h.z,m.D=(h.x-f.x)**2+(h.y-f.y)**2+(h.z-f.z)**2;a.sort((m,p)=>p.D-m.D);for(let m of a){let p=1-m.l/m.L;e.setXYZW(d,m.a,m.b,m.c,m.z*(1+Math.pow(p,.7)*m.g)),i.setXYZW(d,p,m.k,m.r,m.q),d++}t.instanceCount=d,r.visible=d>0,e.needsUpdate=i.needsUpdate=!0}},r}var _i=(n,t,e)=>new B(n,t,e),mn=Math.sin,Vi=Math.cos,nu=n=>Math.min(1,Math.max(0,n)),il=n=>n*n*(3-2*n),Pd=(n,t,e)=>n+(t-n)*e,Xh=(n,t,e,i)=>Pd(n,t,1-Math.exp(-e*i)),cl=6.2831853;function rM(n=14){let t=new Ur;for(let f=0;f<10;f++){let d=f/10*cl+Math.PI/2,m=f%2?.5:1;t[f?"lineTo":"moveTo"](Vi(d)*m,mn(d)*m)}t.closePath();let e=new Ta(t,{depth:.16,bevelEnabled:!0,bevelThickness:.2,bevelSize:.16,bevelSegments:4,steps:1});e.translate(0,0,-.08),e.computeVertexNormals();let i=new Mn(e,le({v:"out vec3 vW,vN;void main(){vec4 w=instanceMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(instanceMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",f:"in vec3 vW,vN;void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);float nv=max(dot(n,v),0.);vec3 g=vec3(1.,.50,.035);vec3 r=reflect(-v,n);vec3 c=g*(.34+.55*nv*nv)+g*envSpec(r,.22)*.5+g*max(dot(n,normalize(uSun+v)),0.)*.18*uSunC*.3+vec3(1.,.85,.45)*pow(1.-nv,3.)*.35;oC=vec4(c,.5);}"}),n);i.frustumCulled=!1,i.count=0,i.visible=!1;let s=new Jt,r=new cn,a=new cn,l=new pn,o=_i(),h=_i(),u=[];return i.userData={burst(f){u.length=0;for(let d=0;d<8;d++){let m=d/8*cl+Math.random()*.5,p=1.5+Math.random()*1.5;u.push({p:f.clone(),v:_i(Vi(m)*p,1.3+Math.random()*2,mn(m)*p),z:.05+Math.random()*.035,l:0,L:.55+Math.random()*.35,a:Math.random()*6})}},clear(){u.length=0},up(f,d,m,p,_,g){let v=0,y=(b,w,S,M,x)=>{M<.002||(o.set(b,w,S),r.copy(g.quaternion).multiply(a.setFromEuler(l.set(0,mn(x)*.75,x*.35))),s.compose(o,r,h.setScalar(M)),i.setMatrixAt(v++,s))};if(p>0)for(let b=0;b<5;b++){let w=d*3.1+b/5*cl,S=il(nu(p*2.2-b*.24));y(m.x+Vi(w)*_,m.y+.075*mn(w+1.1)+.02*mn(d*5+b),m.z+mn(w)*_,.074*S*(1+.12*mn(d*6+b*2)),d*2.2+b*1.7)}for(let b=u.length-1;b>=0;b--){let w=u[b];if(w.l+=f,w.l>w.L){u.splice(b,1);continue}w.v.y-=7.5*f,w.p.addScaledVector(w.v,f);let S=w.l/w.L;y(w.p.x,w.p.y,w.p.z,w.z*Math.min(1,w.l*14)*(1-S*S),w.a+w.l*9)}i.count=v,i.visible=v>0,v&&(i.instanceMatrix.needsUpdate=!0)}},i}function aM(){let n=[],t=[],e=[],i=[],s=[],r=(p,_,g,v,y,b,w=18,S)=>{let M=n.length/3,x=new cn().setFromEuler(new pn(...g)),T=Math.round(w*.7);for(let R=0;R<=T;R++)for(let E=0;E<=w;E++){let L=R/T*Math.PI,G=E/w*cl,P=_i(mn(L)*Vi(G),Vi(L),mn(L)*mn(G)),F=_i(P.x*_[0],P.y*_[1],P.z*_[2]);S&&S(F,P);let z=_i(P.x/_[0],P.y/_[1],P.z/_[2]).normalize().applyQuaternion(x);F.applyQuaternion(x),n.push(F.x+p[0],F.y+p[1],F.z+p[2]),t.push(z.x,z.y,z.z),e.push(v,y),i.push(...typeof b=="function"?b(F,P):b)}for(let R=0;R<T;R++)for(let E=0;E<w;E++){let L=M+R*(w+1)+E;s.push(L,L+1,L+w+1,L+1,L+w+2,L+w+1)}},a=(p,_,g)=>p.map((v,y)=>v+(_[y]-v)*nu(g)),l=[.98,.6,.42],o=[1,.56,.1],h=[.8,.3,.03],u=[.34,.07,.72],f=[1,.24,.58],d=(p,_,g,v)=>{let y=_i(...p),b=_i(..._),w=b.clone().sub(y),S=new cn().setFromUnitVectors(_i(0,1,0),w.clone().normalize()),M=new pn().setFromQuaternion(S),x=y.add(b).multiplyScalar(.5);r([x.x,x.y,x.z],[g,w.length()*.56,g],[M.x,M.y,M.z],0,0,v,10)};r([0,.33,.005],[.082,.078,.078],[0,0,0],0,0,(p,_)=>{let g=Math.exp(-((Math.abs(_.x)-.62)**2+(_.y+.22)**2)*22)*nu(_.z*3);return a(l,[1,.22,.24],g*.75)},26);for(let p of[-1,1])r([p*.03,.328,.069],[.0155,.021,.012],[0,p*.38,0],0,2,[.05,.02,.1],14),r([p*.078,.318,-.002],[.012,.02,.014],[0,0,p*-.5],0,0,l,10,(_,g)=>{g.x*p>.2&&(_.y+=.018*(g.x*p))});r([0,.346,-.01],[.09,.084,.086],[-.22,0,0],0,1,(p,_)=>a(o,h,-_.y*.8+.1),26,(p,_)=>{_.z>.25&&_.y<.42&&p.multiplyScalar(.8)}),r([-.026,.388,.046],[.046,.022,.034],[.55,0,.35],0,1,o,14),r([.034,.386,.045],[.04,.021,.032],[.55,0,-.42],0,1,o,14),r([0,.444,-.022],[.042,.04,.042],[0,0,0],0,1,(p,_)=>a(o,h,-_.y*.7),16);for(let p of[-1,1])r([p*.076,.3,-.018],[.018,.05,.022],[.1,0,p*.22],0,1,(_,g)=>a(o,h,-g.y*.6),12);for(let p=0;p<7;p++){let _=(p/7-.5)*2.6;r([mn(_)*.078,.402-.018*Math.abs(_)*.4,Vi(_)*.066-.018],[.013,.013,.013],[0,0,0],0,0,p%2?[1,.95,.85]:[1,.22,.45],8)}r([0,.232,0],[.036,.046,.03],[0,0,0],0,0,u,16),r([0,.262,.004],[.02,.026,.018],[0,0,0],0,0,l,10);for(let p=0;p<2;p++){let _=n.length/3,g=36,v=8,y=p?.074:.1,b=p?.07:.1;for(let w=0;w<=v;w++)for(let S=0;S<=g;S++){let M=w/v,x=S/g*cl,T=.5+.5*Vi(x*6+(p?Math.PI:0)),R=Pd(.026,y,Math.pow(M,.72))*(1+.1*T*M),E=.205-b*Math.pow(M,1.15)*(.82+.24*T);n.push(mn(x)*R,E,Vi(x)*R);let L=_i(mn(x),.55,Vi(x)).normalize();t.push(L.x,L.y,L.z),e.push(0,3),i.push(...a(u,f,p?M*.55:Math.pow(M,1.1)))}for(let w=0;w<v;w++)for(let S=0;S<g;S++){let M=_+w*(g+1)+S;s.push(M,M+g+1,M+1,M+1,M+g+1,M+g+2)}}for(let p of[-1,1])d([p*.034,.246,.008],[p*.062,.214,.06],.0115,l),d([p*.062,.214,.06],[p*.05,.206,.122],.0105,l),r([p*.048,.206,.128],[.014,.013,.015],[0,0,0],0,0,l,8),d([p*.02,.13,-.01],[p*.022,.06,-.04],.0135,l),d([p*.022,.06,-.04],[p*.02,.008,-.092],.0115,l),r([p*.02,0,-.104],[.013,.012,.026],[.75,0,0],0,0,f,8);let m=new pe;return m.setAttribute("position",new Vt(n,3)),m.setAttribute("normal",new Vt(t,3)),m.setAttribute("k",new Vt(e,2)),m.setAttribute("col",new Vt(i,3)),m.setIndex(s),m}function oM(){let n=new Pn,t=new Jt,e={uR:{value:t},uF:{value:0},uZ:{value:0}},i=new Ie(aM(),le({side:ye,u:e,v:"in vec2 k;in vec3 col;uniform mat4 uR;out vec3 vW,vN,vC;out float vK;void main(){vK=k.y;vC=col;vec3 p=position;if(p.y<.2&&k.y>2.5)p.z-=(.2-p.y)*.42+.010*sin(uTime*13.+p.y*40.);vec4 w=uR*vec4(p,1.);vW=w.xyz;vN=mat3(uR)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",f:"in vec3 vW,vN,vC;in float vK;void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);if(dot(n,v)<0.)n=-n;float nv=max(dot(n,v),0.),sv=sunFast(vW,n);vec3 c;if(vK>1.5&&vK<2.5){c=vC*.3+vec3(1.2)*smoothstep(.90,.94,dot(n,normalize(v+vec3(.10,.55,0.))));}else{c=vC*(irr(n)*.32+uSunC*sv*(sat(dot(n,uSun)*.75+.25))*.30)+vC*(.16+.26*pow(1.-nv,2.));if(vK>.5&&vK<1.5)c+=vec3(1.,.72,.30)*pow(max(dot(n,normalize(uSun+v)),0.),14.)*.5;}oC=vec4(c,.5);}"})),s=[],r=[],a=[];for(let m of[1,-1])for(let p=0;p<2;p++){let _=s.length/3,g=p?.15:.235,v=p?.07:.095,y=p?-.55:.52,b=10;for(let w=0;w<=b;w++)for(let S=0;S<5;S++){let M=w/b,x=(S/4-.5)*2,T=g*M,R=x*v*Math.pow(mn(Math.PI*Math.pow(M,.72)*.96+.04),.8);s.push(m*(T*Vi(y)-R*mn(y)),T*mn(y)+R*Vi(y),-.012*p),r.push(m,p,M,x)}for(let w=0;w<b;w++)for(let S=0;S<4;S++){let M=_+w*5+S;a.push(M,M+1,M+5,M+1,M+6,M+5)}}let l=new pe;l.setAttribute("position",new Vt(s,3)),l.setAttribute("q",new Vt(r,4)),l.setIndex(a);let o=new Ie(l,le({side:ye,tr:!0,dw:!1,u:e,v:"in vec4 q;uniform mat4 uR;uniform float uF;out vec3 vW;out vec2 vU;void main(){vU=q.zw;vec3 p=position;float a=uF*q.x*(q.y>.5?.8:1.)-q.x*.35;float c=cos(a),s=sin(a);p.xz=vec2(c*p.x+s*p.z,-s*p.x+c*p.z);p+=vec3(0.,.236,-.030);vec4 w=uR*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",f:"in vec3 vW;in vec2 vU;void main(){float e=abs(vU.y),t=vU.x;float vein=smoothstep(.10,.0,abs(fract(vU.y*2.5+.5+t*.35)-.5))*.5+smoothstep(.06,.0,abs(fract(t*4.+e*.5)-.5))*.25;float rim=smoothstep(.72,1.,e)+smoothstep(.86,1.,t);vec3 c=mix(vec3(.45,.85,1.),vec3(1.,.62,.95),t*.9)*(.45+.55*uUp+uSunC*.05);oC=vec4(c*(1.+rim*.6),.26+.30*rim+.22*vein);}"})),h=new Ie(new ri(2,2),le({tr:!0,dw:!1,bl:hr,u:e,v:"uniform mat4 uR;uniform float uZ;out vec2 vU;void main(){vU=position.xy;vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec4 w=uR*vec4(0.,.22,-.02,1.);gl_Position=projectionMatrix*viewMatrix*vec4(w.xyz+(r*position.x+u*position.y)*.40*uZ,1.);}",f:"in vec2 vU;void main(){float r=length(vU);oC=vec4(vec3(1.,.70,.42)*.26*pow(sat(1.-r),2.2),1.);}"}));i.renderOrder=-1,o.renderOrder=5.2,h.renderOrder=5.1;for(let m of[i,o,h])m.frustumCulled=!1,n.add(m);i.layers.enable(2),i.userData.dm=le({side:ye,u:e,v:"uniform mat4 uR;void main(){gl_Position=projectionMatrix*viewMatrix*uR*vec4(position,1.);}",f:"void main(){oC=vec4(1.);}"}),n.visible=!1;let u={on:0,x:0,h:0,f:0,side:1,yaw:0,wv:0,em:0},f=new pn,d=_i();return n.userData={f:u,clear(){u.on=0,n.visible=!1},up(m,p,_,g,v,y,b,w){let S=u.on;if(u.on=_?Math.min(1,u.on+m*2.6):Math.max(0,u.on-m*1.5),!(u.on>0)){n.visible=!1,b.on=0;return}S||(u.side=p.lane<0?-1:p.lane>0?1:p.sd0=-(p.sd0||-1),u.x=u.side*2.9,u.h=2.5,u.f=2.2,u.wv=0),p.lane&&(u.side=Math.sign(p.lane)),u.wv+=m;let M=0;for(let A of g)if(A.t!=="c"&&A.t!=="m"&&A.t!=="w"&&!A.d){let U=A.s-p.s;U>-1.4&&U<p.v*.42&&(A.t==="a"||Math.abs((A.x??A.l*v)-(p.x+u.side*.86))<1.15)&&(M=1)}let x=_?u.side*(M?.6:.88):u.side*2.8,T=_?M?.5*y:.44*y+.04:3,R=_?M?-1:-.3:3.2;u.x=Xh(u.x,x,_?6.5:2.6,m),u.h=Xh(u.h,T+.05*mn(p.t*2.9),_?5.5:2.6,m),u.f=Xh(u.f,R+.05*mn(p.t*1.9+1),_?4.5:2.6,m);let E=p.s+u.f,L=p.x+u.x;Zt(E,L,nt.bump(E,L)+Math.max(0,p.y)+u.h,d);let G=Math.PI-nt.th(p.s),P=_?1-il(nu((u.wv-.9)/.5)):0;u.yaw=Xh(u.yaw,Pd(u.side*.34,Math.PI*u.side*-.8,P),9,m);let F=G+u.yaw,z=.86*il(u.on);t.makeTranslation(d.x,d.y,d.z).multiply(new Jt().makeRotationFromEuler(f.set(.16+.05*mn(p.t*2.3),F,-u.x*.05+(p.lean||0)*.25+.05*mn(p.t*1.7),"YXZ"))).scale(_i(z,z,z)),e.uF.value=.62*mn(p.t*46),e.uZ.value=il(u.on),n.visible=!0;let V=_i(0,.225,.148).applyMatrix4(t);for(b.on=il(u.on),b.x=V.x,b.y=V.y,b.z=V.z,b.yaw=F,b.k=z,u.em+=m*(_?15:26);u.em>1;)u.em-=1,w(E-.1,L+(Math.random()-.5)*.16,Math.max(0,p.y)+u.h+.1+Math.random()*.2)}},n}var td=(n,t,e)=>new B(n,t,e),jo=50,Ko=3.28,rm=ke-34,am=`in vec2 sa;uniform vec4 uHo[${Hs}];bool gone(){for(int i=0;i<${Hs};i++){vec4 h=uHo[i];if(abs(sa.x-h.x)<h.w+.45&&abs(sa.y-h.y)<h.z+.3)return true;}return false;}`;function lM(n){let t=new pe;return t.setAttribute("position",new Vt(n.p,3)),t.setAttribute("uv",new Vt(n.u,2)),t.setAttribute("sa",new Vt(n.s,2)),t.setIndex(n.i),t.computeVertexNormals(),t}function cM(n,t,e){let i=new Pn,s=[],r=11,a=()=>(r=r*16807%2147483647)/2147483647,l=td(),o=(d,m,p,_=0)=>{Zt(d,m,yi(d,m),l);let g=l.clone(),v=-nt.th(d)+p,y=Math.cos(v),b=Math.sin(v),w=nt.dY(d);return(S,M,x)=>{let T=Math.cos(_),R=Math.sin(_),E=S*T-M*R,L=S*R+M*T;return td(g.x+E*y+x*b,g.y+L-x*w,g.z-E*b+x*y)}},h={value:e},u,f;{let d=Dm(n,t);u=le({side:ye,u:{...d,uHo:h},v:am+"in vec2 uv;out vec3 vW,vN;out vec2 vU;void main(){vec3 p=position;if(gone())p=vec3(0.,-9999.,0.);vW=p;vN=normal;vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}".replace("in vec2 uv;",""),f:yl+"in vec3 vW,vN;in vec2 vU;void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);if(dot(n,v)<0.)n=-n;float sv=sunVis(vW,n,.0014);vec3 c;if(vU.x<.5){c=snow(vW,n,v,sv,.62+.38*sat(vU.y*2.2),1.,1.);}else{/* poles: red and white rings, a small light on top in the caves */float r=step(.5,fract(vU.y*2.6+.12));vec3 al=mix(vec3(.80,.82,.86),vec3(.66,.012,.020),r);c=lit(al,n,v,.42,.045,sv,1.)+al*.06;float cv=caveF(vW);c+=al*cv*.35;}c+=vec3(.05,.10,.16)*caveF(vW)*(1.-vU.x);oC=vec4(air(c,vW),1.);}"}),f=le({side:ye,u:{uHo:h},v:am+"void main(){vec3 p=position;if(gone())p=vec3(0.,-9999.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",f:"void main(){oC=vec4(1.);}"});let m=[[-.46,-.06],[-.3,.13],[-.13,.3],[.03,.335],[.18,.25],[.34,.1],[.52,-.06]];for(let p=-1;p*jo<rm;p++){let _={p:[],u:[],s:[],i:[]},g=p*jo,v=Math.min(rm,g+jo),y=Math.round((v-g)/.8);for(let w of[-1,1]){let S=_.p.length/3;for(let M=0;M<=y;M++){let x=g+(v-g)*M/y,T=.86+.22*Math.sin(x*1.13+w*2)+.16*Math.sin(x*2.71+w),R=.05*Math.sin(x*.83+w*4);m.forEach(([E,L],G)=>{let P=w*(Ko+R)+(w>0?E:-E),F=Zt(x,P,yi(x,P)+(L>0?L*T*(1+.1*Math.sin(x*5.1+G*2)):L),td(0,0,0));_.p.push(F.x,F.y,F.z),_.u.push(0,Math.max(0,L)*T),_.s.push(x,w*Ko)})}for(let M=0;M<y;M++)for(let x=0;x<m.length-1;x++){let T=S+M*m.length+x,R=T+m.length;_.i.push(T,R,T+1,T+1,R,R+1)}for(let M=g+(w>0?1.5:4);M<v;M+=5){if(M<3)continue;let x=w*(Ko+.03);Zt(M,x,yi(M,x),l);let T=l.clone(),R=_.p.length/3,E=1.02,L=.034,G=(a()-.5)*.06,P=(a()-.5)*.06;for(let z=0;z<=1;z++)for(let V=0;V<=6;V++){let A=V/6*6.28318;_.p.push(T.x+Math.cos(A)*L+G*z,T.y+z*E,T.z+Math.sin(A)*L+P*z),_.u.push(1,z*E),_.s.push(M,w*Ko)}for(let z=0;z<6;z++)_.i.push(R+z,R+z+7,R+z+1,R+z+1,R+z+7,R+z+8);let F=_.p.length/3;_.p.push(T.x+G,T.y+E+.02,T.z+P),_.u.push(1,E),_.s.push(M,w*Ko);for(let z=0;z<6;z++)_.i.push(R+7+z,F,R+8+z)}}if(!_.i.length)continue;let b=new Ie(lM(_),u);b.userData.dm=f,b.userData.c=p,s.push(b)}}for(let d of s)d.frustumCulled=!1,d.renderOrder=-.5,d.layers.enable(2),i.add(d);return i.userData.up=(d,m=230)=>{for(let p of s){let _=p.userData.c*jo-d;p.visible=_<m&&_>-jo-14}},i}function om(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,o=new pe;o.morphTargetsRelative=l;let h=0;for(let u=0;u<n.length;++u){let f=n[u],d=0,m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;o.addGroup(h,p,u),h+=p}}if(e){let u=0,f=[];for(let d=0;d<n.length;++d){let m=n[d].index;for(let p=0;p<m.count;++p)f.push(m.getX(p)+u);u+=n[d].attributes.position.count}o.setIndex(f)}for(let u in r){let f=lm(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;o.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[u]=[];for(let d=0;d<f;++d){let m=[];for(let _=0;_<a[u].length;++_)m.push(a[u][_][d]);let p=lm(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;o.morphAttributes[u].push(p)}}}return o}function lm(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let u=n[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?Hn:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),l=new de(a,e,i),o=0;for(let h=0;h<n.length;++h){let u=n[h];if(u.isInterleavedBufferAttribute){let f=o/e;for(let d=0,m=u.count;d<m;d++)for(let p=0;p<e;p++){let _=u.getComponent(d,p);l.setComponent(d+f,p,_)}}else a.set(u.array,o);o+=u.count*e}return s!==void 0&&(l.gpuType=s),l}var hM=new Float64Array(1),IS=new Int32Array(hM.buffer),uM={snow:0,jungle:1,neon:2,sky:3,coral:4,volcano:5,forest:6,desert:7,wall:8},en={gold:0,k:0,r:uM.snow||0,load(){let n=window.RANK;if(n===void 0)try{n=+localStorage.getItem("md_snow_rk")||0}catch{n=0}return en.k=Math.max(0,Math.min(5,n|0)),en.k},get x(){return Math.min(12.5,[0,1.6,3,4.2,5.3,6.2,7,7.7,8.4][en.r]+1.5*Math.min(4,en.k))}};en.load();var Ai={g0:1.2,g1:.79,k:9.5,vg:.26,v0:.16,vt:115,dg1:.016,dg0:.05,dk:.45,df:.075,dd:.1},Rl=n=>{let t=en.x;return 8.2+Ai.v0*t+(8.6+Ai.vg*t)*(1-Math.exp(-Math.max(0,n)/(2100-Ai.vt*Math.min(10.4,t))))},iu=n=>{let t=en.x;return Ai.g1-Ai.dg1*t+Math.max(.42,Ai.g0-Ai.dg0*t)*Math.exp(-n/Math.max(4.2,Ai.k-Ai.dk*t))},cm=n=>n*(1-Math.min(.75,Ai.df*en.x)),fM=n=>Math.min(1.15,n/49*(1+Ai.dd*en.x)),ed=`vec3 iceX(vec3 p,vec3 n,vec3 v,float sv,float th,float fog){vec3 r=refract(-v,n,.763);float nv=max(dot(n,v),0.),fr=.02+.98*pow(1.-nv,5.);vec3 up=uUp;vec3 sky=skyTex(normalize(vec3(r.x,abs(r.y)+.03,r.z))),gnd=(up*.27+uSunC*.055)*vec3(.92,.95,.98),bg=mix(gnd,sky,smoothstep(-.10,.10,r.y));
 float pa=th/max(-dot(r,n),.35);vec3 T=exp(-pa*vec3(2.3,.66,.34));vec3 c=bg*T;c+=(up*.20+uSunC*(.25+.75*sv)*(.030+.10*pow(max(dot(-v,uSun),0.),4.)))*vec3(.46,.78,.95)*(1.-T.g)*(.50+fog);
 float cr=0.;for(int i=0;i<3;i++){float d=th*(.12+.34*float(i));vec3 q=p+r*d;float a=texture(uNoise,q.xy*.15+q.z*.12+float(i)*.37).r,b=texture(uNoise,q.zy*.62+q.x*.4+float(i)*.21).b;cr+=smoothstep(.020,.0,abs(a-.5))*smoothstep(.42,.62,b)*(1.-.25*float(i));cr+=smoothstep(.62,.95,b)*.22;}
 c+=min(cr,1.4)*(up*.16+uSunC*(.03+.06*sv))*vec3(.85,.95,1.);vec3 en=envSpec(reflect(-v,n),.03);c=mix(c,en,min(1.,fr*1.6+.05));vec3 h=normalize(uSun+v);float nh=max(dot(n,h),0.);return c+uSunC*sv*(min(ggx(nh,.07),90.)*.035+min(ggx(nh,.30),8.)*.02);}
`,we=1.75;function dM(n,t,e){let i=new Pn,s=[],r=[];{let Q=[[.084,.076,0],[.122,.044,.5],[.145,.01,0],[.145,-.005,0],[.08,-.064,.5]],J=(K,kt)=>{let At=(kt+Q[K][2])/8*6.28318;return[Math.cos(At)*Q[K][0],Q[K][1],Math.sin(At)*Q[K][0]]},pt=(K,kt,At,Ot=[])=>{s.push(...K,...kt,...At);let D=[[1,0,0],[0,1,0],[0,0,1]];for(let C of D){for(let q of Ot)C[q]=1;r.push(...C)}};for(let K=0;K<8;K++)pt([0,.076,0],J(0,K+1),J(0,K),[1,2]),pt(J(0,K),J(0,K+1),J(1,K)),pt(J(1,K),J(0,K+1),J(1,K+1)),pt(J(1,K),J(2,K+1),J(2,K)),pt(J(1,K),J(1,K+1),J(2,K+1)),pt(J(2,K),J(2,K+1),J(3,K+1),[1]),pt(J(2,K),J(3,K+1),J(3,K),[2]),pt(J(3,K),J(3,K+1),J(4,K)),pt(J(4,K),J(3,K+1),J(4,K+1)),pt(J(4,K),J(4,K+1),[0,-.138,0])}let a=new ai;a.setAttribute("position",new Vt(s,3));{let Q=new pe;Q.setAttribute("position",a.attributes.position),Q.computeVertexNormals(),a.setAttribute("normal",Q.attributes.normal),a.setAttribute("bc",new Vt(r,3))}let l=30,o=new qe(new Float32Array(l*4),4);a.setAttribute("q",o);let h=le({side:ye,v:"in vec4 q;in vec3 bc;out vec3 vW,vN,vL,vB;flat out vec3 vF;out float vR;mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}void main(){mat3 m=ry(uTime*1.9+q.w*6.28)*mat3(1,0,0,0,.985,.174,0,-.174,.985);vec3 p=m*position*1.62*smoothstep(168.,140.,distance(uCam,q.xyz));p.y+=sin(uTime*2.6+q.w*6.28)*.05;vN=m*normal;vF=normal;vL=position;vB=bc;vW=q.xyz+p;vR=q.w;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",f:`in vec3 vW,vN,vL,vB;flat in vec3 vF;in float vR;
vec3 inside(vec3 o,vec3 d){float t=9.;vec3 nn=vec3(0.,1.,0.);for(int i=0;i<16;i++){float a=(float(i%8)+.5)*.785398;vec3 m=i<8?vec3(cos(a)*.678,-.735,sin(a)*.678):vec3(cos(a)*.734,.678,sin(a)*.734);float k=dot(m,d);if(k>.001){float q=((i<8?.0955:.107)-dot(m,o))/k;if(q>1e-4&&q<t){t=q;nn=m;}}}if(d.y>.001){float q=(.076-o.y)/d.y;if(q>1e-4&&q<t){t=q;nn=vec3(0,1,0);}}return nn;}
void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);if(dot(n,v)<0.)n=-n;float nv=max(dot(n,v),0.),fr=.05+.95*pow(1.-nv,5.);vec3 r=reflect(-v,n),t=refract(-v,n,.62);
   vec3 a=inside(vL,t),t1=reflect(t,-a);vec3 b=inside(vL*.4,t1),t2=reflect(t1,-b);
   float f1=pow(sat(dot(t1,uSun)*.5+.5),4.),f2=pow(sat(dot(t2,uSun)*.5+.5),9.);vec3 e1=skyTex(normalize(vec3(t1.x,abs(t1.y)+.04,t1.z))),e2=skyTex(normalize(vec3(t2.x,abs(t2.y)+.04,t2.z)));
   vec3 c=vec3(.003,.018,.20)+e1*vec3(.010,.10,.80)*.34+e2*vec3(.03,.25,1.1)*.30+uSunC*vec3(.010,.12,.55)*f1*.34+uSunC*vec3(.35,.70,1.)*f2*.50;
   c+=vec3(.002,.045,.42)*(.25+.75*smoothstep(-.13,.08,vL.y));float fv=.5+.5*sin(dot(vF,vec3(9.1,5.3,12.7))+uTime*.9+vR*6.);c*=.42+1.05*fv*fv;c+=vec3(.55,.80,1.)*pow(fv,14.)*1.1;
   vec3 w=fwidth(vB);vec3 g=smoothstep(vec3(0.),w*1.1+.012,vB);float ed=1.-min(g.x,min(g.y,g.z));
   c=mix(c,envSpec(r,.02),fr);c+=(vec3(.20,.50,1.0)*.9+uSunC*.10)*ed*.13;vec3 h=normalize(uSun+v);c+=uSunC*min(pow(max(dot(n,h),0.),500.)*7.,5.);oC=vec4(air(c,vW),1.);}`}),u=new Ie(a,h);u.frustumCulled=!1,i.add(u);let f=.235,d=.05,m=new ai;{let Q=[],J=[],pt=[],K=d,kt=.62,At=[[0,K*.46,0,1],[f*kt,K*.46,0,1],[f*(kt+.012),K*.52,-.8,.6],[f*(kt+.03),K*.9,-.8,.6],[f*(kt+.06),K,-.25,.97],[f*.86,K,.1,.995],[f*.945,K*.9,.55,.83],[f*.99,K*.6,.93,.36],[f,0,1,0]],Ot=[...At,...At.slice(0,-1).reverse().map(([C,q,it,$])=>[C,-q,it,-$])],D=30;for(let[C,q,it,$]of Ot)for(let gt=0;gt<=D;gt++){let xt=gt/D*6.28318,st=Math.hypot(it,$);Q.push(Math.cos(xt)*C,Math.sin(xt)*C,q),J.push(Math.cos(xt)*it/st,Math.sin(xt)*it/st,$/st)}for(let C=0;C<Ot.length-1;C++)for(let q=0;q<D;q++){let it=C*(D+1)+q;pt.push(it,it+D+1,it+1,it+1,it+D+1,it+D+2)}m.setAttribute("position",new Vt(Q,3)),m.setAttribute("normal",new Vt(J,3)),m.setIndex(pt)}let p=260,_=new qe(new Float32Array(p*4),4),g=new qe(new Float32Array(p),1);m.setAttribute("q",_),m.setAttribute("kd",g);let v=new ai;{let Q=[],J=[];for(let pt of[d,-d])for(let K=0;K<10;K++)Q.push(Math.cos(K*.62832)*f,Math.sin(K*.62832)*f,pt);for(let pt=1;pt<9;pt++)J.push(0,pt,pt+1,10,11+pt,10+pt);for(let pt=0;pt<10;pt++){let K=(pt+1)%10;J.push(pt,K,10+pt,K,10+K,10+pt)}v.setAttribute("position",new Vt(Q,3)),v.setIndex(J),v.setAttribute("q",_),v.setAttribute("kd",g)}let y="in vec4 q;in float kd;mat3 spin(){float a=uTime*2.7-q.w;float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}vec3 kp(vec3 p){return q.xyz+spin()*p*(1.+.16*step(1.5,kd))*smoothstep(168.,140.,distance(uCam,q.xyz))+vec3(0,sin(uTime*2.2-q.w*.8)*.035,0);}",b=le({side:ye,v:y+"out vec3 vW,vN,vL,vX,vY;out float vR;flat out float vK;void main(){mat3 m=spin();vW=kp(position);vN=m*normal;vX=m[0];vY=m[1];vL=position;vR=q.w;vK=kd;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",f:`in vec3 vW,vN,vL,vX,vY;in float vR;flat in float vK;
float el(vec2 p,vec2 r){return (length(p/r)-1.)*min(r.x,r.y);}
float hgt(vec2 p){p/=${(.235*.62).toFixed(4)};vec2 q=vec2(abs(p.x),p.y+.02);float fc=min(el(q-vec2(0,-.12),vec2(.45,.50)),el(q-vec2(.17,-.30),vec2(.30,.26)));vec2 k=q-vec2(.62,-.02);k=vec2(k.x*.94+k.y*.34,k.y*.94-k.x*.34);float er=el(k,vec2(.27,.125));
 float wl=min(min(length(q-vec2(.0,.42))-.25,length(q-vec2(.27,.38))-.225),length(q-vec2(.46,.17))-.185);float h=max(.70*smoothstep(.045,-.045,min(fc,er)),1.05*smoothstep(.05,-.09,wl));
 h-=.75*smoothstep(.03,-.03,max(el(q-vec2(.215,-.13),vec2(.115,.150)),.02-wl));h-=.75*smoothstep(.024,-.024,el(q-vec2(0,-.36),vec2(.085,.055)));return h;}
void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);float sd=sign(vL.z);vec2 p=vec2(vL.x*sd,vL.y);float r=length(p)/${f.toFixed(3)};float ao=1.,em=0.,rec=smoothstep(.665,.625,r);
 if(r<.63){float e=max(.0024,length(fwidth(p))*.7);em=hgt(p);vec2 g=vec2(hgt(p+vec2(e,0))-hgt(p-vec2(e,0)),hgt(p+vec2(0,e))-hgt(p-vec2(0,e)))/(2.*e)*.0125;n=normalize(n-vX*g.x*sd-vY*g.y);em=smoothstep(.2,.8,em);
   float sh=hgt(p+normalize(vec2(-.6,.7))*.012);ao=mix(mix(.55,1.,smoothstep(.62,.50,r)),1.,em);ao*=1.-.35*(1.-em)*smoothstep(.2,.8,sh);}
 if(dot(n,v)<0.)n=normalize(n-2.*dot(n,v)*v);float z=texture(uNoise,vL.xy*2.2+vR).b;float sv=sunFast(vW,normalize(vN)*sign(dot(vN,uSun)));
 // metal: face colour, and a deeper tone in the sunken part
 vec3 A=vK<.5?vec3(.74,.185,.062):vK<1.5?vec3(.60,.61,.67):vec3(1.,.395,.008);vec3 D=vK<.5?vec3(.36,.055,.018):vK<1.5?vec3(.21,.205,.25):vec3(.70,.185,.002);vec3 F0=mix(A,D,rec*(1.-em*.62));
 vec3 R=reflect(-v,n);float nv=max(dot(n,v),0.);vec3 F=F0+(1.-F0)*.55*pow(1.-nv,5.);float L=dot(envSpec(R,.22),vec3(.3,.5,.2));L=mix(.34,1.30,smoothstep(.10,1.20,L));
 // broad glossy bands that travel over the coin while it turns
 float w=dot(p,vec2(.62,.78))/${f.toFixed(3)}*1.55+dot(R,vec3(1.3,.6,-.9))*1.35+z*.25;float bd=smoothstep(.35,.55,sin(w*2.6))*.55+smoothstep(.80,.90,sin(w*2.6+2.1))*.8;
 vec3 c=F*L*ao*.92+A*vec3(1.,1.08,1.15)*bd*(1.-rec*.75)*.62*ao;c+=F*uSunC*sv*max(dot(n,uSun),0.)*.075*ao;vec3 h=normalize(uSun+v);c+=uSunC*sv*mix(F,vec3(1.),.35)*min(ggx(max(dot(n,h),0.),.24),12.)*.10*max(dot(n,uSun),0.);
 float gl=pow(max(dot(R,normalize(uSun+vec3(0,.2,0))),0.),160.);c+=uSunC*gl*.9;c+=F0*vec3(1.,.75,.5)*.12;oC=vec4(air(c,vW),1.);}`}),w=new Ie(m,b);w.frustumCulled=!1,w.layers.enable(2),w.userData.sg=v,w.userData.dm=le({side:ye,v:y+"void main(){gl_Position=projectionMatrix*viewMatrix*vec4(kp(position),1.);}",f:"void main(){oC=vec4(1.);}"}),i.add(w);let S=le({side:ye,u:{uRd:{value:n.rk_d},uRn:{value:n.rk_n}},v:"in float bn;out float vBn;out vec3 vW,vN,vL,vM;void main(){vBn=bn;mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);vW=w.xyz;vL=position;vM=normal;vN=mat3(m)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",f:jr+ed+`#define BS .16
in float vBn;in vec3 vW,vN,vL,vM;
void main(){float bz=(texture(uNoise,vL.xy*BS+vL.z*BS*.7).b-.5)*1.5+(texture(uNoise,vL.zy*BS*2.9+.2).g-.5)*.6+.5;if(vBn>0.&&bz<vBn*1.15-.05)discard;if(smoothstep(1.1,2.6,length(vW-uCam))<ign(gl_FragCoord.xy)*.98)discard;vec3 n=normalize(vN),v=normalize(uCam-vW);if(!gl_FrontFacing)n=-n;vec3 w=triW(normalize(vM));
   #define NZ(k,ch) (texture(uNoise,vL.zy*k).ch*w.x+texture(uNoise,vL.xz*k+.3).ch*w.y+texture(uNoise,vL.xy*k+.6).ch*w.z)
   float z=NZ(.16,b),z2=NZ(.62,g),z3=NZ(1.9,g);vec3 nn=triN(vW,n,triW(n),.42,.55);nn=triN(vW,nn,triW(n),1.7,.22);float sv=sunVis(vW,n,.0016);
   float nv=max(dot(nn,v),0.),fr=.03+.97*pow(1.-nv,5.);float thin=smoothstep(1.35,1.0,vL.y)*step(abs(vL.x),4.6);
   // light that went in and scattered: clear blue in the thick parts, almost white where bubbles are
   vec3 par=refract(-v,nn,.76);vec2 pq=(abs(w.z)>.5?vL.xy:vL.zy)+par.xy*.22;float in1=texture(uNoise,pq*.9).b,in2=texture(uNoise,pq*2.7+.4).g;
   float bub=smoothstep(.50,1.0,z2*.55+in2*.55);vec3 gn=normalize(mix(n,nn,.45));vec3 c=iceX(vW,gn,v,sv,mix(1.5,.45,thin),.30+.55*bub);c=mix(c,(uSunC*sv*sat(dot(nn,uSun)*.8+.2)*.25+irr(nn)*.26)*vec3(.80,.92,1.),bub*.45);
   float sn=smoothstep(.34,.52,n.y+(z-.5)*.30+(z3-.5)*.10);sn=max(sn,smoothstep(.50,-.05,vL.y+(z-.5)*.9));vec3 sN=normalize(mix(n,nn,.18)+vec3(0,.3,0));vec3 sc=(uSunC*sv*sat(dot(sN,uSun)*.9+.1)*.296+irr(sN)*.29)*vec3(.96,.98,1.);c=mix(c,sc,sn);c*=mix(.72,1.,smoothstep(0.,.6,abs(vL.y-1.2)+.35));if(vBn>0.){float q=smoothstep(.34,.0,bz-vBn*1.15+.05);c=mix(c,vec3(.012,.008,.018),q*.8);c+=vec3(2.6,.55,8.5)*pow(q,3.);}oC=vec4(air(c,vW),1.);}`}),M=t(n.arch),x=new Mn(fs(n,"arch",M,0),S,14);x.frustumCulled=!1;let T=new qe(new Float32Array(14),1);x.geometry.setAttribute("bn",T),x.userData.sg=fs(n,"arch",M,2),x.layers.enable(2),x.userData.dm=le({side:ye,v:"void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}",f:"void main(){oC=vec4(1.);}"}),i.add(x);{let Q=[],J=[],pt=(()=>{let D=77;return()=>(D=D*16807%2147483647)/2147483647})(),K=D=>new B(...D),kt=(D,C,q,it,$,gt,xt)=>{let st=K([$,1,gt]).normalize(),lt=K([1,0,0]).addScaledVector(st,-st.x).normalize(),k=st.clone().cross(lt),mt=[[1,0],[1.05,.3],[.62,.74],[0,1]],O=(vt,yt)=>{let Lt=(yt+xt)/6*6.28318,Ft=it*mt[vt][0]*(1+.22*Math.sin(yt*2.4+D*9));return K([D,-.25,C]).addScaledVector(st,mt[vt][1]*q+(vt===2?.1*q*Math.sin(yt*1.9+C*7):0)).addScaledVector(lt,Math.cos(Lt)*Ft).addScaledVector(k,Math.sin(Lt)*Ft)},ct=(vt,yt,Lt)=>{let Ft=yt.clone().sub(vt).cross(Lt.clone().sub(vt)).normalize();for(let ce of[vt,yt,Lt])Q.push(ce.x,ce.y,ce.z),J.push(Ft.x,Ft.y,Ft.z)};for(let vt=0;vt<6;vt++)for(let yt=0;yt<3;yt++)ct(O(yt,vt),O(yt+1,vt),O(yt,vt+1)),yt<2&&ct(O(yt,vt+1),O(yt+1,vt),O(yt+1,vt+1))};kt(0,0,2.75,.34,.06,-.05,.1),kt(.42,.1,1.95,.26,.34,.05,.4),kt(-.44,.06,2.1,.27,-.3,-.06,.7),kt(.16,.42,1.35,.22,.16,.42,.2),kt(-.2,-.4,1.5,.23,-.1,-.38,.5),kt(.62,-.26,1.05,.18,.55,-.22,.9),kt(-.68,.32,.95,.17,-.58,.26,.3),kt(.3,-.42,.72,.12,.4,-.62,.5),kt(-.36,.48,.66,.11,-.42,.7,.1),kt(.74,.3,.62,.11,.85,.35,.6),kt(-.8,-.22,.7,.12,-.8,-.3,.2),kt(.02,.66,.5,.09,.05,.95,.8);let At=new pe;At.setAttribute("position",new Vt(Q,3)),At.setAttribute("normal",new Vt(J,3));let Ot=le({side:ye,u:{uRn:{value:n.rk_n},uRd:{value:n.rk_d}},v:"in float bn;out float vBn;out vec3 vW,vN,vL;void main(){vBn=bn;mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);vW=w.xyz;vL=position;vN=mat3(m)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",f:jr+ed+`#define BS .30
in float vBn;in vec3 vW,vN,vL;void main(){float bz=(texture(uNoise,vL.xy*BS+vL.z*BS*.7).b-.5)*1.5+(texture(uNoise,vL.zy*BS*2.9+.2).g-.5)*.6+.5;if(vBn>0.&&bz<vBn*1.15-.05)discard;vec3 n=normalize(vN),v=normalize(uCam-vW);if(!gl_FrontFacing)n=-n;vec3 nn=triN(vW,n,triW(n),.75,.07);float sv=sunVis(vW,n,.0016);float z=texture(uNoise,vL.xy*.5+vL.z*.3).b,z2=texture(uNoise,vL.zy*1.6+.3).g;float tp=smoothstep(.1,2.3,vL.y);
    float fh=hash(floor(n.xz*9.)*.13+floor(n.y*9.)*.07);vec3 c=iceX(vW,nn,v,sv,mix(1.05,.20,tp)*(.45+1.25*fh),.15+.45*z2);/* frost creeps up from the foot and sits on the edges */c=mix(c,(uSunC*sv*sat(dot(nn,uSun)*.8+.2)*.27+irr(nn)*.27)*vec3(.90,.96,1.),smoothstep(.66,.95,z2*.6+z*.5-tp*.25)*.45);
    float sn=smoothstep(.55,.02,vL.y+(z-.5)*.8);sn=max(sn,smoothstep(.62,.8,n.y+(z-.5)*.3));vec3 sN=normalize(mix(n,vec3(0,1,0),.6));vec3 sc=(uSunC*sv*sat(dot(sN,uSun)*.9+.1)*.296+irr(sN)*.29)*vec3(.96,.98,1.);c=mix(c,sc,sn);if(vBn>0.){float q=smoothstep(.34,.0,bz-vBn*1.15+.05);c=mix(c,vec3(.012,.008,.018),q*.8);c+=vec3(2.6,.55,8.5)*pow(q,3.);}oC=vec4(air(c,vW),1.);}`});var R=new qe(new Float32Array(60),1);At.setAttribute("bn",R);var E=new Mn(At,Ot,60);E.frustumCulled=!1,E.layers.enable(2),E.userData.dm=x.userData.dm,i.add(E)}{let Q=new zr(1,11),J=Q.attributes.position,pt=new B;for(let kt=0;kt<J.count;kt++){pt.fromBufferAttribute(J,kt).normalize();let At=1+.075*Math.sin(pt.x*5.1+1)*Math.sin(pt.y*4.3+2)*Math.sin(pt.z*4.7)+.045*Math.sin(pt.x*11+pt.y*7)*Math.sin(pt.z*9+pt.y*8)+.02*Math.sin(pt.x*23)*Math.sin(pt.y*21+pt.z*19);pt.multiplyScalar(At),J.setXYZ(kt,pt.x,pt.y,pt.z)}Q.computeVertexNormals();{let kt=Q.attributes.normal;for(let At=0;At<J.count;At++)pt.fromBufferAttribute(J,At).normalize(),kt.setXYZ(At,kt.getX(At)*.5+pt.x*.5,kt.getY(At)*.5+pt.y*.5,kt.getZ(At)*.5+pt.z*.5)}let K=le({u:{uRn:{value:n.sn_n},uRd:{value:n.rk_d}},v:"out vec3 vW,vN,vL,vM;void main(){mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);vW=w.xyz;vL=position;vM=normal;vN=mat3(m)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",f:jr+`in vec3 vW,vN,vL,vM;void main(){vec3 n=normalize(vN),v=normalize(uCam-vW),m=normalize(vM),w=triW(m);vec3 b=triN(vL,m,w,.42,.95)-m;n=normalize(n+b*.9);float z=texture(uNoise,vL.xy*.35+vL.z*.2).b,z2=texture(uNoise,vL.zy*.8+vL.x*.5).g;float sv=sunVis(vW,normalize(vN),.0016);vec3 al=vec3(.90,.925,.955)*(.80+.25*z);float st=smoothstep(.72,.84,z2*.65+z*.45)*.8;al=mix(al,triD(vL,w,.5)*.8,st);float ao=.55+.45*smoothstep(-1.,.4,normalize(vN).y);
    vec3 c=uSunC*sv*sat(dot(n,uSun)*.88+.12)*al/3.14159+irr(n)*al/3.14159*ao+uSunC*sat(dot(-v,uSun))*al*.02;oC=vec4(air(c,vW),1.);}`});var L=new Mn(Q,K,10);L.frustumCulled=!1,L.layers.enable(2),L.userData.dm=x.userData.dm,i.add(L)}{let Q=n.gi,J=new Uint32Array(Q,0,2),pt=J[0],K=J[1],kt=8,At=new pe,Ot=($,gt,xt,st,lt)=>{At.setAttribute($,new de(new gt(Q,kt,pt*xt),xt,st)),kt+=pt*xt*lt};Ot("position",Float32Array,3,!1,4),Ot("normal",Int8Array,4,!0,1),Ot("ex",Uint8Array,4,!1,1),At.setIndex(new de(new Uint16Array(Q.slice(kt,kt+K*2)),1));var G=new qe(new Float32Array(48),4);At.setAttribute("an",G);let D=`in vec4 ex,an;vec3 rX(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);}vec3 rZ(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z);}vec3 rY(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);}
   void pose(inout vec3 p,inout vec3 n){float t=an.x,r=min(an.y,1.),k=sat(an.y-1.),wk=an.z;int a=int(ex.x+.5);r=r*r*(3.-2.*r);k=1.-(1.-k)*(1.-k);float br=sin(t*1.7);
    if(a>=2&&a<=5){float s=a<4?1.:-1.;vec3 S=vec3(s*.555,1.60,0.),E=vec3(s*.675,1.06,.09);float ua=mix(-.10+.05*sin(t*1.3+s)+s*wk*.55*sin(t*6.),mix(-2.55,-.80,k),r),fa=mix(-.16+.05*sin(t*1.1+s*2.),mix(-.75,-.10,k),r),sp=s*mix(.06,mix(.16,-.10,k),r);
      if(a==3||a==5){p=E+rX(p-E,fa);n=rX(n,fa);}p=S+rZ(rX(p-S,ua),sp);n=rZ(rX(n,ua),sp);}
    if(a==1){vec3 H=vec3(0.,1.64,.22);float hx=.05*br+mix(0.,mix(-.32,.18,k),r),hy=.22*sin(t*.8)*(1.-r);p=H+rY(rX(p-H,hx),hy);n=rY(rX(n,hx),hy);}
    if(a>=6){float s=a==6?1.:-1.;vec3 H=vec3(s*.235,.78,.02);float q=-s*wk*.45*sin(t*6.);p=H+rX(p-H,q);n=rX(n,q);}
    else{vec3 W=vec3(0.,.72,0.);float l=.025*br+mix(0.,mix(-.16,.42,k),r);p=W+rX(p-W,l);n=rX(n,l);p.y+=.012*br*(1.-r)+wk*.05*abs(sin(t*6.));}}`,C={uRn:{value:n.rk_n},uRd:{value:n.rk_d}},q=($,gt)=>$+"out vec3 vW,vN,vL,vM;out vec4 vE;out float vBn;void main(){vec3 p=position,n=normal;"+gt+"vBn=an.w;vE=ex;vL=position;vM=normal;mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(p,1.);vW=w.xyz;vN=mat3(m)*n;gl_Position=projectionMatrix*viewMatrix*w;}",it=le({side:ye,u:C,v:D+"out vec3 vW,vN,vL,vM;out vec4 vE;out float vBn;void main(){vec3 p=position,n=normal;pose(p,n);vBn=an.w;vE=ex;vL=position;vM=normal;mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(p,1.);vW=w.xyz;vN=mat3(m)*n;gl_Position=projectionMatrix*viewMatrix*w;}",f:jr+ed+`#define BS .42
in vec3 vW,vN,vL,vM;in vec4 vE;in float vBn;void main(){float bz=(texture(uNoise,vL.xy*BS+vL.z*BS*.7).b-.5)*1.5+(texture(uNoise,vL.zy*BS*2.9+.2).g-.5)*.6+.5;if(vBn>0.&&bz<vBn*1.15-.05)discard;vec3 n=normalize(vN),v=normalize(uCam-vW);if(!gl_FrontFacing)n=-n;float ao=vE.y/255.,sm=vE.z/255.,mt=vE.w;float sv=sunVis(vW,n,.0016);vec3 c;const vec3 CY=vec3(.10,.85,1.55);
    if(mt>240.){float fl=.85+.15*sin(uTime*9.+vL.x*20.);c=mix(vec3(.4,2.6,4.4),vec3(3.6,6.2,7.4),pow(max(dot(n,v),0.),1.5))*fl*1.25;}
    else if(mt>90.){float t=(mt-100.)/99.;float nv=max(dot(n,v),0.),fr=.04+.96*pow(1.-nv,5.);c=iceX(vL,n,v,sv,mix(.7,.18,t),.35);c+=CY*(1.-t)*(1.-t)*.30;}
    else{vec3 m=normalize(vM),w=triW(m);vec3 b=triN(vL,m,w,1.15,1.05)-m,b2=triN(vL+3.1,m,w,3.6,1.)-m;vec3 nn=normalize(n+b*1.05+b2*.45*smoothstep(22.,6.,length(vW-uCam)));float z=texture(uNoise,vL.xy*.55+vL.z*.4).b,z2=texture(uNoise,vL.zy*1.4+vL.x*.7).g;
     vec3 al=triD(vL,w,1.15);al=mix(vec3(dot(al,vec3(.333))),al,.35)*vec3(.30,.36,.47)*(.55+.9*z);
     // clear ice in patches, frost on what looks up
     float ic=smoothstep(.54,.70,z*.7+z2*.35);vec3 c0=lit(al,nn,v,.72,.04,sv,ao);vec3 ig=mix(vec3(.05,.23,.42),vec3(.26,.58,.80),z2);float fr=.04+.96*pow(1.-max(dot(nn,v),0.),5.);vec3 c1=ig*(irr(nn)*.19*ao+uSunC*(.3+.7*sv)*(.02+.05*sat(dot(nn,uSun)*.5+.5)))+uSunC*sv*sat(dot(nn,uSun))*ig*.07;c1=mix(c1,envSpec(reflect(-v,nn),.12),fr*.8*ao);c=mix(c0,c1,ic*.85);
     float sn=smoothstep(.42,.66,m.y*.75+nn.y*.25+(z-.5)*.5)*step(.5,1.);vec3 sN=normalize(mix(n,nn,.3)+vec3(0,.35,0));vec3 sc=(uSunC*sv*sat(dot(sN,uSun)*.9+.1)*.296+irr(sN)*.29*mix(.6,1.,ao))*vec3(.95,.98,1.);c=mix(c,sc,sn);
     float ln=smoothstep(.30,.95,sm+(z2-.5)*.35);c=mix(c,vec3(.004,.012,.022),ln*.85);c+=CY*pow(ln,4.)*(1.1+.35*sin(uTime*2.4+vL.y*4.))*.80+CY*smoothstep(.0,.6,sm)*.04;}
    if(vBn>0.){float q=smoothstep(.34,.0,bz-vBn*1.15+.05);c=mix(c,vec3(.012,.008,.018),q*.8);c+=vec3(2.6,.55,8.5)*pow(q,3.);}oC=vec4(air(c,vW),1.);}`});{let $=n.fl,gt=new Uint32Array($,0,2),xt=gt[0],st=gt[1],lt=8,k=new pe;for(let[O,ct,vt,yt,Lt]of[["position",Float32Array,3,!1,4],["normal",Int8Array,4,!0,1],["ex",Uint8Array,4,!1,1]])k.setAttribute(O,new de(new ct($,lt,xt*vt),vt,yt)),lt+=xt*vt*Lt;k.setIndex(new de(new Uint16Array($.slice(lt,lt+st*2)),1));var P=new qe(new Float32Array(64),4);k.setAttribute("an",P);let mt=it.clone();mt.uniforms=it.uniforms,mt.vertexShader=it.vertexShader.replace("pose(p,n);","");var F=new Mn(fs(n,"fl",k,1),mt,16);F.userData.sg=fs(n,"fl",k,2),F.frustumCulled=!1,F.layers.enable(2),F.userData.dm=x.userData.dm,i.add(F)}var z=new Mn(fs(n,"gi",At,0),it,12);z.userData.sg=fs(n,"gi",At,2),z.frustumCulled=!1,z.layers.enable(2),z.userData.dm=le({side:ye,v:D+"void main(){vec3 p=position,n=normal;pose(p,n);gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(p,1.);}",f:"void main(){oC=vec4(1.);}"}),i.add(z)}{let Q=[],J=[],pt=[],K=[],kt=$=>{let gt=($-.5)*2,xt=.55;if(Math.abs(gt)<xt){let lt=gt/xt*Math.PI/2;return new B(Math.sin(lt)*.17,0-Math.cos(lt)*.17,0)}let st=(Math.abs(gt)-xt)/(1-xt);return new B(Math.sign(gt)*.17,st*.21,0)},At=new B,Ot=new B,D=new B,C=new B(0,0,1);for(let $=0;$<=36;$++){let gt=$===0||$===36,xt=Math.min(1,Math.max(0,($-1)/34));At.copy(kt(xt)),Ot.copy(kt(Math.min(1,xt+.01))).sub(kt(Math.max(0,xt-.01))).normalize(),D.crossVectors(C,Ot);for(let st=0;st<=14;st++){let lt=st/14*6.28318,k=Math.cos(lt),mt=Math.sin(lt),O=Math.pow(Math.pow(Math.abs(k),4)+Math.pow(Math.abs(mt),4),-.25)*(gt?0:1);Q.push(At.x+D.x*k*O*.062,At.y+D.y*k*O*.062,mt*O*.062),gt?J.push(Ot.x*($?1:-1),Ot.y*($?1:-1),0):J.push(D.x*k,D.y*k,mt),pt.push(Math.abs(xt-.5)*2)}}for(let $=0;$<36;$++)for(let gt=0;gt<14;gt++){let xt=$*15+gt;K.push(xt,xt+1,xt+14+1,xt+1,xt+14+2,xt+14+1)}let q=new pe;q.setAttribute("position",new Vt(Q,3)),q.setAttribute("normal",new Vt(J,3)),q.setAttribute("k",new Vt(pt,1)),q.setIndex(K);let it=le({side:ye,v:"in float k;out vec3 vW,vN;out float vK;void main(){mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);vW=w.xyz;vK=k;vN=mat3(m)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",f:"in vec3 vW,vN;in float vK;void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);if(dot(n,v)<0.)n=-n;float st=smoothstep(.775,.785,vK);float sv=sunFast(vW,n);vec3 r=reflect(-v,n);float nv=max(dot(n,v),0.);vec3 h=normalize(uSun+v);vec3 red=vec3(.40,.004,.008),c;vec3 a=lit(red,n,v,.22,.05,sv,1.)+red*.05;float L=dot(envSpec(r,.2),vec3(.3,.5,.2));vec3 b=vec3(.62,.64,.68)*mix(.35,1.35,smoothstep(.1,1.2,L))+uSunC*sv*min(ggx(max(dot(n,h),0.),.2),14.)*.08;c=mix(a,b,st);c=mix(c,vec3(.02),smoothstep(.012,.004,abs(vK-.78)));c+=envSpec(r,.05)*pow(1.-nv,4.)*.5;oC=vec4(air(c,vW),1.);}"});var V=new Mn(q,it,6);V.frustumCulled=!1,V.layers.enable(2),V.userData.dm=x.userData.dm,i.add(V)}{let Q=(it,$,gt)=>{let xt=new Is(gt,gt*1.25,$,9);return xt.translate(it,$/2-.4,0),xt},J=[];for(let it=0;it<10;it++){let $=it/10,gt=(it+1)/10,xt=k=>-3.15+6.3*k,st=k=>4.75-.42*4*k*(1-k),lt=new Is(.022,.022,Math.hypot(xt(gt)-xt($),st(gt)-st($)),6);lt.rotateZ(Math.PI/2+Math.atan2(st(gt)-st($),xt(gt)-xt($))),lt.translate((xt($)+xt(gt))/2,(st($)+st(gt))/2,0),J.push(lt)}let pt=om([Q(-3.15,5.3,.075),Q(3.15,5.3,.075),...J]),K=new Is(.66,.66,.06,40);K.rotateX(Math.PI/2),K.translate(0,4.18,.03);let kt=pt.attributes.position.count,At=om([pt,K]),Ot=new Float32Array(At.attributes.position.count);Ot.fill(1,kt),At.setAttribute("k",new de(Ot,1));let D=document.createElement("canvas");D.width=512,D.height=256;let C=D.getContext("2d");for(let it=0;it<2;it++)C.save(),C.translate(128+256*it,128),C.fillStyle=it?"#1f9d63":"#d3202e",C.beginPath(),C.arc(0,0,127,0,7),C.fill(),C.fillStyle="#fff",C.beginPath(),C.arc(0,0,98,0,7),C.fill(),C.fillStyle="#1b2f4b",C.scale(3.6,3.6),C.translate(-24,-21),C.fill(new Path2D("M24 30C18 18 11 12 3 11c3 4 3 7 2 11 4-1 6 0 8 4 2-2 5-2 7 1 1 1 3 2 4 3zM24 30c6-12 13-18 21-19-3 4-3 7-2 11-4-1-6 0-8 4-2-2-5-2-7 1-1 1-3 2-4 3z")),C.restore(),it||(C.save(),C.translate(128,128),C.rotate(-.785),C.fillStyle="#d3202e",C.fillRect(-104,-13,208,26),C.restore());let q=new wo(D);q.anisotropy=4;var A=new Mn(At,le({side:ye,u:{uT:{value:q}},v:"in float k;out vec3 vW,vN,vP;out float vK;flat out float vG;void main(){vK=k;vP=position;vG=step(1.02,length(instanceMatrix[1].xyz));mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);vW=w.xyz;vN=mat3(m)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",f:"uniform sampler2D uT;in vec3 vW,vN,vP;in float vK;flat in float vG;void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);if(dot(n,v)<0.)n=-n;float sv=sunFast(vW,n);vec3 al=mix(vec3(.10,.052,.026),vec3(.045,.040,.036),step(4.2,vP.y)*step(abs(vP.x),3.));if(vK<.5&&abs(vP.x)>3.)al=mix(al,mix(vec3(.62,.02,.02),vec3(.03,.36,.16),vG),step(.5,fract(vP.y*.8))*step(1.2,vP.y));if(vK>.5&&vP.z>.05){vec2 u=vec2(vP.x,vP.y-4.18)/1.32+.5;vec3 t=texture(uT,vec2((u.x+vG)*.5,u.y)).rgb;al=pow(t,vec3(2.2))*.85;}vec3 c=lit(al,n,v,.6,.04,sv,1.)+al*.35*vK;oC=vec4(air(c,vW),1.);}"}),6);A.frustumCulled=!1,A.layers.enable(2),A.userData.dm=x.userData.dm,i.add(A)}{let Q=[],J=[],pt=[];for(let q=0;q<=1;q++)for(let it=0;it<=6;it++){let $=it/6*6.28318;Q.push(Math.cos($)*.022,q*1.75-.25,Math.sin($)*.022),J.push(0,Math.cos($),Math.sin($))}for(let q=0;q<6;q++)pt.push(q,q+6+1,q+1,q+1,q+6+1,q+6+2);let K=Q.length/3,kt=8,At=4;for(let q=0;q<=kt;q++)for(let it=0;it<=At;it++){let $=q/kt,gt=it/At;Q.push(.02+$*.62,1.47-gt*.42*(1-$*.94)-$*.19,0),J.push(1,$,gt)}for(let q=0;q<kt;q++)for(let it=0;it<At;it++){let $=K+q*(At+1)+it;pt.push($,$+At+1,$+1,$+1,$+At+1,$+At+2)}let Ot=new pe;Ot.setAttribute("position",new Vt(Q,3)),Ot.setAttribute("k",new Vt(J,3)),Ot.setIndex(pt);let D="in vec3 k;float ph(){return instanceMatrix[3].z*.7+instanceMatrix[3].x;}vec3 fl(vec3 p){if(k.x>.5){float w=uTime*7.+ph();p.z+=sin(p.x*7.5-w)*.085*k.y;p.y+=sin(p.x*5.-w*.8)*.02*k.y;}return p;}",C=le({side:ye,v:D+"out vec3 vW,vK,vN;flat out float vC;void main(){vC=step(1.35,length(instanceMatrix[1].xyz));mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(fl(position),1.);vW=w.xyz;vK=k;float a=uTime*7.+ph();vN=mat3(m)*(k.x>.5?vec3(-cos(position.x*7.5-a)*.64*k.y,0.,1.):vec3(k.y,0.,k.z));gl_Position=projectionMatrix*viewMatrix*w;}",f:"in vec3 vW,vK,vN;flat in float vC;void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);if(dot(n,v)<0.)n=-n;float sv=sunFast(vW,n);vec3 al=vK.x>.5?mix(vec3(.78,.016,.012),vec3(.95,.30,.02),vC):mix(vec3(.09,.045,.022),vec3(.75),step(.5,fract(vW.y*2.2))*0.);vec3 c=lit(al,n,v,.8,.03,sv,1.);if(vK.x>.5)c+=uSunC*al*sat(dot(-n,uSun))*.10+al*.22;oC=vec4(air(c,vW),1.);}"});var U=new Mn(Ot,C,60);U.frustumCulled=!1,U.layers.enable(2),U.userData.dm=le({side:ye,v:D+"void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(fl(position),1.);}",f:"void main(){oC=vec4(1.);}"}),i.add(U)}let N=[],H=52,tt=Date.now()%2147483e3+5,j=0,ot=30,Y=0,_t=[0,0,0],Z=()=>(tt=tt*16807%2147483647)/2147483647,dt=new Jt,ut=new cn,Mt=new pn,Ct=new B,Ut=new B,Dt=Q=>Q[Math.floor(Z()*Q.length)],te=(Q,J,pt)=>N.push({t:"r",s:Q+(Z()-.5)*.8,l:J,k:Z()<.5?"D":"E",r:Z()*6.28,z:pt?1.05+Z()*.35:.78+Z()*.2}),ft=(Q,J)=>N.push({t:"t",s:Q,l:J,x:J*we,r:Z()*6.28,z:.86+Z()*.3}),St=(Q,J)=>N.push({t:"b",s:Q,m:Q,l:J,x:J*we,r:Z()*6.28,z:.8+Z()*.16,side:nt.seg(Q).k==="spiral"?nt.seg(Q).o.sp[0]:nt.zone(Q)==="climb"||Z()<.7?1:-1,a:Z()*6}),bt=(Q,J,pt)=>{let K=pt?Dt(J?[0]:[-1,1]):J;N.push({t:"g",s:Q,l:J,l0:K,x:K*we,r:Z()*6.28,z:1.03+Z()*.12})},zt=(Q,J,pt,K=0,kt=0)=>N.push({t:"c",g:K,s:Q,x:J*we,y:pt,r:kt}),Et=Q=>[-1,0,1].filter(J=>J!==Q),he={r1(Q){let J=Dt([-1,0,1]);return te(Q,J,Z()<.3),j=J===j?Dt(Et(J)):j,Z()<.35,""},j1(Q){return te(Q,j,0),"arc"},r2(Q){let J=Dt(Et(j).concat(j));for(let pt of Et(J))te(Q,pt,Z()<.4);j=J},r3(Q){for(let J of[-1,0,1])te(Q,J,0);return"arc"},a(Q){return N.push({t:"a",s:Q,r:Z()}),"low"},t1(Q){let J=j;ft(Q,J),j=Dt(Et(J))},t2(Q){let J=Dt([-1,0,1]);for(let pt of Et(J))ft(Q+(Z()-.5)*.6,pt);j=J},t2r(Q){let J=Dt([-1,0,1]);for(let pt of Et(J))ft(Q,pt);return te(Q,J,0),j=J,"arc"},w(Q,J){return N.push({t:"w",s:Q,x:0,hw:4.7,hl:1.05+J*.06+Z()*.25,wt:nt.lake(Q)>.5?1:0}),"arc"},w2(Q,J){let pt=Dt([-1,1]);N.push({t:"w",s:Q,x:-pt*1.55,hw:2.45,hl:1.7+Z()*1.1,wt:nt.lake(Q)>.5?1:0}),j=pt},b1(Q){St(Q,j),j=Dt(Et(j))},b2(Q){let J=Dt([-1,0,1]);for(let pt of Et(J))St(Q+(Z()-.5)*1.2,pt);j=J},br(Q){let J=Dt([-1,0,1]),pt=Et(J);St(Q,pt[0]),ft(Q,pt[1]),j=J},g1(Q){let J=j;bt(Q,J,0),j=Dt(Et(J))},gw(Q){let J=Dt([-1,0,1]);bt(Q,J,1),j===J&&(j=Dt(Et(J)))},g2(Q){let J=Dt([-1,0,1]);for(let pt of Et(J))bt(Q+(Z()-.5)*1.4,pt,0);j=J},gt(Q){let J=Dt([-1,0,1]),pt=Et(J);bt(Q,pt[0],0),Z()<.5?ft(Q,pt[1]):te(Q,pt[1],1),j=J},aw(Q,J){N.push({t:"a",s:Q,r:Z()});let pt=j;for(let K of Et(pt))ft(Q+J*.8,K);return"low"}},jt=[["r1",0,5,.5,{}],["j1",0,2,.8,{}],["r2",1,2.2,2,{lake:.4}],["a",2,1.4,1.5,{lake:.4,slide:0,bridge:0}],["w",3,1.2,1.5,{lake:3.2,ridge:.6,slide:1.4,cave:.8,bridge:1.6}],["t1",4,1.4,1,{lake:1.6}],["r3",5,.9,1.3,{lake:.2}],["w2",4,.8,1.1,{lake:3}],["b1",7,1.4,1,{climb:2.6,lake:0,slide:0,ridge:.8,cave:0,bridge:0}],["t2",6,1,2.1,{lake:1.5}],["b2",14,.7,1.7,{climb:2.6,lake:0,slide:0,cave:0,bridge:0}],["t2r",13,.7,1.7,{}],["br",19,.7,1.3,{climb:2,lake:0,slide:0,cave:0,bridge:0}],["aw",22,.6,1.2,{lake:0,slide:0,bridge:0}],["g1",10,1.5,1.3,{lake:.3,slide:0,cave:.7}],["gw",15,.8,1.1,{lake:0,slide:0,cave:.7}],["gt",20,.7,1.3,{lake:.3,slide:0,cave:.7}],["g2",25,.7,1.4,{lake:.3,slide:0,cave:.7}]],me=Q=>Math.max(0,Math.min(49,Math.floor((Q-4)/100)));i.userData_lev=me;let Se=()=>{for(let k of Ja)H>k[0]-24&&H<k[0]+7&&(H=k[0]+7);{let k=Tl.gen(H,ot,j,me(H));if(k){H=k[0],ot=k[1],j=k[2];return}}let Q=H,J=me(Q),pt=Rl(Q-4)*(1-Math.max(-.3,Math.min(.18,nt.dY(Q)))*.55)*1.03,K=nt.zone(Q),kt=fM(J);if(J>Y){Y=J;let k=Dt(Et(j)),mt=J%4===2,O=!mt&&J%3===1,ct=ot+Math.max(3.5,(Q-ot)*.5);mt?N.push({t:"m",s:ct,x:k*we,y:.72,r:Z()*6}):O?zt(ct,k,.66+(Z()<.5?.85:0),3,Z()*6):zt(ct,k,.66,2,Z()*6)}let At=jt.map(([k,mt,O,ct,vt])=>J<cm(mt)?0:(O+(ct-O)*kt)*(vt[K]??1)*(J-cm(mt)<1?1.8:1)),Ot=Z()*At.reduce((k,mt)=>k+mt,0),D=0;for(;(Ot-=At[D])>0&&D<At.length-1;)D++;let C=jt[D][0],q=j,it=he[C](Q,pt),$=j,gt=ot+Math.max(2.2,pt*.3),xt=Q-(it==="arc"?pt*.42:it==="low"?-1.5:pt*.05),st=Z();if(it==="arc"){let k=pt*.62;for(let mt=0;mt<7;mt++){let O=mt/6;zt(Q-k/2+O*k,$,.62+4.4*O*(1-O)*.98,mt===3?1:0,mt*.42)}}if(st<.62||C==="r1"){let k=Math.min(6,Math.floor((xt-gt)/1.35)),mt=Z()<.45?Math.floor(k/2):-1;for(let O=0;O<k;O++)zt(xt-(k-1-O)*1.35,$,it==="low"&&O>k-4?.42:.6,O===mt?1:0,O*.42)}else if(st<.8&&Q-ot>11){let k=Dt(Et($));zt(ot+(Q-ot)*.45,k,.66,Z()<.3?3:2,Z()*6)}let lt=Math.max(it==="arc"?1.02:0,iu(J)*(C==="aw"?1.55:C==="r1"||C==="j1"?.92:1)*(.92+.2*Z())*(1+.3*Math.min(1,Math.max(0,Math.abs(nt.k(Q))*30-.55))))+(me(Q+pt*iu(J))>J?.55:0);ot=Q+(C==="aw"?pt*.8:0),H=Q+pt*lt},Me=(Q,J,pt,K,kt,At,Ot,D,C)=>{dt.compose(Ct,ut.setFromEuler(Mt.set(Ot,D,C,"YXZ")),Ut.set(At,At,At)),Q.setMatrixAt(J,dt)},W=(Q,J,pt)=>{let K=Math.min(1,Math.max(0,(J-Q)/pt));return K*K*(3-2*K)};return i.userData_gi=z,_e.init(i),i.userData={L:N,mk:{r:te,t:ft,b:St,c:zt},lev:me,reset(Q=4){N.length=0,_e.reset(Q),H=Q+48,j=0,ot=Q+26,Y=me(Q+20)},cr:u,ar:x,hold:{on:0,x:0,y:0,z:0},up(Q,J=0,pt=0){for(;H<Math.min(ke-30,Q+235);)Se();for(let k=N.length-1;k>=0;k--)N[k].s<Q-14&&N.splice(k,1);if(window.LITE){for(let k of N)if(k.t==="b"){let mt=k.m-Q;mt<62&&(k.s=k.m+mt*.42,k.x=k.l*we)}else k.t==="g"&&(k.x=k.l*we);return}let K=0,kt=0,At=0;for(let k of Ja)for(let mt of[0,1])if(k[mt]>Q-10&&k[mt]<Q+460){let O=W(k[mt]-Q,455,60);Zt(k[mt],0,nt.bump(k[mt],0),Ct);let ct=nt.yaw(k[mt])+Math.PI;dt.compose(Ct,ut.setFromEuler(Mt.set(0,ct,0)),Ut.set(O,(mt?1.04:1)*O,O)),A.setMatrixAt(At++,dt)}let Ot=0,D=0,C=0,q=0,it=0,$=0,gt=0;if(ke+4<Q+420)for(let k=0;k<5;k++)for(let mt of window.G&&window.G.state==="won"&&window.G.ck?[1]:[-1,1])Zt(ke-12+k*3.4,mt*(4.9-k*.32),0,Ct),Me(U,gt++,0,0,0,(2.1+k*.16)*W(ke-12-Q,415,60),0,nt.yaw(ke)+Math.PI+(mt>0?.2:Math.PI-.2),0);for(let k of El)if(k+4>Q-10&&k+4<Q+300)for(let mt of[-1,1])Zt(k+4,mt*3.5,0,Ct),Me(U,gt++,0,0,0,2.1*W(k+4-Q,295,50),0,nt.yaw(k)+Math.PI+(mt>0?.2:Math.PI-.2),0);let xt={D:[],E:[]},st=[];for(let k of N)if(!k.nd)if(k.t==="c")k.s<Q+175&&(k.g===3?Ot<l:C<p)&&(k.pw?Ct.copy(k.pw):Zt(k.s,k.x,nt.bump(k.s,k.x)+k.y,Ct),k.g===3?o.setXYZW(Ot++,Ct.x,Ct.y,Ct.z,k.r):(g.setX(C,k.g),_.setXYZW(C++,Ct.x,Ct.y,Ct.z,k.r)));else if(k.t==="a"){if(D<14){let mt=W(k.s-Q,230,30);_e.at(k,Zt(k.s,0,0,Ct)),dt.compose(Ct,ut.setFromEuler(Mt.set(0,nt.yaw(k.s)+(k.r>.5?Math.PI:0),0)),Ut.set(mt,mt,mt)),T.setX(D,k.bt||0),x.setMatrixAt(D++,dt)}}else if(k.t==="r"){let mt=1-.92*(k.bt||0);_e.at(k,Zt(k.s,k.l*we,-.2*k.z,Ct));let O=(k.k==="D"?.8:.56)*mt*W(k.s-Q,230,30);dt.compose(Ct,ut.setFromEuler(Mt.set(0,k.r,0)),Ut.set(k.z*O*(2-mt),k.z*O,k.z*O*(2-mt))),xt[k.k].push(dt.clone())}else if(k.t==="t")q<60&&k.s<Q+230&&(_e.at(k,Zt(k.s,k.x,-.05,Ct)),R.setX(q,k.bt||0),Me(E,q++,k,0,0,k.z*W(k.s-Q,228,30),0,k.r,0));else if(k.t==="w"){if(k.s<Q+130&&(st.push(k),gt<54))for(let mt of[-1,1]){let O=k.x+mt*(k.hw+.3);Math.abs(O)<2.2&&Math.abs(Math.abs(O)-.875)>.4||(Zt(k.s-k.hl-.55,O,nt.bump(k.s,O)-.02,Ct),Me(U,gt++,k,0,0,W(k.s-Q,128,22),0,nt.yaw(k.s)+Math.PI+(mt>0?.35:Math.PI-.35)*1,0))}}else if(k.t==="b"){let mt=k.m-Q;if(it<10&&mt<62&&mt>-8){k.s=k.m+mt*.42;let O=k.s-Q,ct=Math.min(1,Math.max(0,(O-26)/22)),vt=ct*ct*(3-2*ct),yt=k.l*we+k.side*9*vt;k.x=yt;let Lt=yi(k.s,yt)*(Math.abs(yt)>4?1:0)+nt.bump(k.s,yt)+.36*Math.exp(-(((Math.abs(yt)-3.28)/.75)**2)),Ft=k.z*(1-.9*(k.bt||0))*Math.max(.02,W(mt,62,9));_e.at(k,Zt(k.s,yt,Lt+Ft*.93,Ct)),Me(L,it++,k,0,0,Ft,-k.s/k.z*1+k.a,nt.yaw(k.s)+k.side*vt*.6,0),k.wp=k.wp||new B,k.wp.copy(Ct)}}else if(k.t==="g"){let mt=k.s-Q;if(K<12&&mt<230){let O=Math.min(1,Math.max(0,(64-mt)/34)),ct=(k.l0+(k.l-k.l0)*O)*we,vt=k.l0!==k.l&&O>0&&O<1;k.x=ct;let yt=Math.min(1,Math.max(0,(24-mt)/9)),Lt=Math.min(1,Math.max(0,(4.2-mt)/2.4));k.ph=k.ph??k.r,Zt(k.s,ct,nt.bump(k.s,ct)-.03,Ct);let Ft=nt.yaw(k.s)+Math.PI;G.setXYZW(K,J+k.r,k.up=yt+Lt*.999*(yt>=1?1:0),vt?1:0,k.bt||0),Me(z,K++,k,0,0,k.z*W(mt,228,30),0,Ft+(vt?k.l>k.l0?.7:-.7:Math.atan2(pt-ct,Math.max(mt,5))*(mt>-1?1:0)),0)}}else if(k.t==="f"){if(kt<16){k.g0=Math.min(1,(k.g0||0)+.028);let mt=1-Math.pow(1-k.g0,3),O=k.z*mt*(1-(k.fd||0));Zt(k.s,k.x,k.y+Math.sin(J*1.5+k.r)*.1,Ct),P.setXYZW(kt,0,0,0,k.bt||0),Me(F,kt++,k,0,0,O,.12*Math.sin(J*.9+k.r),J*.5+k.r,.1*Math.sin(J*.7+k.r))}}else k.t==="m"&&$<5&&k.s<Q+170&&(Zt(k.s,k.x,nt.bump(k.s,k.x)+k.y+Math.sin(J*2.6+k.r)*.06,Ct),Me(V,$++,k,0,0,1.15*W(k.s-Q,168,26),0,J*2.1+k.r,0));let lt=i.userData.hold;lt.on>0&&(Ct.set(lt.x,lt.y,lt.z),Me(V,$++,0,0,0,.4*lt.k,1.02+.06*Math.sin(J*9),lt.yaw,0)),a.instanceCount=Ot,o.needsUpdate=!0,m.instanceCount=v.instanceCount=C,_.needsUpdate=g.needsUpdate=!0,x.count=D,x.instanceMatrix.needsUpdate=!0,E.count=q,E.instanceMatrix.needsUpdate=!0,L.count=it,L.instanceMatrix.needsUpdate=!0,F.count=kt,F.instanceMatrix.needsUpdate=P.needsUpdate=!0,A.count=At,A.instanceMatrix.needsUpdate=!0,z.count=K,z.instanceMatrix.needsUpdate=G.needsUpdate=T.needsUpdate=R.needsUpdate=!0,U.count=gt,U.instanceMatrix.needsUpdate=!0,V.count=$,V.instanceMatrix.needsUpdate=!0,i.userData.lane=xt,i.userData.holes=st}},i}var pM=()=>null,se={id:"snow",tale:{t:["On the last summit, Pip’s family is waiting for him.","In the night a storm carried him far away from them.","He is small, but he knows the way. Run home, Pip!"],p:[[-6.4,-1.6,1.25],[-3.6,-.9,1]],l:[[1.3,.3,.95],[1.3,.3,.85]],fov:[36,32]},name:"Snowy Peaks",won:"Pip is home",tog:["Together again","Pip found his way home"],kin:'<g fill="#fff"><path d="M4 12c-3-1-3-5 1-5 1-4 7-5 9-2 4-1 6 4 3 6 0 4-3 6-6.500 6S4 15 4 12z"/><path d="M27 11c-3-1-3-6 1-6 1-4 8-5 10-1 4-1 6 4 3 7 0 5-3.500 7-7 7s-7-2-7-7z"/></g><path d="M6 17c3 2 7 2 9.500 0M29 18c3 2 8 2 10.500 0" stroke="#e02432" stroke-width="3.2" stroke-linecap="round" fill="none"/><g fill="#1b2f4b"><circle cx="8.500" cy="12" r="1.300"/><circle cx="13" cy="12" r="1.300"/><circle cx="32" cy="12" r="1.500"/><circle cx="37" cy="12" r="1.500"/></g><path d="M27.500 6c-3 0-4 4-1.500 5M41.500 6c3 0 4 4 1.500 5" stroke="#ffb648" stroke-width="2.200" stroke-linecap="round" fill="none"/>',horns:"Golden horns!",air:"Fly around the floating ice",GT:{w:["Crack in the snow","up"],w2:["Hole in the ice","up"],r:["Rock","up"],a:["Ice arch","down"],t:["Ice spikes","side"],b:["Snowball","side"],g:["Ice giant","side"],f:["Floating ice","side"],fire:["Golden horns","fire"],fly:["The wings are ready","fly"]},WHY:{r:["You hit a rock","Rock","Jump over low rocks, or change lane."],t:["You hit the ice spikes","Ice spikes","Too tall to jump. Change lane."],a:["You ran into the ice arch","Ice arch","Duck under it: swipe down."],w:["You fell into a crack","Crack in the snow","Jump just before the red flags."],w2:["You fell into the water","Hole in the ice","Jump just before the red flags."],g:["The ice giant hit you","Ice giant","Change lane before you reach it."],f:["You flew into floating ice","Floating ice","Change lane in the air."],b:["A snowball hit you","Snowball","Change lane as soon as you see it roll."]},WT:{lake:["Frozen lake","Jump over the holes in the ice"],down:["Steep slope","He runs faster downhill"],climb:["Mountain climb","Round and up, all the way to the peak"],helix:["Ice slide","Round the mountain and down"],peak:["The peak","Next: the bridge to the other mountain"],bridge:["Ice bridge","High over the clouds"],cave:["Ice cave","No flying in here"],slide:["Ice slide","Steer left and right"],left:["Sharp curve left",""],right:["Sharp curve right",""],nofly:["No-fly zone","Strong wind. Keep the wings closed"],save:["Save point",""],end:["Finish",""]}},Pl=new AbortController,su=(n,t,e={})=>addEventListener(n,t,{...e,signal:Pl.signal}),Zr=0,Xe=window.__MANUAL,$s=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent),Id=document.getElementById("c"),be;try{be=new zh({canvas:Id,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(n){throw document.getElementById("no").style.display="grid",n}be.toneMapping=Ti;be.outputColorSpace=Lr;be.autoClear=!0;be.debug.checkShaderErrors=!!Xe;var Ve=new Rs,re=new Kn(50,1,.08,9e3);Ve.matrixWorldAutoUpdate=!0;var c=window.G={s:4,x:0,lane:0,v:0,t:0,state:"intro",y:0,vy:0,air:0,roll:0,fly:0,ph:0,lean:0,shake:0,it:0},mM=async()=>{let n={},t=Object.assign({},window.AP.c,window.AP.a),e=a=>{let l=atob(t[a]),o=new Uint8Array(l.length);for(let h=0;h<l.length;h++)o[h]=l.charCodeAt(h);return o.buffer},i=[],s=0,r=Object.keys(t);for(let a of r)/_bin$/.test(a)?(n[a.slice(0,-4)]=e(a),s++):i.push(createImageBitmap(new Blob([e(a)],{type:a==="fur"?"image/png":"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none",...$s&&/^jl_/.test(a)?{resizeWidth:2048,resizeHeight:1536,resizeQuality:"high"}:{}}).then(l=>{let o=new In(l);o.flipY=!1,o.wrapS=o.wrapT=nr,o.anisotropy=4,o.colorSpace=zi,o.generateMipmaps=!0,o.minFilter=Ns,o.needsUpdate=!0,n[a]=o,s++,window.LOADP&&window.LOADP(s/r.length*.35)}));return await Promise.all(i),n},Zs,nd,Un,hl,ul,Le,Nt,li,vr,Qr,ms,jh,gn,vn,id,hm,$n,Jr,$a,ja,Ml,_d,fl=[],Yh=15,vM=[new ts(-Yh,Yh,Yh,-Yh,1,1400),new ts(-95,95,95,-95,1,1400)],um=n=>{let t=new an(n,n,{depthBuffer:!0,format:dr,type:Vn});return t.depthTexture=new di(n,n,Qn),t.depthTexture.compareFunction=Ia,t.depthTexture.minFilter=t.depthTexture.magFilter=rn,t},Kh=le({side:ye,v:"void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",f:"void main(){oC=vec4(1.);}"}),yd=[];function wl(n,t){let e=vM[n],i=1250,s=e.right*2/fl[n].width,r=t.clone(),a=qs,l=new B(0,1,0).cross(a).normalize(),o=a.clone().cross(l),h=Math.round(r.dot(l)/s)*s,u=Math.round(r.dot(o)/s)*s,f=r.dot(a);r.set(0,0,0).addScaledVector(l,h).addScaledVector(o,u).addScaledVector(a,f),e.position.copy(r).addScaledVector(qs,i),e.up.set(0,1,0),e.lookAt(r),e.updateMatrixWorld(),e.updateProjectionMatrix(),(n?ie.uShM1:ie.uShM0).value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let d=[],m=[];for(let y of yd)d.push(y.material,y.geometry),y.material=y.userData.dm,y.userData.sg&&(y.geometry=y.userData.sg);let p=ie.uShOn.value,_=ie.uSh0.value,g=ie.uSh1.value,v=ie.uSh2.value;ie.uSh0.value=ie.uSh1.value=ie.uSh2.value=null,e.layers.set(2),be.setRenderTarget(fl[n]),be.clear(),be.render(Ve,e),yd.forEach((y,b)=>{y.material=d[b*2],y.geometry=d[b*2+1]});for(let y of m)y.visible=!0;ie.uSh0.value=_,ie.uSh1.value=g,ie.uSh2.value=v}function gM(){let n=qs,t=new B(0,1,0).cross(n).normalize(),e=n.clone().cross(t),i=[1e9,1e9,1e9],s=[-1e9,-1e9,-1e9],r=new B;for(let y=0;y<=ke+20;y+=12){Zt(y,0,0,r);let b=nt.mtn(y)>.1?120:85,w=[r.dot(t),r.dot(e),r.dot(n)];for(let S=0;S<3;S++)i[S]=Math.min(i[S],w[S]-b),s[S]=Math.max(s[S],w[S]+b)}let a=Math.min(be.capabilities.maxTextureSize,$s?2560:4096),l=s[0]-i[0],o=s[1]-i[1],h=Math.max(l,o)/a,u=Math.round(l/h),f=Math.round(o/h),d=new an(u,f,{depthBuffer:!0,format:dr,type:Vn});d.depthTexture=new di(u,f,Qn),d.depthTexture.compareFunction=Ia,d.depthTexture.minFilter=d.depthTexture.magFilter=rn;let m=new ts(-l/2,l/2,o/2,-o/2,1,s[2]-i[2]+900);m.position.set(0,0,0).addScaledVector(t,(i[0]+s[0])/2).addScaledVector(e,(i[1]+s[1])/2).addScaledVector(n,s[2]+400),m.up.set(0,1,0),m.lookAt(m.position.clone().sub(n)),m.updateMatrixWorld(),m.updateProjectionMatrix(),ie.uShM2.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse);let p=new Rs,_=y=>{let b=new Ie(y.userData.sg||y.geometry,Kh);b.frustumCulled=!1,b.layers.enable(2),p.add(b)};for(let y of vr.children)_(y);for(let y of Jr.children)y.isInstancedMesh||_(y);p.add(ms.userData.all()),m.layers.set(2);let g=ie.uSh0.value,v=ie.uSh1.value;ie.uSh0.value=ie.uSh1.value=ie.uSh2.value=null,be.setRenderTarget(d),be.clear(),be.render(p,m),be.setRenderTarget(null),ie.uSh0.value=g,ie.uSh1.value=v,ie.uSh2.value=d.depthTexture,console.log("world shadow",u,f,h.toFixed(2)+" m")}var Fe=n=>n*n*(3-2*n),qt=n=>Math.min(1,Math.max(0,n)),Wt=(n,t,e)=>n+(t-n)*e,Ae=(n,t,e,i)=>Wt(n,t,1-Math.exp(-e*i)),Wr=new B,$t=new B,gi=new B,Nn=new B,En=new B,Bi=0;function xM(n){o3(n),Yr(n),c.joy=Math.max(0,(c.joy||0)-n);let t=0;if(c.state==="intro"){let e=c.wait?c.wt-.5:c.it;t=Fe(qt(e/.35))*(1-Fe(qt((e-(c.wait?2.1:1.15))/.45)))}if(c.sw){let e=c.air;c.air=1,c.vy=5,Nt.pose(c,n,0),c.air=e,c.vy=0}else if(c.cart){let e=c.v,i=c.four;c.v=0,Nt.pose(c,n,0),c.v=e,c.four=i}else Nt.pose(c,n,t);Nt.extra(c,n)}var ru="md_seen",Gi=new Set;try{Gi=new Set(JSON.parse(localStorage.getItem(ru)||"[]"))}catch{}var bl=se.GT,sd=n=>n.t==="a"||n.vn||Math.abs((n.x??n.l*we)-c.lane*we)<(n.t==="w"?n.hw:.9);function _M(n){let t=[-1,0,1].filter(e=>e!==c.lane&&!Le.userData.L.some(i=>(to[i.t]||i.t==="w")&&!i.d&&i.t==="f"==(n.t==="f")&&Math.abs(i.s-n.s)<2.6&&(i.t==="w"?Math.abs(e*we-i.x)<i.hw:i.t!=="a"&&(i.l??0)===e))).sort((e,i)=>Math.abs(e-c.lane)-Math.abs(i-c.lane));return t.length?Math.sign(t[0]-c.lane):0}function yM(n){return 1}function MM(n){if(!Pt("gd"))return;let t=bl[n.k],e=n.a,i=gu?{up:"Swipe up to jump",down:"Swipe down to duck",side:n.dir<0?"Swipe left":"Swipe right",fire:"Tap the horns to smash it",fly:"Tap the wings to fly"}:{up:"Press the up arrow to jump",down:"Press the down arrow to duck",side:n.dir<0?"Press the left arrow":"Press the right arrow",fire:"Press F to smash it",fly:"Press Space to fly"};Pt("gt").textContent=t[0],Pt("gs").textContent=i[e],Pt("gi").className=e==="side"?n.dir<0?"left":"right":e,document.body.classList.add("gd"),It.play("warn",.42)}function Zh(){c.gd=null,c.gw=.5,document.body.classList.remove("gd")}function wM(){let n=c.gd,t=Pt("spot");if(!n||!t)return;let e=1e9,i=1e9,s=-1e9,r=-1e9;if(!n.o||n.a==="fire"&&!1){let f=Pt("ring").getBoundingClientRect();e=f.left,i=f.top,s=f.right,r=f.bottom}else{let f=n.o,d=f.t==="a"?0:f.x??f.l*we,m=f.t==="w"?f.hw+.1:f.t==="a"?4.4:f.t==="g"||f.t==="f"?1.05:.95,p=f.t==="f"?f.y-1.1:0,_=f.t==="f"?f.y+1.1:f.t==="w"?.05:f.t==="a"||f.t==="g"||f.t==="t"?2.7:f.t==="b"?1.7:.95*f.z,g=f.t==="w"?f.hl+.2:.5;for(let v of[-1,1])for(let y of[p,_])for(let b of[-1,1]){if(Zt(f.s+b*g,Math.max(-3.1,Math.min(3.1,d+v*m)),y+nt.bump(f.s,d),yr).project(re),yr.z>1)continue;let w=(yr.x*.5+.5)*innerWidth,S=(.5-yr.y*.5)*innerHeight;e=Math.min(e,w),s=Math.max(s,w),i=Math.min(i,S),r=Math.max(r,S)}}if(s<e)return;let a=14,l=Math.max(70,s-e+a*2),o=Math.max(60,r-i+a*2),h=(e+s)/2-l/2,u=(i+r)/2-o/2;t.style.transform=`translate(${h.toFixed(1)}px,${u.toFixed(1)}px)`,t.style.width=l.toFixed(1)+"px",t.style.height=o.toFixed(1)+"px"}var Jn=ke+4,dl=4,Vm=6.2,bM=[{s:Jn+1.38,x:-.12,yaw:-.1,s0:Jn+1.4,x0:-.45,y0:.1,off:0,lag:0,n1:.5,n2:.42,ny:-.1,hx:-.22,hy:-.34,hz:.16},{s:Jn+.4,x:1.26,yaw:-1.22,s0:Jn+1.4,x0:.98,y0:-.16,off:1.7,lag:.35,n1:.16,n2:.16,ny:.1,hx:.26,hy:.1,hz:.14,horn:1}];function Hm(n){let t=c.s>ke-420&&!window.LITE;hl.grp.visible=ul.grp.visible=t,t&&[hl,ul].forEach((e,i)=>{let s=bM[i],r=c.state==="won"&&c.et>=dl+.12,a=r?s.s:s.s0,l=r?s.x:s.x0;Zt(a,l,nt.bump(a,l)-.03,$t),e.root.makeTranslation($t.x,$t.y,$t.z).multiply(new Jt().makeRotationY(-nt.th(s.s)+(r?s.yaw:s.y0))),e.coatN(c.state==="won"?13:9),e.parent(s,n,c.t,c)})}function SM(n){let t=Jn-.05-c.s,e=c.et;if(e<dl){let i=Math.max(0,Jn-12.5-c.s);c.v=Math.min(c.v,Ae(c.v,i<.06?0:Math.max(.5,Math.sqrt(2*6.1*i)),10,n))}else c.v=Ae(c.v,t<.03?0:Math.min(1.5+(e-dl)*8,7.6,Math.sqrt(Math.max(0,2*6.4*t))),11,n);e>dl+.5&&t<.45&&c.hug>90&&(c.hug=e),c.sideH=1}function Va(n){let t=n;if(c.tl){if(e3(n),c.tl&&c.tl<na){i3(n);return}c.tg&&(c.tg=0,c.s=4,Nt.grp.visible=!0,Un&&Un.userData.b&&Un.userData.b.o&&(Un.userData.b.o.visible=!0),Le.userData.reset(4),tn.k=0,c.cp=null,Bi=0)}n*=yM(t),c.state==="crash"&&c.et<.42&&(n*=.28),c.sw&&(n*=.74),c.t+=n,ie.uTime.value=c.t;let e=c.state==="intro",i=c.state==="won"||c.state==="crash";if(e&&(c.tl?c.it=.6:c.wait?(c.it=.6,c.wt=((c.wt||0)+n)%4.6):c.it+=n),i&&(c.et+=t,c.state==="won")){let E=document.body.classList;c.et>c.hug+1.4&&!c.gone&&E.add("tog"),(c.et>Vm+7.2||c.skip&&c.et>c.hug+2)&&!c.gone&&(c.gone=c.et,E.remove("tog"),E.add("over")),c.skip=0}let s=i?0:e?c.it<1.1?0:Wt(2.6,5.2,qt((c.it-1.1)/3.4)):Rl(c.s-4)*(c.hd>c.s?1.62:c.hot>0?1.24:1)*(1+.2*(c.cu||0))*(1-(E=>E>0?Math.min(.18,E)*.1:Math.max(-.3,E)*.5)(nt.dY(c.s)));c.state==="won"?SM(t):c.v=Ae(c.v,s,c.state==="crash"?6:i?2.4:e?2.2:1.6,n);let r=c.s;if(c.s+=c.v*n,c.state==="crash"&&c.kv&&(c.s-=c.kv*n,c.kv*=Math.exp(-5.5*n)),Zs){let{A0:E,A1:L}=Zs.userData,G=c.state==="run";G&&r<E-3.3&&c.s>=E-3.3&&(c.cl=Math.max(-1,Math.min(1,c.lane)),c.vy=5,c.y=Math.max(c.y,.01),c.ground=!1,c.rollT=0,c.roll=0,c.dive=0,It.play("jump",.5,1)),c.cart=c.s>E&&c.s<L&&(G||c.state==="crash")?1:0,G&&r<E&&c.s>=E&&(c.shake=.18,It.play("cart",.6)),G&&r<L&&c.s>=L&&(c.vy=5.4,c.y=.01,c.ground=!1,It.play("jump",.5,1),It.play("cart",.45,.85))}c.sld=Ae(c.sld||0,c.state==="run"&&nt.slide(c.s)>.5?1:0,6,n);let a=c.lane*1.75,l=c.x;c.x=Ae(c.x,a,c.fly>.2?7:12,n);let o=(c.x-l)/Math.max(n,1e-4);c.lean=Ae(c.lean,Math.max(-1,Math.min(1,o/9)),12,n);let h=qt((c.v-5.5)/2.5);c.four=1;let u=Wt(Wt(2.6,2,Nt.age),Wt(2.55,1.72,Nt.age)+.035*Math.max(0,c.v-9),h)*2,f=c.ph;c.ground!==!1&&(c.ph+=(1-c.sld)*(c.cart?0:1)*Math.min(u,c.v/(.4*(Nt.gs||1)*(1+Nt.age)))*Math.PI*n);let d=c.state==="won"?1.25:au;if(c.sw)KM(n);else if(c.flyT>0){c.state!=="won"&&nt.nofly(c.s+c.v*1.15)&&c.flyT>.5&&(c.flyT=.5),c.flyT-=n,c.flyT<.46&&c.y>au*.8&&(c.flx||0)<4&&!RM()&&(c.flyT=.46,c.flx=(c.flx||0)+n),c.fly=Math.min(1,c.fly+n*(d<2?1.2:3.4));let E=c.flyT>.45;c.y=Ae(c.y,E?d+.15*Math.sin(c.t*2.2):0,d<2?1.6:E?6.2:6.4,n),c.vy=0,c.ground=!1,c.flyT<=0&&(c.vy=-4,c.inv=.35)}else if(c.fly=Math.max(0,c.fly-n*3.2),c.y>0||c.vy>0){if(c.vy-=(c.dive?60:c.gl||21)*n,c.y+=c.vy*n,c.ground=!1,c.y<=0){c.y=0,c.ground=!0;let E=-c.vy;c.vy=0,c.cart||Fd(E),It.play(nt.ice(c.s)>.6?"i1":"land",.5*Wt(.8,1.15,Nt.age),Wt(1.15,.8,Nt.age)),c.dive&&(c.dive=0,c.rollT=Math.max(c.rollT,.6)),c.jb>0&&(c.jb=0,We.up())}}else c.ground=!0;c.state==="crash"&&c.sink&&(c.y=Ae(c.y,-c.sink+.035*Math.sin(c.t*3.1)*(c.why==="w2"?1:0),5,n),c.ground=!1),c.jb>0&&(c.jb-=n),c.air=Ae(c.air,c.ground||c.dive||c.fly>.3?0:1,c.dive?26:14,n),c.rollT>0?(c.rollT-=n,c.roll=Math.min(.62-c.rollT+.05,1)*1,c.rollT<=0&&(c.roll=0,c.lv_=5)):c.roll=0;{let E=nt.th,L=(E(c.s+5)-E(c.s+.6))/4.4;c.crv=Ae(c.crv||0,c.state==="run"?Math.max(-.52,Math.min(.52,L*c.v*1.15)):0,6,n)}let m=k2(c.s),p=nt.th(c.s),_=Math.cos(p),g=Math.sin(p),v=Math.PI-p,y=Math.atan(nt.dY(c.s));Zt(c.s-(c.state==="run"&&c.vb||0),c.x,nt.bump(c.s,c.x)-.055*(c.ground?1:0)+c.y+(c.cart?.36*Math.sin(Math.PI*Math.min(1,Math.abs(c.x-a)/1.75)):0),Wr),Nt.shift=null;let b=c.sw&&c.sw.a||0,w=c.flip&&!c.ground&&c.fly<.1?(c.flA=Math.min(1,(c.flA||0)+n/.62),Fe(c.flA)*Math.PI*2):(c.flA=0,0);if(Nt.root.makeTranslation(Wr.x,Wr.y,Wr.z).multiply(new Jt().makeRotationY(v-c.lean*(c.cart?.1:.34)-c.crv*.8+(c.state==="crash"&&!c.sink?(c.turn=Ae(c.turn||0,c.et>.45?1:0,3.2,n))*-(c.sg||1)*(re.aspect<.9?1.15:.62):0))).multiply(new Jt().makeRotationX(-y*.6)).multiply(new Jt().makeRotationZ(c.lean*(c.cart?.11:c.fly>.2?.95:.34)+(c.cart?.022*Math.sin(c.t*1.9):0)+c.crv*(c.fly>.2?1.15:.72))),b||w){let E=c.sw?Nt.gh||1.5:(c.roll>0?.3:.5)*Wt(.74,1.35,Nt.age);Nt.root.multiply(new Jt().makeTranslation(0,E,0)).multiply(new Jt().makeRotationX(b+w)).multiply(new Jt().makeTranslation(0,-E-(c.roll>0?.08:0),0))}if(c.bump=Math.max(0,(c.bump||0)-n*3.6),c.state==="run"&&kM(),Nt.pop=1+.075*Math.sin(Math.min(1,c.bump)*Math.PI)*(c.bump>1?1.6:1),window.LITE){c.state==="intro"&&c.it>.5&&(c.state="run",c.v=5,c.s+=26),fm(n),dm(n,Wr);return}xM(n),Nt.solve(n,c.t),Un&&Un.userData.up(c,n),Hm(n),c.state==="won"&&IM(n),ie.uPipP.value.set(c.x,c.s,0,qt(1-c.y*.8));let S=gn.userData.R,M=gn.userData.add,x=gi.set(-g,-nt.dY(c.s),_).normalize(),T=(E,L,G,P,F,z)=>{Zt(L,E,nt.bump(L,E)+.02,$t);for(let V=0;V<G;V++){let A=(S()-.5)*2,U=S(),N=z*P*(.5+U)+A*P*.55,H=P*(.25+S()*.7),tt=P*(.45+S()*.85),j=c.v*.42;M($t.x+A*.1,$t.y+S()*.06,$t.z+A*.08,N*_-x.x*j+x.x*H,tt*1.15,N*g-x.z*j+x.z*H,F*(.35+S()*.75),.35+S()*.6,0,.72,3,-3.8,2.1),S()<.8&&M($t.x+A*.1,$t.y+.03,$t.z+A*.1,N*_*1.5-x.x*j+x.x*H,tt*1.55,N*g*1.5-x.z*j+x.z*H,.006+S()*S()*.022,.5+S()*.4,1,.95,0,-9.5,.4)}},R=nt.ice(c.s)>.6;if(!c.cart){if(c.ground&&c.sld>.5)T(c.x+.16*Nt.gs,c.s-.25,3,1.1,.055,.5),T(c.x-.16*Nt.gs,c.s-.25,3,1.1,.055,-.5);else if(c.ground){let E=Math.floor(f/Math.PI),L=Math.floor(c.ph/Math.PI);if(E!==L&&c.roll<=0){if(c.state==="run"||c.v>1){let P=c.four>.5,F=Wt(1.22,.78,Nt.age)*(.94+S()*.12);It.play(R?"i"+L%3:P?"g"+L%3:"s"+L%4,(R?.3:P?.4:.34)*Wt(.75,1.15,Nt.age),F)}let G=L%2?1:-1;if(c.four>.5){let P=L%2===0;if(!R&&!(c.state==="won"&&c.s>Jn-3.5))for(let F of[1,-1])li.stamp(c.x+F*(P?.13:.1)*Nt.gs,c.s+(P?-.1:.38)*Nt.gs+F*.1,.135*Nt.gs+.01,.2*Nt.gs+.01,Wt(.8,1.1,Nt.age)*(c.state==="won"?.45:1),c.state==="won"?.08:.28);T(c.x+.13,c.s-(P?.1:-.3)*Nt.gs,Math.round((6+c.v*.75)*(R?.35:1)),.75+c.v*.1,.07+.0038*c.v,.3),T(c.x-.13,c.s-(P?.1:-.3)*Nt.gs,Math.round((5+c.v*.65)*(R?.3:1)),.75+c.v*.1,.068+.0038*c.v,-.3)}else R||li.stamp(c.x+G*.115*Nt.gs,c.s+.06,.135*Nt.gs+.01,.21*Nt.gs+.01,Wt(.75,1.1,Nt.age),.3),T(c.x+G*.12,c.s,Math.round((8+c.v*1.1)*(R?.35:1)),.75+c.v*.12,.085+.005*c.v,G*.35)}(c.roll>0||Math.abs(o)>1.2||e&&c.v>1.5&&!1)&&(R||li.stamp(c.x,c.s,.34*Nt.gs,.55,.62,.1),T(c.x,c.s,c.roll>0?2:3,c.roll>0?1.3:1.2+Math.abs(o)*.12,c.roll>0?.085:.12,c.roll>0?0:-Math.sign(o)*.9))}}fm(n),window.LITE||$a.userData.up(n),LM(n),dm(n,Wr),AM(n),gn.userData.up(n),$n.userData.up(n,re.position),WM(n,v,Wr)}var TM={3:[34,.03,.034,.9,.25],4:[22,.075,.05,1.2,-.25],5:[18,.044,.03,1.5,.35],6:[17,.075,.06,.9,.1],7:[30,.05,.04,1,.2],8:[14,.048,.03,1.5,-.55]};function AM(n){let t=Nt.trail,e=TM[t];if(!e)return;let i=c.wait&&c.shop==="trail",s=i?7:c.state==="run"?c.v:0;if(s<3||c.sw)return;let r=$n.userData,a=r.R,l=c.tn=(c.tn||0)+n*e[0]*Math.min(1.3,s/9);for(let o=0;o<Math.floor(l);o++){let h=i?-2-a()*1.2:s*(.5+a()*.16);r.add(c.s-.34*Nt.gs-a()*(i?.2:s*n),c.x+(a()-.5)*.34*Nt.gs,c.y+(.18+a()*.62)*Nt.gs,h,(a()-.5)*.75,(a()-.35)*.8,e[1]+a()*e[2],e[3]*(.6+a()*.6),t,0,.7,e[4])}c.tn=l%1}var Ld=2.3,mu=6.2,Qh=n=>{let t=Y2.find(i=>i.id===n),e=window.PWR?window.PWR[n]|0:!Xe&&window.HUB?window.HUB.lv(n):0;return t.v[Math.max(0,Math.min(t.v.length-1,e))]},Dd=()=>{let n=c.fu||0;Ka=c.need=Math.round(Qh("wool")*(1+.5*n+.05*n*n))},rd="Pip",EM=n=>{if(n===rd)return;let t=new RegExp("\\b"+rd+"\\b","g"),e=(i,s)=>{if(!(s>6||!i||typeof i!="object"))for(let r of Object.keys(i)){let a=i[r];typeof a=="string"?t.test(a)&&r!=="kin"&&(t.lastIndex=0,i[r]=a.replace(t,n)):e(a,s+1)}};e(se,0),typeof bl=="object"&&e(bl,0),typeof cu=="object"&&e(cu,0),rd=n,Pt("tog")&&(Pt("tog").innerHTML=`<b>${se.tog[0]}</b><span>${se.tog[1]}</span>`)};function Wm(){h3(),Xe||!window.HUB||EM(Os("hero",window.HUB.look.hero).sn),Nd=Qh("mag"),mu=Qh("fly"),Ld=Qh("horn"),Dd(),Nt&&Nt.look&&!Xe&&window.HUB&&(Nt.look(window.HUB.look),qm(window.HUB.look))}var qm=n=>{let t=Os("wool",n.wool).g,e=t?"#"+t.map(i=>Math.round(255*Math.pow(Math.min(1,i*1.15+.03),1/2.2)).toString(16).padStart(2,"0")).join(""):"#ffb648";document.body.style.setProperty("--pw",e)},CM=10,to={r:1,t:1,a:1,b:1,g:1,f:1},au=3.75;function RM(){let n=c.v*.95;for(let t of Le.userData.L)if((to[t.t]||t.t==="w")&&t.t!=="f"&&!t.d){let e=t.s-c.s;if(e<-1.4||e>n)continue;if(t.t==="a"||Math.abs((t.x??t.l*we)-c.x)<(t.t==="w"?t.hw+.3:1.35))return!1}return!0}function PM(){let n=Le.userData.L;for(let i of[...n])if(to[i.t]&&!i.d){let s=i.s-c.s;s>-.8&&s<c.v*.62&&(i.t==="a"||Math.abs((i.x??i.l*we)-c.x)<1.5)&&vu(i,1)}if(!ia())return;let t=c.s+c.v*1.9,e=c.lane;for(;t<c.s+c.v*(mu-1.1)&&!nt.nofly(t+c.v*1.4);){let i=[-1,0,1].filter(r=>r!==e||Math.random()<.3),s=i[Math.floor(Math.random()*i.length)];for(let r of[-1,0,1])r!==s&&(r===e||Math.random()<.72)&&n.push({t:"f",s:t+(Math.random()-.5)*.8,l:r,x:r*we,y:au+.55,r:Math.random()*6.28,z:.8+Math.random()*.14});for(let r=0;r<4;r++)n.push({t:"c",g:r===2?2:1,s:t-1.6+r*1.1,x:s*we,y:au+.42,r:r*.42,air:1});e=s,t+=c.v*1.22}if(!Gi.has("f")&&!window.LITE){Gi.add("f");try{localStorage.setItem(ru,JSON.stringify([...Gi]))}catch{}ii(se.air)}}var vu=(n,t)=>{let e=Le.userData.L,i=e.indexOf(n);if(n.d=1,i>=0&&e.splice(i,1),window.LITE)return;let s=Math.random,r=n.x??n.l*we,a=n.t,l=a==="f"?n.y-1:0,o={g:22,a:24,t:14,f:14,b:12,r:11}[a]||10,h=a==="a"?2.5:a==="b"?1.3:a==="r"?.7:2.1,u=a==="a"?3.9:a==="g"?.7:.45;for(let _=0;_<o;_++){let g=(s()-.5)*2,v=a==="b"?2:a==="g"?s()<.45?0:1:a==="r"?s()<.8?1:2:0;$a.userData.add(n.s+(s()-.3)*.5,r+g*u,l+.15+s()*h,c.v*(t?.5:.75)+s()*11,g*(a==="a"?4:6)+(s()-.5)*4,2+s()*6.5,(a==="a"||a==="g"?.13:.09)+s()*s()*.26,v)}let f=gn.userData.add,d=nt.th(c.s),m=Math.sin(d),p=Math.cos(d);for(let _=0;_<(a==="a"?46:34);_++){Zt(n.s,r+(s()-.5)*2*u,l+.1+s()*h,$t);let g=c.v*.5+s()*10,v=(s()-.5)*9;f($t.x,$t.y,$t.z,m*g+p*v,1+s()*5,-p*g+m*v,_%3?.1+s()*.22:.02+s()*.03,.35+s()*.5,_%3?0:1,.75,_%3?2.6:0,_%3?-4:-9.5,1.4)}It.play(a==="b"?"ball":a==="r"||a==="g"?"rock":"ice",.75,.9+s()*.2),a==="g"&&It.play("ice",.7,.8),c.shake=Math.max(c.shake,a==="g"?.55:.3)};function fm(n){let t=window.LITE,e=c.hot>0;if(c.dbl=c.db2>c.s?2:1,c.hd>c.s&&c.state==="run"){c.hot=Math.max(c.hot||0,.5);for(let o of Le.userData.L)if(o.t==="w"){let h=o.s-o.hl-c.s;h<c.v*.12&&h>-o.hl*2&&(c.inv=Math.max(c.inv,.12),h>0&&c.ground&&!c.sw&&!c.cart&&(c.rollT=c.roll=0,c.vy=7.6,c.y=.01,c.ground=!1))}}else c.hd&&(c.hd=0,c.hot=0,c.inv=Math.max(c.inv,.8));c.hot=Math.max(0,(c.hot||0)-n),c.state!=="run"&&(c.hot=0);let i=Le.userData.L,s=c.hot>0;if(s)for(let o=i.length-1;o>=0;o--){let h=i[o];if(!to[h.t]||h.d)continue;let u=h.s-c.s,f=h.x??h.l*we;if(h.t==="f"==c.y>1.8&&u>-.7&&u<1.75&&(h.t==="a"||Math.abs(f-c.x)<1.25)){let d=(h.t==="g"?5:1)*(c.dbl||1);c.ess=(c.ess||0)+d,c.burnt=(c.burnt||0)+1,ci("smash"),c.bump=1.4,Wi(1,"+"+d),vu(h)}}else e&&(c.inv=Math.max(c.inv||0,.3)),c.heat=Math.min(1,(c.heat??1)+(c.state==="run"?n/CM:0));if(t)return;let r=$n.userData,a=r.R,l=ie.uFire.value;if(l.w=Ae(l.w,s?1:0,s?14:6,n),l.w>.01&&(l.x=c.x,l.y=c.s-1.2,l.z=c.s+3.2),s){let o=Nt.gs,h=c.y+.8*o,u=n*95+(c.fe||0),f=Math.floor(u);c.fe=u-f;for(let d=0;d<f;d++){let m=a()<.5?-1:1,p=a();r.add(c.s+.18*o-a()*c.v*n,c.x+m*(.3+p*.14)*o,h+(a()-.5)*.3*o,c.v*(.46+a()*.26),m*(.2+a()*.9),(a()-.3)*1,d%7?.022+a()*.034:.05+a()*.035,.2+a()*.24,d%7?2:0,d%7?0:.8,.5,.4)}}}function IM(n){let t=c.et-c.hug;if(t<.4||t>30)return;let e=$n.userData,i=e.R,s=c.wm=(c.wm||0)+n*(t<4?26:12);for(let r=0;r<Math.floor(s);r++){let a=i()*6.283,l=.5+i()*1.5;e.add(Jn+.5+Math.cos(a)*l,Math.sin(a)*l,.1+i()*1.3,0,Math.sin(a)*.1,.22+i()*.38,.01+i()*.016,1.4+i()*1.6,2,.1,.5,.2)}c.wm=s%1}function LM(n){if(window.LITE||c.state!=="run"||!nt.nofly(c.s)||nt.cave(c.s)>.02||nt.cave(c.s+14)>.02)return;let t=gn.userData.R,e=c.wn=(c.wn||0)+n*70;for(let i=0;i<Math.floor(e);i++){Zt(c.s+4+t()*30,-9+t()*8,1.6+t()*5.5,$t);let s=nt.th(c.s),r=15+t()*9,a=3+t()*4;gn.userData.add($t.x,$t.y,$t.z,Math.cos(s)*r+Math.sin(s)*a,(t()-.6)*1.6,Math.sin(s)*r-Math.cos(s)*a,.3+t()*.45,.55+t()*.5,0,.1+t()*.12,3.2,0,.15)}c.wn=e%1}var Nd=9;function dm(n,t){if(_e.go(),Tl.up(n),gs.up(n),_e.end(),c.cr&&c.t-c.ct0>.36){if(c.cr>=9&&c.state==="run"&&!(c.flyT>0))for(let r of[0,2,4,5])It.play("c1",.17,It.note(r),(r-2.5)*.12,0,r*.035);c.cr=0}if(c.mag=Math.max(0,(c.mag||0)-n),!window.LITE){ou&&ou.userData.up(n),Ml.userData.up(n,c,c.mag>.6&&c.state==="run",Le.userData.L,we,Nt.gs,Le.userData.hold,(a,l,o)=>$n.userData.add(a,l,o,c.v*.35,(Math.random()-.5)*.3,.05+Math.random()*.25,.008+Math.random()*.01,.5+Math.random()*.5,2,.1,.5,.2));let r=c.state==="crash"&&!c.sink;ja.userData.up(n,c.t,r?Nt.crown(gi,Un?.2:.06):gi,r?qt((c.et-.38)/.8):0,(Un?.3:.27)*Nt.gs+.06,re)}if(c.inv=Math.max(0,(c.inv||0)-n),c.hit=Math.max(0,(c.hit||0)-n),c.state!=="run")return;if(c.s-4>=ke-36){Jm(!0);return}let e=Le.userData.L,i=gn.userData.R,s=0;for(let r=e.length-1;r>=0;r--){let a=e[r],l=a.s-c.s;if(a.t==="c"&&!a.pl&&(c.mag>0&&l<15&&l>-2||c.flyT>0&&l<5.5&&l>-3)&&(a.pl=.01),a.pl){a.pl+=n,a.pw||(a.pw=Zt(a.s,a.x,a.y+nt.bump(a.s,a.x),new B));let o=1-Math.exp(-(3+a.pl*34)*n),h=.62*Nt.gs+.1;a.pw.x+=(t.x-a.pw.x)*o,a.pw.y+=(t.y+h-a.pw.y)*o,a.pw.z+=(t.z-.25-a.pw.z)*o,a.s+=(c.s+.2-a.s)*o}if(a.t==="m")l<.7&&l>-.9&&Math.abs(a.x-c.x)<.85&&c.y<1.6&&(e.splice(r,1),c.mag=Nd,ci("mag"),c.joy=1,c.bump=1,ii("Magnet"),It.play("mag",.7),Wi());else if(a.t==="c"){if(a.pl?a.pl>.5||a.pw.distanceTo(t)<.95:l<.55&&l>-.9&&Math.abs(a.x-c.x)<.72&&Math.abs(a.y-.55-c.y)<1.05){e.splice(r,1);let o=a.g===3?0:(a.g+1)*(c.dbl||1);a.g===3?c.dia=(c.dia||0)+(c.dbl||1):c.ess=(c.ess||0)+o;{let h=c.t-(c.ct0||-9)<.55?Math.min(9,(c.cs||0)+1):0;c.cr=c.t-(c.ct0||-9)<.55?(c.cr||0)+1:1,c.cs=h,c.ct0=c.t,a.g===3?It.play("gem",.6):a.g===2?It.play("c3",.6):a.g?It.play("c2",.42):It.play("c1",.36,It.note(h),0,.045)}c.flyT>0||(c.en=Math.min(Ka,(c.en||0)+(a.g===3?15:a.g+1))),c.joy=a.g>1?.8:Math.max(c.joy||0,.25),c.bump=a.g>1?1:Math.max(c.bump||0,.45),Zt(a.s,a.x,a.y+nt.bump(a.s,a.x),$t),a.pw&&($t.copy(t).y+=.62*Nt.gs),pl.push([$t.x,$t.y,$t.z,c.t,a.g]),Wi(a.g===3?2:1,a.g===3?"":o>1?"+"+o:"")}}else if(a.t==="g"&&!a.d&&!a.hs&&l<3.1&&!window.LITE&&(a.hs=1,It.play("rock",.34,.7,Math.max(-.7,Math.min(.7,(a.x-c.x)*.4))),Math.abs(a.x-c.x)<2.6)){c.shake=Math.max(c.shake,.22),Zt(a.s-.9,a.x,.1,$t);for(let o=0;o<16;o++){let h=o/16*6.283,u=1.2+i()*1.6;gn.userData.add($t.x+Math.cos(h)*.3,$t.y,$t.z+Math.sin(h)*.3,Math.cos(h)*u,.8+i()*1.6,Math.sin(h)*u,.16+i()*.12,.5+i()*.4,0,.55,2.2,-3,2.4)}}if(a.t==="f"){if(!a.d&&!a.fd&&c.fly>.5&&c.y>1.6&&Math.abs(l)<.95&&Math.abs(a.x-c.x)<1){pm(a);return}(!(c.flyT>.66)||a.fd)&&(a.fd=(a.fd||0)+n*2.4,a.fd>=1&&e.splice(r,1));continue}if(a.air&&!(c.flyT>0)&&c.y<1){e.splice(r,1);continue}if((to[a.t]||a.t==="w")&&!a.d&&c.inv<=0&&c.fly<.5){let o=0,h=.8+.06*Nt.age;if(a.t==="w"?o=c.y<.12&&Math.abs(l)<a.hl-.3&&Math.abs(c.x-a.x)<a.hw-.2:a.t==="b"?o=Math.abs(l)<.85&&Math.abs(a.x-c.x)<h+.05&&c.y<1.12:l<.45&&l>-.3&&(a.t==="r"?o=Math.abs(a.l*we-c.x)<h&&c.y<.6*a.z:a.t==="t"||a.t==="g"?o=Math.abs(a.x-c.x)<h&&c.y<(a.hh||2.1):a.t==="a"&&(o=c.y>.25?c.y<1.7:c.roll<=0)),!o&&a.t!=="w"&&!window.LITE){let u=Xm(a),f=l-c.v*n;if(f<u&&l>.2){let d=Math.max(0,(l-(a.t==="b"?.85:.45))/Math.max(4,c.v)),m=c.ground?c.y:Math.max(0,c.y+c.vy*d-(c.dive?30:(c.gl||21)/2)*d*d),p=c.x+(c.lane*we-c.x)*(1-Math.exp(-12*d)),_=Math.abs((a.t==="a"?p:a.x??a.l*we)-p);(a.t==="a"?c.y>.25?m<1.7&&!c.dive:c.roll<=0&&!c.dive:_<h&&m<(a.t==="r"?.6*a.z:a.t==="b"?1.12:a.hh||2.1))&&(s=Math.max(s,u-f))}}if(o){c.vb=0,pm(a);return}}}c.vb=s>0?s:c.vb>.01?Ae(c.vb,0,16,n):0}var ou=null;function DM(){let n={uK:{value:0},uP:{value:0},uC:{value:new B}},t=new Ls(1,40,28),e=new Ie(t,le({tr:!0,dw:!1,bl:hr,u:n,v:"uniform vec3 uC;uniform float uP;out vec3 vN,vW,vP;void main(){vP=position;vN=position;vec4 w=vec4(uC+position*vec3(.80,.86,.92)*1.08*(1.+uP*.75),1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",f:"uniform float uK,uP;in vec3 vN,vW,vP;void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);float f=1.-abs(dot(n,v));float a=pow(f,3.2)*.95+pow(f,1.2)*.05;vec2 q=vec2(atan(vP.z,vP.x)*2.2,vP.y*2.6);float w=texture(uNoise,q*.16+vec2(uTime*.05,-uTime*.09)).g;a*=.55+.9*w;float band=smoothstep(.10,.0,abs(fract(vP.y*.5-uTime*.22)-.5)*2.-.0)*.10;vec3 c=mix(vec3(.30,.85,1.55),vec3(1.5,1.1,.45),pow(f,5.))*(a+band*f)*uK;oC=vec4(c*(1.+uP*2.)*(1.-uP),1.);}"}));e.frustumCulled=!1,e.renderOrder=8,e.visible=!1;let i=0,s=0;return e.userData.up=r=>{if(c.shp){c.shp=0,s=.001;let l=$n.userData,o=l.R;for(let h=0;h<54;h++){let u=o()*6.283,f=o()*2-1,d=Math.sqrt(1-f*f);l.add(c.s+Math.cos(u)*d*.9,c.x+Math.sin(u)*d*.9,c.y+.7*Nt.gs+f*.8,c.v+Math.cos(u)*d*4,Math.sin(u)*d*4,f*4+1.5,.022+o()*.035,.4+o()*.5,2,.6,.8,-1.5)}}if(s>0?(s+=r*2.6,s>=1&&(s=0,i=0)):i=Ae(i,c.shd&&c.state!=="crash"?1:0,5,r),e.visible=i>.01,!e.visible)return;let a=Nt.root.elements;n.uC.value.set(a[12],a[13]+.6*Nt.gs*(c.roll>0?.72:1),a[14]),n.uK.value=i*.85,n.uP.value=s},e}var NM=se.WHY;function Xm(n){let t=n.z||1;return .52*Nt.gs+({r:.78*t,t:1*t,a:.46,g:.5,b:1.03*t,f:.9}[n.t]||.6)}var UM=n=>.32+({r:.76,t:.92,g:.72,b:1}[n.t]||.8)*(n.z||1),FM={a:"Duck under it: press the down arrow."};function pm(n){if(c.shd){c.shd=0,c.su=1,c.shp=1,c.inv=n.t==="w"?1.5:1.2,c.bump=1.8,c.shake=.6,c.joy=1,ii("The shield saved him"),It.play("gem",.8),It.play("ice",.6,1.25),n.t==="w"?(c.vy=8.4,c.y=Math.max(c.y,.02),c.ground=!1,c.jb=0,c.roll=c.rollT=0):n.d||vu(n);return}c.why=n.wy?n.wy:n.vn?"v":n.t+(n.t==="w"&&n.wt?"2":""),c.sw=null,c.hitO=n,c.v*=.06,c.vy=0,c.shake=1.1,c.dive=0,c.rollT=0,c.roll=0,c.sink=0,c.kv=0,c.turn=0,c.sg=c.lane>0?1:-1;let t="ouch0";if(n.t==="w")c.sink=(n.wt?.44:.5)*Nt.gs,c.s=Math.min(n.s+n.hl*.2,Math.max(n.s-n.hl+.75,c.s)),zM(n),It.play(n.wt?"splash":"fall",.9);else{if(n.t==="f")c.kv=3,c.flyT=0,c.fly=0;else{let e=Xm(n),i=n.s-c.s,s=n.t==="a"?c.x:n.x??n.l*we,r=UM(n);if(i<e*.62&&n.t!=="a"&&Math.abs(c.x-s)>.45){let a=Math.sign(c.x-s)||(s>0?-1:1);Math.abs(c.x-s)<r&&(c.x=s+a*r),c.lane=Math.max(-1.3,Math.min(1.3,(s+a*1.55)/we)),c.sg=a,c.kv=2.6}else c.s=Math.min(c.s,n.s-e),c.kv=6.4;c.vy=2.7,c.y=Math.max(c.y,.01),c.ground=!1,Fd(1,.1)}Zt(n.t==="f"?c.s+.6:Math.min(n.s-.2,c.s+.55),c.x,Math.max(.5,c.y+.55),$t),ja.userData.burst($t),It.play({r:"rock",t:"ice",a:"ice",b:"ball",g:"rock",f:"ice"}[n.t]||"rock",.9),n.t==="b"&&(n.m=n.s)}It.play(t,.45,1,0),It.play("lose",.62,1,0,.03,.42),Jm(!1,n)}function zM(n){let t=gn.userData.R,e=n.wt?.03:.05;Zt(n.s-n.hl*.4,c.x,0,$t);for(let i=0;i<46;i++){let s=t()*6.283,r=t();gn.userData.add($t.x+Math.cos(s)*.3,$t.y,$t.z+Math.sin(s)*.3,Math.cos(s)*r*2.2,2.6+t()*3.2,Math.sin(s)*r*2.2,.02+t()*e,.7+t()*.5,1,.9,0,-9.5,.3)}}var pl=[],ad=0,Ka=90,Ud=3e3,ia=()=>c.s-4>=Ud,wn=0;try{wn=+localStorage.getItem("md_"+se.id+"_save")||0}catch{}El.includes(wn)||(wn=0);var lu=0;function kM(){Al.length&&u3();let n=ia()?1:0;n&&!lu&&(c.heat=1,Nt.flash=1.6,c.bump=2.4,c.joy=1.6,ii(se.horns),It.play("grow",.7),It.play("v1",.5)),lu=n}var Md=null,cu=se.WT,OM={boss:'<path d="M12 20.500C5 15.500 2.500 12 2.500 8.500 2.500 5.500 4.700 3.500 7.300 3.500c2 0 3.700 1.200 4.700 3 1-1.800 2.700-3 4.700-3 2.600 0 4.800 2 4.800 5 0 3.500-2.500 7-9.500 12z"/>',sp:'<path d="M12 2l2.900 6.400 6.900.8-5.100 4.700 1.400 6.900L12 17.300l-6.100 3.500 1.400-6.900L2.200 9.200l6.900-.8z"/>',lake:'<path d="M3 9c3-3 6-3 9 0s6 3 9 0M3 15c3-3 6-3 9 0s6 3 9 0"/>',down:'<path d="M3 5l15 13M18 10v8h-8"/>',climb:'<path d="M2 19 9 7l4 6 3-4 6 10z"/>',helix:'<path d="M4 6c10-4 18 0 14 4S4 12 6 16s12 3 15 1"/>',peak:'<path d="M2 20 10 7l4 6 2-3 6 10zM10 7V2h6l-2 2 2 2h-6"/>',bridge:'<path d="M2 8h20M4 8c0 10 16 10 16 0M2 8v9M22 8v9"/>',cave:'<path d="M3 20v-8a9 9 0 0 1 18 0v8M8 20v-6a4 4 0 0 1 8 0v6"/>',slide:'<path d="M3 5c6 0 6 7 12 7h6M17 8l4 4-4 4M3 14c4 0 5 5 10 5"/>',left:'<path d="M19 20v-6a6 6 0 0 0-6-6H5M10 3 5 8l5 5"/>',right:'<path d="M5 20v-6a6 6 0 0 1 6-6h8M14 3l5 5-5 5"/>',nofly:'<circle cx="12" cy="12" r="9"/><path d="M5.600 5.600l12.800 12.800"/>',roof:'<path d="M4 21V9l8-6 8 6v12M9 21v-6h6v6"/>',cable:'<path d="M2 5l20 4M12 7v5M6 12h12v5a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z"/>',save:'<path d="M6 21V4h12l-3 4 3 4H6"/>',end:'<path d="M6 21V4h12l-3 4 3 4H6"/>'};function BM(){if(!Pt("warn"))return;let n=null;if(c.state==="run")for(let t of Zn){let e=t.s-c.s;if(!(e<=0)){e<=(t.k==="left"||t.k==="right"?62:102)&&(n=t);break}}if(n!==Md&&(Md=n,Pt("warn").classList.toggle("s",!!n),n)){let t=cu[n.k];Pt("wi").innerHTML=OM[n.k],Pt("ws").textContent=t[1],Pt("warn").className="h s k-"+n.k,It.play("warn",.36,n.k==="save"||n.k==="end"?1.335:1),Un&&n.k!=="save"&&(Un.userData.call(c),It.play("tuki",.42,.95+Math.random()*.12,0,.2,.12))}if(n){let t=Math.max(0,Math.round((n.s-c.s)/10)*10);Pt("wt").textContent=cu[n.k][0]+(t>5?` in ${t} m`:"")}for(let t of El)if(c.state==="run"&&c.s>=t+4&&wn<t&&!en.gold){wn=t;try{localStorage.setItem("md_"+se.id+"_save",t)}catch{}ii(`Saved at ${t.toLocaleString("en-US")} m`),It.play("save",.6)}}var mm=0;function ii(n){let t=Pt("toast");t&&(t.textContent=n,t.classList.add("s"),clearTimeout(mm),mm=setTimeout(()=>t.classList.remove("s"),1900))}var Pt=n=>document.getElementById(n),hs=[1e9,-1e9];function GM(){let n="",t="";for(let i=0;i<=150;i++){let s=nt.Y(4+i*ke/150);hs[0]=Math.min(hs[0],s),hs[1]=Math.max(hs[1],s)}let e=0;for(let i=0;i<=150;i++){let s=4+i*ke/150,r=(1-(nt.Y(s)-hs[0])/(hs[1]-hs[0]))*30,a=`${i*2} ${r.toFixed(1)}`;n+=(i?"L":"M")+a;let l=nt.lake(s)>.5;l&&(t+=(e?"L":"M")+a),e=l}for(let i of["mp0","mp1"])Pt(i).setAttribute("d",n);Pt("mlk").setAttribute("d",t)}var Gs=0,gr=0;try{Gs=+localStorage.getItem("md_"+se.id+"_best")||0,gr=+localStorage.getItem("md_"+se.id+"_tries")||0}catch{}function Wi(n,t){if(!Pt("bar"))return;bd();let e=Math.max(0,c.s-4),i=Math.min(1,e/ke);{let o=1-(nt.Y(c.s)-hs[0])/(hs[1]-hs[0]);Pt("pin").style.left=i*100+"%",Pt("pin").style.top=o*100+"%",Pt("cut").setAttribute("width",i*300)}Pt("lef").textContent=Math.max(0,Math.round(ke-e)).toLocaleString("en-US")+" m left";let s=Le.userData.lev(c.s)+1;if(s!==c.lv&&(c.lv=s,Pt("lvl").textContent="Level "+s,s>1)){let o=Pt("lvl");o.classList.remove("s"),o.offsetWidth,o.classList.add("s")}Pt("mag").classList.toggle("s",c.mag>0),Pt("mag").style.setProperty("--k",(c.mag||0)/Nd),Pt("ess").textContent=c.ess||0,Pt("dia").textContent=c.dia||0;let r=c.flyT>0?c.flyT/mu:(c.en||0)/Ka;Pt("ring").style.setProperty("--k",r);{let o=c.flyT>0||r>=1?"":String(Math.ceil(Ka-(c.en||0)));o!==c.rl&&(c.rl=o,Pt("rk").textContent=o)}Pt("ring").classList.toggle("full",!(c.flyT>0)&&r>=1),BM();{let o=!!nt.nofly(c.s)&&c.state==="run";o!==c.nz&&(c.nz=o,Pt("ring").classList.toggle("no",o),!o&&c.state==="run"&&ii("You can fly again"))}if(t){let o=Pt("plus");o.textContent=t,o.classList.remove("s"),o.offsetWidth,o.classList.add("s")}if(n){let o=Pt("n"+n);o.classList.remove("b"),o.offsetWidth,o.classList.add("b")}let a=ia();if(a!==c.two&&(c.two=a,document.body.classList.toggle("two",a)),a){let o=c.hot>0?Math.min(1,c.hot/Ld):c.heat??1;Pt("fire").style.setProperty("--k",o),Pt("fire").classList.toggle("full",!(c.hot>0)&&o>=1)}let l=!1;l!==c.tf&&(c.tf=l,Pt("tip").textContent=l?gu?"Tap the horns to charge. They smash what is in front.":"Press F to charge. The horns smash what is in front.":Ym),Pt("tip").classList.toggle("off",l?c.state!=="run":e>95)}var gu=matchMedia("(hover:none)").matches,Ym=gu?"Swipe to change lane, jump or duck. Coins fill the wool with light, then tap to fly.":"Arrow keys to change lane, jump or duck. Coins fill the wool with light, then press Space to fly.",Hi=n=>n.toLocaleString("en-US"),hu={},ci=(n,t=1)=>{hu[n]=(hu[n]||0)+t},Zm=()=>{let n=Math.max(0,Math.min(ke,c.s-4)-(c.sB||0));ci("dist",Math.round(n)),ci("coin",(c.ess||0)-(c.cB||0)),ci("dia",(c.dia||0)-(c.dB||0)),!c.cn&&n>=2500&&ci("far",n),c.lv>=25&&(c.sB||0)<2400&&ci("near"),c.sB=Math.max(0,c.s-4),c.cB=c.ess||0,c.dB=c.dia||0;let t=hu;return hu={},t};function Jm(n,t){t1(n?"won":"crash"),c.state=n?"won":"crash",c.et=0,c.mag=0,c.flyT=0;let e=Le.userData.L;for(let i=e.length-1;i>=0;i--){let s=e[i];s!==t&&(n?s.s<c.s+16:s.t!=="w"&&s.s<c.s+6.5&&s.s>c.s-6)&&e.splice(i,1)}if(n&&(c.hug=99,c.ck=0,c.lane=0,c.flyT=0,c.hot=0,c.rollT=0,c.gone=0,document.body.classList.add("film"),It.play("home",1.02),It.play("v0",.42,1,0,.03,2.7),It.play("v1",.42,.66,0,.03,3.35),It.play("v2",.36,.56,.1,.03,3.8),It.play("v0",.2,1.1,0,.02,7.6),!en.gold)){wn=0;try{localStorage.setItem("md_"+se.id+"_save",0)}catch{}}if(Pt("rt")){let i=n?ke:Math.min(ke,Math.max(0,Math.round(c.s-4))),s=i>Gs&&gr>0;c.cn||gr++,Gs=Math.max(Gs,i);let r=(c.ess||0)+10*(c.dia||0)-(c.paid||0),a=!Xe&&window.HUB?window.HUB.earn(r,se.id,n,{cn:c.cn||0,full:!c.f0,m:Math.max(0,c.s-4-(c.f0||0)),ce:c.ess||0,sh:c.su?1:0,did:Zm()}):"";Pt("rp")&&(Pt("rp").textContent=a||"",Pt("rp").hidden=!a),Pt("slow")&&(Pt("slow").hidden=!(window.PACE&&(p3()||window.CAP30)&&!n),Pt("slow").classList.toggle("c30",!!window.CAP30),window.PACE&&(window.PACE.slow=0));try{localStorage.setItem("md_"+se.id+"_best",Gs),localStorage.setItem("md_"+se.id+"_tries",gr)}catch{}let l=t&&NM[c.why],o=!matchMedia("(hover:none)").matches;if(Pt("rt").textContent=n?se.won:l?l[0]:Hi(i)+" m",Pt("rg").textContent=n?`${se.name} cleared on try ${gr}`:l?o&&FM[c.why]||l[2]:"",Pt("rb").textContent=n?"":`${Hi(i)} m. `+(s?"New best!":`Best ${Hi(Gs)} m.`)+` Try ${gr}.`,Pt("rc").textContent=c.ess||0,Pt("rd").textContent=c.dia||0,Pt("ht").textContent=l?l[1]:"",Pt("again").textContent=wn?`Run from ${Hi(wn)} m`:"Run again",Pt("again0")&&(Pt("again0").hidden=!wn),Pt("cont")){let h=c.cn||0,u=J2(h,i),f=window.HUB,d=!n&&f&&h<Z2&&i>=60,m=d?u-f.coins:0;c.cc=u,Pt("cont").hidden=!d,Pt("cont").classList.toggle("no",m>0),Pt("cont").setAttribute("aria-disabled",m>0),Pt("cn").textContent=Hi(u),Pt("cl").textContent=m>0?`${Hi(m)} coins short`:h?"Last chance: keep running":"Keep running"}Pt("rs")&&(Pt("rs").hidden=!n,n&&window.HUB&&!Xe&&(Pt("rs").innerHTML=window.HUB.stars(se.id)))}n||setTimeout(()=>{c.state==="crash"&&document.body.classList.add("over")},1700)}function Fd(n,t=.45){c.state==="run"&&n>2&&(c.lv_=Math.max(c.lv_||0,17*Math.min(1,.35+n/13)));let e=gn.userData.R;li.stamp(c.x,c.s,.38,.38,1,t),Zt(c.s,c.x,.05,$t);let i=c.v*.55,s=nt.th(c.s);for(let r=0;r<30;r++){let a=r/30*6.283,l=1.3+e()*1.8;gn.userData.add($t.x+Math.cos(a)*.2,$t.y,$t.z+Math.sin(a)*.2,Math.cos(a)*l+Math.sin(s)*i,.7+e()*1.7,Math.sin(a)*l-Math.cos(s)*i,.13+e()*.12,.5+e()*.5,0,.6,2.4,-3,2.6)}c.shake=.16}var VM=-1;function HM(n){let t=c.et,e=qt((1.25-re.aspect)/.75),i=t-c.hug,s,r;if(t>=dl+.12){let l=i>0?Fe(qt(i/8)):0,o=i>0?i*.022:0,h=c.gone?Fe(qt((t-c.gone)/1.8)):0,u=Math.min(c.s+1.9,Jn-.25+o*2),f=4.3-l*1+e*1.7+h*2.1;Zt(u,VM*f,.8+l*.12+e*.25,Nn);let d=qt((c.s-(Jn-3))/2.6);Zt(Wt(c.s+.35,Jn+.62+e*.22,Fe(d)),0,Wt(.56,.82+e*.1,Fe(d))-h*(.74+e*.55),En),s=Wt(38,35,l)+e*13,r=c.ck?1-Math.exp(-7*n):1,c.ck=1,c.dw=Wt(.55,1,l),c.fz=1}else{let l=Fe(qt((t-1.4)/2.3));Zt(c.s-Wt(3.4,2.9,l)-e*1.1,Wt(.35,.78,l)*(1-.45*e),Wt(1.25,.98,l),Nn),Zt(Jn+1,Wt(.1,.18,l),Wt(1,.86,l),En),s=Wt(48,27,l)+e*12,r=1-Math.exp(-(t<.8?2+t*3:5)*n),c.dw=0,c.fz=0}c.cp||(c.cp=Nn.clone(),c.ct=En.clone()),c.cp.lerp(Nn,r),c.ct.lerp(En,r);{let[l,o]=nt.near(c.cp.x,c.cp.z,c.s-3),h=nt.Y(l)+yi(l,o)+.3;c.cp.y<h&&(c.cp.y=h)}c.shake*=Math.exp(-7*n),re.position.copy(c.cp),re.position.y+=Math.sin(c.t*.7)*.012,re.up.set(0,1,0),re.fov=r===1?s:Ae(re.fov,s,3.4,n),re.lookAt(c.ct),window.CAMO&&window.CAMO(re,c),re.updateProjectionMatrix(),re.updateMatrixWorld(),ie.uCam.value.copy(re.position),re.getWorldDirection(ie.uFwd),c.by=void 0,c.cx=void 0,c.rt=0,Bi=Math.PI*3}var vm={hero:[-.62,3,1,.62],boot:[.62,2.1,.55,.34],pow:[.42,2.9,.85,.62],mag:[.42,2.9,.85,.62],luck:[.42,2.9,.85,.62],horn:[.55,2.4,1,.8],gold:[.62,2.6,.9,.62],fly:[2.55,3.7,1.45,.78],wing:[2.55,3.7,1.45,.78],scarf:[2.05,2.5,1.3,.74],wool:[-.62,2.5,.95,.6],trail:[1.85,3.6,1.05,.55]};function WM(n,t,e){if(c.state==="won"){HM(n);return}let i,s,r,a,l,o=re.aspect,h=qt((1.25-o)/.75);if(c.state==="intro"){let u=qt((c.it-1)/4.4),f=u*u*u*(u*(u*6-15)+10);i=Wt(.38,Math.PI*3,f);let d=1-Math.sin(Math.PI*qt(u*1.02))*0;if(s=Wt(2.45,3.3,Fe(qt((u-.25)/.75)))+.25*Math.sin(u*Math.PI),r=Wt(.78,1.66,Fe(qt((u-.45)/.55)))-.12*Math.sin(u*Math.PI),a=Wt(.6,.98,Fe(qt((u-.4)/.6))),l=Wt(34,52,Fe(qt((u-.35)/.65))),c.it>5.6&&(c.state="run",c.rt=0,document.body.classList.add("play")),c.wait){let m=vm[c.shop]||vm.pow;c.shk=Ae(c.shk||0,c.shop?1:0,5,n),c.shop&&(c.sha=Ae(c.sha??i,m[0],4,n),c.sdd=Ae(c.sdd??s,m[1],4,n),c.shh=Ae(c.shh??r,m[2],4,n),c.shl=Ae(c.shl??a,m[3],4,n));let p=Fe(c.shk);p>.001&&(i=Wt(i,c.sha+.2*Math.sin(c.t*.55),p),s=Wt(s,c.sdd*(o<1.15?1.22:1),p),r=Wt(r,c.shh,p),a=Wt(a,c.shl,p))}else c.shk=0;Bi=i}else if(c.state==="won"||c.state==="crash"){let u=c.state==="crash",f=u&&c.sg||1,d=Math.PI*(u?3:4)+(u?f*(c.sink?Wt(1.62,.72,h):Wt(c.why==="a"?1.32:1.98,1.05,h)):.34);Bi=Ae(Bi,c.et<(u?.3:.5)?Math.PI*3:d,u?4.2:2.6,n),i=Bi;let m=qt((Bi-Math.PI*3)/(d-Math.PI*3));s=Wt(3.8,u?(c.sink?4.7:3.75)+h*.9:2.55,m)+.4*Math.sin(m*Math.PI),r=Wt(1.8,u?(c.sink?1.35:1.12)+h*.75:.8,m),a=Wt(.5,u?-.3:.52,m),l=Wt(54,u?44:38,m)}else i=Bi=Math.PI*3,s=3.45+c.v*.035+c.fly*1,r=1.78+c.fly*.8,a=.5+c.fly*.45,l=52+qt((c.v-10)/9)*7+(c.fk1=Ae(c.fk1||0,c.hot>0?1:0,c.hot>0?7:3,n))*7;if(c.state==="run"){let u=0;for(let f of Le.userData.L)if(f.t==="a"){let d=f.s-c.s;u=Math.max(u,qt((6.5-d)/3.5)*qt((d+s+1.6)/1.2))}c.dk=Ae(c.dk||0,Fe(u)*(c.fly>.3?0:1),13,n),r=Wt(r,.86,c.dk),a=Wt(a,.66,c.dk),s=Wt(s,2.9,c.dk)}{let u=c.state!=="run",f=c.state==="crash",d=c.state==="won"?qt((Bi-Math.PI*3)/2.6):0;s*=f?Wt(.95,1.55,Nt.age):u?Wt(Wt(.8,1.56,Nt.age),2.35,d*Nt.age):.97,r*=f?Wt(1,1.35,Nt.age):u?Wt(Wt(.76,1.36,Nt.age),1.9,d*Nt.age):1.02,f&&(a+=.34*Nt.age),a*=f?1:u?Wt(Wt(.76,1.36,Nt.age),2.05,d*Nt.age):1}{let u=Fe(c.state==="run"&&c.four||0)*(1-c.fly);s*=1-.13*u,r*=1-.1*u,a*=1-.1*u}{let u=c.state==="run"?h*Nt.age:0;s*=1+h*.3+u*.1,r*=1+h*.18+u*.3,a*=1+u*.1}l+=h*9;{let u=c.sw,f=u?qt((c.s-u.s0)/(u.s1-u.s0)):1;c.swc=c.state==="run"?Ae(c.swc||0,u&&f<.64?1:0,u&&f<.64?8:6.5,n):0}if(c.cx=c.cx===void 0?c.x:Ae(c.cx,c.x,13,n),c.state==="run"){let u=c.cx*Wt(.72,.94,h),f=nt.bump(c.s,c.x)+c.y*.72;c.by=c.by===void 0?f:Ae(c.by,f,14,n);let d=Fe(c.swc||0),m=1.44*d,p=Wt(s,3.35*(1+.34*h),d);Zt(c.s-p*Math.cos(m),u+p*Math.sin(m),c.by+Wt(r,1.32,d),Nn),Nn.y=Wt(Nn.y,nt.Y(c.s)+c.by+r-nt.dY(c.s+2)*s*.92,.5*(1-d)),Zt(c.s+3.4*1-(2.75+.42*h)*d,u+(1-d)*Math.max(-.9,Math.min(.9,nt.k(c.s+6)*26)),c.by+Wt(a,1.12,d),En),gs.k>.01&&(Zt(c.s+15,u*.75,3.1,gi),En.lerp(gi,.4*gs.k)),c.cp=c.cp||new B,c.ct=c.ct||new B;let _=Fe(qt((c.rt=(c.rt||0)+n)/.7));_<1?(c.cp.lerp(Nn,Math.max(_,1-Math.exp(-16*n))),c.ct.lerp(En,Math.max(_,1-Math.exp(-16*n)))):(c.cp.copy(Nn),c.ct.copy(En))}else{c.rt=0,Zt(c.s,c.x*Wt(.55,.92,h),nt.bump(c.s,c.x),$t);let u=c.state==="crash",f=u?e.x:Wt(e.x,$t.x,.6),d=u?e.z:Wt(e.z,$t.z,.6),m=$t.y+Math.max(0,c.y)*.72,p=nt.dY(c.s),_=-Math.cos(i);if(Nn.set(f+Math.sin(t+i)*s,m+r-p*s*_*.92,d+Math.cos(t+i)*s),c.tl){let y=1.62-.16*qt((c.tl-na)/8)+h*.5,b=-.12;Nn.x=f+Math.sin(t+i)*s*y-Math.cos(t+i)*b*.4,Nn.z=d+Math.cos(t+i)*s*y+Math.sin(t+i)*b*.4,Nn.y=m+r*1.12}let g=c.state==="intro"||u&&!c.sink?0:qt(Math.cos(i-Math.PI)*.5+.5)*3.2;if(En.set(f+Math.sin(nt.th(c.s))*g,m+a+p*g*1.05,d-Math.cos(nt.th(c.s))*g),u&&c.hitO&&!c.sink){let y=c.hitO;Zt(y.s,y.x??y.l*we,.55,gi),y.t==="a"&&Zt(y.s,c.x,.9,gi),gi.y=En.y,En.lerp(gi,(c.sink?.46:Wt(.5,.52,h))*Fe(qt((c.et-.2)/.6)))}if(c.tl,c.tl&&(En.y-=.09,l+=3),c.wait){let y=Fe(c.shk||0),b=Math.tan(l*Math.PI/360)*s;En.y-=Wt(h*.3,(o<1.15?.5:0)*b,y);let w=Wt((1-h)*.34,(o<1.15?0:-.36)*b*o,y);En.x-=Math.cos(t+i)*w,En.z+=Math.sin(t+i)*w}let v=Xe&&!c.sm&&!u?1:1-Math.exp(-(c.state==="intro"?18:u?10:9)*n);c.cp||(c.cp=Nn.clone(),c.ct=En.clone()),c.cp.lerp(Nn,v),c.ct.lerp(En,Math.min(1,v*1.4)),c.by=void 0,c.cx=void 0}{let[u,f]=nt.near(c.cp.x,c.cp.z,c.s-(c.state==="run"?4:0)),d=nt.cave(u),m=nt.Y(u)+(d>.4?0:yi(u,f))+.32;if(d>.4&&Math.abs(f)>5.6){let p=5.6/Math.abs(f);Zt(u,f*p,0,gi),c.cp.x=gi.x,c.cp.z=gi.z}c.cp.y<m&&(c.cp.y=m)}c.shake*=Math.exp(-7*n),re.position.copy(c.cp),re.position.y+=Math.sin(c.t*47)*c.shake*.12;{let u=c.lean*.05+(c.crv||0)*.13,f=nt.th(c.s);re.up.set(Math.sin(u)*Math.cos(f),1,Math.sin(u)*Math.sin(f))}re.fov=l,re.lookAt(c.ct),window.CAMO&&window.CAMO(re,c,e,t),re.updateProjectionMatrix(),re.updateMatrixWorld(),ie.uCam.value.copy(re.position),re.getWorldDirection(ie.uFwd)}var gm=0,Qo=new B,qr=new B;function Ba(){{Zt(c.s-2,0,0,Qo),Zt(c.s+2,0,0,qr),qr.sub(Qo);let n=Math.hypot(qr.x,qr.z)||1,t=qr.y/n,e=-qr.x/n*t,i=-qr.z/n*t,s=Math.hypot(e,1,i);ie.uGpl.value.set(e/s,1/s,i/s,-(e*Qo.x+Qo.y+i*Qo.z)/s)}if(Nt.coatN(c.state==="run"?vs>ys[$e].q?Math.min(13,ys[$e].fur):ys[$e].fur:$s||vs>1?13:22),vr.userData.up(re.position),Le.userData.up(c.s,c.t,c.x),ms.userData.up(Le.userData.lane,re),Qr.userData.up(c.s),jh.userData.up(),nd){nd.userData.rain.visible=ie.uRain.value>.01;let n=null;c.sw&&(n={o:c.sw.o,p:Nt.grip(gi)}),nd.userData.vines(Le.userData.L,c.s,c.t,n)}Jr.userData.up(c.s),_d.userData.up(c.s),Zs&&Zs.userData.up(c,Nt.root),ie.uCloudY.value=nt.deck(c.s)-26,Qr.userData.holes(Le.userData.holes)}var yr=new B,LS=Ws[0].a,DS=(Je.find(n=>n.k==="bridge")||{b:-1e9}).b;function qM(){let n=c.fly,t=c.state==="run",e=c.sld||0,i=nt.cave(c.s),s=nt.nofly(c.s)&&i<.1;It.loop("wind",Math.max(0,t?.1+.08*qt((c.v-7)/10)+.08*n+(s?.1:0)-.2*i:.09),.95+.08*qt(c.v/17),900+700*qt(c.v/17)+400*n),It.loop("cave",.34*i,1,9e3,.4);{let h=c.state,u=h==="crash",f=h==="won",d=qt((c.v-2.5)/5),m=c.s-4,p=qt(n*1.3),_=qt((m-(ke-420))/200),g=nt.seg(c.s).k==="peak"?.45:0,v=.85,y=t||h==="intro"?d*(1-.72*i):0,b=t?Math.max(p,c.hot>0?1:0,ia()?.42:0,_*.95,g,s?.4:0)*(1-.9*i):0,w=16e3-12600*i;u&&(v=c.et<2?.22:.8,y=b=0,w=c.et<2?900:5200),f&&(c.et<Vm+25.5?(v=y=b=0,c.sg=1):(c.sg&&(c.sg=0,It.again()),v=.85,y=0,b=0)),It.music(v,y*.9,b*.92,w,t?i:0,u||f?.16:b>.6?.25:.55)}let r=99,a=0;if(t){for(let h of Le.userData.L)if(h.t==="b"){let u=h.s-c.s;u>-4&&u<r&&(r=u,a=h.x-c.x)}}if(It.loop("fire",c.hot>0?.2:0,1.1,12e3,.1),It.loop("rolling",c.cart&&t?.16:r<34?.42*Math.pow(1-Math.max(0,r)/34,1.6):0,.9),n>.6&&c.flyT>.4){let h=Math.floor(c.t*9/6.283);h!==c.fk&&(c.fk=h,It.play("flap",.34*Wt(.7,1.1,Nt.age),1.1))}let l=Pt("hit");if(!l)return;let o=c.hitO;if(c.state==="crash"&&o&&!document.body.classList.contains("ho")){let h=c.et>.35,u=o.t==="f"?o.y+1:o.t==="g"?2.3:o.t==="t"?2.1:o.t==="a"||o.t==="b"?1.5:o.t==="w"?.15:.85*o.z;Zt(o.t==="w"?o.s+o.hl*.5:o.s,o.t==="a"?c.x:o.t==="w"?o.x*.5+c.x*.5:o.x??o.l*we,u,yr).project(re);let f=qt(yr.x*.5+.5),d=qt(.5-yr.y*.5);l.style.transform=`translate(${(Math.min(.86,Math.max(.14,f))*innerWidth).toFixed(1)}px,${(Math.min(.62,Math.max(.16,d))*innerHeight).toFixed(1)}px)`,l.classList.toggle("s",h&&yr.z<1)}else l.classList.remove("s")}function od(){s1.up(),qM(),wM(),Qr.userData.lane(c.lx=Ae(c.lx||0,c.lane*1.75,16,1/60)),(c.t-ad>.12||c.t<ad)&&(ad=c.t,Wi(),e1()),li.flush(c.s),Zt(c.s+6,0,0,$t),wl(0,$t),(gm%[2,2,3,4][vs]===0||Xe)&&(Zt(c.s+62,0,0,$t),wl(1,$t)),gm++,kd.work(),ni&&XM(),be.setRenderTarget(vn.rt),be.clear(),be.render(Ve,re),ni&&(Ha[8]=tn.p8,Ha[9]=tn.p9);let n=c.state==="intro"?1-Fe(qt((c.it-3.2)/1.6)):c.state==="won"&&c.dw||0;vn.u.dof.value=n,vn.u.dt.value=[26,18,13,9][vs],vn.u.zf.value=c.cp?Math.max(.8,c.cp.distanceTo(c.ct)-.12):2;{let[t]=[c.s-3],e=nt.cave(t);c.ex=Ae(c.ex??1,1+.85*e,2.6,1/60),vn.u.ex.value=c.ex}vn.draw(c.t,tn,re),be.setRenderTarget(null)}var ni=!Xe||!!window.__TAA,Ha=re.projectionMatrix.elements,tn={jx:0,jy:0,p8:0,p9:0,k:0,cut:1,A:new Jt,B:new Jt},ld=new Jt,xm=new Jt,cd=new Jt,hd=new Jt,_m=new B,ym=new B,ud=new B,Mm=(n,t)=>{let e=1,i=0;for(;n>0;)e/=t,i+=e*(n%t),n=Math.floor(n/t);return i};function XM(){let[n,t]=vn.wh;hd.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),cd.copy(hd).invert(),re.getWorldDirection(ud),tn.cut=tn.k===0||_m.distanceTo(re.position)>3.2||ud.dot(ym)<.9?1:0,tn.A.multiplyMatrices(ld,cd),tn.B.copy(Nt.root).invert().multiply(cd).premultiply(xm).premultiply(ld),ld.copy(hd),xm.copy(Nt.root),_m.copy(re.position),ym.copy(ud),tn.k=tn.k%16+1,tn.jx=Mm(tn.k,2)-.5,tn.jy=Mm(tn.k,3)-.5,tn.p8=Ha[8],tn.p9=Ha[9],Ha[8]-=2*tn.jx/n,Ha[9]-=2*tn.jy/t}var ys=[{d:1.5,s:1,lo:.75,q:3,an:2,fur:9,sh:.3,px:11e5},{d:1.75,s:1.3,lo:.95,q:2,an:4,fur:10,sh:.36,px:17e5},{d:2,s:1.6,lo:1.2,q:1,an:8,fur:13,sh:.44,px:26e5},{d:2.5,s:9,lo:1.6,q:0,an:8,fur:18,sh:.52,px:36e5}],$e=Xe?window.GFX??3:Math.max(0,Math.min(3,+(window.GFX??3))),uu=null,Xn=1,vs=0,YM=4,ds=1,ta=2,qa=2,wr=()=>ni?Math.min(1,ys[$e].s/ds):1,ml=()=>ni?Math.min(wr(),ys[$e].lo/ds):1,ea=n=>{let t=ys[$e];if(Xn=Math.min(1,Math.max(.25,n)),ni){let e=Xn*ds,i=Math.max(0,vs-t.q);i<1&&e<1.12&&Xn<.9?i=1:i>0&&(e>1.28||Xn>.95)&&(i=0),vs=Math.min(3,t.q+i)}else vs=0;ie.uTaps.value=ni?[7,6,5,4][vs]:9,ie.uLb.value=ni?Math.max(-1,Math.log2(Xn)-($e>2?.45:.25)):0,vn.shp=t.sh,vn.scale(Xn)};function zd(n){if(n=Math.max(0,Math.min(3,n|0)),n===$e)return;let t=ys[$e].an;$e=n,du=null,uu&&ys[n].an!==t&&$m(),fu(),Js=40}function $m(){let n=Math.min(be.capabilities.getMaxAnisotropy(),ys[$e].an);for(let t in uu){let e=uu[t];e&&e.isTexture&&e.generateMipmaps&&e.image&&e.anisotropy!==n&&(e.anisotropy=n,e.needsUpdate=!0)}}function ZM(){let n=[];Ve.traverse(t=>{n.push([t,t.visible,t.frustumCulled,t.isInstancedMesh?t.count:0,t.geometry&&t.geometry.isInstancedBufferGeometry?t.geometry.instanceCount:0]),t.visible=!0,t.geometry&&(t.frustumCulled=!1,t.isInstancedMesh&&!t.count&&(t.count=1),t.geometry.isInstancedBufferGeometry&&!(t.geometry.instanceCount>0)&&(t.geometry.instanceCount=1))});try{li.stamp(0,c.s-60,.1,.1,.01,0),li.flush(c.s),be.compile(Ve,re),Zt(c.s,0,0,$t),wl(0,$t),wl(1,$t),be.setRenderTarget(vn.rt),be.clear(),be.render(Ve,re),vn.draw(0,tn,re),be.setRenderTarget(null)}catch(t){console.warn(t)}for(let[t,e,i,s,r]of n)t.visible=e,t.frustumCulled=i,t.isInstancedMesh&&(t.count=s),t.geometry&&t.geometry.isInstancedBufferGeometry&&(t.geometry.instanceCount=r)}function fu(){let n=innerWidth,t=innerHeight,e=ys[$e];ds=Math.min(devicePixelRatio||1,ni?e.d:1.5),ni&&(ds=Math.max(Math.min(ds,.8),Math.min(ds,Math.sqrt(e.px*($s?.8:1)/(n*t))))),be.setPixelRatio(1),ta=Math.max(2,Math.round(n*ds)),qa=Math.max(2,Math.round(t*ds)),be.setSize(ta,qa,!1),re.aspect=n/t,re.updateProjectionMatrix();{let i=ni&&$e>2&&Mi>=1&&!$s;vn.size(ta,qa,ni?i?4:0:Xe&&!window.__MS?0:YM,ta,ni?1:0,ni&&($e>2||window.__AO)?1:0),ms&&ms.userData.ms&&(ms.userData.ms.value=i||!ni?1:0),ie.uMS.value=i?1:0}tn.k=0,ea(wr()*Qm())}var jm="md_pc2",Km=()=>{try{return JSON.parse(localStorage.getItem(jm)||"{}")}catch{return{}}},du=null,Mi=1,Qm=()=>{if(!ni||Xe)return 1;if(du!==null)return du;if(Mi>=1)return 1;let n=+Km()[$e]||1;return Math.max(ml()/wr(),Math.min(1,n,Mi/wr()))},JM=()=>{if(!Xe)try{let n=Km();n[$e]=+(Xn/wr()).toFixed(3),localStorage.setItem(jm,JSON.stringify(n))}catch{}},kd={n:0,run:0,late:0,t:0,count:0,see(n,t,e){Mi>=1&&vl&&(this.late=n>t*1.45?this.late+1:Math.max(0,this.late-2),this.late>=7&&e-this.t>900&&(this.late=0,this.run=26,this.t=e,this.count++))},work(){if(this.run<1)return;this.run--;let n=Xn;vn.scale(n*.72),be.setRenderTarget(vn.rt),be.clear(),be.render(Ve,re),vn.scale(n)}},ei={w:[],big:[],cpu:[]};function t1(n){if(Xe||!window.TEL)return;let t=ei.cpu.slice().sort((i,s)=>i-s),e="r"+(ei.n=(ei.n||0)+1);ei.w.length<2||(window.TEL.put({[e]:{why:n,kicks:kd.count,hz0:ei.hz,world:se.id,at:Math.round(c.s-4),gq:$e,out:ta+"x"+qa,css:innerWidth+"x"+innerHeight,dpr:devicePixelRatio,pace:window.PACE?window.PACE.info:0,cpu:t.length?[t[t.length>>1],t[Math.floor(t.length*.95)],t[t.length-1]].map(i=>+i.toFixed(1)):0,w:ei.w.slice(-90),big:ei.big.slice(-40)}}),ei.w=[],ei.big=[],ei.cpu=[])}function wm(n=60){let t=be.getContext(),e=t.getExtension("EXT_disjoint_timer_query_webgl2"),i=[],s=[],r=null,a=[],l=[],o=Math.max(1,Math.floor(n/55)),h=1,u=0,f=0,d=0,m=0,p=0,_=0,g=0,v=performance.now()+900,y=0,b=0,w=1,S=0,M=0,x=0,T=null,R=0,E=0,L=0,G=Z=>(Z=Z.slice().sort((dt,ut)=>dt-ut),Z[Math.floor((Z.length-1)*.6)]),P=1e3/n*o,F=[],z=(Z,dt)=>{du=Z/wr(),ea(Z),a=[],E=0,v=dt+(e?260:420)},V=0,A=null,U=0,N=0,H=0,tt=0,j=0,ot=0;function Y(Z){if(a.length<4||Z<N)return;let ut=a.slice(-5).sort((Ut,Dt)=>Ut-Dt)[2],Mt=ml(),Ct=Xn;if(ut>P*1.58&&Ct>Mt*1.01){let Ut=Math.max(Mt,Ct*Math.max(.8,Math.min(.94,Math.sqrt(P*1.34/ut))));return U||(U=Z-tt<6e3?Ct*.96:Ct),j++,z(Ut,Z),ot=Z,N=Z+230,H=Z+900,1}if(U&&Z>H){if(Ct>=U*.995){U=0,tt=Z;return}let Ut=Math.min(U,Ct*1.06);ut*Ut*Ut/(Ct*Ct)<P*1.44||Z-ot>3500&&ut<P*1.55?(z(Ut,Z),N=Z+120,H=Z+330):H=Z+300}}function _t(Z,dt,ut,Mt){let Ct=wr(),Ut=ml(),Dt=Xn;if(V+=(Z-V)*.25,Mt>S&&(w=1),ut&&A&&A.k/Dt>1.25)if(ut>A.g*.88){L=1,a=[],ut=0;let ft=A.k;if(A=null,Z<.05&&V<.03){z(ft,Mt);return}}else A=null;let te=Z>.2||V>.09;if(!(Mi>=1&&vl&&$e>1))if(te&&h<2){if(y=0,M&&Mt-M<3500&&x&&(w=x/Ct,S=Mt+9e4,M=0),Dt>Ut*1.001&&Mt>R){if(ut)A||(A={k:Dt,g:ut});else if(T||(T={k:Dt,av:dt,n:0}),T.n++,T.n>3&&T.k/Dt>1.3&&dt>T.av*.9){z(T.k,Mt),R=Mt+4e4,T=null,V=0;return}z(Math.max(Ut,Dt*(ut?Math.max(.74,Math.min(.95,Math.sqrt(P*.64/ut))):Math.max(.76,Math.min(.92,Math.sqrt(P/dt))))),Mt),V=0,b=Mt+(ut?2500:9e3);return}}else Z<.05&&(y++,y>6&&(T=null),(ut?ut<P*.52&&Mt>b:Mt>b&&V<.02&&y>(c.state==="run"?34:8))&&Dt<Math.min(1,w)*Ct*.995&&h<2&&(x=Dt,M=Mt,z(Math.min(Ct*w,Dt*(ut?Math.min(1.12,Math.sqrt(P*.62/ut)):1.07)),Mt),b=Mt+(ut?700:2500),y=0))}return{slow:0,reset(){h=1,m=0,l=[],a=[],y=0,w=1,T=null,R=0,this.slow=0,v=performance.now()+1500,b=0},get info(){return{hz:Math.round(n),skip:o,half:h,rs:+Xn.toFixed(2),ql:vs,gq:$e,gpu:a.length?+G(a).toFixed(1):null,timer:!!e&&!L,late:+p.toFixed(2),fps:Math.round(_),cap:+w.toFixed(2),pre:j}},due(Z){return o*h===1?(u=Z,!0):(u?Math.round((Z-u)*n/1e3):99)<o*h?!1:(u=Z,!0)},dt(Z){if(Z>.2)return f=0,d=0,1/60;if(f||(f=Z),Z>f*1.7)return d=0,Math.min(Z,.04);f+=(Z-f)*(Math.abs(Z-f)>f*.6?.3:.1),d+=Z-f;let dt=Math.max(-.0025,Math.min(.0025,d*.12));return d-=dt,d=Math.max(-.05,Math.min(.05,d)),Math.max(.002,Math.min(.05,f+dt))},begin(){!e||s.length>4||(r=i.pop()||t.createQuery(),t.beginQuery(e.TIME_ELAPSED_EXT,r))},end(){r&&(t.endQuery(e.TIME_ELAPSED_EXT),s.push(r),r=null)},tick(Z,dt){for(;s.length&&t.getQueryParameter(s[0],t.QUERY_RESULT_AVAILABLE);){let ft=s.shift();if(!t.getParameter(e.GPU_DISJOINT_EXT)){let St=t.getQueryParameter(ft,t.QUERY_RESULT)/1e6;St>.2&&St<400&&++E>4&&a.push(St)}i.push(ft),a.length>24&&a.shift()}if(!L&&o*h===1&&Z<.25&&c.state==="run"&&Y(dt),Z>=.25){F.length=0;return}kd.see(Z*1e3,P*h,dt),Z>.045&&c.state==="run"&&ei.big.push([Math.round(c.s-4),Math.round(Z*1e3)]),F.push(Z*1e3);let ut=P*h,Mt=F.length;if(Mt>=20){if(o===1){let bt=F.slice().sort((zt,Et)=>zt-Et)[6];(bt<P*.72||Mi>=1&&vl&&bt>P*1.5&&bt>28&&bt<38&&F.every(zt=>zt>27))&&(n=1e3/bt,P=bt,window.CAP30=n<36?1:0)}let ft=F.filter(bt=>bt>ut*1.45).length/Mt,St=F.reduce((bt,zt)=>bt+zt,0)/Mt;F.length=0,c.state==="run"&&ei.w.push([Math.round(c.s-4),+St.toFixed(1),+ft.toFixed(2),a.length?+G(a).toFixed(1):0,+Xn.toFixed(2)]),dt>v&&_t(ft,St,0,dt)}l.push(Z*1e3);let Ct=l.length;if(Ct<42&&!(Ct>12&&Z>.09))return;let Ut=l.filter(ft=>ft>ut*1.45).length/Ct;if(p=Ut,_=1e3*Ct/l.reduce((ft,St)=>ft+St,0),l=[],dt<v)return;let Dt=0,te=Xn<=ml()*1.01||dt<R;c.state==="run"&&(Ut>.16||h>1||_<24)&&this.slow++,Ut>.55&&te&&!(Mi>=1&&vl)&&c.state==="run"?++m>5&&h<2&&(h=2,m=0,g=dt+15e3,v=dt+2500):(Ut<.12&&(m=0),h>1&&(Dt?Dt<P*.6&&++y>6:dt>g)&&(h=1,y=0,v=dt+1500))}}}var us=null;function e1(){if(!us)return;let n=window.PACE?window.PACE.info:{},[t,e]=vn.wh;us.textContent=`${n.fps} pictures a second, late ${Math.round(n.late*100)}%, graphics ${n.gpu??"?"} ms
picture ${t} x ${e} on ${ta} x ${qa}, level ${["low","medium","high","max"][$e]}${n.half>1?", half pace":""}
screen ${innerWidth} x ${innerHeight} x ${devicePixelRatio}, ${n.hz} Hz, ${Math.round(c.s-4)} m
${us.gp}`}function $M(){if(us){us.remove(),us=null;return}us=document.createElement("pre"),us.id="inf";let n=be.getContext(),t=n.getExtension("WEBGL_debug_renderer_info");us.gp=t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER),document.body.append(us),e1()}var Jh=n=>{let t=null;return!t||t.f>.05||!t.o?!0:t.a==="side"?n==="side":t.k==="r"?n==="up"||n==="side":t.a==="fire"?n==="fire"||n==="side":n===t.a||n==="side"&&t.k!=="a"&&t.o.hw<4};function jM(){return!1}function KM(n){let t=c.sw,e=qt((c.s-t.s0)/(t.s1-t.s0));if(e>=1){c.sw=null,c.vy=1.6,c.inv=Math.max(c.inv,.12),t.o.sw=c.t;return}c.y=1.05*Fe(qt(e/.16))+.62*Math.pow(Math.abs(e-.52)*2,2)*(e>.5?1:.35)*Fe(qt(e/.16)),c.vy=0,c.ground=!1,t.a=(.52-e)*1.05}var We={left(){!Jh("side")||c.sw||c.state==="run"&&(c.lane=Math.max(-1,c.lane-1))},right(){!Jh("side")||c.sw||c.state==="run"&&(c.lane=Math.min(1,c.lane+1))},up(){if(!(!Jh("up")||c.cart)){if(c.state==="run"&&c.ground&&jM()){c.rollT=0,c.roll=0;return}c.state==="run"&&!c.ground&&!(c.flyT>0)&&!c.sw&&(c.jb=.34),c.state==="run"&&c.ground&&((c.roll>0||c.rollT>0)&&(c.rollT=0,c.roll=0,c.dk4=(c.dk4||0)*.35),c.db=0,c.vy=7.6,c.y=.01,c.jn=(c.jn||0)+1,ci("jump"),c.flip=0,li.stamp(c.x,c.s,.3,.3,1,.5),It.play("jump",.5,Wt(1.1,.8,Nt.age)),c.jn%9===1&&It.play("v0",.18,1.08))}},down(){c.state!=="run"||!Jh("down")||c.sw||c.cart||(c.flyT>0?c.flyT=Math.min(c.flyT,.5):c.ground?c.roll<=0&&(ci("roll"),c.rollT=.62,c.roll=.05,It.play("roll",.5)):(c.jb=0,c.dive=1,c.vy=Math.min(c.vy,-15),c.rollT=.7,c.roll=.05,It.play("roll",.45)))},fly(){if(c.state==="run"&&!c.sw&&!(c.flyT>0)&&(c.en||0)>=Ka){if(nt.nofly(c.s)||nt.nofly(c.s+c.v*2.2)){ii("No-fly zone"),It.play("ui",.5,.7);return}c.flyT=mu,c.flx=0,c.en=0,c.fu=(c.fu||0)+1,ci("fly"),Dd(),PM(),Fd(1),It.play("fly",.7),Wi()}},fire(){c.state==="run"&&ia()&&!(c.hot>0)&&(c.heat??1)>=1&&(c.hot=Ld,c.heat=0,c.fired=1,c.joy=0,It.play("charge",.6),c.shake=Math.max(c.shake,.12),Wi())},again(n,t=1){en.load(),Xe||(Sd++,(()=>{try{localStorage.setItem("md_bn",Sd)}catch{}})()),It.cut(),c.tg&&Nt&&(Nt.grp.visible=!0,Un&&Un.userData.b&&Un.userData.b.o&&(Un.userData.b.o.visible=!0)),c.fu=0,Wm(),c.paid=0,c.cn=0;let e=(n??(en.gold?0:wn))+4;c.f0=e-4,Object.assign(c,{shd:0,su:0,spn:0,gl:0,cu:0,cr:0,ld:0,lv_:0,hs:0,hd:0,tl:0,dbl:1,db2:0,bs:null,shs:0,sB:e-4,cB:0,dB:0}),Object.assign(c,{state:"intro",it:t?3.1:0,wt:0,hitO:null,vb:0,sink:0,kv:0,rt:0,sld:0,four:0,by:void 0,cx:void 0,et:0,s:e,x:0,lane:0,v:0,y:0,vy:0,fly:0,flyT:0,air:0,roll:0,rollT:0,flip:0,dive:0,ph:0,lean:0,shake:0,inv:0,hit:0,jb:0,joy:0,ground:!0,cp:null,en:0,mag:0,lv:0,ess:0,dia:0,bump:0,hot:0,heat:1,hug:99,gone:0,tg:0,sw:null,gd:null,gw:0,crv:0,flx:0,reach:0,burnt:0,run0:c.t}),lu=e-4>=Ud?1:0,Nt.tInit=0,Bi=0,pl.length=0,Le.userData.reset(e),li.reset(),c.v=t?3.5:0,gn.userData.clear&&gn.userData.clear(),$n&&$n.userData.clear(),$a&&$a.userData.clear(),ja&&ja.userData.clear(),Ml&&Ml.userData.clear(),ie.uFire.value.w=0,document.body.classList.remove("over","play","gd","film","tog"),Md=null,Wi()}};window.ACT=We;We.tale=()=>{We.again(0,0),Od=0,c.it=.6,c.tl=.001,pu=-1,document.body.classList.add("tale","dark")};We.skip=()=>{c.tl&&(c.tl=Math.max(c.tl,tu-.45))};We.cont=()=>{if(c.state!=="crash")return;let n=c.hitO,t={ess:c.ess,dia:c.dia,en:c.en,paid:(c.ess||0)+10*(c.dia||0),cn:(c.cn||0)+1,run0:c.run0,fu:c.fu,db2:c.db2,bs:c.bs,cB:c.cB,dB:c.dB},e=Math.max(-1,Math.min(1,Math.round(c.x/we))),i=c.s-4;if(n&&(i=Math.max(i,(n.t==="w"?n.s+n.hl+1.2:n.s+1.2)-4)),Zs){let{A0:s,A1:r}=Zs.userData;i+4>s-30&&i+4<r+3&&(i=i+4>(s+r)/2?r+1:s-34)}i=Math.max(0,Math.min(ke-60,i)),gs.sv=gs.st>=1&&gs.st<=2?gs.got:0,We.again(i,1),Object.assign(c,t,{state:"run",it:5.7,v:Rl(i)*.55,lane:n&&n.t==="w"?0:e,x:n&&n.t==="w"?0:e*we,rt:1,inv:1.2,ground:!0}),Dd(),document.body.classList.add("play"),Bi=Math.PI*3;for(let s=0;s<3;s++)Va(1/600);tn.k=0,Js=3,Wi(),Xe||(Fn=1,Sl(),Js=50)};var Qa=()=>{Wi()},n1={shield:{n:"Shield"},head:{n:"Golden run",m:500},dbl:{n:"Double coins",m:800}},wd=["shield","head","dbl"];We.boost=n=>{if(c.state!=="run"||c.tl||Fn||!window.HUB||!window.HUB.buy)return;let t=c.bs||(c.bs={shield:0,head:0,dbl:0}),e=n1[n];if(n==="shield"?c.shd:n==="head"?c.hd>c.s:c.db2>c.s){It.play("ui",.4,.8);return}if(n==="head"&&c.s>ke-120){ii("Home is too near for this"),It.play("ui",.5,.7);return}let i=Math.max(0,(c.ess||0)+10*(c.dia||0)-(c.paid||0)),s=window.HUB.buy(n,t[n],i);if(!s.ok){ii(`${Hi(s.short)} more coins needed`),It.play("ui",.5,.7),bd(1);return}s.bank&&(c.paid=(c.paid||0)+i),s.free||t[n]++,ci("boost"),n==="shield"?(c.shd=1,c.shs=c.s,It.play("gem",.7),ii("Shield is on")):n==="head"?(c.hd=c.s+e.m,c.joy=1,c.flyT>0&&(c.flyT=.01),ii("Golden run"),It.play("charge",.6)):(c.db2=c.s+e.m,It.play("gem",.8),ii("Double coins")),bd(1),Wi()};var bm={};function bd(n){if(Pt("bst")){for(let e of wd){let i=Pt("b_"+e),s=e==="shield"?c.shd?1:0:e==="head"?Math.max(0,((c.hd||0)-c.s)/500):Math.max(0,((c.db2||0)-c.s)/800),r=window.HUB&&window.HUB.price?window.HUB.price(e,c.bs?c.bs[e]:0):{p:0},a=Math.max(0,(c.ess||0)+10*(c.dia||0)-(c.paid||0)),l=s>0?e==="shield"?"On":Math.ceil(s*(e==="head"?500:800)/10)*10+" m":r.free?"Free":Hi(r.p),o=s>0?"on":r.free||(window.HUB?window.HUB.coins:0)+a>=r.p?"ok":"no",h=l+o+(s>0?Math.round(s*60):0);(n||bm[e]!==h)&&(bm[e]=h,i.className="bb "+o,i.style.setProperty("--k",s),i.lastElementChild.textContent=l,i.setAttribute("aria-label",`${n1[e].n}, ${l}`))}{let e=c.s-(c.f0||0),i=(c.f0||0)<95?96:0}}}var Sd=9;try{Sd=+localStorage.getItem("md_bn")||0}catch{}var i1="md_tale_"+se.id,Od=0;function QM(n=wn,t={}){if(!c.wait)return;let e=en.gold;en.gold=t.gold?1:0,en.gold&&(n=0),Wm(),c.shop="",It.start(),c.wait=0;let i=Xe;try{i=i||localStorage.getItem(i1)}catch{}document.body.classList.toggle("gold",!!en.gold),se.tale&&(t.tale||!i)?(We.again(0,0),Od=n,c.it=.6,c.tl=.001,pu=-1,document.body.classList.add("tale","dark"),We.tl=1):((n!==c.s-4||en.gold!==e)&&We.again(n,0),Qa(),c.it=.95),document.body.classList.remove("home")}var na=5.6,t3=10.6,tu=14.2,pu=-1;function e3(n){let t=c.tl+=n;document.body.classList.toggle("dark",t<.12||t>na-.5&&t<na+.12||t>tu-.45);let e=t<.5?-1:t<na-.5?0:t<na+.4?-1:t<t3?1:t<tu-.3?2:-1;if(e!==pu){pu=e;let i=Pt("tll");i&&(i.classList.toggle("s",e>=0),e>=0&&(i.textContent=se.tale.t[e])),e===2&&!window.LITE&&(c.joy=1.6)}t>=tu&&n3()}function n3(){if(!c.tl)return;c.tl=0,Nt.grp.visible=!0;try{Xe||localStorage.setItem(i1,1)}catch{}document.body.classList.remove("tale","dark");let n=Pt("tll");n&&n.classList.remove("s"),We.again(Od,0),Qa(),c.it=.95,tn.k=0,Js=3}function i3(n){c.t+=n,ie.uTime.value=c.t;let t=se.tale,e=qt((c.tl-.1)/(na-.1)),i=e*e*(3-2*e)*.55+e*.45,s=qt((1.25-re.aspect)/.75),r=(l,o)=>Wt(l[0][o],l[1][o],i);c.tg||(c.tg=1,tn.k=0,Le.userData.reset(ke)),c.s=Jn-9,c.x=0,ie.uPipP.value.set(0,c.s,0,0),Nt.grp.visible=!1,Nt.root.makeTranslation(0,-900,0);let a=t.hg!==void 0?Object.assign({},c,{state:"won",et:20+t.hg+c.tl*(t.sp??1),hug:20,s:Jn}):c;if(Un){Un.userData.up(a,n);let l=Un.userData.b;l&&l.o&&(l.o.visible=!1)}Hm(n),Zt(Jn+r(t.p,0)-s*(t.por??1.6),r(t.p,1),r(t.p,2),Nn),Zt(Jn+r(t.l,0),r(t.l,1),r(t.l,2),En),re.position.copy(Nn),re.up.set(0,1,0),re.fov=Wt(t.fov[0],t.fov[1],i)+s*13,re.lookAt(En),window.CAMO&&window.CAMO(re,c),re.updateProjectionMatrix(),re.updateMatrixWorld(),ie.uCam.value.copy(re.position),re.getWorldDirection(ie.uFwd)}var s1;function s3(){let n=new ai;n.setAttribute("position",new de(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]);let t=new qe(new Float32Array(864),4),e=new qe(new Float32Array(216),1),i=new Float32Array(216);for(let r=0;r<i.length;r++)i[r]=r;n.setAttribute("q",t),n.setAttribute("kd",e),n.setAttribute("id",new qe(i,1));let s=new Ie(n,le({tr:!0,dw:!1,bl:hr,v:"in vec4 q;in float id,kd;out vec2 vU;out float vA,vD;void main(){vD=kd;float t=(uTime-q.w)/.55;float r1=hash(vec2(id*.37,1.3)),r2=hash(vec2(id*.71,2.1)),r3=hash(vec2(id*.13,5.7));float a=r1*6.283;vec3 d=vec3(cos(a)*r2,.2+r3,sin(a)*r2);vec3 p=q.xyz+d*(1.-pow(1.-sat(t),3.))*.75+vec3(0,0,-1.)*sat(t)*3.2;vA=(1.-sat(t))*step(0.,t)*step(t,1.);vU=position.xy;vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);gl_Position=projectionMatrix*viewMatrix*vec4(p+(r*position.x+u*position.y)*(.012+.05*r3*r3)*vA,1.);}",f:"in vec2 vU;in float vA,vD;void main(){float r=length(vU);oC=vec4((vD<.5?vec3(3.,.85,.30):vD<1.5?vec3(2.1,2.2,2.5):vD<2.5?vec3(3.6,1.55,.10):vec3(.25,1.1,3.6))*pow(sat(1.-r),2.)*vA*2.2,1.);}"}));return s.frustumCulled=!1,s.renderOrder=7,s1={o:s,up(){for(;pl.length>12;)pl.shift();for(let r=0;r<12;r++){let a=pl[r]||[0,0,0,-9];for(let l=0;l<18;l++)t.setXYZW(r*18+l,a[0],a[1],a[2],a[3]),e.setX(r*18+l,a[4]||0)}t.needsUpdate=e.needsUpdate=!0}},s}function r3(){su("keydown",t=>{if(t.key==="i"||t.key==="I"){$M();return}if(t.key==="p"||t.key==="P"||t.key==="Escape"){t.repeat||(Fn===1?Sl():sl()),t.preventDefault();return}if(c.tl){!t.repeat&&t.key!=="Shift"&&t.key!=="Meta"&&(We.skip(),t.preventDefault());return}if(Fn){Fn===1&&(t.key==="Enter"||t.key===" ")&&t.target.tagName!=="BUTTON"&&(t.preventDefault(),t.repeat||Sl());return}if(c.state==="won"&&!c.gone&&!t.repeat&&(c.skip=1),/^[123]$/.test(t.key)&&c.state==="run"){t.repeat||We.boost(wd[+t.key-1]),t.preventDefault();return}let e={ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right",ArrowUp:"up",w:"up"," ":"fly",ArrowDown:"down",s:"down",f:"fire",F:"fire",Enter:"fire"}[t.key];e&&(e!=="fire"||c.state==="run")&&(e==="fly"||e==="fire"?We[e]():Ad(e),t.preventDefault())}),f3(),Id.style.touchAction="none",GM();let n=Pt("again");{let t=Pt("snd"),e=()=>{t.classList.toggle("off",!It.on),t.setAttribute("aria-label",It.on?"Sound off":"Sound on")};e(),t.onclick=()=>{It.start(),It.toggle(),e()},document.addEventListener("visibilitychange",()=>It.hush(document.hidden||Fn===1),{signal:Pl.signal}),wn&&!Xe&&(c.f0=wn,c.s=wn+4,lu=wn>=Ud?1:0,Le.userData.reset(c.s))}n&&(n.onclick=()=>{It.start(),It.play("ui",.5),We.again(),Qa()},Pt("cont")&&(Pt("cont").onclick=()=>{c.state!=="crash"||!window.HUB.pay(c.cc)||(It.start(),It.play("gem",.6),We.cont())}),Pt("ring").onclick=()=>We.fly(),Pt("tip").textContent=Ym,Pt("tog").innerHTML=`<b>${se.tog[0]}</b><span>${se.tog[1]}</span>`,Pt("kin").innerHTML=se.kin,Pt("fire").onclick=()=>We.fire(),wd.forEach(t=>{let e=Pt("b_"+t);e&&(e.onclick=()=>{We.boost(t),e.blur()})}),su("keydown",t=>{document.body.classList.contains("over")&&(t.key==="Enter"||t.key===" ")&&!t.repeat&&t.target.tagName!=="BUTTON"&&(t.preventDefault(),We.again(),Qa())}))}var vl=0;async function r1(){let n=performance.now(),t=be.getContext(),e=new Uint16Array(4),i={},s={s:c.s,state:c.state,it:c.it,rs:Xn};try{let r=t.getExtension("WEBGL_debug_renderer_info");i.gpu=r?t.getParameter(r.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),i.ua=navigator.userAgent,i.cores=navigator.hardwareConcurrency,i.out=ta+"x"+qa,i.dpr=devicePixelRatio,i.gq=$e;{i.raf=await Promise.race([new Promise(m=>{let p=[],_=0,g=v=>{_&&p.push(+(v-_).toFixed(1)),_=v,p.length<14?requestAnimationFrame(g):m(p)};requestAnimationFrame(g)}),new Promise(m=>setTimeout(()=>m("none"),900))]);try{let m=await navigator.getBattery();i.bat=[m.charging,m.level]}catch{}}let a=()=>t.readPixels(0,0,1,1,t.RGBA,t.HALF_FLOAT,e),l=()=>{Zt(c.s+6,0,0,$t),wl(0,$t),be.setRenderTarget(vn.rt),be.clear(),be.render(Ve,re),vn.draw(0,tn,re),be.setRenderTarget(vn.rt),a()},o=(m,p)=>{let _=[],g=performance.now();do{let v=performance.now();m(),_.push(performance.now()-v)}while(performance.now()-g<p||_.length<3);return _.sort((v,y)=>v-y),[+_[_.length>>2].toFixed(1),_.length]};c.state="run",Va(1/60),Ba(),ea(1),i.cold=o(l,120),i.full=o(l,200),i.full[0]>10.5&&(i.best=i.full[0],Mi=.99,fu(),ea(1),i.full=o(l,160)),ea(.5),i.half=o(l,60);let h=i.full[0],u=Math.max(0,(h-i.half[0])/.75),f=Math.max(0,h-u);vl=h,i.fix=+f.toFixed(1);let d=10.5;i.k=h<=d?1:+Math.sqrt(Math.max(.05,(d-f)/Math.max(.1,u))).toFixed(2),Mi=i.k,i.tri=be.info.render.triangles}catch(r){i.err=String(r)}be.setRenderTarget(null),i.best&&Mi>=1&&(Mi=.995),c.state=s.state,c.s=s.s,c.it=s.it,tn.k=0,ea(wr()*Qm()),i.rs=+Xn.toFixed(2),i.took=Math.round(performance.now()-n),window.TEL&&window.TEL.put({["bench_"+se.id]:i})}var Fn=0,Js=0,Bd=0,Xa=document.body.classList;function Td(){if(clearTimeout(Bd),!Fn)return;Fn=0,Xa.remove("pz","cd");let n=Pt("pau");n&&(n.inert=!0),It.hush(document.hidden)}function sl(){if(Fn===1||Zr||!Pt("pau")||c.wait||c.tl||!(c.state==="run"||c.state==="intro"))return;clearTimeout(Bd),Fn=1,Js=40,t1("pause"),It.hush(!0),Xa.remove("cd"),Xa.add("pz"),Pt("pzt").textContent=`${Hi(Math.max(0,Math.round(c.s-4)))} m of ${Hi(ke)} m`,Pt("pzn").textContent=wn&&!en.gold?`Start again from ${Hi(wn)} m`:"Start again";let n=Pt("pau");n.inert=!1,Pt("pzr").focus({preventScroll:!0})}function Sl(){if(Fn!==1)return;if(Xa.remove("pz"),Pt("pau").inert=!0,document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),It.hush(!1),c.state!=="run"){Fn=0;return}Fn=2,Js=0;let n=Pt("cdn"),t=3;Xa.add("cd");let e=()=>{if(Fn===2){if(t<1){Fn=0,Xa.remove("cd");return}n.textContent=t,n.classList.remove("s"),n.offsetWidth,n.classList.add("s"),It.play("ui",.35,t>1?.9:1.15),t--,Bd=setTimeout(e,620)}};e()}function Sm(){if(!Xe&&c.state==="run"){let n=(c.ess||0)+10*(c.dia||0)-(c.paid||0);window.HUB&&window.HUB.earn(n,se.id,!1,{did:Zm()}),c.cn||gr++,Gs=Math.max(Gs,Math.min(ke,Math.round(c.s-4)));try{localStorage.setItem("md_"+se.id+"_best",Gs),localStorage.setItem("md_"+se.id+"_tries",gr)}catch{}}Td()}function a3(){Pt("pau")&&(Pt("pz").onclick=()=>sl(),Pt("pzr").onclick=()=>Sl(),Pt("pzn").onclick=()=>{Sm(),We.again(),Qa()},Pt("pzw").onclick=()=>{Sm(),window.HUB&&window.HUB.home()},Pt("pzs").onclick=()=>Pt("gear").onclick&&Pt("gear").onclick(),su("blur",()=>{c.state==="run"&&!Xe&&sl()}),document.addEventListener("visibilitychange",()=>{document.hidden&&c.state==="run"&&sl()},{signal:Pl.signal}),Xe&&(window.PAUSE={pause:sl,resume:Sl,get on(){return Fn}}))}window.GAME={id:se.id,gfx(n){zd(n),window.PACE&&window.PACE.reset()},get slow(){return window.PACE?window.PACE.slow:0},get save(){return wn},play:QM,rerun(n){c.state!=="crash"&&c.state!=="won"||(It.start(),It.play("ui",.5),We.again(n),Qa())},shop(n){c.shop=n||""},wear(n){Nt&&Nt.look(n),qm(n)},cheer(){if(c.joy=1.4,c.bump=1.6,!Nt)return;It.play("gem",.6);let n=$n.userData,t=n.R;for(let e=0;e<46;e++){let i=t()*6.283,s=.9+t()*1.6;n.add(c.s,c.x,.62*Nt.gs,Math.cos(i)*s,Math.sin(i)*s,.4+t()*2.2,.03+t()*.035,.7+t()*.7,3,0,1.6,-1.2)}},home(){Td(),c.shop="",en.gold=0,document.body.classList.remove("gold","tale","dark"),We.again(wn,0),c.it=.6,c.wt=0,c.wait=1,document.body.classList.remove("play","over","film","tog","gd")},stop(){Td(),Zr=1,Pl.abort(),It.stop();try{be.dispose(),be.forceContextLoss()}catch{}},on:null};function Yr(n){let t=Nt.u;if(!t||!t.uEr||!(n>0))return;n=Math.min(n,1/30);let e=Yr.j||(Yr.j={a:[0,0,0],b:[0,0,0],p:null}),i=Yr.m||(Yr.m=new Jt),s=Yr.v||(Yr.v=new B);i.copy(Nt.root).invert();let r=[];for(let[u,f,d,m]of[[5,0,.6,.1],[2,0,.5,0]])s.set(f,d,m).applyMatrix4(Nt.S[u]).applyMatrix4(i),r.push(s.x+(c.x||0),s.y+(c.y||0),s.z);let a=Nt.gs||1,l=[];(!e.p||Math.abs(r[1]-e.p[1])>1.2||Math.abs(r[0]-e.p[0])>1)&&(e.p=r,e.q=r.slice(),e.w=r.map(()=>0));for(let u=0;u<6;u++){let f=u<3,d=f?17:24,m=f?.36:.3,p=(r[u]-e.p[u])/n,_=2;for(let g=0;g<_;g++){let v=n/_;e.w[u]+=(d*d*(r[u]-e.q[u])+2*m*d*(p-e.w[u]))*v,e.q[u]+=e.w[u]*v}l.push((e.q[u]-r[u])/a)}e.p=r;let o=(u,f)=>f*Math.tanh(u/f),h=Math.min(1,(Nt.vel||c.v||0)/16);t.uEr.value.set(o(l[1]*4.6,.62)-.1*h,o(-l[2]*3.2,.42)+.3*h+.03*Math.sin(c.t*23)*h,o(-l[0]*1.7,.42)),t.uWl.value.set(o(l[3]*.1,.012),o(l[4]*.34,.016),o(l[5]*.22,.012)-.003*h)}function o3(n){let t=c.lv_||0,e=c.ld||0;if(e||t){n=Math.min(n,1/30);for(let i=0;i<2;i++)t+=(-324*e-2*.52*18*t)*n/2,e+=t*n/2;Math.abs(e)<.002&&Math.abs(t)<.03&&(e=t=0),c.ld=Math.max(-.25,Math.min(1,e)),c.lv_=t}}var Ya={m:70,e:70,g(n){return Math.pow(this[n]/70,1.6)},load(){for(let n of["m","e"])try{let t=localStorage.getItem("md_v"+n);t!==null&&!isNaN(+t)&&(this[n]=Math.max(0,Math.min(100,+t)))}catch{}}};Ya.load();window.VOL=(n,t)=>{if(t===void 0)return Ya[n];Ya[n]=t;try{localStorage.setItem("md_v"+n,t)}catch{}try{let e=n==="m"?tl:ks,i=(n==="m"?.58:.36)*Ya.g(n);e&&e.gain.setTargetAtTime(i,e.context.currentTime,.05)}catch{}};var Gd=class{constructor(){this.P=[],this.N=[],this.C=[],this.M=[],this.I=[]}add(n,t,e,i,s=1){e=e||[0,0,0],i=i||[0,0,0],typeof s=="number"&&(s=[s,s,s]);let r=new Jt().compose(new B(...e),new cn().setFromEuler(new pn(i[0],i[1],i[2],"YXZ")),new B(...s)),a=new ge().getNormalMatrix(r),l=n.attributes.position,o=n.attributes.normal,h=this.P.length/3,u=new B;for(let f=0;f<l.count;f++){u.fromBufferAttribute(l,f);let d=typeof t=="function"?t(u.x,u.y,u.z):t;u.applyMatrix4(r),this.P.push(u.x,u.y,u.z),u.fromBufferAttribute(o,f).applyMatrix3(a).normalize(),this.N.push(u.x,u.y,u.z),this.C.push(d[0],d[1],d[2]),this.M.push(d[3]??.6,d[4]||0,d[5]||0,d[6]||0)}if(n.index)for(let f of n.index.array)this.I.push(h+f);else for(let f=0;f<l.count;f++)this.I.push(h+f);return this}box(n,t,e,i,s,r,a=.04){a=Math.min(a,n/2.01,t/2.01,e/2.01);let l=new sr(2,2,2,5,5,5),o=l.attributes.position,h=l.attributes.normal,u=[n/2,t/2,e/2],f=[1,1-.3,0];for(let d=0;d<o.count;d++){let m=[o.getX(d),o.getY(d),o.getZ(d)],p=[],_=[];for(let v=0;v<3;v++){let y=Math.round((m[v]+1)*2.5),b=y<2.5?-1:1,w=y<2.5?y:5-y,S=b*(u[v]-(w===0?0:w===1?a*.3:a)),M=Math.max(-(u[v]-a),Math.min(u[v]-a,S));p.push(M),_.push(S-M)}let g=Math.hypot(..._);if(g>1e-6){for(let v=0;v<3;v++)_[v]/=g;o.setXYZ(d,p[0]+_[0]*a,p[1]+_[1]*a,p[2]+_[2]*a),h.setXYZ(d,..._)}else o.setXYZ(d,...p)}return this.add(l,i,s,r)}cyl(n,t,e,i,s,r,a=26,l=!1){return this.add(new Is(t,n,e,a,1,l),i,s,r)}sph(n,t,e,i=1,s=20){return this.add(new Ls(n,s,Math.round(s*.7)),t,e,0,i)}tor(n,t,e,i,s,r=36,a=10,l=6.28319){return this.add(new No(n,t,a,r,l),e,i,s)}lat(n,t,e,i,s=30){return this.add(new Aa(n.map(r=>new wt(...r)),s),t,e,i)}tube(n,t,e,i=24,s=8){let r=new Nr(n.map(a=>new B(...a)));return this.add(new Uo(r,i,t,s),e)}soft(){let n={},t=this.P,e=this.N,i=s=>Math.round(t[s]*2e3)+","+Math.round(t[s+1]*2e3)+","+Math.round(t[s+2]*2e3);for(let s=0;s<t.length;s+=3){let r=n[i(s)]||(n[i(s)]=[0,0,0]);for(let a=0;a<3;a++)r[a]+=e[s+a]}for(let s=0;s<t.length;s+=3){let r=n[i(s)],a=Math.hypot(...r)||1;for(let l=0;l<3;l++)e[s+l]=r[l]/a}return this}geo(){let n=new pe;return n.setAttribute("position",new Vt(this.P,3)),n.setAttribute("normal",new Vt(this.N,3)),n.setAttribute("col",new Vt(this.C,3)),n.setAttribute("mt",new Vt(this.M,4)),n.setIndex(this.I),n}},_e={M:[],v:0,mesh(n,t,e,i={}){let s=new qe(new Float32Array(e*4),4);t.setAttribute("ip",s);let r="in vec3 col;in vec4 mt,ip;out vec3 vW,vN,vL,vC;out vec4 vM;flat out vec4 vI;"+(i.pre||"")+"void main(){vec3 p=position,n=normal;vL=p;vI=ip;"+(i.vm||"")+"mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(p,1.);"+(i.vw||"")+"vW=w.xyz;vN=mat3(m)*n;vC=col;vM=mt;gl_Position=projectionMatrix*viewMatrix*w;}",a=i.f||"in vec3 vW,vN,vL,vC;in vec4 vM;flat in vec4 vI;"+(i.fp||"")+"void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);if(!gl_FrontFacing)n=-n;float z=texture(uNoise,vL.xy*1.3+vL.z*.9).b,z2=texture(uNoise,vL.zy*4.7+vL.x*3.1).g,ro=clamp(vM.x+(z2-.5)*.22,.06,1.),me=vM.y;vec3 vc=max(vC,0.),al=vc*(.80+.40*z),em=vc*max(vM.z,0.);n=normalize(n+(vec3(z2,z,texture(uNoise,vL.xz*5.3).b)-.5)*.16*vM.x);"+(i.fm||"")+"float sv=sunFast(vW,n);al=mix(al,al*sqrt(al)*.95,me);vec3 c=lit(al*(1.-me*.6),n,v,ro,mix(.045,.6,me),sv,1.)+al*.10;if(me>.01)c+=al*envSpec(reflect(-v,n),ro)*me*.95;c+=em;"+(i.fe||"")+"oC=vec4(air(c,vW),1.);}",l=new Mn(t,le({side:ye,u:i.u,v:r,f:a,tr:i.tr,dw:i.dw}),e);if(i.tr){let o=l.material;o.blending=Br,o.blendEquation=Ui,o.blendSrc=Fi,o.blendDst=ur,o.blendSrcAlpha=Oo,o.blendDstAlpha=Fi,l.renderOrder=i.ro||2}else l.layers.enable(2),l.userData.dm=le({side:ye,u:i.u,v:"in vec4 mt,ip;"+(i.pre||"")+"void main(){vec3 p=position,n=normal;"+(i.vm||"")+"mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(p,1.);"+(i.vw||"")+"gl_Position=projectionMatrix*viewMatrix*w;}",f:"void main(){oC=vec4(1.);}"});return l.frustumCulled=!1,l.count=0,l.userData.ip=s,l.userData.max=e,n.add(l),this.M.push(l),l},put(n,t,e,i,s={}){let r=n.count;if(r>=n.userData.max)return;let a=this,l=a.q||(a.q=new cn,a.e=new pn,a.p=new B,a.z=new B,a.m=new Jt,a.q);Zt(t,e,nt.bump(t,e)+i,a.p),s.up&&(a.p.y+=s.up),l.setFromEuler(a.e.set((s.rx||0)+(s.sl?Math.atan(nt.dY(t)):0),nt.yaw(t)+Math.PI+(s.ry||0),s.rz||0,"YXZ"));let o=s.k??1;a.z.set(...typeof o=="number"?[o,o,o]:o),n.setMatrixAt(r,a.m.compose(a.p,l,a.z)),n.userData.ip.setXYZW(r,...s.ip||[0,0,0,0]),n.count=r+1},go(){for(let n of this.M)n.count=0},end(){for(let n of this.M)n.visible=n.count>0,(n.count||n.userData.c)&&(n.instanceMatrix.needsUpdate=!0,n.userData.ip.needsUpdate=!0,n.userData.c=n.count)},init(n){this.M=[];let t=new ri(2,2);t.rotateX(-Math.PI/2);{let e=t.attributes.position.count;t.setAttribute("col",new Vt(new Float32Array(e*3),3)),t.setAttribute("mt",new Vt(new Float32Array(e*4),4))}this.mark=this.mesh(n,t,26,{tr:1,dw:!1,ro:1.5,vw:"w.xyz+=normalize(uCam-w.xyz)*.22;w.y+=.02;",f:`in vec3 vW,vN,vL,vC;in vec4 vM;flat in vec4 vI;
float vo(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(float(x),float(y)),d=i+g;vec2 o=vec2(fract(sin(dot(d,vec2(12.7,78.2)))*437.5),fract(sin(dot(d,vec2(39.3,11.1)))*917.3));float l=length(g+o*.85-f);if(l<a){b=a;a=l;}else b=min(b,l);}return b-a;}
void main(){vec2 u=vL.xz;float r=length(u),k=vI.x,q=vI.y,al=vI.z,fw=fwidth(r)*1.2;vec3 c=vec3(0.);float a=0.;
 if(k<.5||k>1.5&&k<2.5){vec3 h=k<.5?vec3(1.,.16,.03):vec3(.55,.20,1.);float ps=.75+.25*sin(uTime*13.);float ri=smoothstep(.13+fw,.07,abs(r-.86)),fi=smoothstep(q*.8+fw,q*.8-.02,r)*step(.02,q),an=atan(u.y,u.x)+uTime*1.6,da=smoothstep(.05,.09,abs(fract(an*.9549)-.5));a=max(ri*mix(1.,da,.75),fi*.50)*al;c=h*mix(1.1,2.3,ri)*ps*1.15*a;a*=.92;}
 else if(k<1.5){float e=vo(vW.xz*1.15)+.30*vo(vW.xz*2.9+7.),nz=texture(uNoise,vW.xz*.4).b,m=max(abs(u.x),abs(u.y));float w=mix(.16,.34,q);float l=smoothstep(w+.10,w-.02,e)*smoothstep(1.,.74,m+.16*nz),ds=smoothstep(1.02,.55,m+.22*nz)*.42;float in_=vI.w>.02?smoothstep(.0,.10,min(abs(u.x)-.80*step(.05,vI.w),9.)+.0)+smoothstep(-.04,.06,abs(u.y)-.74*vI.w):1.;in_=sat(in_);a=max(l*.95,ds)*al*in_;c=vec3(.010,.008,.007)*a+vec3(1.,.24,.04)*l*al*in_*q*.55*(.65+.35*sin(uTime*17.));}
 else{float s=mix(.35,.95,q);a=smoothstep(s,s*.45,r)*.62*(.25+.75*q)*al;float ri=smoothstep(.10+fw,.05,abs(r-.88));c=vec3(1.,.16,.03)*2.*ri*al*(.7+.3*sin(uTime*13.));a=max(a,ri*al*.9);}
 if(a<.004)discard;float z=length(uCam-vW);a*=smoothstep(95.,70.,z);c*=smoothstep(95.,70.,z);oC=vec4(air(c/max(a,.001),vW)*a,a);}`});{let e=new Ur;e.moveTo(0,-.3),e.bezierCurveTo(-.09,-.2,-.33,-.04,-.33,.13),e.bezierCurveTo(-.33,.27,-.2,.31,-.12,.28),e.bezierCurveTo(-.05,.255,-.012,.2,0,.155),e.bezierCurveTo(.012,.2,.05,.255,.12,.28),e.bezierCurveTo(.2,.31,.33,.27,.33,.13),e.bezierCurveTo(.33,-.04,.09,-.2,0,-.3);let i=new Ta(e,{depth:.02,bevelEnabled:!0,bevelThickness:.13,bevelSize:.075,bevelOffset:-.02,bevelSegments:7,curveSegments:14});i.translate(0,0,-.01);let s=new Gd;s.add(i,[1,.055,.12,.18,0,.55]),s.soft(),s.tor(.52,.022,[1,.62,.16,.25,1,.35],[0,.02,0],[.35,0,0],48,8),s.tor(.52,.016,[1,.62,.16,.25,1,.35],[0,.02,0],[-.9,.6,0],48,8),this.heart=this.mesh(n,s.geo(),10,{fm:"",fe:"{float f=pow(1.-max(dot(n,v),0.),2.5);if(vM.y<.5)c+=vec3(2.6,.55,.75)*f*.8+vec3(1.6,.10,.18)*(.30+.20*sin(uTime*5.+vI.y*6.));c*=vI.x;}"})}{let e=new ri(2,2),i=4;e.setAttribute("col",new Vt(new Float32Array(i*3).fill(1),3)),e.setAttribute("mt",new Vt(new Float32Array(i*4),4)),this.halo=this.mesh(n,e,34,{tr:1,dw:!1,ro:5.4,vw:"{vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);float a=length(m[0].xyz),b=length(m[1].xyz);w.xyz=m[3].xyz+r*position.x*a+(ip.w>.5?vec3(0.,1.,0.):u)*position.y*b;}",f:"in vec3 vW,vN,vL,vC;in vec4 vM;flat in vec4 vI;void main(){float a;vec3 h=vI.x>2.5?vec3(1.,.52,.14):vI.x>1.5?vec3(.62,1.,.16):vI.x>.5?vec3(.35,.72,1.):vec3(1.,.30,.42);if(vI.w>.5){a=pow(max(1.-abs(vL.x),0.),2.2)*smoothstep(1.,-.2,vL.y)*smoothstep(-1.,-.85,vL.y);}else{float r=length(vL.xy);a=pow(sat(1.-r),2.4);}a*=vI.z;if(a<.003)discard;oC=vec4(h*a*1.6*vI.y,a*.35);}"})}gs.init(n),Tl.init(n)},at(n,t){return n.bo&&n.bo(n,t),t},reset(n){gs.reset(),Tl.reset(n)}},l3=n=>(t,e)=>{let i=(c.t-t.b0)/.24;if(i<1){i=Math.max(0,i);let s=1-i,r=1-s*s*(1-2.2*i);e.y-=n*(1-r)}},rl={wheel(n,t,e,i,s,r,a,l,o=8){let h=[0,0,Math.PI/2],u=f=>[f[0],f[1],f[2],f[3]??.6,f[4]||0,f[5]||0,1];n.cyl(i,i,s,u(r),[t,i,e],h,40);for(let f of[-1,1])n.tor(i*.9,i*.085,u(r),[t+f*s*.5,i,e],[0,Math.PI/2,0],40,8),n.cyl(i*.8,i*.8,.02,u(a),[t+f*(s*.5+.006),i,e],h,36),n.cyl(i*.22,i*.17,.12,u(l),[t+f*(s*.5+.05),i,e],[0,0,-f*Math.PI/2],20);for(let f=0;f<o;f++){let d=f*Math.PI/o;n.box(s+.07,i*1.62,i*.13,u(l),[t,i,e],[d,0,0],.012)}},lamp(n,t,e,i,s,r=[.9,.58,.16,.25,1]){n.cyl(.09,.13,.05,r,[t,e-.16,i],0,14),n.sph(.115,[s[0],s[1],s[2],.3,0,1.9],[t,e,i],[1,1.15,1],14),n.cyl(.13,.03,.09,r,[t,e+.17,i],0,14);for(let a=0;a<4;a++){let l=a*1.5708+.785;n.cyl(.012,.012,.3,r,[t+Math.cos(l)*.115,e,i+Math.sin(l)*.115],0,6)}},snow(n){let t=[.46,.018,.02,.28],e=[.36,.17,.07,.62],i=[.2,.085,.035,.6],s=[1,.6,.15,.22,1];for(let r of[-1,1]){n.tube([[r*1.52,.13,2.35],[r*1.52,.07,1.7],[r*1.52,.06,0],[r*1.52,.07,-1.5],[r*1.52,.26,-2.25],[r*1.52,.8,-2.66],[r*1.5,1.32,-2.45],[r*1.47,1.42,-2.05],[r*1.45,1.2,-1.86]],.082,s,60,10);for(let a of[-1.45,0,1.5])n.box(.13,.74,.16,t,[r*1.5,.44,a],[0,0,r*.05],.03),n.sph(.075,s,[r*1.52,.8,a],1,12);n.box(.12,.3,4,t,[r*1.66,1.02,.05],0,.04),n.box(.14,.045,4.06,s,[r*1.66,1.18,.05],0,.015),n.box(.14,.045,4.06,s,[r*1.66,.87,.05],0,.015);for(let a=0;a<5;a++)n.sph(.055,s,[r*1.735,1.025,-1.55+a*.8],1,10);rl.lamp(n,r*1.62,1.56,1.95,[1,.55,.16]),n.cyl(.03,.03,.32,s,[r*1.62,1.28,1.95],0,8)}for(let r of[-1.45,0,1.5])n.box(3,.13,.17,i,[0,.77,r],0,.03);for(let r=0;r<8;r++)n.box(3.28,.1,.485,r%2?e:[.42,.21,.09,.62],[0,.885,-1.8+r*.52],0,.025);n.box(3.36,.62,.13,t,[0,1.16,-2.05],[-.16,0,0],.05),n.box(3.4,.06,.16,s,[0,1.47,-2.1],[-.16,0,0],.02),n.box(3.42,.2,.1,t,[0,.8,2.12],0,.035),n.box(3.46,.035,.12,s,[0,.905,2.125],0,.012),n.box(3.46,.035,.12,s,[0,.7,2.125],0,.012);for(let r=0;r<7;r++){let a=-1.35+r*.45;n.sph(.075,s,[a,.62-.05*Math.cos(a*1.2)*0,2.16],1,14),n.cyl(.012,.012,.09,s,[a,.7,2.16],0,6)}for(let r=0;r<6;r++){let a=r*Math.PI/6;n.box(.05,.34,.02,[.85,.95,1,.2,0,.5],[0,.8,2.182],[0,0,a],.008)}for(let[r,a,l]of[[-1.2,-1.6,.3],[-.75,-1.75,.22],[1.15,-1.62,.27]])n.sph(l,[.86,.92,1,.7],[r,1.02,a],[1,.75,1],16);return{h:.94,w:0,sp:"snow"}},jungle(n){let t=[.3,.29,.25,.85],e=[.2,.2,.17,.9],i=[.12,.24,.035,.95],s=[.95,.58,.14,.3,1],r=[.1,.75,.28,.35,0,.8],a=[.24,.13,.06,.8];for(let l of[-1,1])for(let o of[-1.38,1.38])rl.wheel(n,l*1.72,o,.66,.36,t,e,[.36,.34,.28,.8],4);for(let l of[-1.38,1.38])n.cyl(.11,.11,3.3,a,[0,.66,l],[0,0,Math.PI/2],12);for(let l of[-.95,0,.95])n.cyl(.16,.16,4.3,a,[l,.86,0],[Math.PI/2,0,0],14);for(let l=0;l<4;l++)for(let o=0;o<3;o++)n.box(1.06,.24,1.06,(l+o)%2?t:[.34,.33,.28,.85],[-1.08+o*1.08,1.1,-1.62+l*1.08],[0,(l*7+o*3)%5*.004,0],.05);n.box(3.44,.34,.2,t,[0,1.06,2.2],0,.05);for(let l=-3;l<4;l++)n.box(.2,.2,.05,l%2?s:r,[l*.44,1.06,2.31],[0,0,.785],.02);for(let l of[-1,1]){n.box(.2,.34,4.4,t,[l*1.62,1.12,0],0,.05);for(let o of[-2.05,2.05])n.box(.36,.85,.36,e,[l*1.56,1.52,o],0,.06),n.box(.42,.1,.42,s,[l*1.56,1.98,o],0,.03),n.sph(.13,[1,.55,.12,.4,0,2],[l*1.56,2.12,o],[1,1.4,1],12);for(let o=0;o<9;o++)n.sph(.12+.05*(o%3),i,[l*(1.62+.05*(o%2)),1.3,-1.7+o*.42],[1,.35,1.3],10);n.tube([[l*1.74,1.25,-2],[l*1.82,.95,-1.2],[l*1.76,1.18,-.4],[l*1.84,.9,.5],[l*1.76,1.2,1.3],[l*1.82,1,2]],.035,[.1,.26,.05,.8],40,7)}for(let l=0;l<14;l++){let o=l*2.4;n.sph(.1,[.1+.05*(l%3),.34,.05,.7],[Math.sin(o)*1.6*(l%2?1:.98),.92+.1*(l%3),2.3],[1,.6,.25],8)}return{h:1.22,R:.66,Z:1.38,sp:"dust"}},neon(n){let t=[.11,.115,.14,.25,.8],e=[.035,.037,.05,.35,.6],i=[.3,.31,.35,.25,.8],s=[.1,.85,1,.3,0,2.2],r=[1,.12,.62,.3,0,2.2],a=[1,.62,.04,.4,0,.35],l=[.02,.02,.022,.5];n.box(3.5,.34,4.3,t,[0,.74,0],0,.12),n.box(3.1,.1,3.9,e,[0,.93,0],0,.04);for(let o of[-1,0,1])for(let h of[-1.2,0,1.2])n.box(.92,.03,1.08,i,[o*1,.985,h],0,.012);n.box(2.5,.22,3.2,e,[0,.5,0],0,.08);for(let o of[-1,1]){n.box(.05,.07,4,s,[o*1.765,.78,0],0,.02),n.box(.05,.03,4,r,[o*1.765,.66,0],0,.01),n.box(.14,.24,3.7,t,[o*1.62,1.04,0],0,.05);for(let h of[-1.75,1.75])n.cyl(.46,.5,.42,t,[o*1.62,.6,h],0,30),n.tor(.47,.045,i,[o*1.62,.8,h],[Math.PI/2,0,0],34,8),n.cyl(.36,.36,.03,s,[o*1.62,.375,h],0,26),n.cyl(.3,.34,.06,e,[o*1.62,.84,h],0,26);n.cyl(.035,.035,.62,i,[o*1.55,1.42,2],0,10),n.sph(.1,[1,.12,.06,.3,0,2.4],[o*1.55,1.78,2],1,14)}n.box(2.7,.42,.1,l,[0,.74,2.17],0,.03);for(let o=0;o<7;o++)n.box(.17,.5,.03,a,[-1.14+o*.38,.74,2.215],[0,0,-.55],.008);return n.box(2.76,.05,.14,i,[0,.96,2.17],0,.02),n.box(2.76,.05,.14,i,[0,.52,2.17],0,.02),n.box(1.5,.05,.05,r,[0,.42,2.05],0,.015),{h:1,hv:.12,sp:"neon",gl:[[-1.62,1.75],[1.62,1.75],[-1.62,-1.75],[1.62,-1.75]],gc:1}},sky(n){let t=[.8,.78,.74,.28],e=[.03,.12,.55,.3],i=[1,.62,.16,.2,1],s=[.2,.62,1,.12,0,.9];n.lat([[0,.42],[1.2,.44],[1.72,.56],[1.95,.74],[2,.88],[1.96,.96],[1.86,1],[0,1]],t,0,0,64),n.tor(1.97,.075,i,[0,.9,0],[Math.PI/2,0,0],80,10),n.lat([[1.8,.6],[1.93,.735],[1.945,.8],[1.9,.8],[1.8,.66]],e,0,0,64),n.tor(1.55,.022,i,[0,1.006,0],[Math.PI/2,0,0],70,6),n.tor(1.05,.018,i,[0,1.006,0],[Math.PI/2,0,0],60,6);for(let r=0;r<16;r++){let a=r*.3927;n.box(.05,.012,r%2?.24:.42,i,[Math.sin(a)*1.3,1.006,Math.cos(a)*1.3],[0,a,0],.004),n.sph(.06,r%2?i:s,[Math.sin(a)*1.985,.9,Math.cos(a)*1.985],1,10)}for(let r=0;r<5;r++){let a=r*1.2566;n.add(new rr(.2,.75,6),s,[Math.sin(a)*.55,.16,Math.cos(a)*.55],[Math.PI,0,0])}n.add(new rr(.34,1,6),s,[0,.04,0],[Math.PI,0,0]);for(let r of[-1,1])for(let a=0;a<2;a++)for(let l=0;l<9-a*2;l++){let o=.1+l*(.145+.02*a),h=(a?1:1.62)*(1-.045*l),u=-.05-l*.085+a*.1;n.add(new Ls(1,16,8),(f,d,m)=>f>.42?[.86,.4,.07,.35,.6]:a?[.9,.52,.2,.4,.4]:[.93,.9,.84,.5],[r*(1.9+Math.cos(o)*h*.5),.92+Math.sin(o)*h*.5,u],[0,r<0?Math.PI:0,o],[h*.5,.125-.03*a,.03])}for(let r of[-1,1])n.sph(.2,i,[r*1.9,.95,-.35],[.6,1,2],16);return{h:1.02,hv:.16,sp:"wind",gl:[[0,0]],gc:1}},coral(n){let t=s=>.5+.5*Math.cos(s*18),e=[.95,.3,.28],i=[.98,.8,.7];{let s=new Aa([[0,.34],[1,.36],[1.6,.5],[1.98,.8],[2.06,.98],[1.99,1],[1.88,.86],[1.5,.66],[.9,.58],[0,.56]].map(a=>new wt(...a)),144),r=s.attributes.position;for(let a=0;a<r.count;a++){let l=r.getX(a),o=r.getY(a),h=r.getZ(a),u=Math.hypot(l,h),f=Math.atan2(h,l),d=1+.045*Math.cos(f*18)*Math.min(1,u/1.2);r.setXYZ(a,l*d,o+.05*Math.cos(f*18)*Math.max(0,u-1)/1,h*d)}s.computeVertexNormals(),n.add(s,(a,l,o)=>{let h=t(Math.atan2(o,a));return[e[0]+(i[0]-e[0])*h,e[1]+(i[1]-e[1])*h,e[2]+(i[2]-e[2])*h,.3,0,.05]})}{let s=new ri(1,1,96,24),r=s.attributes.position;for(let a=0;a<r.count;a++){let l=r.getX(a)*2,o=r.getY(a)+.5,h=l*1.32,u=.35+o*(1.75+.16*Math.abs(Math.cos(h*7))),f=.09*Math.cos(h*14)*o;r.setXYZ(a,Math.sin(h)*u*1.12,.72+Math.cos(h)*u*1.02-.3,-1.45-.55*o*o+f)}s.computeVertexNormals(),n.add(s,(a,l,o)=>{let h=Math.atan2(a/1.12,(l-.42)/1.02),u=.5+.5*Math.cos(h*14),f=Math.min(1,Math.hypot(a,l-.42)/2);return[(.95+.03*u)*(.75+.25*f),.26+.52*u*(.6+.4*f),.3+.42*u,.3,0,.06]})}for(let s=0;s<18;s++){let r=(s+.5)*.3491;n.sph(.1,[.95,.92,.96,.12,.25,.1],[Math.cos(r)*2.05,1.02,Math.sin(r)*2.05],1,14)}for(let s of[-1,1])n.sph(.17,[.55,.95,1,.1,0,1.3],[s*1.35,1.12,1.5],1,18),n.cyl(.1,.06,.16,[1,.62,.18,.25,1],[s*1.35,.94,1.5],0,14);n.sph(.13,[1,.62,.18,.25,1],[0,.86,2.12],[1.6,1,.6],14);for(let s of[-1,1])n.tube([[s*.2,.86,2.12],[s*.8,.72,2.1],[s*1.35,.82,1.75]],.035,[1,.62,.18,.25,1],20,7);return{h:.7,hv:.1,z:2.05,sp:"water",gl:[[0,1],[0,-1]],gc:1}},volcano(n){let t=[.075,.068,.07,.5,.55],e=[.14,.125,.12,.4,.7],i=[1,.26,.015,.6,0,2.6],s=[.55,.3,.12,.35,.9];for(let r of[-1,1])for(let a of[-1.32,1.32])rl.wheel(n,r*1.7,a,.58,.26,e,t,s,4);for(let r of[-1.32,1.32])n.cyl(.09,.09,3.3,t,[0,.58,r],[0,0,Math.PI/2],12);n.box(3,.46,4.1,t,[0,.86,0],0,.07),n.box(3.3,.09,4.3,e,[0,1.12,0],0,.03);for(let r=0;r<7;r++)n.box(2.7,.05,.08,i,[0,1.165,-1.62+r*.54],0,.01),n.box(2.96,.07,.36,t,[0,1.175,-1.89+r*.63],0,.015);for(let r of[-1,1]){for(let a=0;a<5;a++)n.box(.06,.24,.46,i,[r*1.49,.86,-1.56+a*.78],0,.02),n.box(.12,.4,.1,e,[r*1.52,.88,-1.95+a*.78],0,.02);n.box(.12,.4,.1,e,[r*1.52,.88,1.95],0,.02),n.box(.18,.18,4.4,e,[r*1.6,1.2,0],0,.04);for(let a=0;a<8;a++)n.sph(.045,s,[r*1.7,1.2,-1.95+a*.56],1,8);n.cyl(.2,.15,1.05,t,[r*1.4,1.7,-1.8],[-.1,0,r*-.1],18),n.tor(.17,.05,s,[r*1.45,2.2,-1.86],[Math.PI/2,0,0],20,8),n.cyl(.12,.12,.04,i,[r*1.45,2.215,-1.86],0,14),n.add(new rr(.12,.55,8),e,[r*1.2,.72,2.32],[Math.PI/2,0,0])}n.box(3.1,.42,.12,t,[0,.88,2.08],0,.03);for(let r=0;r<9;r++)n.box(.16,.28,.05,i,[-1.24+r*.31,.88,2.13],0,.015);for(let r=0;r<10;r++)n.box(.07,.34,.08,e,[-1.395+r*.31,.88,2.16],0,.015);return n.add(new rr(.12,.55,8),e,[0,.72,2.32],[Math.PI/2,0,0]),{h:1.22,R:.58,Z:1.32,sp:"fire",gl:[[0,2.3]],gc:3}},forest(n){let t=[.15,.085,.045,.85],e=[.4,.24,.12,.7],i=[.1,.23,.035,.95],s=l=>[...l,.7,0,0,1],r=(l,o)=>h=>0;for(let l of[-1,1])for(let o of[-1.36,1.36]){let h=.66,u=[0,0,Math.PI/2];n.cyl(h,h,.34,[.15,.085,.045,.85,0,0,1],[l*1.7,h,o],u,36);for(let f of[-1,1]){let d=new kr(0,h*.95,40,16);d.rotateY(f*Math.PI/2),n.add(d,(m,p,_)=>{let g=Math.hypot(p,_)+.012*Math.sin(Math.atan2(p,_)*3),v=.5+.5*Math.sin(g*62);return[.42+.16*v,.25+.12*v,.12+.07*v,.7,0,0,1]},[l*1.7+f*.174,h,o]),n.cyl(.1,.1,.1,[.95,.58,.16,.3,1,0,1],[l*1.7+f*.2,h,o],u,14)}}for(let l of[-1.36,1.36])n.cyl(.1,.1,3.3,t,[0,.66,l],[0,0,Math.PI/2],10);for(let l=0;l<9;l++){let o=-1.44+l*.36;n.cyl(.195,.195,4.2+.16*(l%3),l%2?t:[.19,.11,.06,.85],[o,1.02,.04*(l%2)],[Math.PI/2,0,0],16);let h=new kr(0,.185,20,6);n.add(h,(u,f,d)=>{let m=.5+.5*Math.sin(Math.hypot(u,f)*95);return[.44+.14*m,.27+.1*m,.13+.06*m,.7]},[o,1.02,2.105+.08*(l%3)+.04*(l%2)])}for(let l=0;l<34;l++){let o=l*2.4,h=Math.sqrt((l+.5)/34);n.sph(.26+.1*(l%3),i,[Math.cos(o)*h*1.45,1.17,Math.sin(o)*h*1.95],[1.2,.24,1.2],10)}let a=(l,o,h,u,f)=>{n.tube([[l,1.1,o],[l+.03,1.1+h*.5,o+.02],[l,1.1+h,o]],u*.2,[.86,.8,.7,.6,0,.1],10,10),n.lat([[0,.62],[.45,.52],[.82,.26],[1,0],[.9,-.05],[.5,.02],[0,.05]].map(d=>[d[0]*u,d[1]*u]),[...f,.4,0,.75],[l,1.1+h,o],0,26);for(let d=0;d<7;d++){let m=d*.9+.3,p=.35+.3*(d%2);n.sph(u*.085,[1,1,.95,.5,0,.8],[l+Math.cos(m)*u*p*1.1,1.1+h+u*(.6-.42*p*p*1.4),o+Math.sin(m)*u*p*1.1],[1,.6,1],8)}};a(-1.5,1.8,.62,.4,[.1,.55,.95]),a(1.52,1.84,.5,.34,[.42,.18,.95]),a(1.46,-1.8,.95,.52,[.1,.6,.85]),a(-1.46,-1.84,.8,.44,[.45,.16,.9]),a(-1.12,2,.26,.2,[.42,.2,.95]),a(1.12,2.02,.22,.17,[.1,.6,.95]),n.tube([[-1.75,1.05,-2],[-1.9,.8,-1],[-1.8,1.05,0],[-1.9,.82,1],[-1.76,1.08,2.05],[-.9,.76,2.22],[0,.92,2.26],[.9,.74,2.22],[1.76,1.08,2.05],[1.9,.82,1],[1.8,1.05,0],[1.9,.8,-1],[1.75,1.05,-2]],.045,[.1,.24,.05,.8],110,7);for(let l=0;l<26;l++){let o=l*.77;n.sph(.1,[.12,.36,.07,.7],[-1.5+l*.12,.8+.1*Math.sin(o*2),2.29],[1,.6,.3],8)}return{h:1.22,R:.66,Z:1.36,sp:"leaf",gl:[[-1.5,1.8],[1.52,1.84]],gc:1}},desert(n){let t=new ri(3.7,4.9,74,98);t.rotateX(-Math.PI/2);let e={r:[.36,.012,.03],t:[.01,.24,.3],g:[.95,.52,.12],n:[.018,.025,.14],w:[.88,.76,.58]};n.add(t,(i,s,r)=>{let a=Math.abs(i)/1.85,l=Math.abs(r)/2.45,o=Math.min((1-a)*1.85,(1-l)*2.45),h=e.r,u;if(o<.09)h=e.g;else if(o<.36)u=Math.abs(((i+r)*2.6%1+1)%1-.5),h=u<.17?e.g:e.n;else if(o<.44)h=e.g;else{let f=Math.abs(i)/1.05+Math.abs(r)/1.55,d=Math.hypot(i,r);if(f<1){h=e.t,f>.9&&(h=e.g);let m=Math.atan2(r,i);d<.62&&(h=Math.cos(m*8)>0?e.w:e.n),d<.3&&(h=e.g),d<.18&&(h=e.r)}else{let m=Math.abs(i)*2.1%1-.5,p=Math.abs(r)*2.1%1-.5;Math.abs(m)+Math.abs(p)<.22&&(h=e.g)}}return[...h,.85,0,.1,2]},[0,.8,0]);for(let i of[-1,1])for(let s=0;s<24;s++){let r=-1.78+s*.1548;n.sph(.035,[.8,.4,.07,.95,0,0,2],[r,.79,i*2.47],1,6),n.cyl(.012,.04,.24,[.74,.36,.06,.95,0,0,2],[r,.68,i*2.49],0,6)}for(let i of[-1,1])for(let s of[-1,1])n.sph(.11,[1,.6,.16,.25,1,0,2],[i*1.86,.8,s*2.46],1,12),n.cyl(.02,.1,.44,[.4,.02,.05,.6,0,0,2],[i*1.88,.54,s*2.48],0,10);return{h:.81,hv:.22,sp:"gold",wave:1,gl:[[0,1.4],[0,-1.4]],gc:3}},wall(n){let t=[.44,.012,.01,.25],e=[1,.6,.15,.22,1],i=[.055,.03,.022,.4],s=[.02,.26,.17,.35];for(let r of[-1,1])for(let a of[-1.36,1.36]){rl.wheel(n,r*1.72,a,.68,.24,t,i,e,6);for(let l=0;l<12;l++){let o=l*.5236;n.sph(.035,[1,.62,.16,.2,1,0,1],[r*1.86,.68+Math.sin(o)*.6,a+Math.cos(o)*.6],1,8)}}for(let r of[-1.36,1.36])n.cyl(.09,.09,3.3,i,[0,.68,r],[0,0,Math.PI/2],12);n.box(3,.26,4.2,t,[0,.98,0],0,.05),n.box(3.24,.09,4.4,i,[0,1.14,0],0,.03);for(let r=0;r<8;r++)n.box(3,.03,.5,r%2?[.3,.1,.04,.4]:[.36,.13,.05,.4],[0,1.195,-1.85+r*.53],0,.01);for(let r of[-1,1]){n.box(.1,.1,4.4,e,[r*1.6,1.19,0],0,.03);for(let a of[-2,-.7,.7,2])n.cyl(.055,.055,.52,t,[r*1.56,1.44,a],0,12),n.sph(.085,e,[r*1.56,1.74,a],1,12);n.box(.07,.07,4.1,t,[r*1.56,1.62,0],0,.02),n.box(.06,.05,4.1,s,[r*1.56,1.42,0],0,.015),n.cyl(.04,.035,3.2,i,[r*1.5,2.6,-2.05],0,10),n.sph(.09,e,[r*1.5,4.24,-2.05],[1,1.5,1],12);{let a=new ri(1.25,1.9,12,10);n.add(a,(l,o,h)=>Math.min(.625-Math.abs(l),.95-Math.abs(o))<.09?[1,.6,.15,.5,.5,.05,3]:Math.hypot(l,o)<.34&&Math.hypot(l,o)>.22||Math.hypot(l,o)<.1?[1,.6,.15,.5,.5,.05,3]:r>0?[.44,.012,.01,.7,0,.05,3]:[.02,.24,.16,.7,0,.05,3],[r*1.5+r*.66,3.15,-2.05])}n.sph(.2,[1,.1,.03,.5,0,1.3],[r*1.56,1.02,2.42],[1,.82,1],18),n.cyl(.1,.1,.05,e,[r*1.56,1.19,2.42],0,14),n.cyl(.1,.1,.05,e,[r*1.56,.85,2.42],0,14),n.cyl(.012,.03,.22,[.9,.05,.03,.6],[r*1.56,.72,2.42],0,8)}n.box(3.2,.4,.12,t,[0,1,2.16],0,.04),n.box(3.26,.05,.15,e,[0,1.21,2.16],0,.015),n.box(3.26,.05,.15,e,[0,.79,2.16],0,.015);for(let r=0;r<5;r++)n.tor(.13,.022,e,[-1+r*.5,1,2.23],0,24,6),n.sph(.05,r%2?s:e,[-1+r*.5,1,2.23],[1,1,.5],10);return{h:1.21,R:.68,Z:1.36,sp:"dust"}}},Oi={snow:{n:"The Ice Giant",w:{J:3,S:2,R:2,B:3,D:1},c:[.45,.75,1.1],h:.5},jungle:{n:"The Stone Guard",w:{J:2,S:3,R:2,B:2,D:2},c:[.9,.75,.3],h:.5},neon:{n:"The Guard Robot",w:{J:2,S:3,R:2,B:2,D:3},c:[1.1,.35,.9],h:.5},sky:{n:"The Temple Guard",w:{J:2,S:3,R:3,B:1,D:2},c:[1.1,.85,.45],h:.5},coral:{n:"The Great Crab",w:{J:3,S:2,R:2,B:3,D:1},c:[1.1,.45,.3],h:.5},volcano:{n:"The Rock Giant",w:{J:2,S:2,R:2,B:4,D:1},c:[1.3,.42,.08],h:.5},forest:{n:"The Tree Giant",w:{J:3,S:3,R:2,B:2,D:1},c:[.5,.95,.65],h:.5},desert:{n:"The Sand Giant",w:{J:2,S:3,R:3,B:2,D:1},c:[1.1,.75,.35],h:.5},wall:{n:"The Clay Warrior",w:{J:2,S:2,R:2,B:1,D:4},c:[1.1,.5,.2],h:.5}}[se.id]||null,Yn=null;if(Oi){let n=Je.filter(e=>e.k==="spiral"&&!e.o.ice),t=n[n.length-1];t&&t.b-t.a>300&&(Yn=[t.a+70,Math.min(t.b-10,t.a+590)],Ja.push([Yn[0]-6,Yn[1]+6]),Ja.sort((e,i)=>e[0]-i[0]),Zn.push({s:Yn[0]+4,k:"boss"}),Zn.sort((e,i)=>e.s-i.s),se.WT.boss=[Oi.n,"Give him 3 hearts and he is your friend"])}var gs={st:0,got:0,z:2.62,mk:[],fl:[],reset(){this.kp=this.sv||0,this.sv=0,this.st=0,this.got=0,this.mk=[],this.fl=[],this.k=0,this.go=0,this.hh=null,this.ui()},init(n){if(!Oi||!n.userData_gi)return;let t=n.userData_gi,e=t.geometry,i=new pe;for(let p in e.attributes)p!=="an"&&i.setAttribute(p,e.attributes[p]);i.setIndex(e.index);let s=new qe(new Float32Array(4),4);i.setAttribute("an",s);let r=t.material,a=this.u={value:new Re(...Oi.c,0)},l=r.fragmentShader.replace("void main(){","uniform vec4 uBo;void main(){"),o=l.lastIndexOf("oC=vec4(air(c,vW)");l=l.slice(0,o)+"{float bf=pow(1.-max(dot(n,v),0.),2.6);c+=uBo.rgb*bf*.55;c=mix(c,c*1.15+vec3(1.5,.42,.55)*(.35+bf),uBo.w);}"+l.slice(o);let h=new Mn(i,new Gn({glslVersion:Fs,vertexShader:r.vertexShader,fragmentShader:l,uniforms:Object.assign({},r.uniforms,{uBo:a}),side:r.side,defines:Object.assign({},r.defines)}),1);h.frustumCulled=!1,h.count=0,h.layers.enable(2),h.userData.dm=t.userData.dm,n.add(h),this.mesh=h,this.an=s,this.m=new Jt,this.q=new cn,this.e=new pn,this.p=new B,this.vv=new B;let u=new Gd,f=this.c=rl[se.id](u);this.z=f.z||2.62;let d=(f.R||1).toFixed(3),m=(f.Z||1).toFixed(3);this.car=_e.mesh(n,u.geo(),1,{vm:"if(mt.w>.5&&mt.w<1.5){vec3 o=vec3(p.x,"+d+",sign(p.z)*"+m+");float C=cos(ip.x),S=sin(ip.x);vec3 q=p-o;p=o+vec3(0.,q.y*C-q.z*S,q.y*S+q.z*C);n=vec3(n.x,n.y*C-n.z*S,n.y*S+n.z*C);}else if(mt.w>1.5&&mt.w<2.5){float k=smoothstep(.55,2.3,length(p.xz));p.y+=k*(.13*sin(p.z*2.1+uTime*6.)+.07*sin(p.x*2.6-uTime*4.3));}else if(mt.w>2.5){float k=abs(p.x)-1.5;p.z+=k*.22*sin(p.y*2.2+k*3.-uTime*8.);p.z+=k*.35;}",fe:"c+=vC*vI.y;"})},ui(){let n=Pt("boss");if(!n)return;let t=this.st>=1&&this.st<=3&&!!this.go;n.classList.toggle("s",t),document.body.classList.toggle("bossy",t),t&&(Pt("bon").textContent=this.st===3?"A new friend":Oi.n,[...Pt("boh").children].forEach((e,i)=>e.classList.toggle("on",i<this.got)))},snd(n,t,e,i){let s=this.s-c.s;It.play(n,t*Math.max(.35,Math.min(1,1.25-s/60)),e,0,.03,i||0)},dust(n,t,e){$r(n,t,e,20)},free(){let n=Math.max(-1,Math.min(1,Math.round(c.lane)));return Math.random()<.36?n:[-1,0,1].filter(e=>e!==n)[Math.random()*2|0]},back:3.7,plan(){let n=Oi.w,t=this.n,e=0,i="J",s=Math.min(1,(en.x||0)/12.5);for(let h in n)e+=n[h];let r=Math.random()*e;for(let h in n)if((r-=n[h])<=0){i=h;break}i===this.lk&&Math.random()<.7&&(i=i==="S"?"J":"S"),i==="R"&&s<.12&&this.got<1&&(i="S"),t===0&&(i="S"),this.lk=i;let a=this.free(),l=Math.max(-1,Math.min(1,Math.round(c.lane)));Math.abs(a-l)>1&&(i==="B"||s<.35)&&(a=0),this.pl={k:i,f:a};let o=i==="J"||i==="D"||i==="R"?[-1,0,1]:[-1,0,1].filter(h=>h!==a);for(let h of o)this.mk.push({s:this.s-this.back,fo:1,x:h*we,t0:c.t,t1:c.t+this.T*.62,lo:i==="J"||i==="R"&&h===a})},strike(){let n=Le.userData.L,t=Le.userData.mk,e=n.length,{k:i,f:s}=this.pl,r=this.s-this.back,a=c.v,l=[-1,0,1].filter(f=>f!==s),o=(r+.42*c.s)/1.42;for(let f of this.mk)f.fo&&(f.fo=0,f.s=r);let h=f=>{t.b(o,f);let d=n[n.length-1];d.m=o,d.side=f||1;for(let m of this.mk)m.x===f*we&&Math.abs(m.s-r)<.1&&(m.s=o)};if(i==="J")for(let f of[-1,0,1])t.r(r,f,0);else if(i==="D")n.push({t:"a",s:r,r:Math.random()});else if(i==="S")for(let f of l)t.t(r,f);else if(i==="R"){for(let f of l)t.t(r,f);t.r(r,s,0)}else h(l[0]),Math.random()<.5?t.t(r,l[1]):h(l[1]);for(let f=e;f<n.length;f++){let d=n[f];d.b0=c.t,d.bs=1,d.t==="a"?d.bo=l3(3.5):(d.t!=="b"&&(d.s=r),d.z0=d.z,d.bo=c3)}let u=i==="J"||i==="R"?"arc":i==="D"?"low":"";for(let f=0;f<(u==="arc"?6:5);f++){let d;if(u==="arc"){let m=f/5;d=[r-a*.3+m*a*.6,.62+4.4*m*(1-m)*.98]}else d=[r-6+f*1.5+(u?.8:2),u?.42:.62];t.c(d[0],s,d[1],f===2?1:0,f*.42)}for(let f=e;f<n.length;f++)n[f].t==="c"&&(n[f].b0=c.t+(n[f].s>r?.25:0),n[f].y0=n[f].y,n[f].dy=-1.4);if(this.n>=1&&this.got+(this.hh?1:0)<3&&this.n-(this.lh??-2)>=(this.got?3:2)&&!this.hh){this.lh=this.n;let f=u==="arc";this.hh={s:r+(f?0:a*.26),x:s*we,y:f?1.72:.78,b:c.t+(f?.05:.3)}}},up(n){if(!Oi||!Yn)return;let t=this,e=c.s,i=Le&&Le.userData.L;if(!i)return;for(let o=t.mk.length-1;o>=0;o--)(t.mk[o].s<e-2||t.mk[o].x0&&c.t>t.mk[o].x0+.3)&&t.mk.splice(o,1);if(c.state!=="run"&&c.state!=="crash"){t.st&&c.state==="intro"&&t.reset(),t.draw(n);return}let s=Math.max(8,c.v),r=c.state==="run",a=Math.min(1,(en.x||0)/12.5),l=Math.min(1,t.got*.38+a*.45);if(!t.st)if(r&&e>Yn[0]-175&&e<Yn[1]-150){let o=e>Yn[0]-24;Object.assign(t,{st:1,got:t.kp||0,kp:0,n:-1,lh:-2,hh:null,t:0,y:0,s:o?e+Math.max(38,s*2.6):Yn[0]+8,x:0,v:0,go:0,wb:0,ar:.1,ex:1,gr:o?0:1,lk:"",rl:0,cd:0,gs:0,dw:0,pl:null})}else{t.draw(n);return}if(t.t+=n,t.wb=Math.max(0,(t.wb||0)-n*1.5),t.gr=Math.min(1,t.gr+n*2.5),t.st===1&&(t.go?(t.ar=Wt(t.ar,1,1-Math.exp(-7*n)),t.t>1.05&&(t.st=2,t.t=0,t.n=0,t.T=1.2,t.pl=null)):(t.ar=Ae(t.ar,.12+.1*Math.sin(c.t*1.6),4,n),t.s-e<s*2.05&&(t.go=1,t.t=0,t.ui(),t.snd("roar",.5,.8),t.snd("rock",.55,.5,.05),c.shake=Math.max(c.shake,.35)))),t.go&&t.st<4){let o=Wt(1.6,1.46,l),h=e+Math.max(25,s*o)+1.2*Math.sin(c.t*.9),u=r||t.s-e<26?c.v+(h-t.s)*1.3:0;u=Math.max(0,Math.min(c.v*1.7+6,u)),t.v=Ae(t.v,u,t.st===1?2.6:6,n)}if(t.st<4&&(t.s+=t.v*n),t.rl+=t.v*n,t.st===2&&r){let o=t.t/t.T;if(o>.34&&!t.pl&&!t.sk&&t.plan(),t.ar=o<.34?Wt(t.ar,.12,1-Math.exp(-10*n)):o<.8?Wt(.12,1,Fe(qt((o-.34)/.42))):1+.999*qt((o-.82)/.18),t.sk&&t.pl){t.pl=null;for(let h of t.mk)h.fo&&(h.fo=0,h.x0=c.t)}o>=1&&(t.pl&&(t.strike(),t.dw=1,c.shake=Math.max(c.shake,.2),t.snd("rock",.6,.8)),t.pl=null,t.sk=0,t.n++,t.t=0,t.T=Wt(1.3,.94,l))}else t.st===3&&(t.ar=Ae(t.ar,1+.6*Math.sin(c.t*7),8,n),t.gift());if((t.st===2||t.st===3)&&e>Yn[1]-s*2.4&&t.leave(),t.st===4){let o=t.t/2.7;t.v=Ae(t.v,s*1.55,2,n),t.s+=t.v*n,t.y=30*Math.pow(o,2.1),t.ar=Ae(t.ar,1+.5*Math.sin(c.t*6),6,n),t.ex=1-Fe(qt((o-.62)/.38)),o>=1&&(t.st=5,t.go=0,t.ui())}if(t.dw=Math.max(0,(t.dw||0)-n*3.2),t.hh){let o=t.hh,h=o.s-e;r&&h<.9&&h>-1.1&&Math.abs(o.x-c.x)<1&&Math.abs(o.y-.55-c.y)<1.25?(t.hh=null,t.fl.push({t:0,s:e+.6,x:c.x,y:c.y+.9}),c.joy=1,c.bump=1.6,It.play("gem",.6,1.12),It.play("c1",.4,It.note(4),0,0,.06),ii(["A heart for the giant","One more","The last heart"][Math.min(2,t.got)]),ci("heart")):h<-3&&(t.hh=null)}for(let o=t.fl.length-1;o>=0;o--){let h=t.fl[o];if(h.t+=n/.52,h.t>=1){if(t.fl.splice(o,1),t.got=Math.min(3,t.got+1),t.wb=1,t.st===2&&t.t/t.T<.9&&(t.sk=1),t.ui(),It.play("save",.5,[1,1.12,1.26][t.got-1]),!window.LITE){let u=$n.userData,f=u.R;for(let d=0;d<46;d++)u.add(t.s-.6,t.x+(f()-.5)*1.2,t.y+5+(f()-.5)*2,t.v-2-f()*7,(f()-.5)*9,(f()-.2)*7,.03+f()*.05,.5+f()*.6,2,.4,.9,.5)}t.got>=3&&t.st===2&&t.friend()}}for(let o of i){if(o.y0!==void 0){let h=(c.t-o.b0)/.3;o.y=h>=1?o.y0:o.y0+(1-qt(h))**2*(o.dy||-1.4),h>=1&&(o.y0=void 0)}if(o.z0!==void 0){let h=qt((c.t-o.b0)/.3);o.z=o.z0*(.22+.78*h),h>=1&&(o.z=o.z0,o.z0=void 0)}}t.draw(n)},friend(){let n=this;if(n.st!==2)return;n.st=3,n.t=0,n.gs=n.s;for(let e of n.mk)e.x0=c.t;n.hh=null,n.pl=null,n.ui(),ci("boss"),c.ess=(c.ess||0)+100,Wi(1,"+100"),ii(Oi.n+" is your friend"),It.play("v1",.5,1.1),It.play("c3",.5,1,0,0,.15),c.joy=2.4;let t=Le.userData.L;for(let e=t.length-1;e>=0;e--){let i=t[e];i.bs&&i.t!=="c"&&i.s>c.s+c.v*.55&&(window.LITE?t.splice(e,1):vu(i))}},gift(){let n=this,t=Le.userData.mk,e=Le.userData.L;for(;n.s-n.gs>1.9;){n.gs+=1.9;let i=n.gi=(n.gi||0)+1,s=e.length,r=n.gs-n.back,a=i%36;a<16?t.c(r,Math.sin(i*.22),.62,i%4===0?1:0,i*.4):a<26?(t.c(r,-1,.62,i%5===0?1:0,i*.4),t.c(r,1,.62,i%5===0?1:0,i*.4)):a<34&&t.c(r,0,.62,i%3===0?2:1,i*.4);for(let l=s;l<e.length;l++)e[l].b0=c.t,e[l].y0=.62,e[l].dy=3.2,e[l].y=3.8;i%6===0&&It.play("c2",.18,1,0,.03)}},leave(){let n=this;n.st=4,n.t=0,n.hh=null,n.pl=null;for(let t of n.mk)t.fo&&(t.fo=0,t.x0=c.t);n.got<3?ii("He lets you pass"):It.play("v0",.4,1.1),It.play("whoosh",.4,.7),n.go=0,n.ui()},draw(n){if(window.LITE||!this.mesh)return;let t=this,e=t.mesh,i=t.s-c.s,s=t.st>0&&t.st<5&&i<172&&i>-30,r=s&&t.st>=1&&(t.go||t.st>1);t.k=Ae(t.k||0,r&&t.st<=3&&c.state==="run"?1:0,2.2,n);for(let v of t.mk)v.fo&&(v.s=t.s-t.back),_e.put(_e.mark,v.s,v.x,0,{sl:1,k:[.86,1,.86*(v.lo?.8:1)],ip:[0,qt((c.t-v.t0)/(v.t1-v.t0)),qt((c.t-v.t0)/.12)*(v.x0?qt(1-(c.t-v.x0)/.3):1),0]});if(t.hh){let v=t.hh,y=qt((c.t-v.b)/.3),b=v.y+.08*Math.sin(c.t*3.4),w=y*(1+.07*Math.sin(c.t*7));y>0&&(_e.put(_e.heart,v.s,v.x,b,{ry:c.t*2.1,k:w*1.12,ip:[1,0,0,0]}),_e.put(_e.halo,v.s,v.x,b,{k:1.15*w,ip:[0,1,.75,0]}),_e.put(_e.halo,v.s,v.x,1.5,{k:[.55*w,1.6,1],ip:[0,1,.55,1]}))}for(let v of t.fl){let y=Fe(qt(v.t)),b=Wt(v.s,t.s-.5,y),w=Wt(v.x,t.x,y),S=Wt(v.y,t.y+5,y)+Math.sin(y*Math.PI)*1.6;_e.put(_e.heart,b,w,S,{ry:c.t*9,k:.95+.5*y,ip:[1.25,0,0,0]}),_e.put(_e.halo,b,w,S,{k:1.5,ip:[0,1.2,.9,0]});let M=$n.userData;for(let x=0;x<2;x++)M.add(b,w,S,c.v*.4,(M.R()-.5)*1.4,(M.R()-.5)*1.4,.02+M.R()*.03,.35+M.R()*.3,2,.3,1,.2)}if(e.visible=s,!s){e.count=0;return}e.count=1;let a=t.c,l=t.wb||0,o=Fe(qt((172-i)/28))*(t.ex??1)*Fe(t.gr),h=t.s,u=a.hv?a.hv+.06*Math.sin(c.t*2.3):.012*Math.sin(t.rl*3.1)+.01*Math.sin(t.rl*5.3),f=-.07*Math.sin(Math.min(1,t.dw)*Math.PI),d=Math.max(-.09,Math.min(.09,nt.k(h)*t.v*.1))+.018*Math.sin(c.t*1.9),m=t.st===4?Math.min(.34,t.t*.22):.018*Math.sin(c.t*2.6)-f*.4,p=t.y+u*(a.hv?1:qt(t.v/8))+f;if(_e.put(t.car,h,t.x,p,{sl:1,rx:m,rz:d,k:o*1.3,ip:[-(t.rl/(a.R||1))%6.28318,t.st===3?.1:0,0,0]}),a.gl&&o>.5)for(let[v,y]of a.gl)_e.put(_e.halo,h-y*1.3,t.x+v*1.3,p+(a.hv?.12:1.6),{k:(a.hv?1:.9)*(1+.08*Math.sin(c.t*19+v*3)),ip:[a.gc,1.2,.55*o,0]});let _=a.h*1.3*o,g=t.z*o*(1+.05*l*Math.sin(c.t*30));Zt(h,t.x,nt.bump(h,t.x)-.03+p+_,t.p),t.e.set(-m*.6,nt.yaw(h)+Math.PI+Math.atan2(c.x-t.x,Math.max(i,6))+.14*l*Math.sin(c.t*22),d*.8+.06*l*Math.sin(c.t*17),"YXZ"),t.m.compose(t.p,t.q.setFromEuler(t.e),t.vv.set(g,g,g)),e.setMatrixAt(0,t.m),e.instanceMatrix.needsUpdate=!0,t.an.setXYZW(0,c.t*1.3,Math.min(1.999,Math.max(0,t.ar||0)*(1-.8*l)),0,0),t.an.needsUpdate=!0;{let v=t.u.value,y=t.st>=3?1:0;v.x=Ae(v.x,y?1.1:Oi.c[0],3,n),v.y=Ae(v.y,y?.75:Oi.c[1],3,n),v.z=Ae(v.z,y?.35:Oi.c[2],3,n),v.w=Ae(v.w,l*.55,12,n)}if(t.v>3&&t.st<4&&i<60){let v=gn.userData.R,y=gn.userData.add,b=$n.userData,w=a.sp,S=t.em=(t.em||0)+n*(w==="snow"?70:w==="dust"||w==="leaf"?38:30);for(let M=0;M<Math.floor(S);M++){let x=v()<.5?-1:1,T=t.x+x*(1.95+v()*.35);if(w==="fire"?b.add(h+(v()<.75?2.35:-1.9),t.x+x*1.88,p+2.95,t.v*.7,(v()-.5)*1,1.5+v()*2,.08+v()*.1,.3+v()*.35,0,2,1,1.6):(w==="neon"||w==="wind"||w==="gold"||w==="water")&&b.add(h+(v()-.5)*3.6,T-x*v()*1.2,p+.25,t.v*.55,(v()-.5)*1.6,-.4-v(),.02+v()*.03,.35+v()*.4,2,.3,1,.4),w!=="neon"&&w!=="gold"&&w!=="wind"&&w!=="fire"){Zt(h-2.2,T,nt.bump(h,T)+.08,$t);let R=nt.th(h),E=t.v*.35;y($t.x,$t.y,$t.z,Math.sin(R)*E+x*Math.cos(R)*(1+v()*1.6),.6+v()*(w==="snow"?2.6:1.3),-Math.cos(R)*E+x*Math.sin(R)*(1+v()*1.6),(w==="snow"?.2:.15)+v()*.16,.45+v()*.4,0,.5,2.2,-2.6,2.4),w==="snow"&&v()<.6&&y($t.x,$t.y,$t.z,Math.sin(R)*E+x*Math.cos(R)*(1+v()*3),1.4+v()*3,-Math.cos(R)*E+x*Math.sin(R)*(1+v()*3),.02+v()*.035,.5+v()*.4,1,.95,0,-9.5,.5)}}t.em=S%1}if(t.st<4)for(let v=0;v<3;v++){let y=c.t*1.5+v*2.094,b=v<t.got,w=p+_+2.8*t.z*o+.12*Math.sin(y*2),S=h+Math.sin(y)*1.75,M=t.x+Math.cos(y)*1.75;_e.put(_e.heart,S,M,w,{ry:-y+1.57,k:(b?1.45:1)*o,ip:[b?1.1:.16,v,0,0]}),b&&_e.put(_e.halo,S,M,w,{k:1.3,ip:[0,1,.6,0]})}}},c3=(n,t)=>{let e=(c.t-n.b0)/.42;if(e<1){e=Math.max(0,e);let i=1-e,s=nt.th(n.s),r=3*i;t.x+=Math.sin(s)*r,t.z-=Math.cos(s)*r,t.y+=4.6*(1-e*e)+.8*Math.sin(e*Math.PI)}else n.ld_||(n.ld_=1,n.t!=="b"&&$r(n.s,n.x??n.l*we,.8,9))},Bs={snow:["pad","Snow ramp","Run over it for a very long jump"],jungle:["old","Old stones","The road breaks where you see cracks"],neon:["car","Hover cars","They are slow. Change lane or jump over"],sky:["pad","Warm wind","Run into the rings and glide"],coral:["cur","Fast current","The bright lane carries you faster"],volcano:["fall","Falling rocks","Keep away from the red rings"],forest:["bug","Fireflies","Follow them, they know the safe way"],desert:["cry","Crystals","They grow where the road glows"],wall:["pad","Big drums","Bounce from drum to drum"]}[se.id]||null;{let n=se.WHY,t=se.GT,e={jungle:["old",["The road broke under you","Old stones","Change lane when you see cracks."],["The road breaks here","side"]],neon:["car",["You ran into a hover car","Hover car","Change lane, or jump over it."],["Hover car","side"]],volcano:["fal",["A rock was in the way","Falling rock","Look at the red rings on the road."],["Falling rock","side"]],desert:["cry",["You ran into a crystal","Crystal","Keep away from the glowing rings."],["Crystal","side"]]}[se.id];e&&n&&t&&(n[e[0]]=e[1],t[e[0]]=e[2]),Bs&&(se.WT.sp=[Bs[1],Bs[2]])}var Tl={nx:0,cnt:0,see:0,PV:{snow:{vy:10.4,g:17},sky:{vy:8.6,g:7.6},wall:{vy:10,g:20}}[se.id],reset(n){this.nx=n+120+Math.random()*50,this.cnt=0,this.run=null,c.gl=0,c.cu=0;for(let t=Zn.length-1;t>=0;t--)Zn[t].k==="sp"&&Zn.splice(t,1);try{this.see=+localStorage.getItem("md_sp_"+se.id)||0}catch{}},ok(n,t){if(t>ke-80)return!1;for(let e=n-4;e<=t+6;e+=5){let i=nt.zone(e);if(!(i==="ridge"||i==="down"||i==="climb"||i==="roof")||nt.nofly(e)||nt.lake(e)>.02||nt.slide(e)>.02||nt.cable(e))return!1}if(Wa&&t>Wa.a-26&&n<Wa.b+10)return!1;for(let e of El)if(n<e+7&&t>e)return!1;return!0},gen(n,t,e,i){if(Yn&&n>Yn[0]-12&&n<Yn[1]+8)return[Yn[1]+9,Yn[1],0];if(!Bs||n<this.nx)return 0;let s=Rl(n-4)*(1-Math.max(-.3,Math.min(.18,nt.dY(n)))*.55)*1.03,r=Bs[0],a=n,l=Le?Le.userData.L:this.U.userData.L,o=(Le||this.U).userData.mk,h=l.length,u=Math.random,f=y=>y[Math.floor(u()*y.length)],d=y=>[-1,0,1].filter(b=>b!==y),m=r==="pad"?s*(se.id==="wall"?3.4:se.id==="sky"?2.9:1.9):r==="car"?s*3.2:r==="cur"?s*3:r==="old"?s*2.4:r==="bug"?s*4.6:s*3.2;if(!this.ok(a,a+m))return this.nx=n+14,0;let p=a,_=e,g=Math.min(1,i/34+(en.x||0)/18),v=(y,b,w,S)=>{for(let M=0;M<S;M++)o.c(y+(b-y)*M/Math.max(1,S-1),w,.62,M===S-1?1:0,M*.42)};if(r==="pad"){let y=this.PV,b=y.g,w=y.vy,S=2*w/b,M=e;if(se.id==="wall"){let x=s*1,T=M;a+=s*.15,v(a-8,a-2,M,4);for(let R=0;R<3;R++){let E=T,L=a+R*x,G=R<2&&g>.4&&u()<g*.8?f(d(E).filter(V=>Math.abs(V-E)<2)):E;l.push({t:"p",nd:1,s:L,l:E,x:E*we,vy:w,g:b,nx:R<2?L+x:0,i:R,y0:.22});let P=L+x*.5,F=w*w/2/b;for(let V=0;V<7;V++){let A=(V+.5)/7;o.c(L+x*A,E+(G-E)*Fe(qt((A-.15)/.7)),.62+.2+4*A*(1-A)*F,V===3?2:1,V*.42)}let z=d(E);if(o.t(P,E),u()<.55?o.t(P,z[0]):o.r(P,z[0],0),o.r(P,z[1],0),G!==E){for(let V=l.length-1;V>=h;V--)if(l[V].t==="t"&&l[V].l===G&&Math.abs(l[V].s-P)<2){l.splice(V,1),o.r(P,G,0);break}}T=G}p=a+3*x+1,_=T}else{let x=s*S;a+=s*.15,l.push({t:"p",nd:1,s:a,l:M,x:M*we,vy:w,g:b,y0:se.id==="snow"?.5:.05}),v(a-8.5,a-2.4,M,4);let T=w*w/2/b,R=se.id==="sky",E=d(M),L=R?f(d(M).filter(P=>Math.abs(P-M)<2)):M,G=R?17:11;for(let P=0;P<G;P++){let F=(P+.7)/(G+.4),z=R?M+(L-M)*(Fe(qt((F-.22)/.2))-Fe(qt((F-.62)/.2))):M;o.c(a+x*F,z,.62+(R?.05:.4*(1-F))+4*F*(1-F)*T,P===G>>1?R?3:2:P%3===1?1:0,P*.42)}if(R){let P=f(E),F=E.find(V=>V!==P);o.t(a+x*.27,M),o.t(a+x*.27,P),o.r(a+x*.27,F,0),o.t(a+x*.55,-1),o.t(a+x*.55,1);let z=f([-1,1]);o.t(a+x*.82,z),o.r(a+x*.82,-z,1)}else{let P=f(E),F=E.find(z=>z!==P);o.t(a+x*.42,M),o.t(a+x*.42,P),o.r(a+x*.42,F,0),g>.3&&(o.t(a+x*.58,M),o.r(a+x*.62,P,0))}p=a+x+1,_=M}}else if(r==="old"){let y=f([-1,1]),b=g>.35?3:2,w=s*Wt(1.02,.8,g);a+=4;for(let S=0;S<b;S++){let M=a+S*w,x={t:"w",s:M,x:-y*1.55,hw:2.45,h0:1.6+u()*.5+s*.02,hl:.02,wt:0,cr:1,gk:"old",wy:"old"};window.LITE&&(x.hl=x.h0),l.push(x),v(M-3.2,M+2.6,y,5),p=M+x.h0,_=y,y=-y}}else if(r==="car"){let y=e,b=g>.45?3:2;a=Math.max(a,t+Math.max(24,s*1.25));for(let w=0;w<b;w++){let S=a+w*s*.82,M=w%2||g>.6&&w===2?f(d(y)):null;for(let T of M===null?[y]:[y,M])l.push({t:"t",nd:1,car:1,m:S,s:S,l:T,x:T*we,r:u(),z:1,k:0,hh:1,gk:"car",wy:"car",cc:Math.floor(u()*3)});let x=[-1,0,1].filter(T=>T!==y&&T!==M);y=f(x),v(S-3,S+4,y,5),p=S+2}_=y}else if(r==="cur"){let y=e,b=s*2.7;a+=2,l.push({t:"k",nd:1,s0:a,s:a+b,l:y,x:y*we});for(let S=0;S<24;S++)o.c(a+2+(b-3)*S/23,y,.62,S===23?2:S%6===5?1:0,S*.4);let w=d(y);for(let S=0;S<3;S++){let M=a+b*(.2+.3*S),x=w[S%2],T=w[1-S%2];o.t(M,x),u()<.5&&o.r(M,T,0)}p=a+b+s*.15,_=y}else if(r==="fall"){let y=e,b=g>.4?5:4,w=s*Wt(.78,.6,g);a+=s*.35;let S=e;for(let M=0;M<b;M++){let x=a+M*w,T=g>.25&&M%2===1,R=T?d(S=f(d(S).concat(S))):[S];for(let E of R){o.r(x,E,1);let L=l[l.length-1];L.s=x,L.fa=1,L.nd=1,L.z=1,L.a0=u()*6,L.gk="fal",L.wy="fal"}T||(S=f(d(S))),o.c(x,S,.62,M%2,0),o.c(x+1.5,S,.62,0,.4),p=x}_=S}else if(r==="cry"){let y=g>.45?4:3,b=s*Wt(1,.78,g),w=e;a+=s*.35;for(let S=0;S<y;S++){let M=a+S*b;w=f(d(w).concat(w));for(let x of d(w)){o.t(M,x);let T=l[l.length-1];T.cy=1,T.nd=1,T.gk="cry",T.wy="cry",T.hs2=u()*6}v(M-3.4,M+1.6,w,4),p=M}_=w}else if(r==="bug"){let y=g>.4?5:4,b=s*Wt(1,.7,g),w=e,S=[[a-s*.9,w]];a+=s*.2;for(let x=0;x<y;x++){let T=a+x*b;w=f(d(w).filter(E=>Math.abs(E-w)<2).concat(x?[w]:[]));let R=0;for(let E of d(w))R++||u()<.6?o.t(T,E):o.r(T,E,1);S.push([T-b*.34,w],[T+1.5,w]),p=T}S.push([p+s*.5,w]);for(let x=S[1][0]-b*.4;x<p+3;x+=2.9)o.c(x,$h(S,x),.62,1,x*.3);let M=l[l.length-1];M.g=2,l.push({t:"q",nd:1,s:p+s*.5,s0:S[0][0],P:S}),_=w}return this.cnt++,this.nx=p+s*(6.5+6*u())+(this.cnt===1?0:30),this.see<3&&!window.LITE&&(Zn.push({s:a,k:"sp"}),Zn.sort((y,b)=>y.s-b.s)),[p+s*Math.max(.62,iu(i)),p,_]},go_(n){if(ci("sp"),c.spn=(c.spn||0)+1,n!==this.lsee){this.see++;try{localStorage.setItem("md_sp_"+se.id,this.see)}catch{}}},up(n){let t=Le&&Le.userData.L;if(!t||!Bs)return;let e=Bs[0],i=c.s,s=Math.max(6,c.v),r=window.LITE,a=c.state==="run";(c.ground||c.flyT>0||!a)&&(c.gl=0);let l=0;for(let o of t)if(o.t==="p"){let h=o.s-i,u=a&&!o.d&&!c.sw&&!(c.flyT>0)&&Math.abs(o.x-c.x)<.95;if(u&&se.id==="snow"&&h<1.1&&h>-1.1&&c.y<.62){let f=qt((1.1-h)/2.2);c.y=Math.max(c.y,.55*Math.pow(f,1.6)),c.vy=Math.max(c.vy,0),c.ground=!0,c.rollT=c.roll=0,h<-.75&&this.jump(o)}else u&&se.id!=="snow"&&h<.45&&h>-1&&c.y<.55&&c.vy<=.01&&this.jump(o);if(!r&&h<170){let f=o.hit?Math.exp(-(c.t-o.hit)*7)*Math.sin((c.t-o.hit)*38):0,d=Fe(qt((170-h)/20));_e.put(this.m,o.s,o.x,0,{sl:1,k:[d,d*(1+.25*f),d],ip:[o.hit?Math.exp(-(c.t-o.hit)*3):0,o.s*.37%1,0,0]}),se.id==="sky"&&h<90&&_e.put(_e.halo,o.s,o.x,1.7,{k:[1.05,2.3,1],ip:[3,1.1,.55*Fe(qt((90-h)/25)),1]})}}else if(o.cr){let h=o.s-i,u=h/s;if(!r){let f=Fe(qt((1.22-u)/.34));if(o.hl=o.h0*Math.max(.01,f),f>0&&!o.go){o.go=1,c.shake=Math.max(c.shake,.24),It.play("rock",.6,.7);for(let d=0;d<3;d++)$r(o.s+(d-1)*1.1,o.x+(d-1)*.7,.8,8)}h<95&&h>-6&&_e.put(_e.mark,o.s,o.x,0,{sl:1,k:[o.hw+.45,1,o.h0+.75],ip:[1,qt((2.4-u)/1.2),qt((95-h)/20),f]}),h<0&&!o.sn&&a&&(o.sn=1,this.go_("old"+o.s))}}else if(o.car){let h=o.m-i;if(o.s=o.m-Math.min(h,150)*.3*(h>0?1:.55),!r&&h<84){let u=Fe(qt((84-h)/14));_e.put(this.m,o.s,o.x,.16+.05*Math.sin(c.t*3+o.r*9),{sl:1,k:u,rz:.02*Math.sin(c.t*2+o.r*7),ip:[o.cc,o.r,0,0]}),h<0&&!o.sn&&a&&(o.sn=1,this.go_("car"+o.m)),h<26&&!o.hk&&a&&(o.hk=1,It.play("whoosh",.3,.8))}}else if(o.t==="k")a&&i>o.s0&&i<o.s&&Math.abs(o.x-c.x)<1&&(l=1,o.on||(o.on=1,this.go_("cur"+o.s),It.play("whoosh",.4,1.1),c.joy=1));else if(o.fa&&!r){let h=(o.s-i)/s;if(h<2.2){let u=h-.8,f=u>0?Math.min(60,u*u*26+u*9):0;if(_e.put(this.m,o.s,o.l*we,f+.2,{ry:o.a0,rx:u>0?u*7:0,k:qt((2.2-h)/.15),ip:[u>0?1:Math.exp(u*2.2),o.a0,0,0]}),u>0&&u<1.1){let d=$n.userData,m=d.R;for(let p=0;p<2;p++)d.add(o.s+(m()-.5)*.5,o.l*we+(m()-.5)*.5,f+.7+m()*.5,(m()-.5)*1.5,(m()-.5)*1.5,2+m()*3,.1+m()*.12,.25+m()*.3,p?1:0,2.2,1,1.5)}}if(h<2.7&&h>-.2){let u=qt((2.7-h)/1.9);h>.62&&_e.put(_e.mark,o.s,o.l*we,0,{sl:1,k:.95,ip:[3,u,qt((2.7-h)/.25),0]}),h<=.8&&!o.dn&&(o.dn=1,$r(o.s,o.l*we,1,22),c.shake=Math.max(c.shake,.22),It.play("rock",.55,.85+.2*Math.random()),o.sn||(o.sn=1,this.go_("fal"+Math.round(o.s/60))))}}else if(o.cy&&!r){let h=(o.s-i)/s;h<2.6&&_e.put(_e.mark,o.s,o.x,0,{sl:1,k:.95,ip:[2,qt((2.6-h)/1.45),qt((2.6-h)/.25),0]}),h<2.6&&h>.95&&_e.put(_e.halo,o.s,o.x,1,{k:[.72,1.5,1],ip:[1,1,.5*qt((2.6-h)/.5)*qt((h-.95)/.2),1]});let u=1.15-h;if(u>0){let f=qt(u/.22),d=1-(1-f)*(1-f)*(1-2.3*f);o.go||(o.go=1,$r(o.s,o.x,.7,10),It.play("ice",.42,1.15+.2*Math.random()),c.shake=Math.max(c.shake,.1),o.sn||(o.sn=1,this.go_("cry"+Math.round(o.s/60)))),_e.put(this.m,o.s,o.x,-2.3*(1-d),{ry:o.hs2,k:[1,.94+.12*(o.r||0),1],ip:[Math.exp(-u*2),o.hs2,0,0]})}}else if(o.t==="q"&&!r&&a&&i>o.s0-s*1.2&&i<o.s){let h=i+Math.max(9.5,s*.62),u=$h(o.P,h+s*.22)*we,f=$n.userData;o.x=Ae(o.x??u,u,7,n);let d=Math.min(qt((i-o.s0+s*1.2)/6),qt((o.s-i)/8));for(let m=0;m<13;m++){let p=c.t*(1.5+m*.17)+m*2.4,_=.5+.5*Math.sin(c.t*(5+m*.4)+m*2);_e.put(_e.halo,h+Math.sin(p*1.3+m)*1.5-m*.34,$h(o.P,h-m*.34+s*.22)*we*.3+o.x*.7+Math.cos(p)*.55,.95+.55*Math.sin(p*1.7+m*1.1),{k:.2+.26*_,ip:[2,1.3+1.2*_,d,0]}),m%3===0&&_e.put(_e.halo,h+Math.sin(p*1.3+m)*1.5-m*.34,$h(o.P,h-m*.34+s*.22)*we*.3+o.x*.7+Math.cos(p)*.55,.95+.55*Math.sin(p*1.7+m*1.1),{k:.07,ip:[2,3,d,0]})}f.R()<.8&&f.add(h-1.2-f.R()*2,o.x+(f.R()-.5)*.7,.5+f.R()*.8,c.v*.35,(f.R()-.5)*.6,.2+f.R()*.4,.014+f.R()*.018,.6+f.R()*.7,2,.2,1,.3),o.on||(o.on=1,this.go_("bug"+o.s),It.play("pal",.35,1.15))}c.cu=Ae(c.cu||0,l,l?6:3,n),c.cu<.01&&(c.cu=0),this.strip&&!r&&this.flow(t,i)},jump(n){if(n.d=0,n.hit=c.t,n.used)return;n.used=1;let t=n.vy,e=n.g;if(n.nx){let i=Math.max(.6,Math.min(1.5,(n.nx-c.s)/Math.max(8,c.v)));t=e*i/2}c.vy=t,c.gl=e,c.y=Math.max(c.y,n.y0||.02),c.ground=!1,c.jb=0,c.dive=0,c.rollT=c.roll=0,c.joy=1.2,c.bump=1.6,n.i&&!1||this.go_("pad"+n.s),se.id==="wall"?(It.play("ball",.85,.62+.08*(n.i||0)),It.play("c1",.42,It.note([0,2,4][n.i||0]),0,0,.02),$r(n.s,n.x,.5,8)):se.id==="sky"?(It.play("fly",.55,1.1),It.play("jump",.4,.9)):(It.play("jump",.6,.85),It.play("whoosh",.4,1),$r(n.s+1,n.x,.9,20))},flow(n,t){let e=this.strip.geometry,i=e.attributes.position.array,s=e.attributes.uvx.array,r=60,a=null;for(let o of n)if(o.t==="k"&&o.s>t-6&&o.s0<t+150){a=o;break}if(!a){this.strip.visible=!1;return}this.strip.visible=!0;let l=this.sv||(this.sv=new B);for(let o=0;o<=r;o++){let h=a.s0+(a.s-a.s0)*o/r;for(let u=0;u<2;u++){let f=a.x+(u?.8:-.8);Zt(h,f,nt.bump(h,f)+.06,l);let d=(o*2+u)*3;i[d]=l.x,i[d+1]=l.y,i[d+2]=l.z,s[d]=u*2-1,s[d+1]=h,s[d+2]=o/r}}e.attributes.position.needsUpdate=!0,e.attributes.uvx.needsUpdate=!0,this.strip.material.uniforms.uOn.value=c.cu||0},init(n){if(this.U=n,!Bs)return;let t=Bs[0],e=new Gd,i=se.id;if(i==="snow"){let s=16,r=.8,a=f=>.56*Math.pow(f,1.6),l=[],o=[],h=new pe,u=(f,d,m,p)=>{let _=l.length/3;l.push(...f,...d,...m,...p),o.push(_,_+1,_+2,_,_+2,_+3)};for(let f=0;f<s;f++){let d=f/s,m=(f+1)/s,p=1.15-2.3*d,_=1.15-2.3*m,g=a(d),v=a(m),y=r+.16,b=.1;u([-r,g,p],[r,g,p],[r,v,_],[-r,v,_]),u([-y,-.1,p],[-r,g,p],[-r,v,_],[-y,-.1,_]),u([r,g,p],[y,-.1,p],[y,-.1,_],[r,v,_])}u([-r-.16,-.1,-1.15],[-r,a(1),-1.15],[r,a(1),-1.15],[r+.16,-.1,-1.15]),h.setAttribute("position",new Vt(l,3)),h.setIndex(o),h.computeVertexNormals(),e.add(h,(f,d,m)=>[.8,.86,.93,.55]);for(let f=0;f<3;f++)for(let d of[-1,1]){let m=.22+f*.24,p=1.15-2.3*m,_=a(m)+.018,g=Math.atan(.56*1.6*Math.pow(m,.6)/2.3);e.box(.46,.024,.13,[.95,.16,.03,.4,0,.35],[d*.17,_+.012,p],[g,d*.62,0],.01)}for(let f of[-1,1])e.cyl(.026,.022,1.25,[.06,.035,.02,.6],[f*1,.55,-.95],0,8),e.box(.36,.24,.02,[.85,.03,.03,.7,0,.1],[f*1+.19,1.03,-.95],0,.008),e.sph(.045,[1,.6,.1,.3,1],[f*1,1.19,-.95])}else if(i==="sky"){e.lat([[.62,0],[.6,.06],[.66,.1],[.8,.1],[.88,.06],[.9,0]],[.82,.8,.76,.35],0,0,48),e.tor(.73,.022,[1,.62,.16,.2,1,.15],[0,.105,0],[Math.PI/2,0,0],56,8);for(let s=0;s<8;s++){let r=s*.7854;e.sph(.045,[1,.6,.2,.15,0,1.4],[Math.cos(r)*.73,.11,Math.sin(r)*.73],1,10)}e.cyl(.6,.6,.02,[1,.52,.14,.3,0,.75],[0,.02,0],0,40);for(let s=0;s<4;s++)e.tor(.6,.03,[1,.6,.2,.4,0,1.3,5+s],[0,0,0],[Math.PI/2,0,0],44,6)}else if(i==="wall"){e.lat([[0,-.05],[.8,-.05],[.92,.02],[.95,.1],[.92,.18],[.82,.215]],[.42,.012,.01,.28],0,0,48),e.tor(.86,.03,[1,.6,.14,.22,1,.1],[0,.205,0],[Math.PI/2,0,0],56,8),e.cyl(.83,.83,.02,(s,r,a)=>{let l=Math.hypot(s,a);return l<.3?[.72,.03,.015,.45]:l<.36?[1,.6,.14,.3,1]:[.86,.74,.52,.55]},[0,.215,0],0,48);{let s=new kr(0,.83,48,12);s.rotateX(-Math.PI/2),e.add(s,(r,a,l)=>{let o=Math.hypot(r,l),h=Math.atan2(l,r);return o<.26?[.74,.03,.015,.45,0,.1]:o<.34?[1,.6,.14,.3,1,.1]:o>.72&&Math.cos(h*8)>.2?[.74,.03,.015,.45]:[.9,.78,.55,.55]},[0,.228,0])}for(let s=0;s<20;s++){let r=s*.31416;e.sph(.04,[1,.62,.16,.2,1,.12],[Math.cos(r)*.925,.1,Math.sin(r)*.925],1,10)}}else if(i==="neon"){e.box(1.46,.34,2.5,[.16,.17,.21,.22,.8],[0,.36,0],0,.15),e.box(1.18,.34,1.35,[.02,.025,.035,.06,.5],[0,.67,-.08],0,.16),e.box(1.52,.09,2.2,[.05,.055,.07,.4,.6],[0,.22,0],0,.04),e.box(1.3,.05,.06,[1,.03,.05,.3,0,2.6],[0,.44,1.23],0,.02),e.box(.9,.04,.05,[.35,.85,1,.3,0,1.6],[0,.42,-1.24],0,.02);for(let s of[-1,1])e.box(.05,.05,2,[1,1,1,.3,0,1.8,3],[s*.76,.24,0],0,.02),e.cyl(.13,.15,.3,[.1,.105,.13,.3,.8],[s*.46,.25,1.16],[Math.PI/2,0,0],20),e.cyl(.095,.095,.04,[1,1,1,.3,0,1.3,3],[s*.46,.25,1.32],[Math.PI/2,0,0],20),e.box(.16,.06,.34,[.16,.17,.21,.22,.8],[s*.66,.62,1.02],[.2,0,0],.03);e.box(1.44,.045,.3,[.1,.105,.13,.3,.8],[0,.8,1.08],[-.12,0,0],.02),e.box(.34,.1,.02,[.9,.9,.8,.5,0,.5],[0,.33,1.262],0,.01)}else if(i==="volcano"){let s=new zr(1,5),r=s.attributes.position;for(let a=0;a<r.count;a++){let l=r.getX(a),o=r.getY(a),h=r.getZ(a),u=1+.13*Math.sin(l*3.1+h*2.3)*Math.cos(o*2.7+l)+.06*Math.sin(l*7+o*6)*Math.cos(h*8-o*3)+.03*Math.sin(l*15+h*13)*Math.cos(o*16);r.setXYZ(a,l*u*.72,o*u*.5,h*u*.62)}s.computeVertexNormals(),e.add(s,[.075,.058,.055,.85],[0,.14,0]),e.soft()}else if(i==="desert"){let s=(o,h,u,f,d,m,p)=>{let _=[],g=6;for(let y=0;y<g;y++){let b=y/g*6.283+o*3,w=(y+1)/g*6.283+o*3,S=(L,G,P)=>[Math.cos(L)*f*P,G,Math.sin(L)*f*P],M=S(b,-.3,.9),x=S(w,-.3,.9),T=S(w,u*.7,1),R=S(b,u*.7,1),E=[f*.12,u,f*.08];_.push(...M,...R,...T,...M,...T,...x,...R,...E,...T)}let v=new pe;v.setAttribute("position",new Vt(_,3)),v.computeVertexNormals(),e.add(v,(y,b,w)=>{let S=qt(b/u);return[p[0]*(.5+.7*S),p[1]*(.5+.7*S),p[2]*(.6+.6*S),.08,.1,.1+.35*S*S]},[o,0,h],[d,0,m])},r=[.26,.045,.72],a=[.07,.17,.8],l=[.55,.05,.52];s(0,0,2.25,.33,.03,-.05,r),s(.38,.1,1.55,.23,.1,-.26,a),s(-.36,.06,1.75,.25,-.05,.24,l),s(.08,.36,1.15,.2,.3,-.04,a),s(-.14,-.34,1.35,.21,-.24,.08,r),s(.52,-.22,.85,.15,-.12,-.42,l),s(-.55,-.16,.8,.14,-.1,.46,a)}if(e.P.length&&(this.m=_e.mesh(n,e.geo(),i==="desert"||i==="volcano"?12:8,i==="sky"?{vm:"if(mt.w>4.5){float q=fract(uTime*.55+(mt.w-5.)*.25+ip.y);p.xz*=mix(1.15,.55,q);p.y+=.1+q*2.6;}",fe:"if(vM.w>4.5){float q=fract(uTime*.55+(vM.w-5.)*.25+vI.y);c=vC*(1.8*(1.-q)*smoothstep(0.,.12,q)+.25);}else c+=vC*vM.z*vI.x*2.;"}:i==="neon"?{fm:"if(vM.w>2.5){em=(vI.x<.5?vec3(.10,.85,1.1):vI.x<1.5?vec3(1.1,.12,.75):vec3(1.1,.62,.08))*vM.z*1.3;al=em*.1;}else if(vM.y>.75&&vM.x<.25)al=vI.x<.5?vec3(.20,.21,.26):vI.x<1.5?vec3(.42,.05,.10):vec3(.08,.13,.30);"}:i==="desert"?{fe:"{float f=pow(1.-max(dot(n,v),0.),2.);c+=vC*(f*.55+vI.x*1.6)+envSpec(reflect(-v,n),.08)*.22;}"}:i==="wall"?{fe:"c+=vC*vI.x*1.2;"}:i==="volcano"?{fe:"{vec3 q=vL*.42+vI.y*.37;float a=abs(texture(uNoise,q.xy+q.z*.6).b-.5)+abs(texture(uNoise,q.zy*1.3-q.x*.5).b-.5)*.8;float k=smoothstep(.10,.015,a);c+=vec3(3.4,.60,.04)*k*(.30+1.3*vI.x)+vec3(.9,.10,.004)*vI.x*.10;}"}:{})),t==="cur"){let s=new pe,r=61,a=[];s.setAttribute("position",new de(new Float32Array(r*6),3)),s.setAttribute("uvx",new de(new Float32Array(r*6),3));for(let o=0;o<r-1;o++){let h=o*2;a.push(h,h+1,h+2,h+1,h+3,h+2)}s.setIndex(a);let l=le({tr:!0,dw:!1,side:ye,u:{uOn:{value:0}},v:"in vec3 uvx;out vec3 vU,vW;void main(){vU=uvx;vec3 w=position;w+=normalize(uCam-w)*.10;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",f:"uniform float uOn;in vec3 vU,vW;void main(){float x=vU.x,s=vU.y;float ed=smoothstep(.70,.93,abs(x))*smoothstep(1.,.95,abs(x));float a1=texture(uNoise,vec2(x*.35,s*.045-uTime*.42)).b,a2=texture(uNoise,vec2(x*.9+.3,s*.11-uTime*.95)).g;float st=smoothstep(.50,.78,a1*.6+a2*.5);float ch=abs(fract((s-uTime*11.)*.22+abs(x)*.42)-.5);float cv=smoothstep(.34,.42,ch)*smoothstep(.72,.60,abs(x));float en=smoothstep(0.,.05,vU.z)*smoothstep(1.,.94,vU.z);vec3 c=vec3(.10,.95,1.)*(.22+.9*st+1.5*ed+1.25*cv)*(1.+.5*uOn);float a=(.34+.4*st+.5*ed+.5*cv)*en;float l=length(uCam-vW);a*=smoothstep(130.,95.,l);a=sat(a);oC=vec4(air(c,vW)*a,a*.8);}"});l.blending=Br,l.blendEquation=Ui,l.blendSrc=Fi,l.blendDst=ur,l.blendSrcAlpha=Oo,l.blendDstAlpha=Fi,this.strip=new Ie(s,l),this.strip.frustumCulled=!1,this.strip.renderOrder=1.4,n.add(this.strip)}}},$h=(n,t)=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0]){let i=n[e-1],s=n[e];return Wt(i[1],s[1],Fe(qt((t-i[0])/Math.max(.01,s[0]-i[0]))))}return n[n.length-1][1]};function $r(n,t,e,i){if(window.LITE)return;let s=gn.userData.R,r=gn.userData.add;Zt(n,t,nt.bump(n,t)+.08,$t);for(let a=0;a<i;a++){let l=a/i*6.283,o=(1.4+s()*2.2)*e;r($t.x+Math.cos(l)*.4*e,$t.y,$t.z+Math.sin(l)*.4*e,Math.cos(l)*o,.6+s()*1.8,Math.sin(l)*o,(.13+s()*.14)*e,.45+s()*.4,0,.55,2.3,-2.8,2.4)}for(let a=0;a<i*.5;a++)r($t.x+(s()-.5)*e,$t.y+.1,$t.z+(s()-.5)*e,(s()-.5)*5,2+s()*4,(s()-.5)*5,.02+s()*.03,.5+s()*.4,1,.95,0,-9.5,.5)}function h3(){if(se.id!=="snow"||!window.FAM||Xe&&!window.HUB)return;let n=window.HUB&&window.HUB.look?window.HUB.look.hero:"pip",t=Os("hero",n).k,e=Pt("kin");for(let s of window.FAM)s.look({hero:n});if(!e)return;let i=Pt("pin")&&Pt("pin").firstElementChild;e.style.overflow="visible",e.innerHTML=t&&i?'<svg x="0" y="4" width="19" height="19" viewBox="0 0 40 40" overflow="visible">'+i.innerHTML+'</svg><svg x="19" y="0" width="24" height="24" viewBox="0 0 40 40" overflow="visible">'+i.innerHTML+"</svg>":se.kin}var Al=[],u3=()=>{let n=Al;Al=[];for(let t of n)(t.k==="left"||t.k==="right"||c.t-t.t<.5)&&We[t.k]()},Ad=n=>{if(c.state==="intro"&&!c.wait&&!c.tl&&c.it>3.2){Al.length<6&&Al.push({k:n,t:c.t});return}We[n]()};function f3(){let n=null,t=0,e=document.body.classList,i={signal:Pl.signal,capture:!0},s=gu?18:26,r=()=>!(e.contains("home")||e.contains("pz")||e.contains("over")||e.contains("ldg")),a=(o,h)=>Math.abs(o)>Math.abs(h)?o<0?"left":"right":h<0?"up":"down",l=o=>{let h=n;if(!h||o.pointerId!==h.id||(n=null,h.n))return;let u=o.clientX-h.x,f=o.clientY-h.y,d=Math.max(Math.abs(u),Math.abs(f));if(d>=(h.b?14:8)&&(d>=s||o.timeStamp-h.t<420)){h.b&&(t=performance.now()+400),Ad(a(u,f));return}o.type==="pointerup"&&!h.b&&o.pointerType==="mouse"&&(ia()&&h.x>innerWidth/2?We.fire():We.fly())};addEventListener("pointerdown",o=>{let h=o.target,u=h===Id;if(u&&c.tl){We.skip();return}u&&c.state==="won"&&!c.gone&&(c.skip=1),!(!r()||!u&&(!h.closest||h.closest("#pz,#pau,#cfg,#res,#hub,#gear,#snd")))&&(n={id:o.pointerId,x:o.clientX,y:o.clientY,t:o.timeStamp,b:h.closest&&h.closest("button")?1:0,n:0,k:""})},i),addEventListener("pointermove",o=>{let h=n;if(!h||o.pointerId!==h.id)return;let u=o.clientX-h.x,f=o.clientY-h.y,d=Math.abs(u),m=Math.abs(f),p=Math.max(d,m);if(p<s)return;let _=a(u,f);if(h.n){if(_===h.k){h.x=o.clientX,h.y=o.clientY;return}if(p<46||p<1.7*Math.min(d,m))return}h.n++,h.k=_,h.x=o.clientX,h.y=o.clientY,h.b&&(t=performance.now()+500),Ad(_)},i),addEventListener("pointerup",l,i),addEventListener("pointercancel",l,i),addEventListener("click",o=>{performance.now()<t&&(o.stopPropagation(),o.preventDefault(),t=0)},i),addEventListener("contextmenu",o=>{r()&&o.preventDefault()},i)}async function d3(){if(!$s||Xe||!window.GFXA)return;let n=0;for(;$e>0&&n<3&&Mi<ml()*1.12;n++)zd($e-1),window.GFX=$e,Mi=1,await r1();n&&window.GFXA($e)}function p3(){let n=window.PACE.slow>5&&$e>0;if(n&&$s&&window.GFXA){let t=$e-1;return setTimeout(()=>{zd(t),window.GFX=t,window.GFXA&&window.GFXA(t)},60),!1}return n}(async()=>{let n=await mM();if(Zr)return;ie.uNoise.value=n.noise,T2(n.sky),fl.push(um($s?1536:2048),um($s?1024:2048)),ie.uSh0.value=fl[0].depthTexture,ie.uSh1.value=fl[1].depthTexture,li=V2(be),Ve.add(A2()),id=E2(n),Ve.add(id),jh=C2(n),Ve.add(jh),vr=B2(n,li);let t=null,e=o=>window.LOADP&&window.LOADP(o);if(await new Promise(o=>setTimeout(o,0)),await vr.userData.build(o=>e(.35+o*.55)),Zr)return;Jr=X2(n,vr);for(let o of Jr.children)o.isInstancedMesh||(o.userData.dm=Kh);Ve.add(Jr);for(let o of vr.children)o.layers.enable(2),o.userData.dm=Kh;Ve.add(vr),Qr=G2(li,n),Ve.add(Qr),_d=cM(n,li,Qr.userData.HO),Ve.add(_d),ms=q2(n,Jr),Ve.add(ms),Le=dM(n,Bm,ms),Ve.add(Le),Zs=pM(n),Zs&&Ve.add(Zs),Nt=new Qf(n,8),Ve.add(Nt.grp),window.PIP=Nt,hl=new Qf(n,5).grown(1.5,.74),ul=new Qf(n,5).grown(1.72,.72);for(let o of[hl,ul])o.grp.visible=!1,Ve.add(o.grp);if(window.FAM=[hl,ul],$n=sM(),Ve.add($n),$a=Q2(),Ve.add($a),ja=rM(),Ve.add(ja),Ml=oM(),Ve.add(Ml),gn=eM(),Ve.add(gn),hm=nM(),Ve.add(hm),Ve.add(s3()),ou=DM(),Ve.add(ou),Ve.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.layers.mask&4&&!o.userData.dm&&o.geometry.attributes.position){let h=o.geometry;if(h.isInstancedBufferGeometry)return;window.__DM&&console.log("plain shadow",o.parent?.type,h.attributes.position.count),o.userData.dm=Kh}o.userData.dm&&yd.push(o)}),uu=n,$m(),vn=iM(be),window.PP=vn,window.SETRS=ea,fu(),su("resize",()=>{fu(),Js=40}),r3(),a3(),window.LSTEP=o=>{Va(o),Le.userData.up(c.s,c.t)},window.STEP=(o,h=1/60)=>{for(let u=0;u<o;u++)Va(h),li.flush(c.s);Ba()},window.DRAW=()=>{Ba(),od()},window.UU=ie,window.BSS=gs,window.SPS=Tl,window.BZZ=Yn,window.SXX=_e,window.IT=Le,window.TUNE=Ai,window.HD=en,Xe&&(window.SC=Ve,window.PACER=wm,window.RSNOW=()=>[Xn,vs,ds]),Xe&&(window.SETSAVE=o=>{wn=o}),window.SPD=Rl,window.GAP=iu,window.TRK=nt,window.SNDX=It,window.PARTS=()=>({fx:gn,te:vr,pk:Jr,rk:typeof ms<"u"?ms:0,it:Le,sp:Qr,cl:id,mo:jh,sc:Ve}),window.POSF=Zt,window.CAM=re,window.RR=be,gM(),e(.95),await new Promise(o=>setTimeout(o,0)),Zr||(Va(1/60),Ba(),ZM(),Xe||(await r1(),await d3()),Zr)||(Xe||(c.wait=1),document.body.classList.add("on"),window.READY=1,window.GAME&&window.GAME.on&&window.GAME.on(),Xe))return;try{localStorage.removeItem("md_tier")}catch{}let i=await new Promise(o=>{let h=[],u=0,f=d=>{if(u&&h.push(d-u),u=d,h.length<16&&!document.hidden)requestAnimationFrame(f);else{h.sort((p,_)=>p-_),ei.hz=h.map(p=>+p.toFixed(1));let m=1e3/(h[4]||16.7);o(Math.max(24,Math.min(250,m)))}};requestAnimationFrame(f)});window.CAP30=i<36?1:0,window.HUB&&window.HUB.cap&&window.HUB.cap();let s=wm(i);window.PACE=s,It.prep();let r=0,a=0,l=o=>{if(Zr)return;if(requestAnimationFrame(l),document.hidden||window.HOLD){r=0;return}if(!s.due(o))return;if(Fn){r=0,Js>0&&(Js--,Ba(),od());return}let h=r?(o-r)/1e3:1/60;if(r=o,h<=0)return;let u=performance.now();Va(s.dt(h)),s.begin(),Ba(),od(),s.end(),c.state==="run"&&ei.cpu.length<4e3&&ei.cpu.push(performance.now()-u),s.tick(h,o),c.state==="run"&&o>a&&(a&&JM(),a=o+8e3)};requestAnimationFrame(l)})();})();
