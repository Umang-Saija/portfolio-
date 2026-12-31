(()=>{var Cu=0,Ac=1,Iu=2;var rs=1,Pu=2,Xs=3,wn=0,Xe=1,un=2,_i=0,qs=1,Qo=2,Rc=3,Cc=4,Wr=5;var as=100,Du=101,Nu=102,Uu=103,Fu=104,Xr=200,vi=201,Ou=202,Bu=203,Ic=204,Pc=205,zu=206,ku=207,Hu=208,Gu=209,Vu=210,Wu=211,Xu=212,qu=213,Yu=214,Ga=0,Va=1,Wa=2,As=3,Xa=4,qa=5,Ya=6,Za=7,Ao=0,Zu=1,$u=2,vn=0,Dc=1,Nc=2,Uc=3,Fc=4,Oc=5,Bc=6,zc=7;var kc=300,Mi=301,Fi=302,qr=303,Yr=304,$a=1e3,Xn=1001,Ja=1002,be=1003,Ro=1004;var Hc=1005;var Ue=1006,Ju=1007;var Bn=1008;var tn=1009,Gc=1010,Vc=1011,Ys=1012,Co=1013,zn=1014,ln=1015,Mn=1016,Io=1017,Po=1018,os=1020,Wc=35902,Xc=35899,qc=1021,Yc=1022,kn=1023,Zn=1026,ni=1027,Do=1028,No=1029,Oi=1030,Uo=1031;var Fo=1033,Zr=33776,$r=33777,Jr=33778,Kr=33779,Oo=35840,Bo=35841,zo=35842,ko=35843,Ho=36196,Go=37492,Vo=37496,Wo=37488,Xo=37489,jr=37490,qo=37491,Yo=37808,Zo=37809,$o=37810,Jo=37811,Ko=37812,jo=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,al=37820,ol=37821,ll=36492,cl=36494,hl=36495,ul=36283,dl=36284,ta=36285,fl=36286;var _r=2300,Ka=2301,ka=2302,gc=2303,xc=2400,_c=2401,vc=2402;var Ku=3200;var ea=0,ju=1,En="",Ke="srgb",Rs="srgb-linear",vr="linear",pe="srgb";var Ha=7680;var td=519,ed=512,nd=513,id=514,Zc=515,sd=516,rd=517,$c=518,Jc=519,ad=35044;var Kc="300 es",bn=2e3,Cs=2001;function Qf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Af={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Af.Float16Array=Float16Array);function Rf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function od(){let i=Mr("canvas");return i.style.display="block",i}var Yh={},Is=null;function jc(...i){let t="THREE."+i.shift();Is?Is("log",t,...i):console.log(t,...i)}function ld(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=ld(i);let t="THREE."+i.shift();if(Is)Is("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=ld(i);let t="THREE."+i.shift();if(Is)Is("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qn(...i){let t=i.join(" ");t in Yh||(Yh[t]=!0,Bt(...i))}function cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hd={[Ga]:Ga,[Wa]:Ya,[Xa]:Xa,[As]:qa,[Va]:Va,[Ya]:Wa,[Za]:Za,[qa]:As},$n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,ja=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Cf(i,t){return(i%t+t)%t}function Vl(i,t,e){return(1-e)*i+e*t}function pl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function If(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Pf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ah=class ah{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ah.prototype.isVector2=!0;var it=ah,Jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),L=Math.sin(v);g=Math.sin(g*v)/L,o=Math.sin(o*v)/L,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+_*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oh=class oh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};oh.prototype.isVector3=!0;var F=oh,Wl=new F,Zh=new Jn,lh=class lh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],L=s[4],M=s[7],E=s[2],S=s[5],x=s[8];return r[0]=a*_+o*v+l*E,r[3]=a*m+o*L+l*S,r[6]=a*g+o*M+l*x,r[1]=c*_+h*v+d*E,r[4]=c*m+h*L+d*S,r[7]=c*g+h*M+d*x,r[2]=u*_+f*v+p*E,r[5]=u*m+f*L+p*S,r[8]=u*g+f*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lh.prototype.isMatrix3=!0;var Gt=lh,Xl=new Gt,$h=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Df(){let i={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===En?vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rs]:{primaries:t,whitePoint:n,transfer:vr,toXYZ:$h,fromXYZ:Jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:$h,fromXYZ:Jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}var se=Df();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ps,to=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ps===void 0&&(ps=Mr("canvas")),ps.width=t.width,ps.height=t.height;let s=ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nf=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ql(s[a].image)):r.push(ql(s[a]))}else r=ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?to.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Uf=0,Yl=new F,Fe=class i extends $n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=Ue,a=Bn,o=kn,l=tn,c=i.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Zs(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $a:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $a:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=kc;Fe.DEFAULT_ANISOTROPY=1;var ch=class ch{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(c+1)/2,M=(f+1)/2,E=(g+1)/2,S=(h+u)/4,x=(d+_)/4,y=(p+m)/4;return L>M&&L>E?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=S/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ch.prototype.isVector4=!0;var me=ch,eo=class extends $n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yr=class extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var To=class To{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,_,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new To().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),a=1/ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,_=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ff,t,Of)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ei.crossVectors(n,pn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ei.crossVectors(n,pn)),Ei.normalize(),ua.crossVectors(pn,Ei),s[0]=Ei.x,s[4]=ua.x,s[8]=pn.x,s[1]=Ei.y,s[5]=ua.y,s[9]=pn.y,s[2]=Ei.z,s[6]=ua.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],L=n[7],M=n[11],E=n[15],S=s[0],x=s[4],y=s[8],A=s[12],Q=s[1],R=s[5],U=s[9],P=s[13],I=s[2],O=s[6],V=s[10],B=s[14],W=s[3],z=s[7],J=s[11],rt=s[15];return r[0]=a*S+o*Q+l*I+c*W,r[4]=a*x+o*R+l*O+c*z,r[8]=a*y+o*U+l*V+c*J,r[12]=a*A+o*P+l*B+c*rt,r[1]=h*S+d*Q+u*I+f*W,r[5]=h*x+d*R+u*O+f*z,r[9]=h*y+d*U+u*V+f*J,r[13]=h*A+d*P+u*B+f*rt,r[2]=p*S+_*Q+m*I+g*W,r[6]=p*x+_*R+m*O+g*z,r[10]=p*y+_*U+m*V+g*J,r[14]=p*A+_*P+m*B+g*rt,r[3]=v*S+L*Q+M*I+E*W,r[7]=v*x+L*R+M*O+E*z,r[11]=v*y+L*U+M*V+E*J,r[15]=v*A+L*P+M*B+E*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=l*f-c*u,L=o*f-c*d,M=o*u-l*d,E=a*f-c*h,S=a*u-l*h,x=a*d-o*h;return e*(_*v-m*L+g*M)-n*(p*v-m*E+g*S)+s*(p*L-_*E+g*x)-r*(p*M-_*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*o-n*a,L=e*l-s*a,M=e*c-r*a,E=n*l-s*o,S=n*c-r*o,x=s*c-r*l,y=h*_-d*p,A=h*m-u*p,Q=h*g-f*p,R=d*m-u*_,U=d*g-f*_,P=u*g-f*m,I=v*P-L*U+M*R+E*Q-S*A+x*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return t[0]=(o*P-l*U+c*R)*O,t[1]=(s*U-n*P-r*R)*O,t[2]=(_*x-m*S+g*E)*O,t[3]=(u*S-d*x-f*E)*O,t[4]=(l*Q-a*P-c*A)*O,t[5]=(e*P-s*Q+r*A)*O,t[6]=(m*M-p*x-g*L)*O,t[7]=(h*x-u*M+f*L)*O,t[8]=(a*U-o*Q+c*y)*O,t[9]=(n*Q-e*U-r*y)*O,t[10]=(p*S-_*M+g*v)*O,t[11]=(d*M-h*S-f*v)*O,t[12]=(o*A-a*R-l*y)*O,t[13]=(e*R-n*A+s*y)*O,t[14]=(_*L-p*E-m*v)*O,t[15]=(h*E-d*L+u*v)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,_=a*h,m=a*d,g=o*d,v=l*c,L=l*h,M=l*d,E=n.x,S=n.y,x=n.z;return s[0]=(1-(_+g))*E,s[1]=(f+M)*E,s[2]=(p-L)*E,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(u+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+L)*x,s[9]=(m-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ms.set(s[0],s[1],s[2]).length(),o=ms.set(s[4],s[5],s[6]).length(),l=ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cn.copy(this);let c=1/a,h=1/o,d=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,e.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=bn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===bn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Cs)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=bn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===bn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Cs)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};To.prototype.isMatrix4=!0;var ae=To,ms=new F,Cn=new ae,Ff=new F(0,0,0),Of=new F(1,1,1),Ei=new F,ua=new F,pn=new F,Kh=new ae,jh=new Jn,Kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jh.setFromEuler(this),this.setFromQuaternion(jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bf=0,tu=new F,gs=new Jn,hi=new ae,da=new F,cr=new F,zf=new F,kf=new Jn,eu=new F(1,0,0),nu=new F(0,1,0),iu=new F(0,0,1),su={type:"added"},Hf={type:"removed"},xs={type:"childadded",child:null},Zl={type:"childremoved",child:null},$l=!0,Jl=!0,on=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Kn,n=new Jn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Gt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=$l,this.matrixWorldAutoUpdate=Jl,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(eu,t)}rotateY(t){return this.rotateOnAxis(nu,t)}rotateZ(t){return this.rotateOnAxis(iu,t)}translateOnAxis(t,e){return tu.copy(t).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eu,t)}translateY(t){return this.translateOnAxis(nu,t)}translateZ(t){return this.translateOnAxis(iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?da.copy(t):da.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(cr,da,this.up):hi.lookAt(da,cr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(hi),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(su),xs.child=t,this.dispatchEvent(xs),xs.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hf),Zl.child=t,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(su),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl=t}};on.DEFAULT_UP=new F(0,1,0);var Yn=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gf={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function Kl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=Cf(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Kl(a,r,t+1/3),this.g=Kl(a,r,t),this.b=Kl(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=ud[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return se.workingToColorSpace(Je.copy(this),t),Math.round(ee(Je.r*255,0,255))*65536+Math.round(ee(Je.g*255,0,255))*256+Math.round(ee(Je.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Ke){se.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(In),t.getHSL(Ji),In.s===0&&(In.h=Ji.h),Ji.s===0&&(Ji.h=In.h);let n=Vl(In.h,Ji.h,e),s=Vl(In.s,Ji.s,e),r=Vl(In.l,Ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Nt;Nt.NAMES=ud;var Ri=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pn=new F,ui=new F,jl=new F,di=new F,_s=new F,vs=new F,ru=new F,tc=new F,ec=new F,nc=new F,ic=new me,sc=new me,rc=new me,Sr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),ui.subVectors(n,e),jl.subVectors(t,e);let a=Pn.dot(Pn),o=Pn.dot(ui),l=Pn.dot(jl),c=ui.dot(ui),h=ui.dot(jl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,n),rc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ic,r.x),a.addScaledVector(sc,r.y),a.addScaledVector(rc,r.z),a}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),ui.subVectors(t,e),Pn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Pn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;_s.subVectors(s,n),vs.subVectors(r,n),tc.subVectors(t,n);let l=_s.dot(tc),c=vs.dot(tc);if(l<=0&&c<=0)return e.copy(n);ec.subVectors(t,s);let h=_s.dot(ec),d=vs.dot(ec);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(_s,a);nc.subVectors(t,r);let f=_s.dot(nc),p=vs.dot(nc);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(vs,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return ru.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(ru,o);let g=1/(m+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(_s,a).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hr),pa.subVectors(this.max,hr),Ms.subVectors(t.a,hr),ys.subVectors(t.b,hr),Ls.subVectors(t.c,hr),!ac(Vf,Ms,ys,Ls,pa)))return!1;Ti.subVectors(ys,Ms),Qi.subVectors(Ls,ys),Ki.subVectors(Ms,Ls);let e=[0,-Ti.z,Ti.y,0,-Qi.z,Qi.y,0,-Ki.z,Ki.y,Ti.z,0,-Ti.x,Qi.z,0,-Qi.x,Ki.z,0,-Ki.x,-Ti.y,Ti.x,0,-Qi.y,Qi.x,0,-Ki.y,Ki.x,0];return ac(e,Ms,ys,Ls,pa)?(ma.crossVectors(Ti,Qi),e=[ma.x,ma.y,ma.z],ac(e,Ms,ys,Ls,pa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new F,new F,new F,new F,new F,new F,new F,new F],Dn=new F,fa=new jn,Ms=new F,ys=new F,Ls=new F,Ti=new F,Qi=new F,Ki=new F,hr=new F,pa=new F,ma=new F,ji=new F,Vf=[1,0,0,0,1,0,0,0,1];function ac(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ji.fromArray(i,r);let o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ce=new F,ga=new it,Wf=0,Ne=class extends $n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ad,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=t!==void 0?th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):If(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pf(t,this.array)}};var Ns=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Us=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xf=new jn,ur=new F,oc=new F,gi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(oc)),this.expandByPoint(ur.copy(t.center).sub(oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qf=0,Sn=new ae,lc=new on,Ss=new F,mn=new jn,dr=new jn,Vn=new F,xa=new F,_a=new F,we=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qf(t)?Us:Ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(xa.addVectors(this.boundingBox.min,mn.min),_a.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(xa),this.boundingBox.expandByPoint(_a)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(xa.addVectors(mn.min,dr.min),_a.addVectors(mn.max,dr.max),mn.expandByPoint(xa),mn.expandByPoint(_a)):(mn.expandByPoint(dr.min),mn.expandByPoint(dr.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vn.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(t,c),Vn.add(Ss)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new F,l[A]=new F;let h=new F,d=new F,u=new F,f=new it,p=new it,_=new it,m=new F,g=new F;function v(A,Q,R){c[A]=c[Q]=c[R]=1,h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,Q),u.fromBufferAttribute(n,R),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,Q),_.fromBufferAttribute(r,R),d.sub(h),u.sub(h),p.sub(f),_.sub(f);let U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(U),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(U),o[A].add(m),o[Q].add(m),o[R].add(m),l[A].add(g),l[Q].add(g),l[R].add(g))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let A=0,Q=L.length;A<Q;++A){let R=L[A],U=R.start,P=R.count;for(let I=U,O=Math.min(t.count,U+P);I<O;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let M=new F,E=new F,S=new F,x=new F;function y(A){S.fromBufferAttribute(s,A),x.copy(S);let Q=o[A];M.copy(Q),M.sub(S.multiplyScalar(S.dot(Q))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),E.crossVectors(x,Q);let U=E.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,U)}for(let A=0,Q=n.count;A<Q;++A)c[A]&&y(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vn.fromBufferAttribute(t,e),Vn.normalize(),t.setXYZ(e,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Ne(u,h,d)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cc=new F,Yf=new F,Zf=new Gt,Nn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cc.subVectors(n,e).cross(Yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zf.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$f=0,ti=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=qs,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Pc,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var pi=new F,hc=new F,va=new F,Ma=new F,br=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hc.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),Ma.copy(this.origin).sub(hc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(va),o=Ma.dot(this.direction),l=-Ma.dot(va),c=Ma.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(hc).addScaledVector(va,u),f}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,L=n.z-a.z,M=Math.abs(l),E=Math.abs(c),S=Math.abs(h),x,y,A,Q,R,U,P,I,O,V,B,W;if(M>=E&&M>=S?(A=l,U=d,O=p,W=g,l>=0?(x=c,y=h,Q=u,R=f,P=_,I=m,V=v,B=L):(x=h,y=c,Q=f,R=u,P=m,I=_,V=L,B=v)):E>=S?(A=c,U=u,O=_,W=v,c>=0?(x=h,y=l,Q=f,R=d,P=m,I=p,V=L,B=g):(x=l,y=h,Q=d,R=f,P=p,I=m,V=g,B=L)):(A=h,U=f,O=m,W=L,h>=0?(x=l,y=c,Q=d,R=u,P=p,I=_,V=g,B=v):(x=c,y=l,Q=u,R=d,P=_,I=p,V=v,B=g)),A===0)return null;let z=x/A,J=y/A,rt=1/A,ht=Q-z*U,Ct=R-J*U,q=P-z*O,st=I-J*O,bt=V-z*W,Pt=B-J*W,_t=bt*st-Pt*q,Dt=ht*Pt-Ct*bt,Me=q*Ct-st*ht;if(s){if(_t<0||Dt<0||Me<0)return null}else if((_t<0||Dt<0||Me<0)&&(_t>0||Dt>0||Me>0))return null;let Ut=_t+Dt+Me;if(Ut===0)return null;let Jt=rt*(_t*U+Dt*O+Me*W);return(Ut>0?Jt<0:Jt>0)?null:this.at(Jt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ns=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},au=new ae,ts=new br,ya=new gi,ou=new F,La=new F,Sa=new F,ba=new F,lu=new F,cu=new F,hu=new F,wa=new it,Ea=new it,Ta=new it,uc=new me,Qa=new me,uu=new F,Aa=new F,_e=class extends on{constructor(t=new we,e=new ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Qa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(uc.fromBufferAttribute(a[c],e),o?Qa.addScaledVector(uc,d):Qa.addScaledVector(uc.sub(n),d))}n.add(Qa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(ya.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ya,ou)===null||ts.origin.distanceToSquared(ou)>(t.far-t.near)**2))&&(au.copy(r).invert(),ts.copy(t.ray).applyMatrix4(au),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),L=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=L;M<E;M+=3){let S=o.getX(M),x=o.getX(M+1),y=o.getX(M+2);s=Ra(this,g,t,n,c,h,d,S,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),L=o.getX(m+1),M=o.getX(m+2);s=Ra(this,a,t,n,c,h,d,v,L,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),L=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,E=L;M<E;M+=3){let S=M,x=M+1,y=M+2;s=Ra(this,g,t,n,c,h,d,S,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=m,L=m+1,M=m+2;s=Ra(this,a,t,n,c,h,d,v,L,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Jf(i,t,e,n,s,r,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===wn,o),l===null)return null;Aa.copy(o),Aa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Aa);return c<e.near||c>e.far?null:{distance:c,point:Aa.clone(),object:i}}function Ra(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,La),i.getVertexAttribute("position",l,Sa),i.getVertexAttribute("position",c,ba);let h=Jf(i,t,e,n,La,Sa,ba,uu);if(h){let d=new F;Sr.getBarycoord(uu,La,Sa,ba,d),s&&(i.getVertexAttribute("uv",o,wa),i.getVertexAttribute("uv",l,Ea),i.getVertexAttribute("uv",c,Ta),h.uv=new it().addScaledVector(wa,d.x).addScaledVector(Ea,d.y).addScaledVector(Ta,d.z)),r&&(i.getVertexAttribute("uv1",o,wa),i.getVertexAttribute("uv1",l,Ea),i.getVertexAttribute("uv1",c,Ta),h.uv1=new it().addScaledVector(wa,d.x).addScaledVector(Ea,d.y).addScaledVector(Ta,d.z)),a&&(i.getVertexAttribute("normal",o,lu),i.getVertexAttribute("normal",l,cu),i.getVertexAttribute("normal",c,hu),h.normal=new F().addScaledVector(lu,d.x).addScaledVector(cu,d.y).addScaledVector(hu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Sr.getNormal(La,Sa,ba,u.normal),h.face=u,h.barycoord=d}return h}var wr=class extends Fe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=be,h=be,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bs=new ae,du=new ae,Ca=[],fu=new jn,Kf=new ae,fr=new _e,pr=new gi,Ci=class extends _e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),fu.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),pr.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),du.multiplyMatrices(n,bs),fr.matrixWorld=du,fr.raycast(t,Ca);for(let a=0,o=Ca.length;a<o;a++){let l=Ca[a];l.instanceId=r,l.object=this,e.push(l)}Ca.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wr(new Float32Array(s*this.count),s,this.count,Do,ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},es=new gi,jf=new it(.5,.5),Ia=new F,Ii=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],L=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,g-p,E-v).normalize(),s[1].setComponents(c+a,f+h,g+p,E+v).normalize(),s[2].setComponents(c+o,f+d,g+_,E+L).normalize(),s[3].setComponents(c-o,f-d,g-_,E-L).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,f-u,g-m,E-M).normalize();else if(s[4].setComponents(c-l,f-u,g-m,E-M).normalize(),e===bn)s[5].setComponents(c+l,f+u,g+m,E+M).normalize();else if(e===Cs)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);let e=jf.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pu=new ae,io=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ii),n[s].setFromProjectionMatrix(pu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ii),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var so=class extends ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mu=new ae,Mc=new br,Pa=new gi,Da=new F,Fs=class extends on{constructor(t=new we,e=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,t.ray.intersectsSphere(Pa)===!1)return;mu.copy(s).invert(),Mc.copy(t.ray).applyMatrix4(mu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,_=f;p<_;p++){let m=c.getX(p);Da.fromBufferAttribute(d,m),gu(Da,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,_=f;p<_;p++)Da.fromBufferAttribute(d,p),gu(Da,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gu(i,t,e,n,s,r,a){let o=Mc.distanceSqToPoint(i);if(o<e){let l=new F;Mc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Er=class extends Fe{constructor(t=[],e=Mi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Os=class extends Fe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends Fe{constructor(t,e,n=zn,s,r,a,o=be,l=be,c,h=Zn,d=1){if(h!==Zn&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Tr=class extends xi{constructor(t,e=zn,n=Mi,s,r,a=be,o=be,l,c=Zn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends Fe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ie=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2));function p(_,m,g,v,L,M,E,S,x,y,A){let Q=M/x,R=E/y,U=M/2,P=E/2,I=S/2,O=x+1,V=y+1,B=0,W=0,z=new F;for(let J=0;J<V;J++){let rt=J*R-P;for(let ht=0;ht<O;ht++){let Ct=ht*Q-U;z[_]=Ct*v,z[m]=rt*L,z[g]=I,c.push(z.x,z.y,z.z),z[_]=0,z[m]=0,z[g]=S>0?1:-1,h.push(z.x,z.y,z.z),d.push(ht/x),d.push(1-J/y),B+=1}}for(let J=0;J<y;J++)for(let rt=0;rt<x;rt++){let ht=u+rt+O*J,Ct=u+rt+O*(J+1),q=u+(rt+1)+O*(J+1),st=u+(rt+1)+O*J;l.push(ht,Ct,st),l.push(Ct,q,st),W+=6}o.addGroup(f,W,A),f+=W,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Bs=class i extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new it;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Oe=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,_=[],m=n/2,g=0;v(),a===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(h),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(f,2));function v(){let M=new F,E=new F,S=0,x=(e-t)/n;for(let y=0;y<=r;y++){let A=[],Q=y/r,R=Q*(e-t)+t;for(let U=0;U<=s;U++){let P=U/s,I=P*l+o,O=Math.sin(I),V=Math.cos(I);E.x=R*O,E.y=-Q*n+m,E.z=R*V,d.push(E.x,E.y,E.z),M.set(O,x,V).normalize(),u.push(M.x,M.y,M.z),f.push(P,1-Q),A.push(p++)}_.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let Q=_[A][y],R=_[A+1][y],U=_[A+1][y+1],P=_[A][y+1];(t>0||A!==0)&&(h.push(Q,R,P),S+=3),(e>0||A!==r-1)&&(h.push(R,U,P),S+=3)}c.addGroup(g,S,0),g+=S}function L(M){let E=p,S=new it,x=new F,y=0,A=M===!0?t:e,Q=M===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*Q,0),u.push(0,Q,0),f.push(.5,.5),p++;let R=p;for(let U=0;U<=s;U++){let I=U/s*l+o,O=Math.cos(I),V=Math.sin(I);x.x=A*V,x.y=m*Q,x.z=A*O,d.push(x.x,x.y,x.z),u.push(0,Q,0),S.x=O*.5+.5,S.y=V*.5*Q+.5,f.push(S.x,S.y),p++}for(let U=0;U<s;U++){let P=E+U,I=R+U;M===!0?h.push(I,I+1,P):h.push(I+1,I,P),y+=3}c.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ar=class i extends Oe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new it:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new ae;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zs=class extends gn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new it){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ro=class extends zs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var xu=new F,_u=new F,dc=new eh,fc=new eh,pc=new eh,ao=class extends gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(_u.subVectors(s[0],s[1]).add(s[0]),c=_u);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),dc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,_,m),fc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,_,m),pc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),fc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),pc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(dc.calc(l),fc.calc(l),pc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function tp(i,t){let e=1-i;return e*e*t}function ep(i,t){return 2*(1-i)*i*t}function np(i,t){return i*i*t}function gr(i,t,e,n){return tp(i,t)+ep(i,e)+np(i,n)}function ip(i,t){let e=1-i;return e*e*e*t}function sp(i,t){let e=1-i;return 3*e*e*i*t}function rp(i,t){return 3*(1-i)*i*i*t}function ap(i,t){return i*i*i*t}function xr(i,t,e,n,s){return ip(i,t)+sp(i,e)+rp(i,n)+ap(i,s)}var Rr=class extends gn{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xr(t,s.x,r.x,a.x,o.x),xr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends gn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xr(t,s.x,r.x,a.x,o.x),xr(t,s.y,r.y,a.y,o.y),xr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cr=class extends gn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends gn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ir=class extends gn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gr(t,s.x,r.x,a.x),gr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends gn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gr(t,s.x,r.x,a.x),gr(t,s.y,r.y,a.y),gr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(vu(o,l.x,c.x,h.x,d.x),vu(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},yc=Object.freeze({__proto__:null,ArcCurve:ro,CatmullRomCurve3:ao,CubicBezierCurve:Rr,CubicBezierCurve3:oo,EllipseCurve:zs,LineCurve:Cr,LineCurve3:lo,QuadraticBezierCurve:Ir,QuadraticBezierCurve3:co,SplineCurve:Pr}),ho=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new yc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},On=class extends ho{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Cr(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ir(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Rr(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Pr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new zs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xn=class extends On{constructor(t){super(t),this.uuid=Zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new On().fromJSON(s))}return this}};function op(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=dd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=dp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Dr(r,a,e,o,l,c,0),a}function dd(i,t,e,n,s){let r;if(s===Sp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Mu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Mu(a/n|0,i[a],i[a+1],r);return r&&ks(r,r.next)&&(Ur(r),r=r.next),r}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ks(e,e.next)||Se(e.prev,e,e.next)===0)){if(Ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Dr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&xp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?cp(i,n,s,r):lp(i)){t.push(l.i,i.i,c.i),Ur(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=hp(is(i),t),Dr(i,t,e,n,s,r,2)):a===2&&up(i,t,e,n,s,r):Dr(is(i),t,e,n,s,r,1);break}}}function lp(i){let t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&mr(s,o,r,l,a,c,p.x,p.y)&&Se(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Se(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),_=Math.max(o,l,c),m=Math.max(h,d,u),g=Lc(f,p,t,e,n),v=Lc(_,m,t,e,n),L=i.prevZ,M=i.nextZ;for(;L&&L.z>=g&&M&&M.z<=v;){if(L.x>=f&&L.x<=_&&L.y>=p&&L.y<=m&&L!==s&&L!==a&&mr(o,h,l,d,c,u,L.x,L.y)&&Se(L.prev,L,L.next)>=0||(L=L.prevZ,M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&mr(o,h,l,d,c,u,M.x,M.y)&&Se(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;L&&L.z>=g;){if(L.x>=f&&L.x<=_&&L.y>=p&&L.y<=m&&L!==s&&L!==a&&mr(o,h,l,d,c,u,L.x,L.y)&&Se(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&mr(o,h,l,d,c,u,M.x,M.y)&&Se(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function hp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ks(n,s)&&pd(n,e,e.next,s)&&Nr(n,s)&&Nr(s,n)&&(t.push(n.i,e.i,s.i),Ur(e),Ur(e.next),e=i=s),e=e.next}while(e!==i);return is(e)}function up(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Mp(a,o)){let l=md(a,o);a=is(a,a.next),l=is(l,l.next),Dr(a,t,e,n,s,r,0),Dr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function dp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=dd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(vp(c))}s.sort(fp);for(let r=0;r<s.length;r++)e=pp(s[r],e);return e}function fp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function pp(i,t){let e=mp(i,t);if(!e)return t;let n=md(e,i);return is(n,n.next),is(e,e.next)}function mp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ks(i,e))return e;do{if(ks(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&fd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Nr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&gp(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function gp(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function xp(i,t,e,n){let s=i;do s.z===0&&(s.z=Lc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_p(s)}function _p(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Lc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function vp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function mr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&fd(i,t,e,n,s,r,a,o)}function Mp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!yp(i,t)&&(Nr(i,t)&&Nr(t,i)&&Lp(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||ks(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ks(i,t){return i.x===t.x&&i.y===t.y}function pd(i,t,e,n){let s=Ua(Se(i,t,e)),r=Ua(Se(i,t,n)),a=Ua(Se(e,n,i)),o=Ua(Se(e,n,t));return!!(s!==r&&a!==o||s===0&&Na(i,e,t)||r===0&&Na(i,n,t)||a===0&&Na(e,i,n)||o===0&&Na(e,t,n))}function Na(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ua(i){return i>0?1:i<0?-1:0}function yp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Nr(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function Lp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function md(i,t){let e=Sc(i.i,i.x,i.y),n=Sc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Mu(i,t,e,n){let s=Sc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var bc=class{static triangulate(t,e,n=2){return op(t,e,n)}},Un=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];yu(t),Lu(n,t);let a=t.length;e.forEach(yu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Lu(n,e[l]);let o=bc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function yu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ei=class i extends we{constructor(t=new xn([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:bp,L,M=!1,E,S,x,y;if(g){L=g.getSpacedPoints(h),M=!0,u=!1;let j=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,j),S=new F,x=new F,y=new F}u||(m=0,f=0,p=0,_=0);let A=o.extractPoints(c),Q=A.shape,R=A.holes;!Un.isClockWise(Q)&&(Q=Q.reverse());for(let j=0,ut=R.length;j<ut;j++){let ot=R[j];Un.isClockWise(ot)&&(R[j]=ot.reverse())}function P(j){let ot=10000000000000001e-36,St=j[0];for(let gt=1;gt<=j.length;gt++){let Wt=gt%j.length,Rt=j[Wt],Kt=Rt.x-St.x,ne=Rt.y-St.y,he=Kt*Kt+ne*ne,N=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(St.x),Math.abs(St.y)),Ae=ot*N*N;if(he<=Ae){j.splice(Wt,1),gt--;continue}St=Rt}}P(Q),R.forEach(P);let I=R.length,O=Q;for(let j=0;j<I;j++){let ut=R[j];Q=Q.concat(ut)}function V(j,ut,ot){return ut||Ot("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ut,ot)}let B=Q.length;function W(j,ut,ot){let St,gt,Wt,Rt=j.x-ut.x,Kt=j.y-ut.y,ne=ot.x-j.x,he=ot.y-j.y,N=Rt*Rt+Kt*Kt,Ae=Rt*he-Kt*ne;if(Math.abs(Ae)>Number.EPSILON){let jt=Math.sqrt(N),ge=Math.sqrt(ne*ne+he*he),lt=ut.x-Kt/jt,Ee=ut.y+Rt/jt,Ft=ot.x-he/ge,Ht=ot.y+ne/ge,T=((Ft-lt)*he-(Ht-Ee)*ne)/(Rt*he-Kt*ne);St=lt+Rt*T-j.x,gt=Ee+Kt*T-j.y;let b=St*St+gt*gt;if(b<=2)return new it(St,gt);Wt=Math.sqrt(b/2)}else{let jt=!1;Rt>Number.EPSILON?ne>Number.EPSILON&&(jt=!0):Rt<-Number.EPSILON?ne<-Number.EPSILON&&(jt=!0):Math.sign(Kt)===Math.sign(he)&&(jt=!0),jt?(St=-Kt,gt=Rt,Wt=Math.sqrt(N)):(St=Rt,gt=Kt,Wt=Math.sqrt(N/2))}return new it(St/Wt,gt/Wt)}let z=[];for(let j=0,ut=O.length,ot=ut-1,St=j+1;j<ut;j++,ot++,St++)ot===ut&&(ot=0),St===ut&&(St=0),z[j]=W(O[j],O[ot],O[St]);let J=[],rt,ht=z.concat();for(let j=0,ut=I;j<ut;j++){let ot=R[j];rt=[];for(let St=0,gt=ot.length,Wt=gt-1,Rt=St+1;St<gt;St++,Wt++,Rt++)Wt===gt&&(Wt=0),Rt===gt&&(Rt=0),rt[St]=W(ot[St],ot[Wt],ot[Rt]);J.push(rt),ht=ht.concat(rt)}let Ct;if(m===0)Ct=Un.triangulateShape(O,R);else{let j=[],ut=[];for(let ot=0;ot<m;ot++){let St=ot/m,gt=f*Math.cos(St*Math.PI/2),Wt=p*Math.sin(St*Math.PI/2)+_;for(let Rt=0,Kt=O.length;Rt<Kt;Rt++){let ne=V(O[Rt],z[Rt],Wt);Dt(ne.x,ne.y,-gt),St===0&&j.push(ne)}for(let Rt=0,Kt=I;Rt<Kt;Rt++){let ne=R[Rt];rt=J[Rt];let he=[];for(let N=0,Ae=ne.length;N<Ae;N++){let jt=V(ne[N],rt[N],Wt);Dt(jt.x,jt.y,-gt),St===0&&he.push(jt)}St===0&&ut.push(he)}}Ct=Un.triangulateShape(j,ut)}let q=Ct.length,st=p+_;for(let j=0;j<B;j++){let ut=u?V(Q[j],ht[j],st):Q[j];M?(x.copy(E.normals[0]).multiplyScalar(ut.x),S.copy(E.binormals[0]).multiplyScalar(ut.y),y.copy(L[0]).add(x).add(S),Dt(y.x,y.y,y.z)):Dt(ut.x,ut.y,0)}for(let j=1;j<=h;j++)for(let ut=0;ut<B;ut++){let ot=u?V(Q[ut],ht[ut],st):Q[ut];M?(x.copy(E.normals[j]).multiplyScalar(ot.x),S.copy(E.binormals[j]).multiplyScalar(ot.y),y.copy(L[j]).add(x).add(S),Dt(y.x,y.y,y.z)):Dt(ot.x,ot.y,d/h*j)}for(let j=m-1;j>=0;j--){let ut=j/m,ot=f*Math.cos(ut*Math.PI/2),St=p*Math.sin(ut*Math.PI/2)+_;for(let gt=0,Wt=O.length;gt<Wt;gt++){let Rt=V(O[gt],z[gt],St);Dt(Rt.x,Rt.y,d+ot)}for(let gt=0,Wt=R.length;gt<Wt;gt++){let Rt=R[gt];rt=J[gt];for(let Kt=0,ne=Rt.length;Kt<ne;Kt++){let he=V(Rt[Kt],rt[Kt],St);M?Dt(he.x,he.y+L[h-1].y,L[h-1].x+ot):Dt(he.x,he.y,d+ot)}}}bt(),Pt();function bt(){let j=s.length/3;if(u){let ut=0,ot=B*ut;for(let St=0;St<q;St++){let gt=Ct[St];Me(gt[2]+ot,gt[1]+ot,gt[0]+ot)}ut=h+m*2,ot=B*ut;for(let St=0;St<q;St++){let gt=Ct[St];Me(gt[0]+ot,gt[1]+ot,gt[2]+ot)}}else{for(let ut=0;ut<q;ut++){let ot=Ct[ut];Me(ot[2],ot[1],ot[0])}for(let ut=0;ut<q;ut++){let ot=Ct[ut];Me(ot[0]+B*h,ot[1]+B*h,ot[2]+B*h)}}n.addGroup(j,s.length/3-j,0)}function Pt(){let j=s.length/3,ut=0;_t(O,ut),ut+=O.length;for(let ot=0,St=R.length;ot<St;ot++){let gt=R[ot];_t(gt,ut),ut+=gt.length}n.addGroup(j,s.length/3-j,1)}function _t(j,ut){let ot=j.length;for(;--ot>=0;){let St=ot,gt=ot-1;gt<0&&(gt=j.length-1);for(let Wt=0,Rt=h+m*2;Wt<Rt;Wt++){let Kt=B*Wt,ne=B*(Wt+1),he=ut+St+Kt,N=ut+gt+Kt,Ae=ut+gt+ne,jt=ut+St+ne;Ut(he,N,Ae,jt)}}}function Dt(j,ut,ot){l.push(j),l.push(ut),l.push(ot)}function Me(j,ut,ot){Jt(j),Jt(ut),Jt(ot);let St=s.length/3,gt=v.generateTopUV(n,s,St-3,St-2,St-1);re(gt[0]),re(gt[1]),re(gt[2])}function Ut(j,ut,ot,St){Jt(j),Jt(ut),Jt(St),Jt(ut),Jt(ot),Jt(St);let gt=s.length/3,Wt=v.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);re(Wt[0]),re(Wt[1]),re(Wt[3]),re(Wt[1]),re(Wt[2]),re(Wt[3])}function Jt(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function re(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return wp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new yc[s.type]().fromJSON(s)),new i(n,t.options)}},bp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,a),new it(o,l),new it(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new it(a,1-l),new it(c,1-d),new it(u,1-p),new it(_,1-g)]:[new it(o,1-l),new it(h,1-d),new it(f,1-p),new it(m,1-g)]}};function wp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var We=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let L=0;L<c;L++){let M=L*d-r;p.push(M,-v,0),_.push(0,0,1),m.push(L/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let L=v+c*g,M=v+c*(g+1),E=v+1+c*(g+1),S=v+1+c*g;f.push(L,M,S),f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Fr=class i extends we{constructor(t=new xn([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(r,3)),this.setAttribute("uv",new ce(a,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;Un.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];Un.isClockWise(v)===!0&&(p[m]=v.reverse())}let _=Un.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){let v=_[m],L=v[0]+d,M=v[1]+d,E=v[2]+d;n.push(L,M,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ep(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Ep(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Pi=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],L=g/n,M=a+L*o,E=t*Math.cos(M),S=Math.sqrt(t*t-E*E),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let A=y/e,Q=s+A*r;d.x=-S*Math.cos(Q),d.y=E,d.z=S*Math.sin(Q),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(A+x,1-L),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let L=h[g][v+1],M=h[g][v],E=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&f.push(L,M,S),(g!==n-1||l<Math.PI)&&f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Su(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Su(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=ls(i[e]);for(let s in n)t[s]=n[s]}return t}function Su(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var gd={clone:ls,merge:en},Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},uo=class extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Or=class extends ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Br=class extends ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Ao,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fo=class extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},po=class extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ws(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mo=class extends Di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _c:r=t,o=2*e-n;break;case vc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:a=t,l=2*n-e;break;case vc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,L=(-1-f)*m+(1.5+f)*_+.5*p,M=f*m-f*_;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+L*a[l+E]+M*a[d+E];return r}},go=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},xo=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_o=class extends Di{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=f*u+p*2,v=d[g],L=d[g+1],M=t*u+p*2,E=h[M],S=h[M+1],x=Cp(n,e,v,E,s);r[p]=xd(x,_,L,S,m)}return r}};function xd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Rp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Cp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=xd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Rp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Fa(t.settings)&&(n.settings={inTangents:ws(t.settings.inTangents,Array),outTangents:ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _o(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case Ka:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Fa(this.settings)&&(bu(this.settings.inTangents,t),bu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Fa(this.settings)&&(wu(this.settings.inTangents,t),wu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Rf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let _=e[d+p];if(_!==e[u+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function wu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Ka;var Ni=class extends _n{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=_r;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};vo.prototype.ValueTypeName="color";var Mo=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Mo.prototype.ValueTypeName="number";var yo=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Jn.slerpFlat(r,0,a,c-o,a,c,l);return r}},zr=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yo(this.times,this.values,this.getValueSize(),t)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends _n{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=_r;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Lo.prototype.ValueTypeName="vector";var So=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_d=new So,bo=class{constructor(t){this.manager=t!==void 0?t:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs=class extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},kr=class extends Hs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mc=new ae,Eu=new F,Tu=new F,Hr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eu),Tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(mc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Cs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oa=new F,Ba=new Jn,Wn=new F,Gr=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oa,Ba,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Oa,Ba,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,Wn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ai=new F,Qu=new it,Au=new it,Ge=class extends Gr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Qu,Au),e.subVectors(Au,Qu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wc=class extends Hr{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0}},Vr=class extends Hs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ss=class extends Gr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ec=class extends Hr{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends Hs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Ec}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Es=-90,Ts=1,Vs=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(Es,Ts,t,e);s.layers=this.layers,this.add(s);let r=new Ge(Es,Ts,t,e);r.layers=this.layers,this.add(r);let a=new Ge(Es,Ts,t,e);a.layers=this.layers,this.add(a);let o=new Ge(Es,Ts,t,e);o.layers=this.layers,this.add(o);let l=new Ge(Es,Ts,t,e);l.layers=this.layers,this.add(l);let c=new Ge(Es,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wo=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ih="\\[\\]\\.:\\/",Ip=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",Pp="[^"+ih.replace("\\.","")+"]",Dp=/((?:WC+[\/:])*)/.source.replace("WC",sh),Np=/(WCOD+)?/.source.replace("WCOD",Pp),Up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),Op=new RegExp("^"+Dp+Np+Up+Fp+"$"),Bp=["material","materials","bones","map"],za=["__proto__","constructor","prototype"],Tc=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ip,"")}static parseTrackName(t){let e=Op.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(za.includes(n)||za.includes(e.objectIndex)||za.includes(s)||za.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Tc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b4=new Float32Array(1);var hh=class hh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};hh.prototype.isMatrix2=!0;var Qc=hh,Ru=new it,Eo=class{constructor(t=new it(1/0,1/0),e=new it(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ru.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ru).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Ws=class{constructor(){this.type="ShapePath",this.color=new Nt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new On,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let p=c[u],_=c[f];p.y>l.y!=_.y>l.y&&l.x<(_.x-p.x)*(l.y-p.y)/(_.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new it);if(t(h,l))return h;let d=h.y,u=[],f=l.length;for(let p=0;p<f;p++){let _=l[p],m=l[(p+1)%f];if(_.y>d!=m.y>d){let g=_.x+(d-_.y)*(m.x-_.x)/(m.y-_.y);u.push(g)}}return u.length>1&&(u.sort((p,_)=>p-_),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Bt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Un.area(c);if(h===0)continue;let d=new Eo;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new xn;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new On;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function rh(i,t,e,n){let s=zp(n);switch(e){case qc:return i*t;case Do:return i*t/s.components*s.byteLength;case No:return i*t/s.components*s.byteLength;case Oi:return i*t*2/s.components*s.byteLength;case Uo:return i*t*2/s.components*s.byteLength;case Yc:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case Fo:return i*t*4/s.components*s.byteLength;case Zr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:case ko:return Math.max(i,16)*Math.max(t,8)/4;case Oo:case zo:return Math.max(i,8)*Math.max(t,8)/2;case Ho:case Go:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vo:case jr:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ll:case cl:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ul:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ta:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zp(i){switch(i){case tn:case Gc:return{byteLength:1,components:1};case Ys:case Vc:case Mn:return{byteLength:2,components:1};case Io:case Po:return{byteLength:2,components:4};case zn:case Co:case ln:return{byteLength:4,components:1};case Wc:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $p(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let _=u[f],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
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
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h0=`#ifdef USE_IRIDESCENCE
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
#endif`,u0=`#ifdef USE_BUMPMAP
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,M0=`#define PI 3.141592653589793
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
} // validated`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",T0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,H0=`#ifdef USE_ANISOTROPY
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
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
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
#endif`,Y0=`uniform sampler2D dfgLUT;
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
}`,Z0=`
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a3=`#if defined( USE_POINTS_UV )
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
#endif`,o3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h3=`#if defined( USE_MORPHCOLORS )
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
#endif`,u3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d3=`#ifdef USE_MORPHTARGETS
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
#endif`,f3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v3=`#ifdef USE_NORMALMAP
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
#endif`,M3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N3=`float getShadowMask() {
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
}`,U3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F3=`#ifdef USE_SKINNING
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
#endif`,O3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B3=`#ifdef USE_SKINNING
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
#endif`,z3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V3=`#ifdef USE_TRANSMISSION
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
#endif`,W3=`#ifdef USE_TRANSMISSION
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
#endif`,X3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J3=`uniform sampler2D t2D;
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
}`,K3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j3=`uniform float backgroundBlurriness;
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`#include <common>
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
}`,i1=`#if DEPTH_PACKING == 3200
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
}`,s1=`#define DISTANCE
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
}`,r1=`#define DISTANCE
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`uniform float scale;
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
}`,c1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,u1=`uniform vec3 diffuse;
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
}`,d1=`#define LAMBERT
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
}`,f1=`#define LAMBERT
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
}`,p1=`#define MATCAP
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
}`,m1=`#define MATCAP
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
}`,g1=`#define NORMAL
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
}`,x1=`#define NORMAL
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
}`,_1=`#define PHONG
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
}`,v1=`#define PHONG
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
}`,M1=`#define STANDARD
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
}`,y1=`#define STANDARD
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
}`,L1=`#define TOON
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
}`,S1=`#define TOON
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
}`,b1=`uniform float size;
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
}`,w1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,T1=`uniform vec3 color;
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
}`,Q1=`uniform float rotation;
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
}`,A1=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Jp,alphahash_pars_fragment:Kp,alphamap_fragment:jp,alphamap_pars_fragment:t0,alphatest_fragment:e0,alphatest_pars_fragment:n0,aomap_fragment:i0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:a0,begin_vertex:o0,beginnormal_vertex:l0,bsdfs:c0,iridescence_fragment:h0,bumpmap_pars_fragment:u0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:x0,color_pars_vertex:_0,color_vertex:v0,common:M0,defaultnormal_vertex:y0,displacementmap_pars_vertex:L0,displacementmap_vertex:S0,emissivemap_fragment:b0,emissivemap_pars_fragment:w0,colorspace_fragment:E0,colorspace_pars_fragment:T0,envmap_fragment:Q0,envmap_common_pars_fragment:A0,envmap_pars_fragment:R0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:H0,envmap_vertex:I0,fog_vertex:P0,fog_pars_vertex:D0,fog_fragment:N0,fog_pars_fragment:U0,gradientmap_pars_fragment:F0,lightmap_pars_fragment:O0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:z0,lights_pars_begin:k0,lights_toon_fragment:G0,lights_toon_pars_fragment:V0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:q0,lights_physical_pars_fragment:Y0,lights_fragment_begin:Z0,lights_fragment_maps:$0,lights_fragment_end:J0,lightprobes_pars_fragment:K0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:t3,logdepthbuf_pars_vertex:e3,logdepthbuf_vertex:n3,map_fragment:i3,map_pars_fragment:s3,map_particle_fragment:r3,map_particle_pars_fragment:a3,metalnessmap_fragment:o3,metalnessmap_pars_fragment:l3,morphinstance_vertex:c3,morphcolor_vertex:h3,morphnormal_vertex:u3,morphtarget_pars_vertex:d3,morphtarget_vertex:f3,normal_fragment_begin:p3,normal_fragment_maps:m3,normal_pars_fragment:g3,normal_pars_vertex:x3,normal_vertex:_3,normalmap_pars_fragment:v3,clearcoat_normal_fragment_begin:M3,clearcoat_normal_fragment_maps:y3,clearcoat_pars_fragment:L3,iridescence_pars_fragment:S3,opaque_fragment:b3,packing:w3,premultiplied_alpha_fragment:E3,project_vertex:T3,dithering_fragment:Q3,dithering_pars_fragment:A3,roughnessmap_fragment:R3,roughnessmap_pars_fragment:C3,shadowmap_pars_fragment:I3,shadowmap_pars_vertex:P3,shadowmap_vertex:D3,shadowmask_pars_fragment:N3,skinbase_vertex:U3,skinning_pars_vertex:F3,skinning_vertex:O3,skinnormal_vertex:B3,specularmap_fragment:z3,specularmap_pars_fragment:k3,tonemapping_fragment:H3,tonemapping_pars_fragment:G3,transmission_fragment:V3,transmission_pars_fragment:W3,uv_pars_fragment:X3,uv_pars_vertex:q3,uv_vertex:Y3,worldpos_vertex:Z3,background_vert:$3,background_frag:J3,backgroundCube_vert:K3,backgroundCube_frag:j3,cube_vert:t1,cube_frag:e1,depth_vert:n1,depth_frag:i1,distance_vert:s1,distance_frag:r1,equirect_vert:a1,equirect_frag:o1,linedashed_vert:l1,linedashed_frag:c1,meshbasic_vert:h1,meshbasic_frag:u1,meshlambert_vert:d1,meshlambert_frag:f1,meshmatcap_vert:p1,meshmatcap_frag:m1,meshnormal_vert:g1,meshnormal_frag:x1,meshphong_vert:_1,meshphong_frag:v1,meshphysical_vert:M1,meshphysical_frag:y1,meshtoon_vert:L1,meshtoon_frag:S1,points_vert:b1,points_frag:w1,shadow_vert:E1,shadow_frag:T1,sprite_vert:Q1,sprite_frag:A1},sa=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Er(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:_i});r.uniforms.tEquirect.value=e;let a=new _e(s,r),o=e.minFilter;return e.minFilter===Bn&&(e.minFilter=Ue),new Vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new _e(new Ie(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Mi||t.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _l(i,t,e){return new sa(i,{minFilter:Bn,generateMipmaps:t,type:Mn,colorSpace:Rs,depthBuffer:e})}function Ks(i,t,e){return new Ve({name:i,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:Xe,blending:_i,depthTest:!1,depthWrite:!1})}function vd(i){return Ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Md(i){return Ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var R1=256,yd=256,C1=512,fh=class{constructor(t){this._cubeMapGenerator=new xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(pl(6/r),16),R1),o=Math.min(2*a,yd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_l(a,!1,!1),n.texture.minFilter=Ue);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=I1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Mi||t.mapping===Fi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pl(s),yd),C1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_l(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function I1(){return Ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},si={basic:{uniforms:en([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:en([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:en([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:en([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:en([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:en([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:en([yt.points,yt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:en([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:en([yt.common,yt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:en([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:en([yt.sprite,yt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:en([yt.common,yt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:en([yt.lights,yt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};si.physical={uniforms:en([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var ml={r:0,b:0,g:0},P1=new ae,kd=new Gt;kd.set(-1,0,0,0,1,0,0,0,1);function D1(i,t,e,n,s,r){let a=new Nt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function _(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Mi||x===Fi||x===qr||x===Yr)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(E):S=t.get(S)}return S}function m(E){let S=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let y=E.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==y){let A=S.image;if(!(A&&(S.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new fh(i)),x.renderTarget=p.fromTexture(S,y,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(E){let S=!1,x=_(E);x===null?L(a,o):x&&x.isColor&&(L(x,1),S=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new _e(new Ie(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:ls(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,A,Q){this.matrixWorld.copyPosition(Q.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(P1.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kd),c.material.toneMapped=se.getTransfer(x.colorSpace)!==pe,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new _e(new We(2,2),new Ve({name:"BackgroundMaterial",uniforms:ls(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=se.getTransfer(x.colorSpace)!==pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function L(E,S){E.getRGB(ml,nh(i)),e.buffers.color.setClear(ml.r,ml.g,ml.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,L(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,L(a,o)},render:g,addToRenderList:v,dispose:M}}function N1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(R,U,P,I,O){let V=!1,B=d(R,I,P,U);r!==B&&(r=B,c(r.object)),V=f(R,I,P,O),V&&p(R,I,P,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(R,U,P,I),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function d(R,U,P,I){let O=I.wireframe===!0,V=n[U.id];V===void 0&&(V={},n[U.id]=V);let B=R.isInstancedMesh===!0?R.id:0,W=V[B];W===void 0&&(W={},V[B]=W);let z=W[P.id];z===void 0&&(z={},W[P.id]=z);let J=z[O];return J===void 0&&(J=u(l()),z[O]=J),J}function u(R){let U=[],P=[],I=[];for(let O=0;O<e;O++)U[O]=0,P[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:I,object:R,attributes:{},index:null}}function f(R,U,P,I){let O=r.attributes,V=U.attributes,B=0,W=P.getAttributes();for(let z in W)if(W[z].location>=0){let rt=O[z],ht=V[z];if(ht===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(ht=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(ht=R.instanceColor)),rt===void 0||rt.attribute!==ht||ht&&rt.data!==ht.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function p(R,U,P,I){let O={},V=U.attributes,B=0,W=P.getAttributes();for(let z in W)if(W[z].location>=0){let rt=V[z];rt===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(rt=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(rt=R.instanceColor));let ht={};ht.attribute=rt,rt&&rt.data&&(ht.data=rt.data),O[z]=ht,B++}r.attributes=O,r.attributesNum=B,r.index=I}function _(){let R=r.newAttributes;for(let U=0,P=R.length;U<P;U++)R[U]=0}function m(R){g(R,0)}function g(R,U){let P=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;P[R]=1,I[R]===0&&(i.enableVertexAttribArray(R),I[R]=1),O[R]!==U&&(i.vertexAttribDivisor(R,U),O[R]=U)}function v(){let R=r.newAttributes,U=r.enabledAttributes;for(let P=0,I=U.length;P<I;P++)U[P]!==R[P]&&(i.disableVertexAttribArray(P),U[P]=0)}function L(R,U,P,I,O,V,B){B===!0?i.vertexAttribIPointer(R,U,P,O,V):i.vertexAttribPointer(R,U,P,I,O,V)}function M(R,U,P,I){_();let O=I.attributes,V=P.getAttributes(),B=U.defaultAttributeValues;for(let W in V){let z=V[W];if(z.location>=0){let J=O[W];if(J===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(J=R.instanceColor)),J!==void 0){let rt=J.normalized,ht=J.itemSize,Ct=t.get(J);if(Ct===void 0)continue;let q=Ct.buffer,st=Ct.type,bt=Ct.bytesPerElement,Pt=st===i.INT||st===i.UNSIGNED_INT||J.gpuType===Co;if(J.isInterleavedBufferAttribute){let _t=J.data,Dt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Me=J.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Ut=0;Ut<z.locationSize;Ut++)g(z.location+Ut,_t.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ut=0;Ut<z.locationSize;Ut++)m(z.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ut=0;Ut<z.locationSize;Ut++)L(z.location+Ut,ht/z.locationSize,st,rt,Dt*bt,(Me+ht/z.locationSize*Ut)*bt,Pt)}else{if(J.isInstancedBufferAttribute){for(let _t=0;_t<z.locationSize;_t++)g(z.location+_t,J.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _t=0;_t<z.locationSize;_t++)m(z.location+_t);i.bindBuffer(i.ARRAY_BUFFER,q);for(let _t=0;_t<z.locationSize;_t++)L(z.location+_t,ht/z.locationSize,st,rt,ht*bt,ht/z.locationSize*_t*bt,Pt)}}else if(B!==void 0){let rt=B[W];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(z.location,rt);break;case 3:i.vertexAttrib3fv(z.location,rt);break;case 4:i.vertexAttrib4fv(z.location,rt);break;default:i.vertexAttrib1fv(z.location,rt)}}}}v()}function E(){A();for(let R in n){let U=n[R];for(let P in U){let I=U[P];for(let O in I){let V=I[O];for(let B in V)h(V[B].object),delete V[B];delete I[O]}}delete n[R]}}function S(R){if(n[R.id]===void 0)return;let U=n[R.id];for(let P in U){let I=U[P];for(let O in I){let V=I[O];for(let B in V)h(V[B].object),delete V[B];delete I[O]}}delete n[R.id]}function x(R){for(let U in n){let P=n[U];for(let I in P){let O=P[I];if(O[R.id]===void 0)continue;let V=O[R.id];for(let B in V)h(V[B].object),delete V[B];delete O[R.id]}}}function y(R){for(let U in n){let P=n[U],I=R.isInstancedMesh===!0?R.id:0,O=P[I];if(O!==void 0){for(let V in O){let B=O[V];for(let W in B)h(B[W].object),delete B[W];delete O[V]}delete P[I],Object.keys(P).length===0&&delete n[U]}}}function A(){Q(),a=!0,r!==s&&(r=s,c(r.object))}function Q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:Q,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function U1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function F1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==tn&&x!==ln&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:L,maxFragmentUniforms:M,maxSamples:E,samples:S}}function O1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Nn,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,L=v*4,M=g.clippingState||null;l.value=M,M=h(p,u,L,f);for(let E=0;E!==L;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let L=0,M=f;L!==_;++L,M+=4)a.copy(d[L]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Ld=256,B1=3,z1=20,Hd=256,Gd=16,k1=3,H1=new F,G1=new Nt,Js=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=H1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(G1));let m=new Vs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ld,pl(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===Fi?this._setSize(t.image.length===0?Ld:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=_l(t,!1,!1),n=Math.log2(t)-B1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_l(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=V1(),this._integrationMaterial=W1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-k1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Hd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=X1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function V1(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hd}u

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
	`)}function W1(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gd}},`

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
	`)}function X1(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z1}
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
	`)}function q1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===qr||f===Yr)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new sa(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===qr||f===Yr,_=f===Mi||f===Fi;if(p||_){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Js(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Js(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===qr?u.mapping=Mi:f===Yr&&(u.mapping=Fi),u}function l(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Y1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qn("WebGLRenderer: "+n+" extension not supported."),s}}}function Z1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,L=m.count>=65535?Us:Ns,M=new L(Math.ceil(v/3)*6,1),E=M.array;if(_!==null){let x=_.array;g=_.version;for(let y=0,A=0;y<v;y+=3){let Q=x[y+0],R=x[y+1],U=x[y+2];E[A++]=Q,E[A++]=R,E[A++]=R,E[A++]=U,E[A++]=U,E[A++]=Q}}else{g=m.version;for(let x=0,y=0;x<v;x+=3){let A=x+0,Q=x+1,R=x+2;E[y++]=A,E[y++]=Q,E[y++]=Q,E[y++]=R,E[y++]=R,E[y++]=A}}M.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,M)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function $1(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function J1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function K1(i,t,e){let n=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let A=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],L=0;f===!0&&(L=1),p===!0&&(L=2),_===!0&&(L=3);let M=o.attributes.position.count*L,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*E*4*d),x=new yr(S,M,E,d);x.type=ln,x.needsUpdate=!0;let y=L*4;for(let Q=0;Q<d;Q++){let R=m[Q],U=g[Q],P=v[Q],I=M*E*4*Q;for(let O=0;O<R.count;O++){let V=O*y;f===!0&&(s.fromBufferAttribute(R,O),S[I+V+0]=s.x,S[I+V+1]=s.y,S[I+V+2]=s.z,S[I+V+3]=0),p===!0&&(s.fromBufferAttribute(U,O),S[I+V+4]=s.x,S[I+V+5]=s.y,S[I+V+6]=s.z,S[I+V+7]=0),_===!0&&(s.fromBufferAttribute(P,O),S[I+V+8]=s.x,S[I+V+9]=s.y,S[I+V+10]=s.z,S[I+V+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new it(M,E)},n.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function j1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var t2={[Dc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[zc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function e2(i,t,e,n,s,r){let a=new je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new we;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let d=new uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new _e(h,d),f=new ss(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,L=[],M=!1,E=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let y=0;y<L.length;y++){let A=L[y];A.setSize&&A.setSize(S,x)}},this.setEffects=function(S){L=S,M=L.length>0&&L[0].isRenderPass===!0;let x=a.width,y=a.height;L.length>0&&o===null&&(o=new je(x,y,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new je(x,y,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&L.some(Q=>Q.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new xi(x,y),r===!0&&(c.format=ni,c.type=os)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let Q=0;Q<L.length;Q++){let R=L[Q];R.setSize&&R.setSize(x,y),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===vn&&L.length===0)return!1;if(v=x,x!==null){let y=x.width,A=x.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=vn,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),y=(x-E)/1e3;E=x;let A=a,Q=o;for(let R=0;R<L.length;R++){let U=L[R];U.enabled!==!1&&(U.render(S,Q,A,y),U.needsSwap!==!1&&(A=Q,Q=Q===o?l:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,d.defines={},se.getTransfer(p)===pe&&(d.defines.SRGB_TRANSFER="");let R=t2[_];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(v),S.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Vd=new Fe,Wd=new xi(1,1),Xd=new Tr(1),qd=new yr,Yd=new no,Zd=new Er,Sd=[],bd=[],wd=new Float32Array(16),Ed=new Float32Array(9),Td=new Float32Array(4);function js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vl(i,t){let e=bd[t];e===void 0&&(e=new Int32Array(t),bd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function s2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function r2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function a2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Td.set(n),i.uniformMatrix2fv(this.addr,!1,Td),ze(e,n)}}function o2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Ed.set(n),i.uniformMatrix3fv(this.addr,!1,Ed),ze(e,n)}}function l2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;wd.set(n),i.uniformMatrix4fv(this.addr,!1,wd),ze(e,n)}}function c2(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function u2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function d2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function f2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function m2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function g2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Ml(i){return i.version===0&&(i.compareFunction=Jc,i.needsUpdate=!0),i}function x2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ml(Wd):r=Vd,e.setTexture2D(t||r,s)}function _2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yd,s)}function v2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ml(Xd):r=Zd,e.setTextureCube(t||r,s)}function M2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qd,s)}function y2(i){switch(i){case 5126:return n2;case 35664:return i2;case 35665:return s2;case 35666:return r2;case 35674:return a2;case 35675:return o2;case 35676:return l2;case 5124:case 35670:return c2;case 35667:case 35671:return h2;case 35668:case 35672:return u2;case 35669:case 35673:return d2;case 5125:return f2;case 36294:return p2;case 36295:return m2;case 36296:return g2;case 35678:case 36198:case 36298:case 36306:case 35682:return x2;case 35679:case 36299:case 36307:return _2;case 35680:case 36300:case 36308:case 36293:return v2;case 36289:case 36303:case 36311:case 36292:return M2}}function L2(i,t){i.uniform1fv(this.addr,t)}function S2(i,t){let e=js(t,this.size,2);i.uniform2fv(this.addr,e)}function b2(i,t){let e=js(t,this.size,3);i.uniform3fv(this.addr,e)}function w2(i,t){let e=js(t,this.size,4);i.uniform4fv(this.addr,e)}function E2(i,t){let e=js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function T2(i,t){let e=js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Q2(i,t){let e=js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function A2(i,t){i.uniform1iv(this.addr,t)}function R2(i,t){i.uniform2iv(this.addr,t)}function C2(i,t){i.uniform3iv(this.addr,t)}function I2(i,t){i.uniform4iv(this.addr,t)}function P2(i,t){i.uniform1uiv(this.addr,t)}function D2(i,t){i.uniform2uiv(this.addr,t)}function N2(i,t){i.uniform3uiv(this.addr,t)}function U2(i,t){i.uniform4uiv(this.addr,t)}function F2(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ml(Wd):a=Vd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function O2(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yd,r[a])}function B2(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ml(Xd):a=Zd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function z2(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qd,r[a])}function k2(i){switch(i){case 5126:return L2;case 35664:return S2;case 35665:return b2;case 35666:return w2;case 35674:return E2;case 35675:return T2;case 35676:return Q2;case 5124:case 35670:return A2;case 35667:case 35671:return R2;case 35668:case 35672:return C2;case 35669:case 35673:return I2;case 5125:return P2;case 36294:return D2;case 36295:return N2;case 36296:return U2;case 35678:case 36198:case 36298:case 36306:case 35682:return F2;case 35679:case 36299:case 36307:return O2;case 35680:case 36300:case 36308:case 36293:return B2;case 36289:case 36303:case 36311:case 36292:return z2}}var ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=y2(e.type)}},mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=k2(e.type)}},gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Qd(i,t){i.seq.push(t),i.map[t.id]=t}function H2(i,t,e){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),a=uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Qd(e,c===void 0?new ph(o,i,t):new mh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new gh(o),Qd(e,d)),e=d}}}var $s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);H2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ad(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var G2=37297,V2=0;function W2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Rd=new Gt;function X2(i){se._getMatrix(Rd,se.workingColorSpace,i);let t=`mat3( ${Rd.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case vr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+W2(i.getShaderSource(t),o)}else return r}function q2(i,t){let e=X2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y2={[Dc]:"Linear",[Nc]:"Reinhard",[Uc]:"Cineon",[Fc]:"ACESFilmic",[Bc]:"AgX",[zc]:"Neutral",[Oc]:"Custom"};function Z2(i,t){let e=Y2[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new F;function $2(){se.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function K2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ia(i){return i!==""}function Id(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(i){return i.replace(tm,em)}function em(i,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xh(e)}var nm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(i){return i.replace(nm,im)}function im(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var sm={[rs]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function rm(i){return sm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var am={[Fi]:"ENVMAP_MODE_REFRACTION"};function om(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":am[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lm={[Ao]:"ENVMAP_BLENDING_MULTIPLY",[Zu]:"ENVMAP_BLENDING_MIX",[$u]:"ENVMAP_BLENDING_ADD"};function cm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lm[i.combine]||"ENVMAP_BLENDING_NONE"}function hm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=rm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=om(e),d=cm(e),u=J2(e),f=K2(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ia).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ia).join(`
`),m.length>0&&(m+=`
`)):(_=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),m=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==vn?Z2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,q2("linearToOutputTexel",e.outputColorSpace),$2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),a=xh(a),a=Id(a,e),a=Pd(a,e),o=xh(o),o=Id(o,e),o=Pd(o,e),a=Dd(a),o=Dd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,L=g+m+o,M=Ad(s,s.VERTEX_SHADER,v),E=Ad(s,s.FRAGMENT_SHADER,L);s.attachShader(p,M),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(Q){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(E)||"",I=R.trim(),O=U.trim(),V=P.trim(),B=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,E);else{let z=Cd(s,M,"vertex"),J=Cd(s,E,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+Q.name+`
Material Type: `+Q.type+`

Program Info Log: `+I+`
`+z+`
`+J)}else I!==""?Bt("WebGLProgram: Program Info Log:",I):(O===""||V==="")&&(W=!1);W&&(Q.diagnostics={runnable:B,programLog:I,vertexShader:{log:O,prefix:_},fragmentShader:{log:V,prefix:m}})}s.deleteShader(M),s.deleteShader(E),x=new $s(s,p),y=j2(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,G2)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var um=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vh(t),e.set(t,n)),n}},vh=class{constructor(t){this.id=um++,this.code=t,this.usedTimes=0}};function dm(i){return i===Oi||i===jr||i===ta}function fm(i,t,e,n,s,r){let a=new Lr,o=new _h,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,y,A,Q,R,U){let P=Q.fog,I=R.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?Q.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||O,V),W=u[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&Bt("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,rt=J!==void 0?J.length:0,ht=0;I.morphAttributes.position!==void 0&&(ht=1),I.morphAttributes.normal!==void 0&&(ht=2),I.morphAttributes.color!==void 0&&(ht=3);let Ct,q,st,bt;if(W){let Mt=si[W];Ct=Mt.vertexShader,q=Mt.fragmentShader}else{Ct=x.vertexShader,q=x.fragmentShader;let Mt=o.getVertexShaderStage(x),Yt=o.getFragmentShaderStage(x);o.update(x,Mt,Yt),st=Mt.id,bt=Yt.id}let Pt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Dt=R.isInstancedMesh===!0,Me=R.isBatchedMesh===!0,Ut=!!x.map,Jt=!!x.matcap,re=!!B,j=re&&B.isPMREMTexture===!0,ut=!!x.aoMap,ot=!!x.lightMap,St=!!x.bumpMap&&x.wireframe===!1,gt=!!x.normalMap,Wt=!!x.displacementMap,Rt=!!x.emissiveMap,Kt=!!x.metalnessMap,ne=!!x.roughnessMap,he=x.anisotropy>0,N=x.clearcoat>0,Ae=x.diffuseRoughness>0,jt=x.dispersion>0,ge=x.retroreflectivity>0,lt=x.iridescence>0,Ee=x.sheen>0,Ft=x.transmission>0,Ht=he&&!!x.anisotropyMap,T=N&&!!x.clearcoatMap,b=N&&!!x.clearcoatNormalMap,k=N&&!!x.clearcoatRoughnessMap,tt=Ae&&!!x.diffuseRoughnessMap,K=lt&&!!x.iridescenceMap,ct=lt&&!!x.iridescenceThicknessMap,ft=Ee&&!!x.sheenColorMap,Z=Ee&&!!x.sheenRoughnessMap,$=!!x.specularMap,dt=!!x.specularColorMap,wt=!!x.specularIntensityMap,C=Ft&&!!x.transmissionMap,Y=Ft&&!!x.thicknessMap,et=!!x.gradientMap,at=!!x.alphaMap,xt=x.alphaTest>0,vt=!!x.alphaHash,zt=!!x.extensions,nt=vn;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let qt=j?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,At={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:Ct,fragmentShader:q,defines:x.defines,customVertexShaderID:st,customFragmentShaderID:bt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:Me,batchingColor:Me&&R._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&R.instanceColor!==null,instancingMorph:Dt&&R.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ut,matcap:Jt,envMap:re,envMapMode:re&&B.mapping,envMapPMREM:j,envMapMaxLod:j?qt.length-1:null,envMapSize:j?qt[0].width:null,aoMap:ut,lightMap:ot,bumpMap:St,normalMap:gt,displacementMap:Wt,emissiveMap:Rt,normalMapObjectSpace:gt&&x.normalMapType===ju,normalMapTangentSpace:gt&&x.normalMapType===ea,packedNormalMap:gt&&x.normalMapType===ea&&dm(x.normalMap.format),metalnessMap:Kt,roughnessMap:ne,anisotropy:he,anisotropyMap:Ht,clearcoat:N,clearcoatMap:T,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:Ae,diffuseRoughnessMap:tt,dispersion:jt,retroreflection:ge,iridescence:lt,iridescenceMap:K,iridescenceThicknessMap:ct,sheen:Ee,sheenColorMap:ft,sheenRoughnessMap:Z,specularMap:$,specularColorMap:dt,specularIntensityMap:wt,transmission:Ft,transmissionMap:C,thicknessMap:Y,gradientMap:et,opaque:x.transparent===!1&&x.blending===qs&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:xt,alphaHash:vt,combine:x.combine,mapUv:Ut&&f(x.map.channel),aoMapUv:ut&&f(x.aoMap.channel),lightMapUv:ot&&f(x.lightMap.channel),bumpMapUv:St&&f(x.bumpMap.channel),normalMapUv:gt&&f(x.normalMap.channel),displacementMapUv:Wt&&f(x.displacementMap.channel),emissiveMapUv:Rt&&f(x.emissiveMap.channel),metalnessMapUv:Kt&&f(x.metalnessMap.channel),roughnessMapUv:ne&&f(x.roughnessMap.channel),anisotropyMapUv:Ht&&f(x.anisotropyMap.channel),clearcoatMapUv:T&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:$&&f(x.specularMap.channel),specularColorMapUv:dt&&f(x.specularColorMap.channel),specularIntensityMapUv:wt&&f(x.specularIntensityMap.channel),transmissionMapUv:C&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:at&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(gt||he),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(Ut||at),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&gt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:ht,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ut&&x.map.isVideoTexture===!0&&se.getTransfer(x.map.colorSpace)===pe,decodeVideoTextureEmissive:Rt&&x.emissiveMap.isVideoTexture===!0&&se.getTransfer(x.emissiveMap.colorSpace)===pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===Xe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&x.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)y.push(A),y.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let y=u[x.type],A;if(y){let Q=si[y];A=gd.clone(Q.uniforms)}else A=x.uniforms;return A}function L(x,y){let A=h.get(y);return A!==void 0?++A.usedTimes:(A=new hm(i,y,x,s),c.push(A),h.set(y,A)),A}function M(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:L,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function pm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ud(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,_,m,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let L=o(u,f,p,_,m,g);p.transmission>0?n.push(L):p.transparent===!0?s.push(L):e.push(L)}function c(u,f,p,_,m,g){let v=o(u,f,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||mm),n.length>1&&n.sort(f||Ud),s.length>1&&s.sort(f||Ud)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function gm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Fd,i.set(n,[a])):s>=r.length?(a=new Fd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function xm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Nt};break;case"SpotLight":e={position:new F,direction:new F,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function _m(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var vm=0;function Mm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ym(i){let t=new xm,e=_m(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ae,a=new ae;function o(c){let h=0,d=0,u=0,f=0,p=0,_=0,m=0,g=0,v=0,L=0,M=0,E=0,S=0,x=0,y=0,A=0;c.sort(Mm);for(let R=0,U=c.length;R<U;R++){let P=c[R],I=P.color,O=P.intensity,V=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Oi?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=I.r*O,d+=I.g*O,u+=I.b*O;else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,J=e.get(P);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=B;let rt=z.getViewportCount();for(let ht=0;ht<rt;ht++)n.sunShadowMatrix[_+ht]=z.getMatrix(ht),n.sunShadowCascade[_+ht]=z._cascadeData[ht];_+=rt,p++}n.sun[f]=W,f++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,J=e.get(P);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=P.shadow.matrix,E++}n.directional[m]=W,m++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(I).multiplyScalar(O),W.distance=V,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[v]=W;let z=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,z.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=z.matrix,P.castShadow){let J=e.get(P);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=B,x++}v++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(I).multiplyScalar(O),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[L]=W,L++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let z=P.shadow,J=e.get(P);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,J.shadowCameraNear=z.camera.near,J.shadowCameraFar=z.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=W,g++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(O),W.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[M]=W,M++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let Q=n.hash;(Q.sunLength!==f||Q.directionalLength!==m||Q.pointLength!==g||Q.spotLength!==v||Q.rectAreaLength!==L||Q.hemiLength!==M||Q.numSunShadows!==p||Q.numDirectionalShadows!==E||Q.numPointShadows!==S||Q.numSpotShadows!==x||Q.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=L,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,Q.sunLength=f,Q.directionalLength=m,Q.pointLength=g,Q.spotLength=v,Q.rectAreaLength=L,Q.hemiLength=M,Q.numSunShadows=p,Q.numDirectionalShadows=E,Q.numPointShadows=S,Q.numSpotShadows=x,Q.numSpotMaps=y,n.version=vm++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,L=c.length;v<L;v++){let M=c[v];if(M.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Od(i){let t=new ym(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Lm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Od(i),t.set(s,[o])):r>=a.length?(o=new Od(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bm=`uniform sampler2D shadow_pass;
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
}`,wm=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Em=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Bd=new ae,na=new F,dh=new F;function Tm(i,t,e){let n=new Ii,s=new it,r=new it,a=new me,o=new fo,l=new po,c={},h=e.maxTextureSize,d={[wn]:Xe,[Xe]:wn,[un]:un},u=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Sm,fragmentShader:bm}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new we;p.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _e(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rs;let g=this.type;this.render=function(S,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Pu&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rs);let A=i.getRenderTarget(),Q=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(_i),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=S.length;I<O;I++){let V=S[I],B=V.shadow;if(B===void 0){Bt("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let W=B.getFrameExtents();s.multiply(W),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,B.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=z,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Xs){if(V.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new je(s.x,s.y,{format:Oi,type:Mn,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new xi(s.x,s.y,ln),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=Zn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=be,B.map.depthTexture.magFilter=be}else V.isPointLight?(B.map=new sa(s.x),B.map.depthTexture=new Tr(s.x,zn)):(B.map=new je(s.x,s.y),B.map.depthTexture=new xi(s.x,s.y,zn)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=Zn,this.type===rs?(B.map.depthTexture.compareFunction=z?$c:Zc,B.map.depthTexture.minFilter=Ue,B.map.depthTexture.magFilter=Ue):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=be,B.map.depthTexture.magFilter=be);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let J=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,y);let rt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let ht=0;ht<J;ht++){let Ct=B.getCamera(ht);if(V.isPointLight){let q=B.camera,st=B.matrix,bt=V.distance||q.far;bt!==q.far&&(q.far=bt,q.updateProjectionMatrix()),na.setFromMatrixPosition(V.matrixWorld),q.position.copy(na),dh.copy(q.position),dh.add(wm[ht]),q.up.copy(Em[ht]),q.lookAt(dh),q.updateMatrixWorld(),st.makeTranslation(-na.x,-na.y,-na.z),Bd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Bd,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(B.map),i.clear());let q=B.getViewport(ht);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),U.viewport(a)}n=B.getFrustum(ht),M(x,y,Ct,V,rt,this.type)}B.isPointLightShadow!==!0&&this.type===Xs&&v(B,y),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,Q,R)};function v(S,x){let y=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new je(s.x,s.y,{format:Oi,type:Mn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,y,u,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,y,f,_,null)}function L(S,x,y,A){let Q=null,R=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)Q=R;else if(Q=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=Q.uuid,P=x.uuid,I=c[U];I===void 0&&(I={},c[U]=I);let O=I[P];O===void 0&&(O=Q.clone(),I[P]=O,x.addEventListener("dispose",E)),Q=O}if(Q.visible=x.visible,Q.wireframe=x.wireframe,A===Xs?Q.side=x.shadowSide!==null?x.shadowSide:x.side:Q.side=x.shadowSide!==null?x.shadowSide:d[x.side],Q.alphaMap=x.alphaMap,Q.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,Q.map=x.map,Q.clipShadows=x.clipShadows,Q.clippingPlanes=x.clippingPlanes,Q.clipIntersection=x.clipIntersection,Q.displacementMap=x.displacementMap,Q.displacementScale=x.displacementScale,Q.displacementBias=x.displacementBias,Q.wireframeLinewidth=x.wireframeLinewidth,Q.linewidth=x.linewidth,y.isPointLight===!0&&Q.isMeshDistanceMaterial===!0){let U=i.properties.get(Q);U.light=y}return Q}function M(S,x,y,A,Q,R){if(S.visible===!1)return;if(S.layers.test(Q)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Xs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let I=t.update(S),O=S.material;if(Array.isArray(O)){let V=I.groups;for(let B=0,W=V.length;B<W;B++){let z=V[B],J=O[z.materialIndex];if(J&&J.visible){let rt=L(S,J,A,R);S.onBeforeShadow(i,S,x,y,I,rt,z),i.renderBufferDirect(y,null,I,rt,S,z),S.onAfterShadow(i,S,x,y,I,rt,z)}}}else if(O.visible){let V=L(S,O,A,R);S.onBeforeShadow(i,S,x,y,I,V,null),i.renderBufferDirect(y,null,I,V,S,null),S.onAfterShadow(i,S,x,y,I,V,null)}}let P=S.children;for(let I=0,O=P.length;I<O;I++)M(P[I],x,y,A,Q,R)}function E(S){S.target.removeEventListener("dispose",E);for(let y in c){let A=c[y],Q=S.target.uuid;Q in A&&(A[Q].dispose(),delete A[Q])}}}function Qm(i,t){function e(){let C=!1,Y=new me,et=null,at=new me(0,0,0,0);return{setMask:function(xt){et!==xt&&!C&&(i.colorMask(xt,xt,xt,xt),et=xt)},setLocked:function(xt){C=xt},setClear:function(xt,vt,zt,nt,qt){qt===!0&&(xt*=nt,vt*=nt,zt*=nt),Y.set(xt,vt,zt,nt),at.equals(Y)===!1&&(i.clearColor(xt,vt,zt,nt),at.copy(Y))},reset:function(){C=!1,et=null,at.set(-1,0,0,0)}}}function n(){let C=!1,Y=!1,et=null,at=null,xt=null;return{setReversed:function(vt){if(Y!==vt){let zt=t.get("EXT_clip_control");vt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),Y=vt;let nt=xt;xt=null,this.setClear(nt)}},getReversed:function(){return Y},setTest:function(vt){vt?_t(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(vt){et!==vt&&!C&&(i.depthMask(vt),et=vt)},setFunc:function(vt){if(Y&&(vt=hd[vt]),at!==vt){switch(vt){case Ga:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=vt}},setLocked:function(vt){C=vt},setClear:function(vt){xt!==vt&&(xt=vt,Y&&(vt=1-vt),i.clearDepth(vt))},reset:function(){C=!1,et=null,at=null,xt=null,Y=!1}}}function s(){let C=!1,Y=null,et=null,at=null,xt=null,vt=null,zt=null,nt=null,qt=null;return{setTest:function(At){C||(At?_t(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(At){Y!==At&&!C&&(i.stencilMask(At),Y=At)},setFunc:function(At,Mt,Yt){(et!==At||at!==Mt||xt!==Yt)&&(i.stencilFunc(At,Mt,Yt),et=At,at=Mt,xt=Yt)},setOp:function(At,Mt,Yt){(vt!==At||zt!==Mt||nt!==Yt)&&(i.stencilOp(At,Mt,Yt),vt=At,zt=Mt,nt=Yt)},setLocked:function(At){C=At},setClear:function(At){qt!==At&&(i.clearStencil(At),qt=At)},reset:function(){C=!1,Y=null,et=null,at=null,xt=null,vt=null,zt=null,nt=null,qt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,L=null,M=null,E=null,S=null,x=null,y=new Nt(0,0,0),A=0,Q=!1,R=null,U=null,P=null,I=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,W=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=W>=2);let J=null,rt={},ht=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),q=new me().fromArray(ht),st=new me().fromArray(Ct);function bt(C,Y,et,at){let xt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(C,vt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<et;zt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(Y+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return vt}let Pt={};Pt[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(As),gt(!1),Wt(Ac),_t(i.CULL_FACE),ot(_i);function _t(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Dt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Me(C,Y){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[C]===Y?!1:(i.bindFramebuffer(C,Y),u[C]=Y,!0)}function Ut(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function Jt(C,Y){let et=p,at=!1;if(C){et=f.get(Y),et===void 0&&(et=[],f.set(Y,et));let xt=C.textures;if(et.length!==xt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,zt=xt.length;vt<zt;vt++)et[vt]=i.COLOR_ATTACHMENT0+vt;et.length=xt.length,at=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,at=!0);at&&i.drawBuffers(et)}function re(C){return _!==C?(i.useProgram(C),_=C,!0):!1}let j={[as]:i.FUNC_ADD,[Du]:i.FUNC_SUBTRACT,[Nu]:i.FUNC_REVERSE_SUBTRACT};j[Uu]=i.MIN,j[Fu]=i.MAX;let ut={[Xr]:i.ZERO,[vi]:i.ONE,[Ou]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[Hu]:i.DST_COLOR,[zu]:i.DST_ALPHA,[Bu]:i.ONE_MINUS_SRC_COLOR,[Pc]:i.ONE_MINUS_SRC_ALPHA,[Gu]:i.ONE_MINUS_DST_COLOR,[ku]:i.ONE_MINUS_DST_ALPHA,[Wu]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[qu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(C,Y,et,at,xt,vt,zt,nt,qt,At){if(C===_i){m===!0&&(Dt(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),C!==Wr){if(C!==g||At!==Q){if((v!==as||E!==as)&&(i.blendEquation(i.FUNC_ADD),v=as,E=as),At)switch(C){case qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",C);break}else switch(C){case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rc:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",C);break}L=null,M=null,S=null,x=null,y.set(0,0,0),A=0,g=C,Q=At}return}xt=xt||Y,vt=vt||et,zt=zt||at,(Y!==v||xt!==E)&&(i.blendEquationSeparate(j[Y],j[xt]),v=Y,E=xt),(et!==L||at!==M||vt!==S||zt!==x)&&(i.blendFuncSeparate(ut[et],ut[at],ut[vt],ut[zt]),L=et,M=at,S=vt,x=zt),(nt.equals(y)===!1||qt!==A)&&(i.blendColor(nt.r,nt.g,nt.b,qt),y.copy(nt),A=qt),g=C,Q=!1}function St(C,Y){C.side===un?Dt(i.CULL_FACE):_t(i.CULL_FACE);let et=C.side===Xe;Y&&(et=!et),gt(et),C.blending===qs&&C.transparent===!1?ot(_i):ot(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let at=C.stencilWrite;o.setTest(at),at&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Kt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(C){R!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),R=C)}function Wt(C){C!==Cu?(_t(i.CULL_FACE),C!==U&&(C===Ac?i.cullFace(i.BACK):C===Iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),U=C}function Rt(C){C!==P&&(B&&i.lineWidth(C),P=C)}function Kt(C,Y,et){C?(_t(i.POLYGON_OFFSET_FILL),(I!==Y||O!==et)&&(I=Y,O=et,a.getReversed()&&(Y=-Y,et=-et),i.polygonOffset(Y,et))):Dt(i.POLYGON_OFFSET_FILL)}function ne(C){C?_t(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function he(C){C===void 0&&(C=i.TEXTURE0+V-1),J!==C&&(i.activeTexture(C),J=C)}function N(C,Y,et){et===void 0&&(J===null?et=i.TEXTURE0+V-1:et=J);let at=rt[et];at===void 0&&(at={type:void 0,texture:void 0},rt[et]=at),(at.type!==C||at.texture!==Y)&&(J!==et&&(i.activeTexture(et),J=et),i.bindTexture(C,Y||Pt[C]),at.type=C,at.texture=Y)}function Ae(){let C=rt[J];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(C){Ot("WebGLState:",C)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(C){Ot("WebGLState:",C)}}function lt(){try{i.texSubImage2D(...arguments)}catch(C){Ot("WebGLState:",C)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(C){Ot("WebGLState:",C)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ot("WebGLState:",C)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ot("WebGLState:",C)}}function T(){try{i.texStorage2D(...arguments)}catch(C){Ot("WebGLState:",C)}}function b(){try{i.texStorage3D(...arguments)}catch(C){Ot("WebGLState:",C)}}function k(){try{i.texImage2D(...arguments)}catch(C){Ot("WebGLState:",C)}}function tt(){try{i.texImage3D(...arguments)}catch(C){Ot("WebGLState:",C)}}function K(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function ct(C,Y){d[C]!==Y&&(i.pixelStorei(C,Y),d[C]=Y)}function ft(C){q.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),q.copy(C))}function Z(C){st.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),st.copy(C))}function $(C,Y){let et=c.get(Y);et===void 0&&(et=new WeakMap,c.set(Y,et));let at=et.get(C);at===void 0&&(at=i.getUniformBlockIndex(Y,C.name),i.uniformBlockBinding(Y,at,at),et.set(C,at))}function dt(C,Y,et){let xt=c.get(Y).get(C);l[xt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,et),l[xt]=et)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,rt={},u={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,L=null,M=null,E=null,S=null,x=null,y=new Nt(0,0,0),A=0,Q=!1,R=null,U=null,P=null,I=null,O=null,q.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Dt,bindFramebuffer:Me,getBoundFramebuffer:Ut,drawBuffers:Jt,useProgram:re,setBlending:ot,setMaterial:St,setFlipSided:gt,setCullFace:Wt,setLineWidth:Rt,setPolygonOffset:Kt,setScissorTest:ne,activeTexture:he,bindTexture:N,unbindTexture:Ae,compressedTexImage2D:jt,compressedTexImage3D:ge,texImage2D:k,texImage3D:tt,pixelStorei:ct,getParameter:K,updateUBOMapping:$,uniformBlockBinding:dt,texStorage2D:T,texStorage3D:b,texSubImage2D:lt,texSubImage3D:Ee,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Ht,scissor:ft,viewport:Z,reset:wt}}function Am(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(T=>p.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return m?new OffscreenCanvas(T,b):Mr("canvas")}function v(T,b,k){let tt=1,K=Ht(T);if((K.width>k||K.height>k)&&(tt=k/Math.max(K.width,K.height)),tt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ct=Math.floor(tt*K.width),ft=Math.floor(tt*K.height);u===void 0&&(u=g(ct,ft));let Z=b?g(ct,ft):u;return Z.width=ct,Z.height=ft,Z.getContext("2d").drawImage(T,0,0,ct,ft),Bt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ct+"x"+ft+")."),Z}else return"data"in T&&Bt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function L(T){return T.type===ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function M(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(T,b,k,tt,K,ct=!1){if(T!==null){if(i[T]!==void 0)return i[T];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ft;tt&&(ft=t.get("EXT_texture_norm16"),ft||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8),k===i.UNSIGNED_SHORT&&ft&&(Z=ft.R16_EXT),k===i.SHORT&&ft&&(Z=ft.R16_SNORM_EXT)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),b===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8),k===i.UNSIGNED_SHORT&&ft&&(Z=ft.RG16_EXT),k===i.SHORT&&ft&&(Z=ft.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(k===i.UNSIGNED_SHORT&&ft&&(Z=ft.RGB16_EXT),k===i.SHORT&&ft&&(Z=ft.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){let $=ct?vr:se.getTransfer(K);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=$===pe?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ft&&(Z=ft.RGBA16_EXT),k===i.SHORT&&ft&&(Z=ft.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(T,b){let k;return T?b===null||b===zn||b===os?k=i.DEPTH24_STENCIL8:b===ln?k=i.DEPTH32F_STENCIL8:b===Ys&&(k=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===zn||b===os?k=i.DEPTH_COMPONENT24:b===ln?k=i.DEPTH_COMPONENT32F:b===Ys&&(k=i.DEPTH_COMPONENT16),k}function y(T,b){return L(T)===!0||T.isFramebufferTexture&&T.minFilter!==be&&T.minFilter!==Ue?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function A(T){let b=new WeakRef(T);n.get(T).__ref=b,p.add(b),_.register(T,b,b)}function Q(T){let b=n.get(T).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function R(T){P(T.target)}function U(T){I(T.target)}function P(T){T.removeEventListener("dispose",R),Q(T),V(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function I(T){T.removeEventListener("dispose",U),Q(T),W(T)}function O(){for(let T of p){let b=T.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):P(b))}p.clear(),d.clear()}function V(T){let b=n.get(T);if(b.__webglInit===void 0)return;let k=T.source,tt=f.get(k);if(tt){let K=tt[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&B(T),Object.keys(tt).length===0&&f.delete(k)}n.remove(T)}function B(T){let b=n.get(T);i.deleteTexture(b.__webglTexture);let k=T.source,tt=f.get(k);delete tt[b.__cacheKey],a.memory.textures--}function W(T){let b=n.get(T);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=T.depthTexture;if(k&&k.renderTarget===T&&P(k),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let ct=0;ct<b.__webglFramebuffer[K].length;ct++)i.deleteFramebuffer(b.__webglFramebuffer[K][ct]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let tt=T.textures;for(let K=0,ct=tt.length;K<ct;K++){let ft=n.get(tt[K]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(tt[K])}n.remove(T)}let z=0;function J(){z=0}function rt(){return z}function ht(T){z=T}function Ct(){let T=z;return T>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,T}function q(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.mipmapsAutoUpdate),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function st(T,b){let k=n.get(T);if(T.isVideoTexture&&Ee(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){let tt=T.image;if(tt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(k,T,b);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function bt(T,b){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){ot(k,T,b);return}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function Pt(T,b){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){ot(k,T,b);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function _t(T,b){let k=n.get(T);if(T.version>0&&k.__version!==T.version){St(k,T,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let Dt={[$a]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},Me={[be]:i.NEAREST,[Ro]:i.NEAREST_MIPMAP_NEAREST,[Hc]:i.NEAREST_MIPMAP_LINEAR,[Ue]:i.LINEAR,[Ju]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},Ut={[ed]:i.NEVER,[Jc]:i.ALWAYS,[nd]:i.LESS,[Zc]:i.LEQUAL,[id]:i.EQUAL,[$c]:i.GEQUAL,[sd]:i.GREATER,[rd]:i.NOTEQUAL};function Jt(T,b){let k=b.magFilter,tt=b.minFilter;if(b.type===ln&&b.format!==Zn&&b.format!==ni&&t.has("OES_texture_float_linear")===!1&&((k!==be||tt!==be&&tt!==Ro)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=be,tt=tt!==be&&tt!==Ue&&b.mipmaps.length>0?Ro:be),i.texParameteri(T,i.TEXTURE_WRAP_S,Dt[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Dt[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Dt[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Me[k]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Me[tt]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===be||b.minFilter!==Hc&&b.minFilter!==Bn||b.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function re(T,b){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",R),A(b));let tt=b.source,K=f.get(tt);K===void 0&&(K={},f.set(tt,K));let ct=q(b);if(ct!==T.__cacheKey){K[ct]===void 0&&(K[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),K[ct].usedTimes++;let ft=K[T.__cacheKey];ft!==void 0&&(K[T.__cacheKey].usedTimes--,ft.usedTimes===0&&B(b)),T.__cacheKey=ct,T.__webglTexture=K[ct].texture}return k}function j(T,b,k){return Math.floor(Math.floor(T/k)/b)}function ut(T,b,k,tt){let ct=T.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,k,tt,b.data);else{ct.sort((wt,C)=>wt.start-C.start);let ft=0;for(let wt=1;wt<ct.length;wt++){let C=ct[ft],Y=ct[wt],et=C.start+C.count,at=j(Y.start,b.width,4),xt=j(C.start,b.width,4);Y.start<=et+1&&at===xt&&j(Y.start+Y.count-1,b.width,4)===at?C.count=Math.max(C.count,Y.start+Y.count-C.start):(++ft,ct[ft]=Y)}ct.length=ft+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let wt=0,C=ct.length;wt<C;wt++){let Y=ct[wt],et=Math.floor(Y.start/4),at=Math.ceil(Y.count/4),xt=et%b.width,vt=Math.floor(et/b.width),zt=at,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,xt,vt,zt,nt,k,tt,b.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function ot(T,b,k){let tt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=i.TEXTURE_3D);let K=re(T,b),ct=b.source;e.bindTexture(tt,T.__webglTexture,i.TEXTURE0+k);let ft=n.get(ct);if(ct.version!==ft.__version||K===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let nt=se.getPrimaries(se.workingColorSpace),qt=b.colorSpace===En?null:se.getPrimaries(b.colorSpace),At=b.colorSpace===En||nt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let $=v(b.image,!1,s.maxTextureSize);$=Ft(b,$);let dt=r.convert(b.format,b.colorSpace),wt=r.convert(b.type),C=S(b.internalFormat,dt,wt,b.normalized,b.colorSpace,b.isVideoTexture);Jt(tt,b);let Y,et=b.mipmaps,at=b.isVideoTexture!==!0,xt=ft.__version===void 0||K===!0,vt=ct.dataReady,zt=y(b,$);if(b.isDepthTexture)C=x(b.format===ni,b.type),xt&&(at?e.texStorage2D(i.TEXTURE_2D,1,C,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,dt,wt,null));else if(b.isDataTexture)if(et.length>0){at&&xt&&e.texStorage2D(i.TEXTURE_2D,zt,C,et[0].width,et[0].height);for(let nt=0,qt=et.length;nt<qt;nt++)Y=et[nt],at?vt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,dt,wt,Y.data):e.texImage2D(i.TEXTURE_2D,nt,C,Y.width,Y.height,0,dt,wt,Y.data);b.generateMipmaps=!1}else at?(xt&&e.texStorage2D(i.TEXTURE_2D,zt,C,$.width,$.height),vt&&ut(b,$,dt,wt)):e.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,dt,wt,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){at&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,C,et[0].width,et[0].height,$.depth);for(let nt=0,qt=et.length;nt<qt;nt++)if(Y=et[nt],b.format!==kn)if(dt!==null)if(at){if(vt)if(b.layerUpdates.size>0){let At=rh(Y.width,Y.height,b.format,b.type);for(let Mt of b.layerUpdates){let Yt=Y.data.subarray(Mt*At/Y.data.BYTES_PER_ELEMENT,(Mt+1)*At/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Mt,Y.width,Y.height,1,dt,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,$.depth,dt,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,C,Y.width,Y.height,$.depth,0,Y.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,$.depth,dt,wt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,C,Y.width,Y.height,$.depth,0,dt,wt,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{at&&xt&&e.texStorage2D(i.TEXTURE_2D,zt,C,et[0].width,et[0].height);for(let nt=0,qt=et.length;nt<qt;nt++)Y=et[nt],b.format!==kn?dt!==null?at?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,dt,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,C,Y.width,Y.height,0,Y.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?vt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,dt,wt,Y.data):e.texImage2D(i.TEXTURE_2D,nt,C,Y.width,Y.height,0,dt,wt,Y.data)}else if(b.isDataArrayTexture)if(at){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,C,$.width,$.height,$.depth),vt)if(b.layerUpdates.size>0){let nt=rh($.width,$.height,b.format,b.type);for(let qt of b.layerUpdates){let At=$.data.subarray(qt*nt/$.data.BYTES_PER_ELEMENT,(qt+1)*nt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,$.width,$.height,1,dt,wt,At)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,dt,wt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,$.width,$.height,$.depth,0,dt,wt,$.data);else if(b.isData3DTexture)at?(xt&&e.texStorage3D(i.TEXTURE_3D,zt,C,$.width,$.height,$.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,dt,wt,$.data)):e.texImage3D(i.TEXTURE_3D,0,C,$.width,$.height,$.depth,0,dt,wt,$.data);else if(b.isFramebufferTexture){if(xt)if(at)e.texStorage2D(i.TEXTURE_2D,zt,C,$.width,$.height);else{let nt=$.width,qt=$.height;for(let At=0;At<zt;At++)e.texImage2D(i.TEXTURE_2D,At,C,nt,qt,0,dt,wt,null),nt>>=1,qt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==nt){nt.appendChild($),d.add(b),nt.onpaint=Yt=>{let Re=Yt.changedElements;for(let An of d)Re.includes(An.image)&&(An.needsUpdate=!0)},nt.requestPaint();return}let qt;try{qt=nt.getElementImageDefaultSize($)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;nt.requestPaint();return}let At=Math.ceil(qt.width),Mt=Math.ceil(qt.height);if(At===0||Mt===0)return;(xt||T.__width!==At||T.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=At,T.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:At,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(at&&xt){let nt=Ht(et[0]);e.texStorage2D(i.TEXTURE_2D,zt,C,nt.width,nt.height)}for(let nt=0,qt=et.length;nt<qt;nt++)Y=et[nt],at?vt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt,wt,Y):e.texImage2D(i.TEXTURE_2D,nt,C,dt,wt,Y);b.generateMipmaps=!1}else if(at){if(xt){let nt=Ht($);e.texStorage2D(i.TEXTURE_2D,zt,C,nt.width,nt.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,wt,$)}else e.texImage2D(i.TEXTURE_2D,0,C,dt,wt,$);L(b)&&b.mipmapsAutoUpdate===!0&&M(tt),ft.__version=ct.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function St(T,b,k){if(b.image.length!==6)return;let tt=re(T,b),K=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+k);let ct=n.get(K);if(K.version!==ct.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);let ft=se.getPrimaries(se.workingColorSpace),Z=b.colorSpace===En?null:se.getPrimaries(b.colorSpace),$=b.colorSpace===En||ft===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let dt=b.isCompressedTexture||b.image[0].isCompressedTexture,wt=b.image[0]&&b.image[0].isDataTexture,C=[];for(let Mt=0;Mt<6;Mt++)!dt&&!wt?C[Mt]=v(b.image[Mt],!0,s.maxCubemapSize):C[Mt]=wt?b.image[Mt].image:b.image[Mt],C[Mt]=Ft(b,C[Mt]);let Y=C[0],et=r.convert(b.format,b.colorSpace),at=r.convert(b.type),xt=S(b.internalFormat,et,at,b.normalized,b.colorSpace),vt=b.isVideoTexture!==!0,zt=ct.__version===void 0||tt===!0,nt=K.dataReady,qt=y(b,Y);Jt(i.TEXTURE_CUBE_MAP,b);let At;if(b.isDepthTexture){if(xt=x(b.format===ni,b.type),zt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,Y.width,Y.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,Y.width,Y.height,0,et,at,null)}else if(dt){vt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,xt,Y.width,Y.height);for(let Mt=0;Mt<6;Mt++){At=C[Mt].mipmaps;for(let Yt=0;Yt<At.length;Yt++){let Re=At[Yt];b.format!==kn?et!==null?vt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt,0,0,Re.width,Re.height,et,Re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt,xt,Re.width,Re.height,0,Re.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt,0,0,Re.width,Re.height,et,at,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt,xt,Re.width,Re.height,0,et,at,Re.data)}}}else{if(At=b.mipmaps,vt&&zt){At.length>0&&qt++;let Mt=Ht(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,xt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(wt){vt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,C[Mt].width,C[Mt].height,et,at,C[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,C[Mt].width,C[Mt].height,0,et,at,C[Mt].data);for(let Yt=0;Yt<At.length;Yt++){let An=At[Yt].image[Mt].image;vt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt+1,0,0,An.width,An.height,et,at,An.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt+1,xt,An.width,An.height,0,et,at,An.data)}}else{vt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,et,at,C[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,et,at,C[Mt]);for(let Yt=0;Yt<At.length;Yt++){let Re=At[Yt];vt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt+1,0,0,et,at,Re.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt+1,xt,et,at,Re.image[Mt])}}}L(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ct.__version=K.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function gt(T,b,k,tt,K,ct){let ft=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),$=S(k.internalFormat,ft,Z,k.normalized,k.colorSpace),dt=n.get(b),wt=n.get(k);if(wt.__renderTarget=b,!dt.__hasExternalTextures){let C=Math.max(1,b.width>>ct),Y=Math.max(1,b.height>>ct);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,ct,$,C,Y,b.depth,0,ft,Z,null):e.texImage2D(K,ct,$,C,Y,0,ft,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),lt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,K,wt.__webglTexture,0,ge(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,K,wt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(T,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){let tt=b.depthTexture,K=tt&&tt.isDepthTexture?tt.type:null,ct=x(b.stencilBuffer,K),ft=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(b),ct,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(b),ct,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ct,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,T)}else{let tt=b.textures;for(let K=0;K<tt.length;K++){let ct=tt[K],ft=r.convert(ct.format,ct.colorSpace),Z=r.convert(ct.type),$=S(ct.internalFormat,ft,Z,ct.normalized,ct.colorSpace);lt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(b),$,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(b),$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(T,b,k){let tt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(b.depthTexture);K.__renderTarget=b;let ct=tt?b.depthTexture.image[0]:b.depthTexture.image;(!K.__webglTexture||ct.width!==b.width||ct.height!==b.height)&&(ct.width=b.width,ct.height=b.height,b.depthTexture.needsUpdate=!0),tt?_t(b.depthTexture,0):st(b.depthTexture,0);let ft=K.__webglTexture,Z=ge(b),$=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,dt=b.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Zn)lt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,$,ft,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,dt,$,ft,0);else if(b.depthTexture.format===ni)lt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,$,ft,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,dt,$,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(T){let b=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let tt=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){let K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",K)};tt.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=tt}if(T.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let tt=0;tt<6;tt++)Rt(b.__webglFramebuffer[tt],T,tt);else T.texture.mipmaps.length>0?Rt(b.__webglFramebuffer[0],T,0):Rt(b.__webglFramebuffer,T,0);else if(k){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=i.createRenderbuffer(),Wt(b.__webglDepthbuffer[tt],T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ct)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Wt(b.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(T,b,k){let tt=n.get(T);b!==void 0&&gt(tt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Kt(T)}function he(T){let b=T.texture,k=n.get(T),tt=n.get(b);T.addEventListener("dispose",U),A(T);let K=T.textures,ct=T.isWebGLCubeRenderTarget===!0,ft=K.length>1;if(ft||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=b.version,a.memory.textures++),ct){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let $=0;$<b.mipmaps.length;$++)k.__webglFramebuffer[Z][$]=i.createFramebuffer()}else k.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)k.__webglFramebuffer[Z]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ft)for(let Z=0,$=K.length;Z<$;Z++){let dt=n.get(K[Z]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&lt(T)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let $=K[Z];k.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let dt=r.convert($.format,$.colorSpace),wt=r.convert($.type),C=S($.internalFormat,dt,wt,$.normalized,$.colorSpace,T.isXRRenderTarget===!0),Y=ge(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,C,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Wt(k.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)gt(k.__webglFramebuffer[Z][$],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else gt(k.__webglFramebuffer[Z],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);L(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let Z=0,$=K.length;Z<$;Z++){let dt=K[Z],wt=n.get(dt),C=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(C=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,wt.__webglTexture),Jt(C,dt),gt(k.__webglFramebuffer,T,dt,i.COLOR_ATTACHMENT0+Z,C,0),L(dt)&&M(C)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,tt.__webglTexture),Jt(Z,b),b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)gt(k.__webglFramebuffer[$],T,b,i.COLOR_ATTACHMENT0,Z,$);else gt(k.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,Z,0);L(b)?M(Z):b.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Kt(T)}function N(T){let b=T.textures;for(let k=0,tt=b.length;k<tt;k++){let K=b[k];if(L(K)&&K.mipmapsAutoUpdate===!0){let ct=E(T),ft=n.get(K).__webglTexture;e.bindTexture(ct,ft),M(ct),e.unbindTexture()}}}let Ae=[];function jt(T){if(T.samples>0){if(lt(T)===!1){let b=T.textures,k=T.width,tt=T.height,K=i.COLOR_BUFFER_BIT,ct=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(T),Z=b.length>1;if(Z)for(let dt=0;dt<b.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let dt=0;dt<b.length;dt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[dt]);let wt=n.get(b[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,k,tt,0,0,k,tt,K,i.NEAREST),l===!0&&(Ae.length=0,Ae.push(i.COLOR_ATTACHMENT0+dt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ae.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let dt=0;dt<b.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[dt]);let wt=n.get(b[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ge(T){return Math.min(s.maxSamples,T.samples)}function lt(T){let b=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ee(T){let b=a.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function Ft(T,b){let k=T.colorSpace,tt=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Rs&&k!==En&&(se.getTransfer(k)===pe?(tt!==kn||K!==tn)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",k)),b}function Ht(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=J,this.getTextureUnits=rt,this.setTextureUnits=ht,this.setTexture2D=st,this.setTexture2DArray=bt,this.setTexture3D=Pt,this.setTextureCube=_t,this.rebindTextures=ne,this.setupRenderTarget=he,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=lt,this.dispose=O}function Rm(i,t){function e(n,s=En){let r,a=se.getTransfer(s);if(n===tn)return i.UNSIGNED_BYTE;if(n===Io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gc)return i.BYTE;if(n===Vc)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===Co)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Yc)return i.RGB;if(n===kn)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===Do)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===Fo)return i.RGBA_INTEGER;if(n===Zr||n===$r||n===Jr||n===Kr)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===Bo||n===zo||n===ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===jr||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Go)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jr)return r.COMPRESSED_RG11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yo||n===Zo||n===$o||n===Jo||n===Ko||n===jo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===cl||n===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===dl||n===ta||n===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Cm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Im=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ve({vertexShader:Cm,fragmentShader:Im,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends $n{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Mh,g={},v=e.getContextAttributes(),L=null,M=null,E=[],S=[],x=new it,y=null,A=null,Q=new Ge;Q.viewport=new me;let R=new Ge;R.viewport=new me;let U=[Q,R],P=new wo,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let st=E[q];return st===void 0&&(st=new Ds,E[q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(q){let st=E[q];return st===void 0&&(st=new Ds,E[q]=st),st.getGripSpace()},this.getHand=function(q){let st=E[q];return st===void 0&&(st=new Ds,E[q]=st),st.getHandSpace()};function V(q){let st=S.indexOf(q.inputSource);if(st===-1)return;let bt=E[st];bt!==void 0&&(bt.update(q.inputSource,q.frame,c||a),bt.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let q=0;q<E.length;q++){let st=S[q];st!==null&&(S[q]=null,E[q].disconnect(st))}I=null,O=null,m.reset();for(let q in g)delete g[q];if(t.setRenderTarget(L),f=null,u=null,d=null,s=null,M=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),A!==null){let q=A.camera;q.fov=A.fov,q.zoom=A.zoom,q.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Pt=null,_t=null;v.depth&&(_t=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=v.stencil?ni:Zn,Pt=v.stencil?os:zn);let Dt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new je(u.textureWidth,u.textureHeight,{format:kn,type:tn,depthTexture:new xi(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new je(f.framebufferWidth,f.framebufferHeight,{format:kn,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(q){for(let st=0;st<q.removed.length;st++){let bt=q.removed[st],Pt=S.indexOf(bt);Pt>=0&&(S[Pt]=null,E[Pt].disconnect(bt))}for(let st=0;st<q.added.length;st++){let bt=q.added[st],Pt=S.indexOf(bt);if(Pt===-1){for(let Dt=0;Dt<E.length;Dt++)if(Dt>=S.length){S.push(bt),Pt=Dt;break}else if(S[Dt]===null){S[Dt]=bt,Pt=Dt;break}if(Pt===-1)break}let _t=E[Pt];_t&&_t.connect(bt)}}function z(q,st){st===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(st.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let st=q.near,bt=q.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),P.near=R.near=Q.near=st,P.far=R.far=Q.far=bt,(I!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,O=P.far),P.layers.mask=q.layers.mask|6,Q.layers.mask=P.layers.mask&-5,R.layers.mask=P.layers.mask&-3;let Pt=q.parent,_t=P.cameras;z(P,Pt);for(let Dt=0;Dt<_t.length;Dt++)z(_t[Dt],Pt);P.projectionMatrix.copy(Q.projectionMatrix),P.projectionMatrixInverse.copy(Q.projectionMatrixInverse),A===null&&q.isPerspectiveCamera&&(A={camera:q,fov:q.fov,zoom:q.zoom}),J(q,P,Pt)};function J(q,st,bt){bt===null?q.matrix.copy(st.matrixWorld):(q.matrix.copy(bt.matrixWorld),q.matrix.invert(),q.matrix.multiply(st.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(st.projectionMatrix),q.projectionMatrixInverse.copy(st.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ja*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(q){return g[q]};let rt=null;function ht(q,st){if(h=st.getViewerPose(c||a),p=st,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Pt=!1;bt.length!==P.cameras.length&&(P.cameras.length=0,Pt=!0);for(let Ut=0;Ut<bt.length;Ut++){let Jt=bt[Ut],re=null;if(f!==null)re=f.getViewport(Jt);else{let ut=d.getViewSubImage(u,Jt);re=ut.viewport,Ut===0&&(t.setRenderTargetTextures(M,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(M))}let j=U[Ut];j===void 0&&(j=new Ge,j.layers.enable(Ut),j.viewport=new me,U[Ut]=j),j.matrix.fromArray(Jt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Jt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(re.x,re.y,re.width,re.height),Ut===0&&(P.matrix.copy(j.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Pt===!0&&P.cameras.push(j)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ut=d.getDepthInformation(bt[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(_t&&_t.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Ut=0;Ut<bt.length;Ut++){let Jt=bt[Ut].camera;if(Jt){let re=g[Jt];re||(re=new Qr,g[Jt]=re);let j=d.getCameraImage(Jt);re.sourceTexture=j}}}}for(let bt=0;bt<E.length;bt++){let Pt=S[bt],_t=E[bt];Pt!==null&&_t!==void 0&&_t.update(Pt,st,c||a)}rt&&rt(q,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}let Ct=new zd;Ct.setAnimationLoop(ht),this.setAnimationLoop=function(q){rt=q},this.dispose=function(){}}},Pm=new ae,$d=new Gt;$d.set(-1,0,0,0,1,0,0,0,1);function Dm(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,nh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,L,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,L):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),L=v.envMap,M=v.envMapRotation;L&&(m.envMap.value=L,m.envMapRotation.value.setFromMatrix4(Pm.makeRotationFromEuler(M)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($d),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,L){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=L*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nm(i,t,e,n){let s={},r={};function a(v,L){let M=L.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,L){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let E=L.program;n.updateUBOMapping(v,E);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let L=i.createBuffer(),M=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function c(v){let L=s[v.id],M=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let S=0,x=M.length;S<x;S++){let y=M[S];if(Array.isArray(y))for(let A=0,Q=y.length;A<Q;A++)h(y[A],S,A,E);else h(y,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,L,M,E){if(u(v,L,M,E)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let A=0;A<x.length;A++){let Q=x[A],R=_(Q,!0);d(Q,v.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function d(v,L,M){typeof v=="number"||typeof v=="boolean"?L[M]=v:v.isMatrix3?(L[M]=v.elements[0],L[M+1]=v.elements[1],L[M+2]=v.elements[2],L[M+3]=0,L[M+4]=v.elements[3],L[M+5]=v.elements[4],L[M+6]=v.elements[5],L[M+7]=0,L[M+8]=v.elements[6],L[M+9]=v.elements[7],L[M+10]=v.elements[8],L[M+11]=0):ArrayBuffer.isView(v)?L.set(v.subarray(0,L.length-M),M):v.toArray(L,M)}function u(v,L,M,E){let S=v.value,x=L+"_"+M;if(Array.isArray(S)){E[x]===void 0&&(E[x]=[]);let y=E[x],A=!1;for(let Q=0;Q<S.length;Q++)f(S[Q],y,Q)===!0&&(A=!0);return A}return f(S,E,x)}function f(v,L,M){if(L[M]===void 0)return typeof v=="number"||typeof v=="boolean"?L[M]=v:ArrayBuffer.isView(v)?L[M]=v.slice():L[M]=v.clone(),!0;{let E=L[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return L[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let L=v.uniforms,M=0,E=16;for(let x=0,y=L.length;x<y;x++){let A=Array.isArray(L[x])?L[x]:[L[x]];for(let Q=0,R=A.length;Q<R;Q++){let U=A[Q],P=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(L[x])||Array.isArray(U.value),O=M;for(let B=0,W=P.length;B<W;B++){let z=P[B],J=_(z,I),rt=M%E,ht=rt%J.boundary,Ct=rt+ht;M+=ht,Ct!==0&&E-Ct<J.storage&&(M+=E-Ct),B===0&&(O=M),M+=J.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((M-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}let S=M%E;return S>0&&(M+=E-S),v.__size=M,v.__cache={},this}function _(v,L){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",v),L===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let L=v.target;L.removeEventListener("dispose",m),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var Um=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function Fm(){return ii===null&&(ii=new wr(Um,16,16,Oi,Mn),ii.name="DFG_LUT",ii.minFilter=Ue,ii.magFilter=Ue,ii.wrapS=Xn,ii.wrapT=Xn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var ra=class{constructor(t={}){let{canvas:e=od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=tn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,m=new Set([Fo,Uo,No]),g=new Set([tn,zn,Ys,os,Io,Po]),v=new Uint32Array(4),L=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,x=[],y=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Q=this,R=!1,U=null,P=null,I=null,O=null;this._outputColorSpace=Ke;let V=0,B=0,W=null,z=-1,J=null,rt=new me,ht=new me,Ct=null,q=new Nt(0),st=0,bt=e.width,Pt=e.height,_t=1,Dt=null,Me=null,Ut=new me(0,0,bt,Pt),Jt=new me(0,0,bt,Pt),re=!1,j=new Ii,ut=new io,ot=!1,St=!1,gt=new ae,Wt=new F,Rt=new me,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function he(){return W===null?_t:1}let N=n;function Ae(w,D){return e.getContext(w,D)}let jt,ge,lt,Ee,Ft,Ht,T,b,k,tt,K,ct,ft,Z,$,dt,wt,C,Y,et,at,xt,vt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),N===null){let D="webgl2";if(N=Ae(D,w),N===null)throw Ae(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(w){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ot("WebGLRenderer: "+w.message),w}function zt(){jt=new Y1(N),jt.init(),at=new Rm(N,jt),ge=new F1(N,jt,t,at),lt=new Qm(N,jt),ge.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),P=N.createFramebuffer(),I=N.createFramebuffer(),O=N.createFramebuffer(),Ee=new J1(N),Ft=new pm,Ht=new Am(N,jt,lt,Ft,ge,at,Ee),T=new q1(Q),b=new $p(N),xt=new N1(N,b),k=new Z1(N,b,Ee,xt),tt=new j1(N,k,b,xt,Ee),C=new K1(N,ge,Ht),$=new O1(Ft),K=new fm(Q,T,jt,ge,xt,$),ct=new Dm(Q,Ft),ft=new gm,Z=new Lm(jt),wt=new D1(Q,T,lt,tt,p,l),dt=new Tm(Q,tt,ge),vt=new Nm(N,Ee,ge,lt),Y=new U1(N,jt,Ee),et=new $1(N,jt,Ee),Ee.programs=K.programs,Q.capabilities=ge,Q.extensions=jt,Q.properties=Ft,Q.renderLists=ft,Q.shadowMap=dt,Q.state=lt,Q.info=Ee}_!==tn&&(A=new e2(_,e.width,e.height,o,s,r));let nt=new yh(Q,N);this.xr=nt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=jt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=jt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(w){w===void 0||w===_t||(_t=w,this.setSize(bt,Pt,!1))},this.getSize=function(w){return w.set(bt,Pt)},this.setSize=function(w,D,X=!0){if(nt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=w,Pt=D,e.width=Math.floor(w*_t),e.height=Math.floor(D*_t),X===!0&&(e.style.width=w+"px",e.style.height=D+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(bt*_t,Pt*_t).floor()},this.setDrawingBufferSize=function(w,D,X){bt=w,Pt=D,_t=X,e.width=Math.floor(w*X),e.height=Math.floor(D*X),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(_===tn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(rt)},this.getViewport=function(w){return w.copy(Ut)},this.setViewport=function(w,D,X,H){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,D,X,H),lt.viewport(rt.copy(Ut).multiplyScalar(he()).round())},this.getScissor=function(w){return w.copy(Jt)},this.setScissor=function(w,D,X,H){w.isVector4?Jt.set(w.x,w.y,w.z,w.w):Jt.set(w,D,X,H),lt.scissor(ht.copy(Jt).multiplyScalar(he()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(w){lt.setScissorTest(re=w)},this.setOpaqueSort=function(w){Dt=w},this.setTransparentSort=function(w){Me=w},this.getClearColor=function(w){return w.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,X=!0){let H=0;if(w){let G=!1;if(W!==null){let pt=W.texture.format;G=m.has(pt)}if(G){let pt=W.texture.type,Et=g.has(pt),mt=wt.getClearColor(),Lt=wt.getClearAlpha(),It=mt.r,kt=mt.g,ie=mt.b;Et?(v[0]=It,v[1]=kt,v[2]=ie,v[3]=Lt,N.clearBufferuiv(N.COLOR,0,v)):(L[0]=It,L[1]=kt,L[2]=ie,L[3]=Lt,N.clearBufferiv(N.COLOR,0,L))}else H|=N.COLOR_BUFFER_BIT}D&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),A!==null&&A.dispose(),wt.dispose(),ft.dispose(),Z.dispose(),Ht.dispose(),Ft.dispose(),T.dispose(),tt.dispose(),k.dispose(),xt.dispose(),vt.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Oh),nt.removeEventListener("sessionend",Bh),Yi.stop()};function qt(w){w.preventDefault(),jc("WebGLRenderer: Context Lost."),R=!0}function At(){jc("WebGLRenderer: Context Restored."),R=!1;let w=Ee.autoReset,D=dt.enabled,X=dt.autoUpdate,H=dt.needsUpdate,G=dt.type;zt(),Ee.autoReset=w,dt.enabled=D,dt.autoUpdate=X,dt.needsUpdate=H,dt.type=G}function Mt(w){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){let D=w.target;D.removeEventListener("dispose",Yt),Re(D)}function Re(w){An(w),Ft.remove(w)}function An(w){let D=Ft.get(w).programs;D!==void 0&&(D.forEach(function(X){K.releaseProgram(X)}),(w.isShaderMaterial||w.isNodeMaterial)&&K.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,X,H,G,pt){D===null&&(D=Kt);let Et=G.isMesh&&G.matrixWorld.determinantAffine()<0,mt=wf(w,D,X,H,G);lt.setMaterial(H,Et);let Lt=X.index,It=1;if(H.wireframe===!0){if(Lt=k.getWireframeAttribute(X),Lt===void 0)return;It=2}let kt=X.drawRange,ie=X.attributes.position,Qt=kt.start*It,te=(kt.start+kt.count)*It;pt!==null&&(Qt=Math.max(Qt,pt.start*It),te=Math.min(te,(pt.start+pt.count)*It)),Lt!==null?(Qt=Math.max(Qt,0),te=Math.min(te,Lt.count)):ie!=null&&(Qt=Math.max(Qt,0),te=Math.min(te,ie.count));let Te=te-Qt;if(Te<0||Te===1/0)return;xt.setup(G,H,mt,X,Lt);let ve,xe=Y;if(Lt!==null&&(ve=b.get(Lt),xe=et,xe.setIndex(ve)),G.isMesh)H.wireframe===!0?(lt.setLineWidth(H.wireframeLinewidth*he()),xe.setMode(N.LINES)):xe.setMode(N.TRIANGLES);else if(G.isLine){let Ye=H.linewidth;Ye===void 0&&(Ye=1),lt.setLineWidth(Ye*he()),G.isLineSegments?xe.setMode(N.LINES):G.isLineLoop?xe.setMode(N.LINE_LOOP):xe.setMode(N.LINE_STRIP)}else G.isPoints?xe.setMode(N.POINTS):G.isSprite&&xe.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))xe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ye=G._multiDrawStarts,Tt=G._multiDrawCounts,an=G._multiDrawCount,fe=Lt?b.get(Lt).bytesPerElement:1,Zi=Ft.get(H).currentProgram.getUniforms();for(let Ze=0;Ze<an;Ze++)Zi.setValue(N,"_gl_DrawID",Ze),xe.render(Ye[Ze]/fe,Tt[Ze])}else if(G.isInstancedMesh)xe.renderInstances(Qt,Te,G.count);else if(X.isInstancedBufferGeometry){let Ye=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Tt=Math.min(X.instanceCount,Ye);xe.renderInstances(Qt,Te,Tt)}else xe.render(Qt,Te)};function Fh(w,D,X,H){U!==null&&w.isNodeMaterial&&U.setObject(H,w),ot===!0&&$.setState(w,X,!1),w.transparent===!0&&w.side===un&&w.forceSinglePass===!1?(w.side=Xe,w.needsUpdate=!0,lr(w,D,H),w.side=wn,w.needsUpdate=!0,lr(w,D,H),w.side=un):lr(w,D,H)}this.compile=function(w,D,X=null){X===null&&(X=w),U!==null&&U.renderStart(w,D,X),S=Z.get(X),S.init(D),y.push(S),X.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),w!==X&&w.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),St=this.localClippingEnabled,ot=$.init(this.clippingPlanes,St),ot===!0&&$.setGlobalState(this.clippingPlanes,D),U!==null&&dt.render(S.state.shadowsArray,X,D);let H=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pt=G.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){let mt=pt[Et];Fh(mt,X,D,G),H.add(mt)}else Fh(pt,X,D,G),H.add(pt)}),S=y.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(w,D,X=null){let H=this.compile(w,D,X);return new Promise(G=>{function pt(){if(H.forEach(function(Et){let Lt=Ft.get(Et).currentProgram;(Lt===void 0||Lt.isReady())&&H.delete(Et)}),H.size===0){G(w);return}setTimeout(pt,10)}jt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let kl=null;function Sf(w){kl&&kl(w)}function Oh(){Yi.stop()}function Bh(){Yi.start()}let Yi=new zd;Yi.setAnimationLoop(Sf),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(w){kl=w,nt.setAnimationLoop(w),w===null?Yi.stop():Yi.start()},nt.addEventListener("sessionstart",Oh),nt.addEventListener("sessionend",Bh),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(w,D);let X=nt.enabled===!0&&nt.isPresenting===!0,H=A!==null&&(W===null||X)&&A.begin(Q,W);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(D),D=nt.getCamera()),w.isScene===!0&&w.onBeforeRender(Q,w,D,W),S=Z.get(w,y.length),S.init(D),S.state.textureUnits=Ht.getTextureUnits(),y.push(S),gt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ut.setFromArrayCamera(D):j.setFromProjectionMatrix(gt,bn,D.reversedDepth),St=this.localClippingEnabled,ot=$.init(this.clippingPlanes,St),E=ft.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Et=Q.xr.getDepthSensingMesh();Et!==null&&Hl(Et,D,-1/0,Q.sortObjects)}Hl(w,D,0,Q.sortObjects),E.finish(),U!==null&&U.updateLights(S.state.lightsArray),Q.sortObjects===!0&&E.sort(Dt,Me),ne=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ne&&wt.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ot===!0&&$.beginShadows();let G=S.state.shadowsArray;if(dt.render(G,w,D),ot===!0&&$.endShadows(),(H&&A.hasRenderPass())===!1){let Et=E.opaque,mt=E.transmissive;if(S.setupLights(),D.isArrayCamera){let Lt=D.cameras;if(mt.length>0)for(let It=0,kt=Lt.length;It<kt;It++){let ie=Lt[It];kh(Et,mt,w,ie)}ne&&wt.render(w);for(let It=0,kt=Lt.length;It<kt;It++){let ie=Lt[It];zh(E,w,ie,ie.viewport)}}else mt.length>0&&kh(Et,mt,w,D),ne&&wt.render(w),zh(E,w,D)}W!==null&&B===0&&(Ht.updateMultisampleRenderTarget(W),Ht.updateRenderTargetMipmap(W)),H&&A.end(Q),w.isScene===!0&&w.onAfterRender(Q,w,D),xt.resetDefaultState(),z=-1,J=null,y.pop(),y.length>0?(S=y[y.length-1],Ht.setTextureUnits(S.state.textureUnits),ot===!0&&$.setGlobalState(Q.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function Hl(w,D,X,H){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Et=D.isArrayCamera?ut:j;if(!w.frustumCulled||w.intersectsFrustum(Et)){H&&Rt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(gt);let mt=tt.update(w),Lt=w.material;Lt.visible&&E.push(w,mt,Lt,X,Rt.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){let Et=D.isArrayCamera?ut:j;if(!w.frustumCulled||w.intersectsFrustum(Et)){let mt=tt.update(w),Lt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Rt.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Rt.copy(mt.boundingSphere.center)),Rt.applyMatrix4(w.matrixWorld).applyMatrix4(gt)),Array.isArray(Lt)){let It=mt.groups;for(let kt=0,ie=It.length;kt<ie;kt++){let Qt=It[kt],te=Lt[Qt.materialIndex];te&&te.visible&&E.push(w,mt,te,X,Rt.z,Qt,D)}}else Lt.visible&&E.push(w,mt,Lt,X,Rt.z,null,D)}}}let pt=w.children;for(let Et=0,mt=pt.length;Et<mt;Et++)Hl(pt[Et],D,X,H)}function zh(w,D,X,H){let{opaque:G,transmissive:pt,transparent:Et}=w;S.setupLightsView(X),ot===!0&&$.setGlobalState(Q.clippingPlanes,X),H&&lt.viewport(rt.copy(H)),G.length>0&&ca(G,D,X),pt.length>0&&ca(pt,D,X),Et.length>0&&ca(Et,D,X),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function kh(w,D,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Qt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new je(1,1,{generateMipmaps:!0,type:Qt?Mn:tn,minFilter:Bn,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let pt=S.state.transmissionRenderTarget[H.id],Et=H.viewport||rt;pt.setSize(Et.z*Q.transmissionResolutionScale,Et.w*Q.transmissionResolutionScale);let mt=Q.getRenderTarget(),Lt=Q.getActiveCubeFace(),It=Q.getActiveMipmapLevel();Q.setRenderTarget(pt),Q.getClearColor(q),st=Q.getClearAlpha(),st<1&&Q.setClearColor(16777215,.5),Q.clear(),ne&&wt.render(X);let kt=Q.toneMapping;Q.toneMapping=vn;let ie=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),ot===!0&&$.setGlobalState(Q.clippingPlanes,H),ca(w,X,H),Ht.updateMultisampleRenderTarget(pt),Ht.updateRenderTargetMipmap(pt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let te=0,Te=D.length;te<Te;te++){let ve=D[te],{object:xe,geometry:Ye,material:Tt,group:an}=ve;if(Tt.side===un&&xe.layers.test(H.layers)){let fe=Tt.side;Tt.side=Xe,Tt.needsUpdate=!0,Hh(xe,X,H,Ye,Tt,an),Tt.side=fe,Tt.needsUpdate=!0,Qt=!0}}Qt===!0&&(Ht.updateMultisampleRenderTarget(pt),Ht.updateRenderTargetMipmap(pt))}Q.setRenderTarget(mt,Lt,It),Q.setClearColor(q,st),ie!==void 0&&(H.viewport=ie),Q.toneMapping=kt}function ca(w,D,X){let H=D.isScene===!0?D.overrideMaterial:null;for(let G=0,pt=w.length;G<pt;G++){let Et=w[G],{object:mt,geometry:Lt,group:It}=Et,kt=Et.material;kt.allowOverride===!0&&H!==null&&(kt=H),mt.layers.test(X.layers)&&Hh(mt,D,X,Lt,kt,It)}}function Hh(w,D,X,H,G,pt){U!==null&&G.isNodeMaterial&&U.setObject(w,G),w.onBeforeRender(Q,D,X,H,G,pt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(Q,D,X,H,w,pt),G.transparent===!0&&G.side===un&&G.forceSinglePass===!1?(G.side=Xe,G.needsUpdate=!0,Q.renderBufferDirect(X,D,H,G,w,pt),G.side=wn,G.needsUpdate=!0,Q.renderBufferDirect(X,D,H,G,w,pt),G.side=un):Q.renderBufferDirect(X,D,H,G,w,pt),w.onAfterRender(Q,D,X,H,G,pt)}function Gh(w){let D=0;for(let X of w)X.texture!==null&&D++;return D}function lr(w,D,X){D.isScene!==!0&&(D=Kt);let H=Ft.get(w),G=S.state.lights,pt=S.state.shadowsArray,Et=G.state.version,mt=K.getParameters(w,G.state,pt,D,X,S.state.lightProbeGridArray),Lt=K.getProgramCacheKey(mt),It=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let kt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=T.get(w.envMap||H.environment,kt),H.envMapRotation=H.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,It===void 0&&(w.addEventListener("dispose",Yt),It=new Map,H.programs=It,H.programVariants=new Map);let ie=It.get(Lt);if(ie!==void 0){if(H.currentProgram===ie&&H.lightsStateVersion===Et)return Wh(w,mt),ie}else mt.uniforms=K.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,X,mt),w.onBeforeCompile(mt,Q),ie=K.acquireProgram(mt,Lt),It.set(Lt,ie),H.uniforms=mt.uniforms;let Qt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Qt.clippingPlanes=$.uniform),Wh(w,mt),H.needsLights=Tf(w),H.lightsStateVersion=Et,H.needsLights&&(Qt.ambientLightColor.value=G.state.ambient,Qt.sunLights.value=G.state.sun,Qt.sunLightShadows.value=G.state.sunShadow,Qt.directionalLights.value=G.state.directional,Qt.directionalLightShadows.value=G.state.directionalShadow,Qt.spotLights.value=G.state.spot,Qt.spotLightShadows.value=G.state.spotShadow,Qt.rectAreaLights.value=G.state.rectArea,Qt.ltc_1.value=G.state.rectAreaLTC1,Qt.ltc_2.value=G.state.rectAreaLTC2,Qt.pointLights.value=G.state.point,Qt.pointLightShadows.value=G.state.pointShadow,Qt.hemisphereLights.value=G.state.hemi,Qt.sunShadowMatrix.value=G.state.sunShadowMatrix,Qt.sunShadowCascade.value=G.state.sunShadowCascade,Qt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Qt.spotLightMatrix.value=G.state.spotLightMatrix,Qt.spotLightMap.value=G.state.spotLightMap,Qt.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=Gh(S.state.lightProbeGridArray),H.currentProgram=ie,H.uniformsList=null,ie}function bf(w,D,X,H,G){let pt=Ft.get(w),Et=pt.currentProgram.id+","+H+","+G,mt=pt.programVariants.get(Et);return mt===void 0?(mt=lr(w,D,X),pt.programVariants.set(Et,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=H,pt.toneMapping=G),mt}function Vh(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=$s.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Wh(w,D){let X=Ft.get(w);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function wf(w,D,X,H,G){D.isScene!==!0&&(D=Kt),Ht.resetTextureUnits();let pt=D.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,mt=W===null?Q.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:se.workingColorSpace,Lt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,It=T.get(H.envMap||Et,Lt),kt=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ie=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Qt=!!X.morphAttributes.position,te=!!X.morphAttributes.normal,Te=!!X.morphAttributes.color,ve=vn;H.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(ve=Q.toneMapping);let xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ye=xe!==void 0?xe.length:0,Tt=Ft.get(H),an=S.state.lights;if(ot===!0&&(St===!0||w!==J)){let ye=w===J&&H.id===z;$.setState(H,w,ye)}let fe=!1,Zi=!1;H.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==an.state.version||G.isBatchedMesh&&Tt.batching===!1||!G.isBatchedMesh&&Tt.batching===!0||G.isBatchedMesh&&Tt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Tt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Tt.instancing===!1||!G.isInstancedMesh&&Tt.instancing===!0||G.isSkinnedMesh&&Tt.skinning===!1||!G.isSkinnedMesh&&Tt.skinning===!0||G.isInstancedMesh&&Tt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Tt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Tt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Tt.instancingMorph===!1&&G.morphTexture!==null||Tt.envMap!==It||H.fog===!0&&Tt.fog!==pt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==$.numPlanes||Tt.numIntersection!==$.numIntersection)||Tt.vertexAlphas!==kt||Tt.vertexTangents!==ie||Tt.morphTargets!==Qt||Tt.morphNormals!==te||Tt.morphColors!==Te||Tt.morphTargetsCount!==Ye||Tt.numLightProbeGrids!==Gh(S.state.lightProbeGridArray)?fe=!0:(Tt.outputColorSpace!==mt||Tt.toneMapping!==ve)&&(Zi=!0):(fe=!0,Tt.__version=H.version);let Ze=Tt.currentProgram;(fe===!0||Zi===!0)&&(Ze=Zi===!0?bf(H,D,G,mt,ve):lr(H,D,G),U&&H.isNodeMaterial&&U.onUpdateProgram(H,Ze,Tt));let ha=!1,wi=!1,$i=!1,le=Ze.getUniforms(),He=Tt.uniforms;if(lt.useProgram(Ze.program)&&(ha=!0,wi=!0,$i=!0),H.id!==z&&(z=H.id,wi=!0),ha||J!==w){lt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),le.setValue(N,"projectionMatrix",w.projectionMatrix),le.setValue(N,"viewMatrix",w.matrixWorldInverse);let De=le.map.cameraPosition;De!==void 0&&De.setValue(N,Wt.setFromMatrixPosition(w.matrixWorld)),ge.logarithmicDepthBuffer&&le.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&le.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,wi=!0,$i=!0)}if(Tt.needsLights&&(an.state.sunShadowMap.length>0&&le.setValue(N,"sunShadowMap",an.state.sunShadowMap,Ht),an.state.directionalShadowMap.length>0&&le.setValue(N,"directionalShadowMap",an.state.directionalShadowMap,Ht),an.state.spotShadowMap.length>0&&le.setValue(N,"spotShadowMap",an.state.spotShadowMap,Ht),an.state.pointShadowMap.length>0&&le.setValue(N,"pointShadowMap",an.state.pointShadowMap,Ht)),G.isSkinnedMesh){le.setOptional(N,G,"bindMatrix"),le.setOptional(N,G,"bindMatrixInverse");let ye=G.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),le.setValue(N,"boneTexture",ye.boneTexture,Ht))}G.isBatchedMesh&&(le.setOptional(N,G,"batchingTexture"),le.setValue(N,"batchingTexture",G._matricesTexture,Ht),le.setOptional(N,G,"batchingIdTexture"),le.setValue(N,"batchingIdTexture",G._indirectTexture,Ht),le.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&le.setValue(N,"batchingColorTexture",G._colorsTexture,Ht));let Rn=X.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&C.update(G,X,Ze),(wi||Tt.receiveShadow!==G.receiveShadow)&&(Tt.receiveShadow=G.receiveShadow,le.setValue(N,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(He.envMapIntensity.value=D.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=Fm()),wi){if(le.setValue(N,"toneMappingExposure",Q.toneMappingExposure),Tt.needsLights&&Ef(He,$i),pt&&H.fog===!0&&ct.refreshFogUniforms(He,pt),ct.refreshMaterialUniforms(He,H,_t,Pt,S.state.transmissionRenderTarget[w.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let ye=M,De=0;for(let Gn of S.state.lightProbeGridArray)Gn.texture!==null&&(ye.textures[De]=Gn.texture,ye.min[De]=Gn.boundingBox.min,ye.max[De]=Gn.boundingBox.max,ye.resolution[De]=Gn.resolution,ye.intensity[De]=Gn.intensity,De++);for(let Gn in ye)ye[Gn].length=De;He.probesSH.value=ye.textures,He.probesMin.value=ye.min,He.probesMax.value=ye.max,He.probesResolution.value=ye.resolution,He.probesIntensity.value=ye.intensity}$s.upload(N,Vh(Tt),He,Ht)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&($s.upload(N,Vh(Tt),He,Ht),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&le.setValue(N,"center",G.center),le.setValue(N,"modelViewMatrix",G.modelViewMatrix),le.setValue(N,"normalMatrix",G.normalMatrix),le.setValue(N,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let ye=H.uniformsGroups;for(let De=0,Gn=ye.length;De<Gn;De++){let qh=ye[De];vt.update(qh,Ze),vt.bind(qh,Ze)}}return Ze}function Ef(w,D){w.ambientLightColor.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Tf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(w,D,X){let H=Ft.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ft.get(w.texture).__webglTexture=D,Ft.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let X=Ft.get(w);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,X=0){W=w,V=D,B=X;let H=null,G=!1,pt=!1;if(w){let mt=Ft.get(w);if(mt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(N.FRAMEBUFFER,mt.__webglFramebuffer),rt.copy(w.viewport),ht.copy(w.scissor),Ct=w.scissorTest,lt.viewport(rt),lt.scissor(ht),lt.setScissorTest(Ct),z=-1;return}else if(mt.__webglFramebuffer===void 0)Ht.setupRenderTarget(w);else if(mt.__hasExternalTextures)Ht.rebindTextures(w,Ft.get(w.texture).__webglTexture,Ft.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let kt=w.depthTexture;if(mt.__boundDepthTexture!==kt){if(kt!==null&&Ft.has(kt)&&(w.width!==kt.image.width||w.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(pt=!0);let It=Ft.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(It[D])?H=It[D][X]:H=It[D],G=!0):w.samples>0&&Ht.useMultisampledRTT(w)===!1?H=Ft.get(w).__webglMultisampledFramebuffer:Array.isArray(It)?H=It[X]:H=It,rt.copy(w.viewport),ht.copy(w.scissor),Ct=w.scissorTest}else rt.copy(Ut).multiplyScalar(_t).round(),ht.copy(Jt).multiplyScalar(_t).round(),Ct=re;if(X!==0&&(H=P),lt.bindFramebuffer(N.FRAMEBUFFER,H)&&lt.drawBuffers(w,H),lt.viewport(rt),lt.scissor(ht),lt.setScissorTest(Ct),G){let mt=Ft.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,mt.__webglTexture,X)}else if(pt){let mt=D;for(let Lt=0;Lt<w.textures.length;Lt++){let It=Ft.get(w.textures[Lt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Lt,It.__webglTexture,X,mt)}}else if(w!==null&&X!==0){let mt=Ft.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,mt.__webglTexture,X)}z=-1};function Xh(w){let D=Ft.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=ge.textureFormatReadable(w.format),D.__typeReadable=ge.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,X,H,G,pt,Et,mt=0){if(!(w&&w.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ft.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Et!==void 0&&(Lt=Lt[Et]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let It=lt.getBoundFramebuffer(N.READ_FRAMEBUFFER);lt.bindFramebuffer(N.READ_FRAMEBUFFER,Lt);try{let kt=w.textures[mt],ie=kt.format,Qt=kt.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+mt);let te=Xh(kt);if(te.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-H&&X>=0&&X<=w.height-G&&N.readPixels(D,X,H,G,at.convert(ie),at.convert(Qt),pt)}finally{lt.bindFramebuffer(N.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(w,D,X,H,G,pt,Et,mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ft.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Et!==void 0&&(Lt=Lt[Et]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(D>=0&&D<=w.width-H&&X>=0&&X<=w.height-G){let It=lt.getBoundFramebuffer(N.READ_FRAMEBUFFER);lt.bindFramebuffer(N.READ_FRAMEBUFFER,Lt);let kt=w.textures[mt],ie=kt.format,Qt=kt.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+mt);let te=Xh(kt);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Te),N.bufferData(N.PIXEL_PACK_BUFFER,pt.byteLength,N.STREAM_READ),N.readPixels(D,X,H,G,at.convert(ie),at.convert(Qt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(N.READ_FRAMEBUFFER,It);let ve=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await cd(N,ve,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Te),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Te),N.deleteSync(ve),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,X=0){let H=Math.pow(2,-X),G=Math.floor(w.image.width*H),pt=Math.floor(w.image.height*H),Et=D!==null?D.x:0,mt=D!==null?D.y:0;Ht.setTexture2D(w,0),lt.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Et,mt,G,pt),lt.unbindTexture()},this.copyTextureToTexture=function(w,D,X=null,H=null,G=0,pt=0){let Et,mt,Lt,It,kt,ie,Qt,te,Te,ve=w.isCompressedTexture?w.mipmaps[pt]:w.image;if(X!==null)Et=X.max.x-X.min.x,mt=X.max.y-X.min.y,Lt=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,kt=X.min.y,ie=X.isBox3?X.min.z:0;else{let le=Math.pow(2,-G);Et=Math.floor(w.width*le),mt=Math.floor(w.height*le),w.isDataArrayTexture?Lt=ve.depth:w.isData3DTexture?Lt=Math.floor(ve.depth*le):Lt=1,It=0,kt=0,ie=0}H!==null?(Qt=H.x,te=H.y,Te=H.z):(Qt=0,te=0,Te=0);let xe=at.convert(D.format),Ye=at.convert(D.type),Tt;D.isData3DTexture?(Ht.setTexture3D(D,0),Tt=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ht.setTexture2DArray(D,0),Tt=N.TEXTURE_2D_ARRAY):(Ht.setTexture2D(D,0),Tt=N.TEXTURE_2D),lt.activeTexture(N.TEXTURE0),lt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),lt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),lt.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let an=lt.getParameter(N.UNPACK_ROW_LENGTH),fe=lt.getParameter(N.UNPACK_IMAGE_HEIGHT),Zi=lt.getParameter(N.UNPACK_SKIP_PIXELS),Ze=lt.getParameter(N.UNPACK_SKIP_ROWS),ha=lt.getParameter(N.UNPACK_SKIP_IMAGES);lt.pixelStorei(N.UNPACK_ROW_LENGTH,ve.width),lt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ve.height),lt.pixelStorei(N.UNPACK_SKIP_PIXELS,It),lt.pixelStorei(N.UNPACK_SKIP_ROWS,kt),lt.pixelStorei(N.UNPACK_SKIP_IMAGES,ie);let wi=w.isDataArrayTexture||w.isData3DTexture,$i=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let le=Ft.get(w),He=Ft.get(D),Rn=Ft.get(le.__renderTarget),ye=Ft.get(He.__renderTarget);lt.bindFramebuffer(N.READ_FRAMEBUFFER,Rn.__webglFramebuffer),lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let De=0;De<Lt;De++)wi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ft.get(w).__webglTexture,G,ie+De),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ft.get(D).__webglTexture,pt,Te+De)),N.blitFramebuffer(It,kt,It+Et,kt+mt,Qt,te,Qt+Et,te+mt,N.DEPTH_BUFFER_BIT,N.NEAREST);lt.bindFramebuffer(N.READ_FRAMEBUFFER,null),lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||Ft.has(w)){let le=Ft.get(w),He=Ft.get(D);lt.bindFramebuffer(N.READ_FRAMEBUFFER,I),lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,O);for(let Rn=0;Rn<Lt;Rn++)wi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,le.__webglTexture,G,ie+Rn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,le.__webglTexture,G),$i?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.__webglTexture,pt,Te+Rn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,He.__webglTexture,pt),G!==0?N.blitFramebuffer(It,kt,It+Et,kt+mt,Qt,te,Qt+Et,te+mt,N.COLOR_BUFFER_BIT,N.NEAREST):$i?N.copyTexSubImage3D(Tt,pt,Qt,te,Te+Rn,It,kt,Et,mt):N.copyTexSubImage2D(Tt,pt,Qt,te,It,kt,Et,mt);lt.bindFramebuffer(N.READ_FRAMEBUFFER,null),lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else $i?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Tt,pt,Qt,te,Te,Et,mt,Lt,xe,Ye,ve.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(Tt,pt,Qt,te,Te,ve.width,ve.height,Lt,xe,ve.data):N.texSubImage3D(Tt,pt,Qt,te,Te,Et,mt,Lt,xe,Ye,ve):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pt,Qt,te,Et,mt,xe,Ye,ve.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pt,Qt,te,ve.width,ve.height,xe,ve.data):N.texSubImage2D(N.TEXTURE_2D,pt,Qt,te,Et,mt,xe,Ye,ve);lt.pixelStorei(N.UNPACK_ROW_LENGTH,an),lt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,fe),lt.pixelStorei(N.UNPACK_SKIP_PIXELS,Zi),lt.pixelStorei(N.UNPACK_SKIP_ROWS,Ze),lt.pixelStorei(N.UNPACK_SKIP_IMAGES,ha),pt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&N.generateMipmap(Tt),lt.unbindTexture()},this.initRenderTarget=function(w){Ft.get(w).__webglFramebuffer===void 0&&Ht.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ht.setTextureCube(w,0):w.isData3DTexture?Ht.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ht.setTexture2DArray(w,0):Ht.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){V=0,B=0,W=null,lt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};function nn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new we;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Kd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);let p=Kd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Kd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?ln:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ne(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let _=h.getComponent(u,p);o.setComponent(u+d,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Om=new Float64Array(1),E8=new Int32Array(Om.buffer);var aa=new F;function Tn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;aa.copy(t),aa[n]=0,aa.normalize();let c=.5*a/(a+o),h=1-aa.angleTo(i)/l;return Math.sign(aa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Bi=class i extends Ie{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,_=new F,m=.5/a;for(let g=0,v=0;g<d.length;g+=3,v+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:_.set(1,0,0),f[v+0]=Tn(_,c,"z","y",r,n),f[v+1]=1-Tn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[v+0]=1-Tn(_,c,"z","y",r,n),f[v+1]=1-Tn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[v+0]=1-Tn(_,c,"x","z",r,t),f[v+1]=Tn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[v+0]=1-Tn(_,c,"x","z",r,t),f[v+1]=1-Tn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[v+0]=1-Tn(_,c,"x","y",r,t),f[v+1]=1-Tn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[v+0]=Tn(_,c,"x","y",r,t),f[v+1]=1-Tn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Lh={"!":"M254 338 L286 502 L286 714 L65 714 L65 502 L97 338 M70 0 L280 0 L280 210 L70 210 M111 267 L239 267 L248 308 L103 308",'"':"M56 389 L56 714 L236 714 L236 389 M323 389 L323 714 L503 714 L503 389","#":"M774 338 L787 409 L951 409 L974 549 L811 549 L840 714 L675 714 L646 549 L435 549 L464 714 L300 714 L271 549 L98 549 L76 409 L246 409 L233 338 L398 338 L410 409 L622 409 L609 338 M550 0 L715 0 L744 165 L916 165 L939 305 L769 305 L769 308 L604 308 L603 305 L392 305 L393 308 L228 308 L227 305 L63 305 L40 165 L203 165 L174 0 L339 0 L368 165 L579 165",$:"M810 338 Q782 371 734 393 Q677 420 591 430 L493 442 L493 575 Q503 574 512 572 Q548 565 568 552 Q589 538 593 518 L817 518 Q813 568 786 607 Q759 646 710 673 Q660 700 590 714 Q545 723 493 726 L493 814 L365 814 L365 726 Q313 722 268 713 Q195 697 144 668 Q93 638 66 596 Q39 555 39 502 Q39 456 56 420 Q74 383 108 357 Q121 347 137 338 M365 -102 L493 -102 L493 -13 Q564 -10 621 1 Q697 16 748 46 Q799 76 825 119 Q851 162 851 219 Q851 270 830 308 L213 308 Q259 296 316 288 L365 283 L365 142 Q338 148 316 157 Q292 167 276 182 Q259 197 252 216 L29 216 Q33 161 62 118 Q91 76 145 46 Q199 16 275 1 Q316 -7 365 -11 M493 136 L493 267 L570 258 Q589 255 602 249 Q614 243 620 234 Q626 225 626 211 Q626 188 604 171 Q581 154 541 144 Q519 139 493 136 M365 458 L328 462 Q308 464 294 472 Q279 479 271 490 Q263 501 263 514 Q263 535 282 550 Q301 564 338 572 Q350 574 365 576","%":"M253 338 L299 338 Q338 341 371 351 Q413 365 444 390 Q474 416 490 452 Q506 488 506 531 Q506 591 478 634 Q449 678 398 702 Q347 725 276 725 Q223 725 180 712 Q138 698 108 672 Q78 647 62 612 Q46 576 46 531 Q46 473 74 430 Q102 386 154 362 Q198 342 253 338 M916 -11 Q969 -11 1011 2 Q1053 16 1083 42 Q1113 67 1129 103 Q1145 139 1145 184 Q1145 242 1117 286 Q1110 298 1100 308 L730 308 Q711 288 699 263 Q683 227 683 184 Q683 124 712 80 Q741 37 793 13 Q845 -11 916 -11 M484 338 L676 338 L975 714 L783 714 M215 0 L407 0 L652 308 L461 308 M916 107 Q893 107 876 116 Q860 125 852 142 Q843 160 843 184 Q843 202 848 216 Q852 230 862 240 Q872 249 886 254 Q899 258 916 258 Q939 258 954 250 Q970 241 978 224 Q987 208 987 184 Q987 165 982 151 Q978 137 969 128 Q960 118 947 112 Q934 107 916 107 M276 456 Q253 456 236 465 Q220 474 212 491 Q204 508 204 531 Q204 549 208 563 Q213 577 222 586 Q231 596 244 602 Q258 607 276 607 Q299 607 315 598 Q331 589 340 572 Q348 555 348 531 Q348 513 344 499 Q339 485 330 476 Q320 466 307 461 Q294 456 276 456 M1064 338 Q1052 346 1038 353 Q987 376 916 376 Q863 376 820 363 Q791 353 767 338","&":"M664 0 L928 0 L732 175 Q752 199 769 222 Q794 256 811 293 Q815 301 818 308 L623 308 Q616 297 608 287 L583 308 L326 308 L483 166 Q464 156 443 149 Q409 137 366 137 Q334 137 308 148 Q282 158 268 176 Q253 195 253 220 Q253 238 264 260 Q274 281 302 301 Q307 305 312 308 L84 308 Q67 287 57 264 Q42 227 42 191 Q42 144 64 106 Q85 69 126 43 Q166 17 222 3 Q277 -11 344 -11 Q446 -11 515 12 Q565 29 604 55 M550 338 L500 383 Q538 402 568 428 Q601 456 620 489 Q639 522 639 558 Q639 610 610 646 Q581 683 528 704 Q475 724 400 724 Q318 724 261 700 Q204 677 175 638 Q146 598 146 551 Q146 505 170 466 Q189 437 220 406 Q211 402 202 397 Q146 370 112 338 M397 475 Q397 476 397 476 Q373 496 359 516 Q345 536 345 557 Q345 573 351 584 Q357 594 369 600 Q381 605 395 605 Q417 605 432 593 Q446 581 446 560 Q446 541 438 522 Q429 502 411 486 Q405 480 397 475 M829 338 Q834 355 839 373 L656 373 Q649 355 641 338","'":"M56 389 L56 714 L236 714 L236 389","(":"M476 -169 L476 6 Q425 17 387 44 Q349 71 324 112 Q300 154 287 207 Q275 254 274 308 L71 308 Q72 200 101 116 Q131 27 186 -34 Q241 -94 315 -128 Q389 -162 476 -169 M274 338 Q275 380 282 417 Q290 461 306 498 Q323 536 347 565 Q371 594 403 614 Q435 633 476 641 L476 816 Q406 811 344 788 Q283 764 232 724 Q182 683 146 625 Q110 567 90 491 Q72 422 71 338",")":"M35 -169 Q105 -164 166 -141 Q228 -118 278 -78 Q329 -38 366 20 Q402 77 422 153 Q440 223 441 308 L237 308 Q236 266 229 228 Q221 184 204 148 Q188 111 164 82 Q140 54 108 34 Q76 15 35 6 M441 338 Q439 445 411 528 Q381 617 326 678 Q271 740 197 774 Q123 809 35 816 L35 641 Q86 631 124 604 Q162 576 186 534 Q211 492 224 439 Q235 392 237 338","*":"M212 354 L86 420 L164 515 L51 529 L72 659 L203 623 L186 754 L324 754 L308 623 L443 659 L458 527 L345 518 L424 420 L303 355 L254 454","+":"M282 6 L438 6 L438 233 L665 233 L665 308 L56 308 L56 233 L282 233 M665 338 L665 389 L438 389 L438 615 L282 615 L282 389 L56 389 L56 338",",":"M35 -153 L113 210 L326 210 L187 -153","-":"M71 229 L71 391 L491 391 L491 229",".":"M55 0 L55 210 L265 210 L265 0","/":"M30 0 L474 714 L716 714 L271 0","0":"M875 338 Q875 348 875 357 Q875 466 824 550 Q772 633 678 680 Q585 728 456 728 Q391 728 335 716 Q279 703 232 680 Q185 657 148 624 Q112 591 87 550 Q62 509 49 460 Q36 412 36 357 Q36 348 36 338 L255 338 Q255 348 255 357 Q255 385 260 412 Q266 438 278 461 Q289 484 305 504 Q321 523 344 536 Q366 550 394 558 Q422 565 456 565 Q522 565 566 536 Q611 508 634 461 Q656 414 656 357 Q656 348 655 338 M456 -14 Q520 -14 576 -2 Q632 11 678 34 Q725 57 762 90 Q798 123 824 164 Q849 206 862 254 Q869 280 872 308 L651 308 Q651 306 650 303 Q644 277 633 254 Q622 230 605 211 Q588 192 566 178 Q544 164 516 156 Q489 149 456 149 Q389 149 344 178 Q300 206 277 254 Q265 280 259 308 L38 308 Q47 229 87 165 Q138 81 232 34 Q327 -14 456 -14","1":"M461 338 L461 714 L245 714 L245 571 L34 571 L34 410 L245 410 L245 338 M245 0 L461 0 L461 308 L245 308","2":"M41 0 L798 0 L798 161 L350 161 Q374 173 397 184 Q420 196 447 208 Q474 220 508 234 L593 271 Q636 289 670 308 L227 308 Q210 299 194 290 Q139 258 105 222 Q71 187 56 146 Q41 104 41 53 M715 338 Q761 373 782 413 Q804 453 804 502 Q804 574 762 624 Q719 675 638 702 Q557 729 444 729 Q324 729 238 702 Q151 674 102 621 Q54 568 45 491 L267 491 Q275 529 318 548 Q360 566 436 566 Q503 566 541 548 Q579 531 579 498 Q579 482 566 467 Q554 452 525 436 Q496 421 446 400 L327 353 Q309 346 292 338","3":"M760 338 Q748 346 733 352 Q702 366 659 370 Q698 378 727 391 Q777 414 800 450 Q823 485 823 529 Q823 573 800 610 Q777 646 730 673 Q682 700 610 714 Q538 729 439 729 Q336 729 264 708 Q192 688 146 654 Q101 621 78 582 Q56 544 52 507 L271 507 Q276 521 289 532 Q302 544 323 552 Q344 560 374 564 Q403 568 440 568 Q497 568 532 559 Q567 550 584 534 Q602 519 602 497 Q602 478 592 464 Q582 451 564 445 Q545 439 520 439 L348 439 L348 338 M443 -15 Q546 -15 620 2 Q693 18 740 48 Q787 77 810 117 Q832 157 832 204 Q832 250 809 290 Q803 300 795 308 L348 308 L348 290 L531 290 Q556 290 573 283 Q590 276 599 264 Q608 251 608 233 Q608 215 598 200 Q588 184 568 172 Q548 161 517 154 Q486 148 443 148 Q400 148 368 152 Q337 157 316 166 Q295 174 282 186 Q268 197 262 212 L41 212 Q44 174 64 134 Q85 94 132 60 Q178 27 254 6 Q330 -15 443 -15","4":"M527 0 L738 0 L738 148 L867 148 L867 308 L21 308 L21 148 L527 148 M738 338 L738 714 L524 714 L42 338 L299 338 L527 516 L527 338","5":"M811 338 Q801 357 787 374 Q742 425 665 451 Q588 477 494 477 Q436 477 387 468 Q338 458 303 439 Q283 429 267 416 L287 553 L779 553 L779 714 L105 714 L49 338 L349 338 Q387 347 436 347 Q483 347 518 338 M440 -15 Q542 -15 616 4 Q689 23 737 58 Q785 92 808 140 Q832 187 832 244 Q832 279 823 308 L582 308 Q585 306 588 302 Q608 280 608 246 Q608 222 596 203 Q584 184 561 172 Q538 159 506 154 Q475 148 435 148 Q397 148 368 151 Q339 154 318 161 Q297 168 283 178 Q269 189 262 205 L41 205 Q46 164 70 124 Q93 85 140 54 Q186 22 260 4 Q334 -15 440 -15 M45 308 L43 295 L260 295 Q268 302 276 308","6":"M819 338 Q813 349 807 359 Q772 411 702 440 Q631 470 526 470 Q455 470 396 456 Q337 442 297 417 Q272 402 256 382 Q257 433 270 468 Q284 508 310 532 Q337 555 374 565 Q411 575 458 575 Q495 575 524 570 Q554 565 574 556 Q593 546 599 530 L821 530 Q814 587 776 632 Q737 677 659 703 Q581 729 455 729 Q386 729 329 717 Q272 705 226 682 Q179 660 144 628 Q110 595 87 554 Q64 512 52 462 Q41 412 41 354 Q41 346 41 338 M444 -15 Q553 -15 628 4 Q704 23 752 58 Q799 92 820 138 Q842 185 842 239 Q842 276 831 308 L539 308 Q542 308 544 307 Q582 298 600 279 Q618 260 618 233 Q618 213 608 197 Q598 181 577 170 Q556 160 523 154 Q490 148 444 148 Q383 148 344 158 Q305 168 287 187 Q269 206 269 233 Q269 253 278 268 Q288 284 309 295 Q325 303 348 308 L42 308 Q48 215 81 149 Q121 67 210 26 Q298 -15 444 -15","7":"M656 338 L796 538 L796 714 L20 714 L20 551 L561 551 L408 338 M165 0 L420 0 L635 308 L387 308","8":"M749 338 Q732 349 713 357 Q678 371 638 376 Q674 381 703 396 Q749 418 775 454 Q801 491 801 535 Q801 596 757 640 Q713 683 632 706 Q550 729 439 729 Q355 729 289 716 Q223 703 176 678 Q128 653 104 617 Q79 581 79 535 Q79 491 106 454 Q132 418 179 396 Q209 381 245 376 Q221 373 198 366 Q161 356 132 338 M439 -15 Q536 -15 610 0 Q683 15 732 42 Q781 70 806 110 Q832 150 832 199 Q832 255 800 295 Q794 302 787 308 L93 308 Q77 293 65 274 Q46 241 46 199 Q46 133 90 85 Q135 37 223 11 Q311 -15 439 -15 M439 147 Q379 147 342 156 Q304 166 286 183 Q269 200 269 224 Q269 242 278 256 Q288 271 309 282 Q330 292 362 297 Q395 302 439 302 Q498 302 536 292 Q573 283 590 266 Q608 248 608 224 Q608 206 598 192 Q589 177 568 167 Q548 157 516 152 Q484 147 439 147 M439 448 Q388 448 354 456 Q319 463 302 477 Q285 491 285 511 Q285 526 294 538 Q304 550 324 558 Q343 566 372 570 Q400 574 439 574 Q491 574 526 566 Q560 559 577 545 Q594 531 594 511 Q594 491 577 477 Q560 463 526 456 Q491 448 439 448","9":"M841 338 Q842 349 842 360 Q842 484 802 566 Q762 647 674 688 Q585 729 439 729 Q330 729 254 710 Q178 691 131 656 Q84 622 62 576 Q41 529 41 475 Q41 408 76 356 Q82 347 89 338 M427 -15 Q496 -15 553 -3 Q610 9 656 32 Q703 54 738 86 Q772 119 796 160 Q819 202 830 252 Q836 279 839 308 L625 308 Q622 272 613 246 Q598 206 572 182 Q546 159 508 149 Q471 139 425 139 Q388 139 358 144 Q328 149 308 158 Q289 168 283 184 L61 184 Q68 127 107 82 Q146 38 224 12 Q303 -15 427 -15 M438 397 Q377 397 338 406 Q300 416 282 435 Q264 454 264 481 Q264 502 274 518 Q284 533 305 544 Q326 554 359 560 Q392 566 438 566 Q501 566 540 556 Q578 546 596 527 Q613 508 613 481 Q613 461 604 446 Q594 430 573 419 Q552 408 518 402 Q485 397 438 397 M120 308 Q146 288 181 273 Q251 244 357 244 Q428 244 486 258 Q545 272 586 298 Q594 303 602 308",":":"M75 0 L75 210 L286 210 L286 0 M75 322 L75 533 L286 533 L286 322",";":"M125 306 L125 517 L336 517 L336 306 M45 -153 L124 210 L337 210 L198 -153","<":"M665 23 L665 204 L286 308 L56 308 L56 225 M376 338 L665 417 L665 599 L56 396 L56 338","=":"M56 106 L665 106 L665 260 L56 260 M56 360 L665 360 L665 514 L56 514",">":"M56 23 L665 225 L665 308 L434 308 L56 204 M665 338 L665 396 L56 599 L56 417 L344 338","?":"M580 338 Q585 340 589 342 Q630 358 662 375 Q694 392 716 414 Q738 436 750 464 Q762 493 762 532 Q762 591 724 636 Q686 680 610 704 Q533 729 415 729 Q298 729 218 705 Q139 681 95 634 Q51 586 40 511 L254 511 Q259 533 276 549 Q293 565 325 572 Q357 580 405 580 Q449 580 478 575 Q507 570 522 557 Q537 544 537 523 Q537 507 528 496 Q519 485 502 475 Q484 465 460 454 Q435 444 405 431 Q344 405 317 377 Q298 358 288 338 M272 0 L483 0 L483 189 L272 189 M274 240 L481 240 L481 250 Q481 273 496 289 Q505 299 519 308 L279 308 Q274 287 274 267","@":"M846 308 L334 308 Q329 306 325 304 Q297 288 281 262 Q265 236 265 198 Q265 138 315 100 Q365 61 461 61 Q533 61 584 82 Q636 103 670 146 L670 142 Q670 114 683 98 Q696 83 718 78 Q739 72 763 72 L873 72 Q911 72 942 86 Q972 100 996 125 Q1019 150 1035 184 Q1051 219 1060 261 Q1065 284 1067 308 L957 308 Q956 300 955 292 Q952 267 946 248 Q940 230 930 218 Q920 206 908 200 Q896 195 881 195 L846 195 M165 338 Q170 390 191 435 Q218 494 271 538 Q324 583 402 608 Q479 632 579 632 Q678 632 750 610 Q821 587 868 547 Q914 507 936 457 Q959 407 959 350 Q959 344 958 338 L1068 338 Q1068 343 1068 349 Q1068 430 1039 500 Q1010 569 950 620 Q891 672 798 700 Q706 729 580 729 Q453 729 355 698 Q257 666 190 609 Q122 552 87 475 Q59 411 54 338 M480 -130 L733 -130 L733 -31 L493 -31 Q419 -31 358 -8 Q298 16 254 60 Q211 105 188 168 Q164 230 164 307 Q164 308 164 308 L53 308 Q53 307 53 305 Q53 206 85 126 Q117 46 174 -11 Q232 -68 310 -99 Q388 -130 480 -130 M846 338 L846 361 Q846 423 818 463 Q789 503 730 524 Q670 544 579 544 Q495 544 436 530 Q376 516 342 484 Q307 453 296 400 L480 400 Q488 420 511 429 Q534 438 572 438 Q612 438 636 428 Q661 418 661 392 L661 388 Q661 374 652 368 Q643 362 625 359 L467 344 Q449 341 431 338 M520 183 Q491 183 473 192 Q455 202 455 221 Q455 235 466 244 Q476 253 499 256 L599 267 Q616 270 632 272 Q648 275 661 281 L661 272 Q661 255 646 234 Q630 213 599 198 Q568 183 520 183",A:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338",B:"M784 338 Q774 344 763 348 Q724 364 674 368 Q711 374 740 386 Q789 407 814 446 Q840 484 840 538 Q840 621 781 668 Q722 714 616 714 L58 714 L58 338 M58 0 L615 0 Q695 0 752 23 Q809 46 839 90 Q869 133 869 194 Q869 248 841 288 Q834 299 824 308 L58 308 M274 161 L274 290 L583 290 Q601 290 615 282 Q629 274 637 259 Q645 244 645 224 Q645 205 638 191 Q630 177 616 169 Q602 161 583 161 M274 436 L274 553 L564 553 Q591 553 606 537 Q622 521 622 495 Q622 477 615 464 Q608 450 594 443 Q581 436 563 436",C:"M246 338 Q246 348 246 357 Q246 390 254 418 Q261 445 276 468 Q290 492 311 510 Q332 527 359 540 Q386 552 418 558 Q451 565 488 565 Q547 565 593 552 Q639 539 668 514 Q698 490 709 455 L939 455 Q928 542 871 602 Q814 663 717 696 Q620 728 488 728 Q416 728 354 716 Q291 705 240 682 Q188 660 147 628 Q106 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 M488 -14 Q621 -14 718 18 Q815 50 872 111 Q928 172 939 259 L709 259 Q698 224 668 200 Q639 175 594 162 Q548 149 488 149 Q413 149 359 174 Q305 200 275 246 Q258 274 251 308 L24 308 Q33 225 78 160 Q135 76 240 31 Q344 -14 488 -14",D:"M937 338 Q937 348 937 357 Q937 444 907 510 Q877 577 824 622 Q770 668 700 691 Q629 714 548 714 L58 714 L58 338 L274 338 L274 551 L519 551 Q552 551 586 540 Q621 530 650 508 Q679 485 696 448 Q714 411 714 357 Q714 347 714 338 M58 0 L548 0 Q613 0 671 15 Q729 30 778 59 Q827 88 862 131 Q898 174 918 231 Q930 267 935 308 L710 308 Q707 294 703 282 Q691 249 672 226 Q652 204 626 190 Q601 176 574 170 Q546 163 519 163 L274 163 L274 308 L58 308",E:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308",F:"M734 338 L734 423 L274 423 L274 551 L774 551 L774 714 L58 714 L58 338 M58 0 L274 0 L274 269 L734 269 L734 308 L58 308",G:"M431 -14 Q502 -14 563 2 Q624 19 671 53 Q703 76 727 107 L727 0 L932 0 L932 308 L509 308 L509 247 L703 247 Q683 214 652 192 Q620 170 578 160 Q536 149 488 149 Q415 149 360 174 Q306 199 276 245 Q258 273 251 308 L24 308 Q31 252 54 203 Q87 134 144 86 Q202 38 276 12 Q349 -14 431 -14 M246 338 Q246 348 246 357 Q246 390 254 418 Q261 446 276 469 Q291 492 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q550 565 593 552 Q636 540 662 520 Q689 501 700 480 L930 480 Q922 536 888 581 Q853 626 796 659 Q739 692 662 710 Q585 728 489 728 Q418 728 356 716 Q293 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 M932 338 L932 387 L509 387 L509 338",H:"M870 338 L870 714 L655 714 L655 437 L274 437 L274 714 L58 714 L58 338 M58 0 L274 0 L274 274 L655 274 L655 0 L870 0 L870 308 L58 308",I:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308",J:"M7 0 L247 0 Q323 0 382 28 Q442 56 476 110 Q510 164 510 240 L510 308 L294 308 L294 271 Q294 218 264 190 Q233 163 181 163 L7 163 M510 338 L510 714 L294 714 L294 338",K:"M664 338 Q655 349 646 357 Q626 378 604 392 Q581 407 552 417 L879 714 L609 714 L274 396 L274 714 L58 714 L58 338 M58 0 L274 0 L274 165 L379 258 Q405 282 430 279 Q454 276 474 248 L654 0 L914 0 L689 307 Q688 308 688 308 L58 308",L:"M58 0 L737 0 L737 163 L274 163 L274 308 L58 308 M274 338 L274 714 L58 714 L58 338",M:"M253 338 L253 473 L308 338 L511 338 L365 714 L58 714 L58 338 M584 338 L761 338 L815 471 L815 338 L1024 338 L1024 714 L732 714 M523 308 L320 308 L446 0 L622 0 L748 308 L573 308 L548 245 M815 308 L815 0 L1024 0 L1024 308 M58 0 L253 0 L253 308 L58 308",N:"M253 338 L253 456 L352 338 L616 338 L300 714 L58 714 L58 338 M641 308 L377 308 L637 0 L878 0 L878 308 L684 308 L684 258 M684 338 L878 338 L878 714 L684 714 M58 0 L253 0 L253 308 L58 308",O:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14",P:"M804 338 Q811 351 817 364 Q836 410 836 468 Q836 525 816 571 Q797 617 760 648 Q724 680 672 697 Q619 714 551 714 L58 714 L58 338 M58 0 L274 0 L274 220 L551 220 Q619 220 672 237 Q724 254 760 286 Q772 297 782 308 L58 308 M274 385 L274 551 L532 551 Q567 551 590 529 Q612 507 612 468 Q612 442 602 424 Q591 405 573 395 Q555 385 532 385",Q:"M914 0 L1016 0 L1016 148 L959 148 Q928 148 897 158 Q897 159 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q722 294 722 292 L703 308 L517 308 L494 283 L617 174 Q616 174 616 173 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 Q560 -14 622 -2 Q684 9 736 32 Q751 38 765 45 Q795 23 824 14 Q864 0 914 0 M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M545 338 L669 338 L601 398",R:"M709 338 Q730 345 747 355 Q798 383 820 426 Q843 468 843 518 Q843 583 812 626 Q781 670 723 692 Q665 714 583 714 L58 714 L58 338 M58 0 L274 0 L274 246 L492 246 Q545 246 572 224 Q598 201 610 160 L658 0 L883 0 L825 193 Q810 242 786 272 Q768 295 743 308 L58 308 M274 408 L274 551 L548 551 Q573 551 596 536 Q620 520 620 480 Q620 454 609 438 Q598 422 582 415 Q565 408 548 408",S:"M810 338 Q782 371 734 393 Q677 420 591 430 L328 462 Q308 464 294 472 Q279 479 271 490 Q263 501 263 514 Q263 535 282 550 Q301 564 338 572 Q375 579 426 579 Q476 579 512 572 Q548 565 568 552 Q589 538 593 518 L817 518 Q813 568 786 607 Q759 646 710 673 Q660 700 590 714 Q520 728 432 728 Q341 728 268 712 Q195 697 144 668 Q93 638 66 596 Q39 555 39 502 Q39 456 56 420 Q74 383 108 357 Q121 347 137 338 M448 -14 Q546 -14 622 1 Q697 16 748 46 Q799 76 825 119 Q851 162 851 219 Q851 270 830 308 L213 308 Q259 296 316 288 L570 258 Q589 255 602 249 Q614 243 620 234 Q626 225 626 211 Q626 188 604 171 Q581 154 541 144 Q501 135 448 135 Q408 135 374 140 Q341 146 316 156 Q292 167 276 182 Q259 197 252 216 L29 216 Q33 161 62 118 Q91 76 145 46 Q199 16 275 1 Q351 -14 448 -14",T:"M532 338 L532 553 L827 553 L827 714 L22 714 L22 553 L317 553 L317 338 M317 0 L532 0 L532 308 L317 308",U:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338",V:"M361 0 L616 0 L766 308 L560 308 L501 179 L442 308 L211 308 M428 338 L255 714 L14 714 L197 338 M780 338 L963 714 L747 714 L574 338",W:"M590 338 L640 494 L691 338 L897 338 L776 714 L532 714 L415 338 M907 308 L701 308 L802 0 L1051 0 L1142 308 L962 308 L937 213 M233 0 L482 0 L580 308 L406 308 L376 214 L351 308 L141 308 M343 338 L243 714 L20 714 L132 338 M970 338 L1151 338 L1262 714 L1067 714",X:"M630 338 L600 372 L916 714 L673 714 L483 501 L304 714 L32 714 L344 360 L324 338 M16 0 L259 0 L463 232 L657 0 L929 0 L656 308 L297 308",Y:"M613 338 L890 714 L662 714 L461 428 L259 714 L10 714 L289 338 M343 0 L559 0 L559 264 L591 308 L311 308 L343 264",Z:"M540 338 L783 541 L783 714 L64 714 L64 551 L498 551 L242 338 M43 0 L800 0 L800 163 L330 163 L504 308 L206 308 L43 173","[":"M271 338 L271 661 L450 661 L450 816 L82 816 L82 338 M82 -169 L450 -169 L450 -14 L271 -14 L271 308 L82 308","\\":"M475 0 L30 714 L272 714 L716 0","]":"M403 338 L403 816 L34 816 L34 661 L213 661 L213 338 M34 -169 L403 -169 L403 308 L213 308 L213 -14 L34 -14","^":"M38 435 L196 714 L438 714 L596 435 L402 435 L298 634 L337 634 L231 435",_:"M51 -159 L51 0 L717 0 L717 -159","`":"M221 597 L102 734 L293 734 L388 597",a:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",b:"M477 -14 Q519 -14 560 -4 Q600 7 635 28 Q670 50 696 82 Q722 115 737 159 Q752 203 752 258 Q752 285 748 308 L530 308 Q540 284 540 257 Q540 237 534 218 Q529 199 517 183 Q505 167 488 155 Q470 143 446 136 Q423 129 395 129 Q347 129 314 147 Q282 165 266 194 Q249 224 249 257 Q249 278 255 296 Q257 303 259 308 L44 308 L44 0 L251 0 L251 65 Q265 51 284 37 Q317 14 365 0 Q413 -14 477 -14 M743 338 Q733 379 713 410 Q674 470 611 499 Q548 528 477 528 Q413 528 365 514 Q317 500 284 477 Q265 463 251 449 L251 714 L44 714 L44 338 L278 338 Q288 350 301 359 Q319 371 342 378 Q366 385 395 385 Q443 385 475 367 Q496 355 511 338",c:"M381 -14 Q484 -14 556 11 Q629 36 670 80 Q712 125 720 186 L506 186 Q489 163 458 146 Q426 129 380 129 Q331 129 300 146 Q268 163 252 192 Q237 221 237 257 Q237 279 242 298 Q244 303 246 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q108 55 188 20 Q267 -14 381 -14 M499 338 L718 338 Q706 397 669 438 Q628 482 556 505 Q484 528 381 528 Q312 528 256 515 Q200 502 157 478 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L262 338 Q272 351 287 361 Q304 372 327 378 Q350 385 380 385 Q411 385 436 378 Q461 372 479 359 Q491 350 499 338",d:"M299 -14 Q355 -14 402 -2 Q449 9 485 32 Q508 46 525 64 L525 0 L732 0 L732 308 L517 308 Q527 284 527 257 Q527 237 521 218 Q515 199 504 183 Q492 167 474 155 Q457 143 434 136 Q411 129 382 129 Q335 129 302 147 Q269 165 253 194 Q237 224 237 257 Q237 278 243 296 Q244 303 247 308 L29 308 Q25 284 25 258 Q25 166 64 106 Q104 45 166 16 Q229 -14 299 -14 M732 338 L732 714 L525 714 L525 450 Q511 464 493 477 Q460 500 412 514 Q364 528 299 528 Q257 528 217 518 Q177 507 142 486 Q108 465 81 433 Q54 401 40 357 Q37 348 35 338 L266 338 Q276 350 289 359 Q307 371 330 378 Q354 385 382 385 Q430 385 462 367 Q484 355 498 338",e:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338",f:"M332 338 L332 383 L488 383 L488 514 L332 514 L332 520 Q332 547 348 564 Q365 580 397 580 L488 580 L488 714 L316 714 Q256 714 214 692 Q171 669 148 627 Q124 585 124 525 L124 514 L12 514 L12 383 L124 383 L124 338 M124 0 L332 0 L332 308 L124 308",g:"M392 -204 Q455 -204 515 -192 Q575 -180 624 -152 Q674 -124 703 -78 Q732 -32 732 35 L732 308 L521 308 Q527 292 527 272 Q527 252 520 234 Q514 217 502 203 Q491 189 474 179 Q456 169 433 164 Q410 158 382 158 Q336 158 304 172 Q272 187 254 213 Q237 239 237 272 Q237 292 242 308 L27 308 Q25 291 25 273 Q25 187 64 130 Q103 73 167 44 Q231 16 303 16 Q366 16 413 30 Q460 45 493 68 Q511 81 525 95 L525 18 Q525 -15 508 -36 Q491 -57 462 -67 Q432 -77 394 -77 Q344 -77 310 -66 Q275 -55 266 -33 L60 -33 Q69 -91 114 -129 Q160 -167 232 -186 Q304 -204 392 -204 M732 338 L732 514 L525 514 L525 449 Q511 463 493 477 Q460 500 413 514 Q366 528 303 528 Q260 528 219 518 Q178 508 143 488 Q108 468 81 438 Q54 408 40 366 Q35 353 32 338 L259 338 Q260 340 261 342 Q274 356 292 366 Q309 376 332 381 Q355 386 382 386 Q430 386 462 372 Q489 360 506 338",h:"M287 338 Q298 350 312 358 Q341 375 381 375 Q443 375 469 339 Q469 339 470 338 L699 338 Q693 381 677 415 Q650 469 600 498 Q549 528 475 528 Q413 528 366 512 Q320 497 287 469 Q267 453 251 434 L251 714 L44 714 L44 338 M44 0 L251 0 L251 238 Q251 278 266 308 L44 308 M702 308 L485 308 Q496 280 496 240 L496 0 L703 0 L703 283 Q703 296 702 308",i:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M45 567 L251 567 L251 714 L45 714",j:"M-25 -190 L96 -190 Q149 -190 188 -168 Q228 -147 250 -109 Q272 -71 272 -21 L272 308 L64 308 L64 -3 Q64 -26 50 -41 Q37 -56 12 -56 L-25 -56 M272 338 L272 514 L64 514 L64 338 M65 567 L272 567 L272 714 L65 714",k:"M44 0 L251 0 L251 105 L308 158 Q333 181 356 178 Q379 176 396 152 L506 0 L746 0 L588 216 Q559 254 535 274 Q511 294 476 307 L477 308 L44 308 M251 338 L251 714 L44 714 L44 338 M510 338 L705 514 L466 514 L280 338",l:"M251 338 L251 714 L44 714 L44 338 M44 0 L251 0 L251 308 L44 308",m:"M276 338 Q286 352 301 361 Q323 375 352 375 Q389 375 412 349 Q416 344 419 338 L666 338 Q677 352 692 361 Q714 375 743 375 Q769 375 787 363 Q801 355 810 338 L1030 338 Q1024 382 1009 417 Q985 469 938 498 Q892 528 824 528 Q780 528 734 514 Q688 499 653 469 Q634 452 622 430 Q613 451 599 467 Q572 499 532 514 Q492 528 445 528 Q405 528 362 514 Q319 500 284 470 Q266 453 252 431 L252 514 L45 514 L45 338 M650 308 L430 308 Q435 288 435 261 L435 0 L642 0 L642 254 Q642 285 650 308 M45 0 L252 0 L252 254 Q252 285 260 308 L45 308 M1032 308 L821 308 Q825 288 825 261 L825 0 L1032 0 L1032 291 Q1032 300 1032 308",n:"M288 338 Q300 350 315 358 Q346 375 390 375 Q431 375 458 359 Q472 351 482 338 L716 338 Q712 363 704 386 Q689 431 660 463 Q630 495 586 512 Q542 528 483 528 Q422 528 373 512 Q324 497 289 470 Q268 453 252 434 L252 514 L45 514 L45 338 M719 308 L500 308 Q511 280 511 240 L511 0 L720 0 L720 283 Q720 296 719 308 M45 0 L252 0 L252 238 Q252 278 267 308 L45 308",o:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338",p:"M45 -190 L252 -190 L252 64 Q266 50 284 37 Q317 14 365 0 Q413 -14 478 -14 Q520 -14 560 -4 Q600 7 634 28 Q669 49 696 81 Q722 113 737 157 Q752 201 752 256 Q752 284 748 308 L530 308 Q540 284 540 257 Q540 237 534 218 Q529 199 517 183 Q505 167 488 155 Q470 143 446 136 Q423 129 395 129 Q347 129 314 147 Q282 165 266 194 Q249 224 249 257 Q249 278 255 296 Q257 302 259 308 L45 308 M742 338 Q733 378 712 409 Q673 469 611 498 Q549 528 478 528 Q413 528 365 514 Q317 500 284 477 Q266 464 252 450 L252 514 L45 514 L45 338 L279 338 Q289 350 302 359 Q320 371 343 378 Q366 385 395 385 Q442 385 475 367 Q496 355 511 338",q:"M525 -190 L732 -190 L732 308 L517 308 Q527 284 527 257 Q527 237 521 218 Q515 199 504 183 Q492 167 474 155 Q457 143 434 136 Q411 129 382 129 Q335 129 302 147 Q269 165 253 194 Q237 224 237 257 Q237 278 243 296 Q244 302 247 308 L29 308 Q25 284 25 256 Q25 164 64 104 Q104 44 166 15 Q229 -14 299 -14 Q364 -14 412 0 Q460 14 493 37 Q511 50 525 64 M732 338 L732 514 L525 514 L525 450 Q511 464 493 477 Q460 500 412 514 Q364 528 299 528 Q257 528 217 518 Q177 507 142 486 Q108 464 81 432 Q54 399 40 355 Q37 347 35 338 L266 338 Q276 350 289 359 Q307 371 330 378 Q354 385 382 385 Q430 385 462 367 Q484 355 498 338",r:"M409 338 Q415 339 421 339 L495 339 L495 514 L452 514 Q389 514 346 495 Q304 476 278 434 Q264 410 252 376 L252 514 L45 514 L45 338 M45 0 L252 0 L252 159 Q252 213 273 254 Q291 287 320 308 L45 308",s:"M350 -14 Q425 -14 484 -3 Q542 8 583 30 Q624 53 645 86 Q666 118 666 162 Q666 213 640 245 Q615 277 572 294 Q551 303 527 308 L48 308 Q61 274 94 250 Q147 212 261 198 L422 179 Q438 176 446 171 Q454 166 454 154 Q454 142 442 133 Q431 124 408 119 Q384 114 350 114 Q314 114 288 118 Q263 122 250 130 Q237 139 233 151 L26 151 Q30 116 50 86 Q69 56 108 34 Q146 11 206 -2 Q266 -14 350 -14 M309 338 L284 342 Q267 344 258 350 Q248 355 248 366 Q248 376 257 384 Q266 391 285 396 Q304 400 333 400 Q365 400 386 396 Q407 393 418 386 Q429 380 432 369 L637 369 Q631 418 600 454 Q569 489 506 508 Q442 528 337 528 Q264 528 208 516 Q153 503 116 480 Q78 458 59 426 Q40 395 40 356 Q40 347 41 338",t:"M338 338 L338 383 L515 383 L515 514 L338 514 L338 653 L130 653 L130 514 L12 514 L12 383 L130 383 L130 338 M313 0 L515 0 L515 134 L412 134 Q373 134 356 154 Q338 174 338 209 L338 308 L130 308 L130 174 Q130 92 180 46 Q229 0 313 0",u:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338",v:"M279 0 L512 0 L675 308 L477 308 L407 165 L338 308 L117 308 M324 338 L239 514 L8 514 L101 338 M691 338 L784 514 L577 514 L492 338",w:"M205 0 L408 0 L513 308 L360 308 L324 204 L293 308 L90 308 M724 308 L550 308 L656 0 L849 0 L959 308 L791 308 L759 205 M523 338 L531 364 L540 338 L714 338 L653 514 L430 514 L370 338 M284 338 L231 514 L14 514 L79 338 M800 338 L970 338 L1033 514 L853 514",x:"M5 0 L235 0 L367 148 L496 0 L761 0 L505 268 L543 308 L207 308 L252 260 M572 338 L740 514 L510 514 L391 381 L279 514 L13 514 L179 338",y:"M96 -190 L228 -190 Q319 -190 376 -153 Q434 -116 478 -37 L670 308 L471 308 L415 198 L355 308 L129 308 L303 12 L286 -16 Q271 -39 254 -48 Q236 -58 210 -58 L96 -58 M339 338 L243 514 L8 514 L111 338 M687 338 L785 514 L575 514 L486 338",z:"M23 0 L651 0 L651 129 L305 129 L556 308 L252 308 L23 144 M598 338 L642 370 L642 514 L34 514 L34 385 L358 385 L293 338","{":"M525 -169 L525 -11 Q487 -7 459 6 Q431 18 413 38 Q395 58 386 86 Q378 114 378 149 L378 167 Q378 213 363 246 Q348 278 322 297 Q314 303 304 308 L66 308 L66 237 Q125 233 150 205 Q176 177 176 122 L176 67 Q176 9 202 -36 Q227 -82 274 -113 Q321 -144 385 -158 Q449 -173 525 -169 M307 338 Q315 343 322 349 Q348 368 363 400 Q378 433 378 478 L378 497 Q378 532 387 560 Q396 587 414 608 Q432 628 460 640 Q488 653 525 657 L525 816 Q449 820 385 805 Q321 790 274 758 Q227 727 202 682 Q176 636 176 577 L176 523 Q176 469 150 441 Q125 413 66 409 L66 338","|":"M92 -190 L92 816 L283 816 L283 -190","}":"M35 -169 Q112 -173 176 -158 Q240 -144 288 -113 Q335 -82 360 -36 Q385 9 385 67 L385 122 Q385 177 411 205 Q437 233 496 237 L496 308 L258 308 Q248 303 239 297 Q213 278 198 246 Q184 213 184 167 L184 149 Q184 114 175 86 Q166 58 148 38 Q129 18 101 6 Q73 -7 35 -11 M496 338 L496 409 Q437 413 411 441 Q385 469 385 523 L385 577 Q385 636 360 682 Q335 727 288 758 Q240 790 176 805 Q112 820 35 816 L35 657 Q72 653 100 640 Q128 628 146 608 Q165 587 174 560 Q184 532 184 497 L184 478 Q184 433 198 400 Q213 368 239 349 Q246 343 255 338","~":"M504 208 Q469 208 434 216 Q398 225 365 236 Q332 247 304 256 Q277 265 257 265 Q241 265 230 260 Q220 254 214 242 Q207 230 206 214 L56 214 Q56 291 80 334 Q104 378 140 396 Q177 415 216 415 Q250 415 286 406 Q321 397 354 386 Q387 375 415 366 Q443 357 462 357 Q478 357 489 362 Q500 368 506 380 Q511 391 512 407 L665 407 Q665 332 641 288 Q617 245 580 226 Q543 208 504 208","\xA0":"","\xA1":"M65 0 L286 0 L286 212 L267 308 L84 308 L65 212 M70 504 L280 504 L280 714 L70 714 M261 338 L239 447 L111 447 L90 338","\xA2":"M327 -102 L422 -102 L422 -13 Q499 -9 556 11 Q629 36 670 80 Q712 125 720 186 L506 186 Q489 163 458 146 Q442 138 422 134 L422 308 L327 308 L327 136 Q312 140 299 146 Q268 163 252 192 Q237 221 237 257 Q237 279 242 298 Q244 303 246 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q108 55 188 20 Q247 -6 327 -12 M499 338 L718 338 Q706 397 669 438 Q628 482 556 505 Q499 523 422 527 L422 615 L327 615 L327 526 Q290 523 256 515 Q200 502 157 478 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L262 338 Q272 351 287 361 Q304 372 327 378 Q327 378 327 378 L327 338 L422 338 L422 381 Q429 380 436 378 Q461 372 479 359 Q491 350 499 338","\xA3":"M611 338 L611 398 L327 398 Q321 423 317 447 Q312 471 312 489 Q312 510 322 527 Q331 544 349 556 Q367 568 393 574 Q419 580 453 580 Q497 580 527 574 Q557 568 574 556 Q590 543 596 521 L818 521 Q815 569 792 608 Q769 646 725 673 Q681 700 614 714 Q546 729 453 729 Q364 729 296 713 Q228 697 182 668 Q137 638 114 598 Q91 557 91 507 Q91 477 98 452 Q105 428 115 405 Q116 401 118 398 L51 398 L51 338 M71 0 L808 0 L808 163 L284 163 Q309 188 325 221 Q333 240 338 262 L611 262 L611 308 L51 308 L51 262 L136 262 Q135 256 134 251 Q129 227 114 203 Q100 179 71 154","\xA4":"M139 46 L219 127 Q248 114 282 106 Q317 97 358 97 Q397 97 432 106 Q467 114 496 127 L576 46 L659 128 L583 204 Q598 227 605 252 Q612 276 612 303 Q612 306 612 308 L463 308 Q463 305 463 302 Q463 267 433 242 Q403 218 358 218 Q312 218 282 242 Q252 267 252 302 Q252 305 252 308 L103 308 Q103 306 103 303 Q103 276 110 252 Q118 227 133 204 L56 129 M608 338 Q607 346 605 353 Q598 377 583 400 L659 476 L576 558 L496 477 Q467 491 432 498 Q397 506 358 506 Q317 506 283 498 Q249 491 220 477 L139 558 L56 476 L132 400 Q118 377 110 353 Q108 346 107 338 L262 338 Q269 351 282 361 Q312 386 358 386 Q404 386 434 361 Q446 351 453 338","\xA5":"M819 338 L819 371 L651 371 L904 714 L676 714 L475 428 L273 714 L24 714 L278 371 L102 371 L102 338 M102 267 L355 267 L357 264 L357 213 L102 213 L102 109 L357 109 L357 0 L572 0 L572 109 L819 109 L819 213 L572 213 L572 264 L574 267 L819 267 L819 308 L102 308","\xA6":"M87 -190 L278 -190 L278 211 L87 211 M87 415 L278 415 L278 816 L87 816","\xA7":"M779 338 Q779 343 779 347 Q779 380 760 404 Q742 429 704 446 Q667 464 608 475 L318 531 Q292 537 282 546 Q272 555 271 566 Q271 579 282 590 Q294 600 322 606 Q349 612 397 612 Q445 612 476 606 Q508 600 526 589 Q543 578 549 563 L749 563 Q737 610 702 646 Q668 682 598 702 Q529 723 410 723 Q285 723 212 701 Q139 679 108 643 Q77 607 77 563 Q77 527 96 495 Q116 463 164 443 Q130 433 107 416 Q84 398 72 375 Q64 358 61 338 L261 338 Q257 347 257 357 Q257 373 267 384 Q277 395 294 399 Q310 403 329 400 L529 363 Q548 360 559 354 Q570 347 576 338 M442 -51 Q556 -51 627 -30 Q698 -9 732 28 Q765 65 765 110 Q765 135 757 156 Q749 178 730 197 Q710 216 677 231 Q709 239 732 255 Q754 271 766 295 Q770 301 772 308 L581 308 Q580 297 572 288 Q563 277 547 272 Q531 268 511 271 L310 308 Q310 308 310 308 L62 308 Q65 286 78 268 Q96 243 134 225 Q173 207 233 195 L530 138 Q554 134 562 126 Q570 118 570 109 Q570 95 556 84 Q541 73 512 68 Q483 62 441 62 Q389 62 358 70 Q326 79 310 92 Q294 105 289 117 L88 117 Q94 81 115 50 Q136 20 176 -2 Q217 -25 282 -38 Q347 -51 442 -51","\xA8":"M102 571 L102 714 L282 714 L282 571 M349 571 L349 714 L527 714 L527 571","\xA9":"M1044 338 Q1044 340 1044 342 Q1044 419 1012 488 Q979 556 916 610 Q853 663 760 694 Q668 724 547 724 Q426 724 334 694 Q241 663 178 610 Q115 556 83 488 Q51 419 51 342 Q51 340 51 338 L168 338 Q168 341 168 343 Q168 401 192 452 Q217 503 265 542 Q313 580 384 602 Q455 623 547 623 Q641 623 712 602 Q782 580 830 542 Q877 503 901 452 Q925 401 925 343 Q925 341 925 338 M547 -41 Q668 -41 760 -10 Q853 21 916 74 Q979 127 1012 196 Q1037 250 1042 308 L923 308 Q918 269 901 233 Q877 182 830 143 Q782 104 712 82 Q641 60 547 60 Q455 60 384 82 Q313 104 265 143 Q217 182 193 233 Q176 269 170 308 L52 308 Q58 250 83 196 Q115 127 178 74 Q241 21 334 -10 Q426 -41 547 -41 M279 338 L420 338 Q420 342 420 345 Q420 366 426 384 Q432 402 444 416 Q456 429 472 438 Q488 447 508 452 Q527 456 549 456 Q587 456 610 447 Q634 438 646 425 Q658 412 662 400 L808 400 Q803 443 774 480 Q744 516 688 539 Q633 562 548 562 Q497 562 455 551 Q413 540 380 520 Q348 501 325 474 Q302 447 290 414 Q278 382 278 345 Q278 342 279 338 M548 123 Q633 123 690 146 Q747 170 778 208 Q808 245 813 290 L666 290 Q662 277 648 262 Q635 248 611 238 Q587 229 549 229 Q512 229 483 242 Q454 256 437 282 Q429 294 425 308 L282 308 Q288 268 311 233 Q344 183 404 153 Q464 123 548 123",\u00AA:"M225 377 Q286 377 328 396 Q371 416 398 451 L398 387 L551 387 L551 612 Q551 659 528 692 Q505 725 452 742 Q400 758 311 758 Q247 758 200 745 Q152 732 122 706 Q92 680 82 639 L236 639 Q239 651 256 658 Q274 665 312 665 Q348 665 370 657 Q393 649 393 633 L393 632 Q393 621 384 617 Q374 613 362 611 L228 599 Q179 595 140 584 Q102 572 79 550 Q56 527 56 488 Q56 457 73 432 Q90 406 128 392 Q165 377 225 377 M56 278 L551 278 L551 308 L56 308 M268 473 Q245 473 230 481 Q215 489 215 506 Q215 517 222 524 Q230 532 250 534 L337 546 Q349 547 364 549 Q379 551 393 555 L393 551 Q393 536 384 522 Q375 508 358 497 Q342 486 319 480 Q296 473 268 473 M551 338 L551 349 L56 349 L56 338","\xAB":"M232 48 L443 48 L255 263 L295 308 L83 308 L43 263 M553 48 L764 48 L577 263 L616 308 L404 308 L364 263 M322 338 L443 477 L232 477 L109 338 M431 338 L643 338 L764 477 L553 477","\xAC":"M510 54 L665 54 L665 308 L56 308 L56 234 L510 234 M665 338 L665 389 L56 389 L56 338","\xAE":"M480 338 Q534 367 564 412 Q596 461 596 517 Q596 574 564 622 Q532 670 470 700 Q409 729 320 729 Q230 729 168 700 Q107 670 76 622 Q45 574 45 517 Q45 461 76 412 Q105 367 160 338 M320 360 Q251 360 204 382 Q158 403 134 439 Q111 475 111 518 Q111 561 134 596 Q158 631 204 652 Q251 673 320 673 Q389 673 436 652 Q482 631 506 596 Q530 561 530 518 Q530 475 506 439 Q482 403 436 382 Q389 360 320 360 M191 400 L270 400 L270 479 L322 479 Q339 479 348 473 Q356 467 362 452 L377 400 L461 400 L440 463 Q432 485 422 495 Q411 505 394 506 Q420 514 434 532 Q448 549 448 571 Q448 601 424 618 Q401 635 360 635 L191 635 M270 535 L270 579 L340 579 Q349 579 357 574 Q365 570 365 557 Q365 545 357 540 Q349 535 340 535 M320 304 Q353 304 382 308 L258 308 Q287 304 320 304","\xAF":"M101 590 L101 713 L563 713 L563 590","\xB0":"M252 336 Q196 336 150 362 Q103 388 76 432 Q50 476 50 531 Q50 587 76 631 Q103 675 150 701 Q196 727 252 727 Q308 727 354 701 Q399 675 426 631 Q453 587 453 531 Q453 476 426 432 Q399 388 354 362 Q308 336 252 336 M252 461 Q281 461 300 482 Q319 502 319 531 Q319 560 300 581 Q281 602 252 602 Q222 602 203 581 Q184 560 184 531 Q184 502 203 482 Q222 461 252 461","\xB1":"M437 338 L437 346 L665 346 L665 500 L437 500 L437 635 L283 635 L283 500 L56 500 L56 346 L283 346 L283 338 M56 11 L665 11 L665 165 L56 165 M283 211 L437 211 L437 308 L283 308","\xB2":"M36 372 L36 414 Q36 453 52 481 Q68 509 102 532 Q135 554 185 574 Q215 587 248 598 Q280 609 302 622 Q325 636 325 654 Q325 667 308 678 Q291 690 252 690 Q209 690 190 678 Q172 665 169 654 L36 654 Q43 708 95 747 Q147 786 259 786 Q359 786 411 752 Q463 718 463 654 Q463 631 454 612 Q446 594 430 579 Q414 564 390 551 Q366 538 334 526 Q320 520 306 514 Q291 509 276 502 Q260 496 244 488 Q227 481 212 474 L461 474 L461 372","\xB3":"M259 365 Q173 365 124 386 Q75 406 56 437 Q36 468 36 500 L170 500 Q173 490 182 482 Q190 475 208 471 Q227 467 259 467 Q291 467 309 473 Q327 479 334 489 Q341 499 341 509 Q341 521 331 530 Q321 538 298 538 L215 538 L215 622 L294 622 Q308 622 318 626 Q328 629 332 636 Q337 642 337 651 Q337 665 322 678 Q306 691 258 691 Q232 691 214 686 Q197 681 187 674 Q177 667 172 657 L41 657 Q42 683 64 712 Q85 742 132 764 Q180 786 259 786 Q343 786 389 768 Q435 751 454 725 Q472 699 472 672 Q472 641 453 618 Q434 594 388 583 Q440 573 458 548 Q477 523 477 494 Q477 466 464 442 Q451 419 424 402 Q398 384 357 374 Q316 365 259 365","\xB4":"M102 597 L195 734 L388 734 L267 597",\u00B5:"M45 -190 L252 -190 L252 -5 Q265 -8 280 -11 Q294 -14 314 -14 Q377 -14 430 17 Q483 48 512 95 L512 0 L709 0 L709 308 L502 308 L502 272 Q502 232 486 202 Q471 172 441 156 Q411 139 368 139 Q329 139 304 155 Q278 171 265 202 Q252 232 252 274 L252 308 L45 308 M252 338 L252 514 L45 514 L45 338 M709 338 L709 514 L502 514 L502 338","\xB6":"M473 338 L473 714 L299 714 Q246 714 198 694 Q151 673 115 636 Q79 600 58 552 Q38 503 38 447 Q38 391 58 343 Q59 340 60 338 M353 -190 L473 -190 L473 308 L76 308 Q92 281 114 257 Q150 221 198 200 Q246 180 299 180 L353 180 M539 -190 L659 -190 L659 308 L539 308 M539 338 L659 338 L659 714 L539 714","\xB7":"M95 229 L95 440 L306 440 L306 229","\xB8":"M225 -234 Q184 -234 158 -222 Q131 -210 118 -189 Q105 -168 102 -145 L189 -145 Q194 -157 205 -162 Q216 -166 228 -166 Q247 -166 257 -157 Q267 -148 267 -133 Q267 -120 258 -111 Q249 -102 232 -102 Q222 -102 214 -106 Q207 -110 202 -115 L133 -74 L192 10 L277 10 L239 -44 Q259 -43 286 -50 Q312 -58 332 -78 Q353 -98 353 -135 Q353 -184 317 -209 Q281 -234 225 -234","\xB9":"M137 372 L137 594 L20 594 L20 698 L137 698 L137 779 L275 779 L275 372",\u00BA:"M308 376 Q368 376 414 390 Q459 404 491 430 Q523 455 540 490 Q556 525 556 567 Q556 624 527 667 Q498 710 442 734 Q387 758 308 758 Q249 758 203 744 Q157 730 125 704 Q93 679 77 644 Q61 609 61 567 Q61 511 90 468 Q118 425 174 400 Q229 376 308 376 M308 474 Q279 474 256 486 Q234 497 222 518 Q211 539 211 567 Q211 588 218 605 Q224 622 237 635 Q250 648 268 654 Q286 661 308 661 Q338 661 360 649 Q381 637 394 616 Q406 595 406 567 Q406 546 398 529 Q391 512 378 500 Q366 487 348 480 Q330 474 308 474 M61 278 L556 278 L556 308 L61 308 M556 338 L556 349 L61 349 L61 338","\xBB":"M43 48 L254 48 L443 263 L403 308 L191 308 L230 263 M364 48 L576 48 L764 263 L724 308 L512 308 L552 263 M377 338 L254 477 L43 477 L164 338 M486 338 L697 338 L576 477 L364 477","\xBC":"M794 0 L923 0 L923 71 L992 71 L992 171 L923 171 L923 308 L678 308 L530 182 L530 71 L794 71 M137 338 L275 338 L275 714 L137 714 L137 633 L20 633 L20 529 L137 529 M524 338 L778 714 L640 714 L386 338 M157 0 L294 0 L503 308 L365 308 M714 338 L923 338 L923 407 L794 407 M655 171 L794 288 L794 171 M137 307 L275 307 L275 308 L137 308","\xBD":"M584 0 L1009 0 L1009 102 L760 102 Q775 109 792 116 Q808 124 824 130 Q839 136 854 142 Q869 148 882 153 Q914 165 938 178 Q963 191 979 206 Q995 221 1003 240 Q1011 259 1011 282 Q1011 296 1008 308 L853 308 Q855 307 856 306 Q873 295 873 282 Q873 263 850 250 Q828 237 796 226 Q763 214 733 202 Q683 182 650 160 Q616 137 600 108 Q584 80 584 41 M137 338 L275 338 L275 714 L137 714 L137 633 L20 633 L20 529 L137 529 M524 338 L778 714 L640 714 L386 338 M157 0 L294 0 L503 308 L365 308 M606 338 L998 338 Q985 363 959 380 Q907 414 807 414 Q695 414 643 375 Q620 358 606 338 M744 308 L590 308 Q586 295 584 281 L718 281 Q721 293 739 305 Q741 307 744 308 M137 307 L275 307 L275 308 L137 308","\xBE":"M90 338 L427 338 Q452 355 464 378 Q477 401 477 429 Q477 458 458 483 Q440 508 388 518 Q434 529 453 552 Q472 576 472 607 Q472 634 454 660 Q435 686 389 704 Q343 721 259 721 Q180 721 132 699 Q85 677 64 648 Q42 618 41 592 L172 592 Q177 602 187 609 Q197 616 214 621 Q232 626 258 626 Q306 626 322 613 Q337 600 337 586 Q337 577 332 570 Q328 564 318 560 Q308 557 294 557 L215 557 L215 473 L298 473 Q321 473 331 464 Q341 456 341 444 Q341 434 334 424 Q327 414 309 408 Q291 402 259 402 Q227 402 208 406 Q190 410 182 418 Q173 425 170 435 L36 435 Q36 403 56 372 Q68 353 90 338 M935 0 L1064 0 L1064 71 L1133 71 L1133 171 L1064 171 L1064 308 L820 308 L671 182 L671 71 L935 71 M665 338 L920 714 L781 714 L527 338 M298 0 L436 0 L645 308 L506 308 M855 338 L1064 338 L1064 407 L935 407 M796 171 L935 288 L935 171 M259 300 Q311 300 350 308 L166 308 Q205 300 259 300","\xBF":"M386 -15 Q503 -15 582 9 Q662 33 706 81 Q751 129 761 203 L548 203 Q544 181 526 166 Q508 150 476 142 Q444 134 397 134 Q354 134 324 139 Q294 144 279 158 Q264 171 264 191 Q264 207 274 218 Q283 229 300 239 Q317 249 342 260 Q367 270 397 283 Q425 296 446 308 L94 308 Q90 304 85 300 Q63 278 52 250 Q40 221 40 182 Q40 123 78 78 Q115 34 192 10 Q269 -15 386 -15 M319 525 L529 525 L529 714 L319 714 M486 338 Q512 365 520 393 Q528 421 528 447 L528 474 L320 474 L320 464 Q320 442 306 426 Q291 409 266 396 Q242 384 212 372 Q172 356 140 339 Q139 339 138 338",\u00C0:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M401 797 L568 797 L473 934 L282 934",\u00C1:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M393 797 L558 797 L679 934 L487 934",\u00C2:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934",\u00C3:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M252 796 L369 796 Q370 811 380 822 Q390 834 407 834 Q428 834 458 822 Q488 809 522 796 Q555 784 586 784 Q621 784 648 802 Q676 820 693 854 Q710 887 710 934 L593 934 Q593 921 584 910 Q575 898 555 898 Q534 898 504 910 Q475 923 442 935 Q409 947 377 947 Q342 947 314 929 Q285 911 269 878 Q253 844 252 796",\u00C4:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M268 792 L447 792 L447 935 L268 935 M514 792 L693 792 L693 935 L514 935",\u00C5:"M783 338 L594 713 Q602 722 608 733 Q625 762 625 799 Q625 837 606 866 Q587 896 554 912 Q522 929 480 929 Q439 929 406 912 Q373 896 354 866 Q335 837 335 799 Q335 762 352 733 Q358 722 367 713 L178 338 L383 338 L472 529 L561 338 M8 0 L225 0 L291 140 L653 140 L719 0 L954 0 L798 308 L575 308 L581 296 L364 296 L369 308 L163 308 M480 742 Q454 742 436 757 Q418 772 418 799 Q418 824 436 840 Q454 855 480 855 Q506 855 524 840 Q541 824 541 799 Q541 772 524 757 Q506 742 480 742",\u00C6:"M1342 338 L1342 435 L877 435 L877 551 L1381 551 L1381 714 L549 714 L259 338 L499 338 L661 553 L661 338 M-2 0 L243 0 L345 134 L661 134 L661 0 L1382 0 L1381 163 L877 163 L877 280 L1342 280 L1342 308 L661 308 L661 298 L468 298 L476 308 L236 308",\u00C7:"M485 -234 Q541 -234 577 -209 Q613 -184 613 -135 Q613 -98 593 -78 Q573 -58 546 -50 Q519 -43 500 -44 L521 -13 Q634 -10 718 18 Q815 50 872 111 Q928 172 939 259 L709 259 Q698 224 668 200 Q639 175 594 162 Q548 149 488 149 Q413 149 359 174 Q305 200 275 246 Q258 274 251 308 L24 308 Q33 225 78 160 Q135 76 239 31 Q325 -6 436 -12 L393 -74 L462 -115 Q467 -110 474 -106 Q482 -102 492 -102 Q509 -102 518 -111 Q527 -120 527 -133 Q527 -148 517 -157 Q507 -166 488 -166 Q476 -166 465 -162 Q454 -157 449 -145 L362 -145 Q365 -168 378 -189 Q391 -210 418 -222 Q444 -234 485 -234 M246 338 Q246 348 246 357 Q246 390 254 418 Q261 445 276 468 Q290 492 311 510 Q332 527 359 540 Q386 552 418 558 Q451 565 488 565 Q547 565 593 552 Q639 539 668 514 Q698 490 709 455 L939 455 Q928 542 871 602 Q814 663 717 696 Q620 728 488 728 Q416 728 354 716 Q291 705 240 682 Q188 660 147 628 Q106 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338",\u00C8:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M339 797 L506 797 L410 934 L220 934",\u00C9:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M331 797 L496 797 L617 934 L425 934",\u00CA:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934",\u00CB:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M205 792 L384 792 L384 935 L205 935 M452 792 L631 792 L631 935 L452 935",\u00CC:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M87 797 L254 797 L158 934 L-32 934",\u00CD:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M79 797 L244 797 L365 934 L172 934",\u00CE:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M-85 797 L98 797 L166 863 L233 797 L418 797 L267 934 L65 934",\u00CF:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M-47 792 L132 792 L132 935 L-47 935 M200 792 L379 792 L379 935 L200 935",\u00D0:"M1003 338 Q1004 348 1004 357 Q1004 444 974 510 Q943 577 890 622 Q837 668 766 691 Q695 714 614 714 L124 714 L124 411 L11 411 L11 338 L546 338 L546 411 L340 411 L340 551 L585 551 Q619 551 654 540 Q688 530 716 508 Q745 485 763 448 Q781 411 781 357 Q781 347 780 338 M124 0 L614 0 Q679 0 738 15 Q796 30 844 59 Q893 88 929 131 Q965 174 984 231 Q997 267 1001 308 L776 308 Q774 294 769 282 Q758 249 738 226 Q718 204 693 190 Q668 176 640 170 Q612 163 585 163 L340 163 L340 301 L546 301 L546 308 L11 308 L11 301 L124 301",\u00D1:"M253 338 L253 456 L352 338 L616 338 L300 714 L58 714 L58 338 M641 308 L377 308 L637 0 L878 0 L878 308 L684 308 L684 258 M684 338 L878 338 L878 714 L684 714 M58 0 L253 0 L253 308 L58 308 M241 796 L357 796 Q358 811 368 822 Q379 834 395 834 Q416 834 446 822 Q476 809 510 796 Q544 784 575 784 Q610 784 637 802 Q664 820 681 854 Q698 887 698 934 L582 934 Q582 921 572 910 Q563 898 543 898 Q522 898 492 910 Q463 923 430 935 Q397 947 365 947 Q330 947 302 929 Q274 911 258 878 Q242 844 241 796",\u00D2:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M409 797 L576 797 L481 934 L290 934",\u00D3:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M402 797 L567 797 L688 934 L495 934",\u00D4:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934",\u00D5:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M261 796 L377 796 Q378 811 388 822 Q398 834 415 834 Q436 834 466 822 Q496 809 530 796 Q563 784 595 784 Q630 784 657 802 Q684 820 701 854 Q718 887 718 934 L602 934 Q601 921 592 910 Q583 898 563 898 Q542 898 512 910 Q483 923 450 935 Q417 947 385 947 Q350 947 322 929 Q293 911 278 878 Q262 844 261 796",\u00D6:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M276 792 L455 792 L455 935 L276 935 M522 792 L701 792 L701 935 L522 935","\xD7":"M192 -7 L363 165 L534 -7 L645 104 L473 275 L507 308 L219 308 L253 275 L81 104 M537 338 L645 446 L534 557 L363 385 L192 557 L81 446 L189 338",\u00D8:"M955 338 Q955 348 955 357 Q955 471 898 554 Q885 572 871 588 L956 662 L849 779 L737 682 Q736 682 736 683 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q544 565 589 551 L347 338 L588 338 L712 448 Q730 408 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q433 149 388 163 L553 308 L313 308 L264 266 Q255 286 250 308 L24 308 Q34 225 78 160 Q91 142 105 126 L21 52 L128 -65 L239 32 Q240 31 241 31 Q346 -14 488 -14",\u00D9:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M381 797 L548 797 L453 934 L262 934",\u00DA:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M373 797 L538 797 L659 934 L467 934",\u00DB:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M209 797 L393 797 L460 863 L528 797 L712 797 L562 934 L360 934",\u00DC:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M247 792 L427 792 L427 935 L247 935 M494 792 L673 792 L673 935 L494 935",\u00DD:"M613 338 L890 714 L662 714 L461 428 L259 714 L10 714 L289 338 M343 0 L559 0 L559 264 L591 308 L311 308 L343 264 M364 797 L529 797 L650 934 L457 934",\u00DE:"M274 442 L532 442 Q567 442 590 420 Q612 397 612 358 Q612 348 610 338 L835 338 Q836 348 836 358 Q836 416 816 462 Q797 507 760 539 Q724 571 672 588 Q619 604 551 604 L274 604 L274 714 L58 714 L58 338 L274 338 M58 0 L274 0 L274 112 L551 112 Q619 112 672 128 Q724 145 760 177 Q797 209 817 255 Q827 280 832 308 L599 308 Q589 293 573 284 Q555 275 532 275 L274 275 L274 308 L58 308",\u00DF:"M243 338 L243 461 Q243 503 260 530 Q277 557 309 571 Q341 585 385 585 Q441 585 474 563 Q506 541 506 502 Q506 480 496 466 Q486 451 466 444 Q446 437 419 437 L347 437 L347 338 L688 338 Q673 351 654 361 Q626 376 589 383 Q612 391 630 401 Q667 422 685 454 Q703 486 703 531 Q703 566 686 600 Q669 635 632 664 Q595 693 534 710 Q473 728 385 728 Q278 728 200 694 Q121 661 78 601 Q36 541 36 460 L36 338 M716 308 L451 308 Q475 306 492 298 Q513 286 524 266 Q535 246 535 222 Q535 196 524 176 Q512 157 488 146 Q465 134 430 134 L322 134 L322 0 L447 0 Q546 0 612 26 Q679 53 712 100 Q746 146 746 206 Q746 256 724 296 Q720 302 716 308 M36 0 L243 0 L243 308 L36 308",\u00E0:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M294 597 L461 597 L366 734 L175 734 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E1:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M287 597 L452 597 L573 734 L380 734 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E2:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E3:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M146 596 L262 596 Q263 611 274 622 Q284 634 300 634 Q321 634 351 622 Q381 609 415 596 Q449 584 480 584 Q515 584 542 602 Q570 620 586 654 Q603 687 603 734 L487 734 Q487 721 478 710 Q468 698 448 698 Q427 698 398 710 Q368 723 335 735 Q302 747 270 747 Q235 747 207 729 Q179 711 163 678 Q147 644 146 596 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E4:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M160 571 L340 571 L340 714 L160 714 M407 571 L585 571 L585 714 L407 714 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E5:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M374 554 Q415 554 448 570 Q480 587 499 617 Q518 647 518 686 Q518 725 499 754 Q480 783 448 800 Q415 816 374 816 Q332 816 300 800 Q267 783 248 754 Q229 725 229 686 Q229 647 248 617 Q267 587 300 570 Q332 554 374 554 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119 M374 629 Q347 629 330 644 Q312 660 312 686 Q312 711 330 726 Q347 742 374 742 Q400 742 418 726 Q435 711 435 686 Q435 660 418 644 Q400 629 374 629",\u00E6:"M238 -14 Q281 -14 327 -8 Q373 -2 418 14 Q464 31 504 63 Q528 82 549 107 Q569 82 593 60 Q630 26 688 6 Q745 -14 834 -14 Q943 -14 1013 10 Q1083 33 1120 71 Q1156 109 1167 154 L953 154 Q935 136 909 128 Q883 119 835 119 Q803 119 778 126 Q753 134 736 147 Q718 160 706 177 Q695 194 689 215 L1173 215 Q1173 266 1164 308 L292 308 L249 304 Q204 300 164 290 Q123 279 91 260 Q59 242 42 213 Q24 184 24 141 Q24 71 80 28 Q135 -14 238 -14 M1157 338 Q1154 347 1151 355 Q1129 413 1086 452 Q1042 491 978 510 Q915 528 833 528 Q771 528 722 518 Q673 507 636 485 Q614 472 595 455 Q580 471 561 484 Q529 505 482 516 Q435 528 369 528 Q280 528 212 510 Q144 493 102 456 Q59 419 48 361 L253 361 Q260 383 290 392 Q321 401 363 401 Q386 401 406 398 Q425 394 439 389 Q453 384 461 376 Q469 367 469 355 L469 354 Q469 345 464 338 L708 338 Q714 347 722 355 Q739 373 766 384 Q793 395 831 395 Q858 395 880 390 Q901 385 918 375 Q936 365 948 349 Q953 344 956 338 M313 119 Q276 119 256 131 Q236 143 236 164 Q236 181 248 191 Q259 201 286 204 L396 218 Q415 220 434 224 Q453 227 469 233 L469 223 Q469 203 458 184 Q448 166 428 151 Q409 136 380 128 Q350 119 313 119",\u00E7:"M379 -234 Q434 -234 470 -209 Q507 -184 507 -135 Q507 -98 486 -78 Q466 -58 439 -50 Q412 -43 393 -44 L415 -13 Q496 -10 556 11 Q629 36 670 80 Q712 125 720 186 L506 186 Q489 163 458 146 Q426 129 380 129 Q331 129 300 146 Q268 163 252 192 Q237 221 237 257 Q237 279 242 298 Q244 303 246 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q108 55 188 20 Q248 -6 330 -12 L287 -74 L355 -115 Q360 -110 368 -106 Q375 -102 386 -102 Q403 -102 412 -111 Q421 -120 421 -133 Q421 -148 411 -157 Q401 -166 382 -166 Q369 -166 358 -162 Q347 -157 342 -145 L256 -145 Q259 -168 272 -189 Q285 -210 311 -222 Q337 -234 379 -234 M499 338 L718 338 Q706 397 669 438 Q628 482 556 505 Q484 528 381 528 Q312 528 256 515 Q200 502 157 478 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L262 338 Q272 351 287 361 Q304 372 327 378 Q350 385 380 385 Q411 385 436 378 Q461 372 479 359 Q491 350 499 338",\u00E8:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M294 597 L461 597 L366 734 L175 734",\u00E9:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M286 597 L452 597 L572 734 L380 734",\u00EA:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734",\u00EB:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M160 571 L340 571 L340 714 L160 714 M407 571 L585 571 L585 714 L407 714",\u00EC:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M69 597 L236 597 L140 734 L-50 734",\u00ED:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M61 597 L226 597 L347 734 L155 734",\u00EE:"M44 0 L251 0 L251 308 L44 308 M-103 597 L80 597 L148 663 L216 597 L400 597 L249 734 L47 734 M251 338 L251 514 L44 514 L44 338",\u00EF:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M-66 571 L115 571 L115 714 L-66 714 M181 571 L360 571 L360 714 L181 714",\u00F0:"M730 338 Q726 375 717 410 Q702 468 672 521 Q641 574 595 622 L646 636 L624 714 L523 686 Q504 700 484 714 L240 714 Q303 673 352 638 L261 613 L281 535 L430 576 Q440 567 449 558 Q486 523 508 489 Q519 473 527 458 Q512 472 496 482 Q462 504 423 513 Q384 522 342 522 Q284 522 235 510 Q186 497 148 474 Q109 450 82 417 Q54 384 40 343 Q39 341 38 338 L268 338 Q276 347 287 355 Q304 366 327 373 Q350 380 379 380 Q427 380 459 362 Q477 352 489 338 M379 -15 Q448 -15 504 -2 Q560 11 602 36 Q645 62 674 99 Q703 136 718 184 Q732 232 732 290 Q732 299 732 308 L509 308 Q520 283 520 254 Q520 233 515 214 Q510 196 498 180 Q487 164 470 153 Q454 142 431 135 Q408 128 379 128 Q331 128 300 146 Q268 163 252 192 Q237 221 237 254 Q237 275 242 293 Q245 301 248 308 L31 308 Q25 282 25 254 Q25 177 66 116 Q107 55 186 20 Q266 -15 379 -15",\u00F1:"M288 338 Q300 350 315 358 Q346 375 390 375 Q431 375 458 359 Q472 351 482 338 L716 338 Q712 363 704 386 Q689 431 660 463 Q630 495 586 512 Q542 528 483 528 Q422 528 373 512 Q324 497 289 470 Q268 453 252 434 L252 514 L45 514 L45 338 M719 308 L500 308 Q511 280 511 240 L511 0 L720 0 L720 283 Q720 296 719 308 M45 0 L252 0 L252 238 Q252 278 267 308 L45 308 M162 596 L279 596 Q280 611 290 622 Q300 634 316 634 Q337 634 367 622 Q397 609 431 596 Q465 584 496 584 Q531 584 558 602 Q586 620 602 654 Q619 687 619 734 L503 734 Q503 721 494 710 Q485 698 464 698 Q443 698 414 710 Q384 723 351 735 Q318 747 286 747 Q251 747 223 729 Q195 711 179 678 Q163 644 162 596",\u00F2:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M301 597 L468 597 L372 734 L182 734",\u00F3:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M293 597 L458 597 L579 734 L387 734",\u00F4:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734",\u00F5:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M152 596 L269 596 Q270 611 280 622 Q290 634 306 634 Q328 634 358 622 Q387 609 421 596 Q455 584 486 584 Q521 584 548 602 Q576 620 593 654 Q610 687 610 734 L493 734 Q493 721 484 710 Q475 698 455 698 Q433 698 404 710 Q374 723 342 735 Q309 747 276 747 Q242 747 214 729 Q185 711 169 678 Q153 644 152 596",\u00F6:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M167 571 L347 571 L347 714 L167 714 M413 571 L592 571 L592 714 L413 714","\xF7":"M56 233 L665 233 L665 308 L56 308 M665 338 L665 389 L56 389 L56 338 M273 2 L448 2 L448 175 L273 175 M273 447 L448 447 L448 618 L273 618",\u00F8:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L350 308 L243 215 Q237 235 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 67 115 Q79 98 93 83 L21 20 L103 -64 L195 17 Q272 -14 380 -14 M722 338 Q712 370 694 398 Q682 416 667 431 L738 493 L656 578 L565 497 Q488 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q408 385 430 379 L384 338 M380 129 Q352 129 329 135 L517 299 Q523 279 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129",\u00F9:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338 M290 597 L457 597 L362 734 L171 734",\u00FA:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338 M283 597 L448 597 L569 734 L376 734",\u00FB:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M119 597 L302 597 L370 663 L437 597 L621 597 L471 734 L269 734 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338",\u00FC:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338 M156 571 L336 571 L336 714 L156 714 M403 571 L581 571 L581 714 L403 714",\u00FD:"M96 -190 L228 -190 Q319 -190 376 -153 Q434 -116 478 -37 L670 308 L471 308 L415 198 L355 308 L129 308 L303 12 L286 -16 Q271 -39 254 -48 Q236 -58 210 -58 L96 -58 M339 338 L243 514 L8 514 L111 338 M687 338 L785 514 L575 514 L486 338 M315 597 L480 597 L601 734 L409 734",\u00FE:"M44 -190 L251 -190 L251 65 Q265 51 284 37 Q317 14 365 0 Q413 -14 477 -14 Q519 -14 560 -4 Q600 7 635 28 Q670 49 696 81 Q722 113 737 157 Q752 201 752 256 Q752 284 748 308 L530 308 Q540 284 540 257 Q540 237 534 218 Q529 199 517 183 Q505 167 488 155 Q470 143 446 136 Q423 129 395 129 Q347 129 314 147 Q282 165 266 194 Q249 224 249 257 Q249 278 255 296 Q257 302 259 308 L44 308 M742 338 Q733 378 713 409 Q674 469 611 498 Q548 528 477 528 Q413 528 365 514 Q317 500 284 477 Q265 463 251 449 L251 714 L44 714 L44 338 L278 338 Q288 350 301 359 Q319 371 342 378 Q366 385 395 385 Q443 385 475 367 Q496 355 511 338",\u00FF:"M96 -190 L228 -190 Q319 -190 376 -153 Q434 -116 478 -37 L670 308 L471 308 L415 198 L355 308 L129 308 L303 12 L286 -16 Q271 -39 254 -48 Q236 -58 210 -58 L96 -58 M339 338 L243 514 L8 514 L111 338 M687 338 L785 514 L575 514 L486 338 M189 571 L369 571 L369 714 L189 714 M436 571 L614 571 L614 714 L436 714",\u0131:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338",\u0152:"M1413 338 L1413 435 L947 435 L947 551 L1450 551 L1450 714 L731 714 L731 664 Q709 679 685 690 Q644 709 592 718 Q541 728 471 728 Q405 728 346 716 Q286 705 236 683 Q187 661 147 629 Q107 597 79 556 Q51 514 36 464 Q21 415 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 515 700 469 Q731 423 731 358 Q731 348 730 338 M471 -14 Q575 -14 642 8 Q691 23 731 51 L731 0 L1450 0 L1450 163 L947 163 L947 280 L1413 280 L1413 308 L726 308 Q725 302 723 296 Q716 268 700 245 Q685 222 664 204 Q643 187 616 174 Q589 162 557 156 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 237 31 Q338 -14 471 -14",\u0153:"M380 -14 Q472 -14 540 12 Q589 30 624 62 Q663 30 712 11 Q780 -14 872 -14 Q982 -14 1052 10 Q1121 33 1158 72 Q1195 110 1206 155 L991 155 Q974 136 947 128 Q920 119 873 119 Q842 119 818 126 Q793 133 775 146 Q757 158 746 176 Q734 193 728 215 L1211 215 Q1212 266 1203 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q512 199 501 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 300 147 Q268 165 252 194 Q237 224 237 257 Q237 278 242 296 Q244 302 247 308 L30 308 Q25 284 25 257 Q25 176 66 115 Q108 54 188 20 Q267 -14 380 -14 M1196 338 Q1193 347 1190 355 Q1168 413 1125 452 Q1082 491 1018 510 Q954 528 872 528 Q782 528 716 503 Q667 485 630 451 Q610 471 585 484 Q545 507 493 518 Q441 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L265 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q429 385 461 367 Q482 355 496 338 L746 338 Q752 347 759 355 Q776 373 802 384 Q829 395 870 395 Q896 395 918 390 Q939 386 956 376 Q974 365 986 349 Q990 344 994 338",\u02BC:"M91 418 L161 745 L353 745 L228 418","\u02C6":"M103 597 L253 734 L455 734 L605 597 L421 597 L354 663 L286 597","\u02DA":"M248 554 Q207 554 174 570 Q141 587 122 617 Q103 647 103 686 Q103 725 122 754 Q141 783 174 800 Q207 816 248 816 Q290 816 322 800 Q354 783 373 754 Q392 725 392 686 Q392 647 373 617 Q354 587 322 570 Q289 554 248 554 M248 629 Q274 629 292 644 Q309 660 309 686 Q309 711 292 726 Q274 742 248 742 Q222 742 204 726 Q186 711 186 686 Q186 660 204 644 Q222 629 248 629","\u02DC":"M101 596 Q102 644 118 678 Q134 711 162 729 Q190 747 225 747 Q257 747 290 735 Q323 723 352 710 Q382 698 403 698 Q424 698 433 710 Q442 721 442 734 L558 734 Q558 687 542 654 Q525 620 498 602 Q470 584 435 584 Q404 584 370 596 Q336 609 306 622 Q276 634 255 634 Q239 634 229 622 Q219 611 217 596","\u0300":"M220 597 L101 734 L292 734 L387 597","\u0301":"M101 597 L194 734 L387 734 L266 597","\u0302":"M102 597 L252 734 L454 734 L604 597 L420 597 L353 663 L285 597","\u0303":"M100 596 Q101 644 117 678 Q133 711 161 729 Q189 747 224 747 Q256 747 289 735 Q322 723 352 710 Q381 698 402 698 Q423 698 432 710 Q441 721 441 734 L557 734 Q557 687 540 654 Q524 620 496 602 Q469 584 434 584 Q403 584 369 596 Q335 609 305 622 Q275 634 254 634 Q238 634 228 622 Q218 611 216 596","\u0304":"M100 590 L100 713 L562 713 L562 590","\u0308":"M100 571 L100 714 L280 714 L280 571 M347 571 L347 714 L525 714 L525 571","\u0309":"M135 597 L135 673 L217 673 Q228 673 234 678 Q241 682 241 690 Q241 709 217 709 L100 709 L100 799 L229 799 Q288 799 321 773 Q354 747 354 700 Q354 652 321 624 Q288 597 229 597","\u0323":"M102 -204 L102 -57 L309 -57 L309 -204",\u1EA0:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M381 -204 L587 -204 L587 -57 L381 -57",\u1EA1:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M265 -204 L472 -204 L472 -57 L265 -57 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EA4:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M670 914 L835 914 L956 1051 L763 1051",\u1EA5:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M563 714 L729 714 L849 851 L657 851 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EA6:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M710 914 L877 914 L782 1051 L591 1051",\u1EA7:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M604 714 L771 714 L675 851 L485 851 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EA8:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M701 894 L795 894 Q854 894 888 922 Q921 949 921 998 Q921 1044 888 1070 Q854 1097 795 1097 L666 1097 L666 1006 L783 1006 Q807 1006 807 988 Q807 980 800 975 Q794 970 783 970 L701 970",\u1EA9:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M594 694 L688 694 Q748 694 781 722 Q814 749 814 798 Q814 844 781 870 Q748 897 688 897 L560 897 L560 806 L676 806 Q700 806 700 788 Q700 780 694 775 Q688 770 676 770 L594 770 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EAA:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M570 974 Q628 974 660 1012 Q693 1051 695 1120 L584 1120 Q583 1102 574 1092 Q565 1083 549 1083 Q528 1083 503 1095 Q478 1107 450 1118 Q421 1130 386 1130 Q329 1130 296 1090 Q264 1049 262 982 L372 982 Q374 999 385 1008 Q396 1016 412 1016 Q434 1016 457 1006 Q480 995 508 984 Q536 974 570 974 M229 797 L413 797 L480 859 L548 797 L732 797 L585 927 L377 927",\u1EAB:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M463 774 Q522 774 554 812 Q586 851 588 920 L478 920 Q477 902 468 892 Q458 883 443 883 Q422 883 397 895 Q372 907 343 918 Q314 930 279 930 Q223 930 190 890 Q157 849 155 782 L266 782 Q268 799 279 808 Q290 816 306 816 Q328 816 351 806 Q374 795 402 784 Q429 774 463 774 M123 597 L306 597 L374 659 L441 597 L625 597 L478 727 L270 727 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EAC:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M381 -204 L587 -204 L587 -57 L381 -57",\u1EAD:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M265 -204 L472 -204 L472 -57 L265 -57 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EB8:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M314 -204 L521 -204 L521 -57 L314 -57",\u1EB9:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M264 -204 L471 -204 L471 -57 L264 -57",\u1EBE:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M608 914 L773 914 L894 1051 L701 1051",\u1EBF:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M563 714 L728 714 L849 851 L656 851",\u1EC0:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M648 914 L815 914 L720 1051 L529 1051",\u1EC1:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M603 714 L770 714 L675 851 L484 851",\u1EC2:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M639 894 L733 894 Q792 894 825 922 Q858 949 858 998 Q858 1044 825 1070 Q792 1097 733 1097 L604 1097 L604 1006 L721 1006 Q744 1006 744 988 Q744 980 738 975 Q732 970 721 970 L639 970",\u1EC3:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M594 694 L688 694 Q747 694 780 722 Q814 749 814 798 Q814 844 780 870 Q747 897 688 897 L559 897 L559 806 L676 806 Q700 806 700 788 Q700 780 694 775 Q687 770 676 770 L594 770",\u1EC4:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M507 974 Q566 974 598 1012 Q631 1051 633 1120 L522 1120 Q521 1102 512 1092 Q502 1083 487 1083 Q466 1083 441 1095 Q416 1107 387 1118 Q358 1130 323 1130 Q267 1130 234 1090 Q201 1049 199 982 L310 982 Q312 999 323 1008 Q334 1016 350 1016 Q372 1016 395 1006 Q418 995 446 984 Q473 974 507 974 M167 797 L350 797 L418 859 L485 797 L670 797 L522 927 L315 927",\u1EC5:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M463 774 Q521 774 554 812 Q586 851 588 920 L477 920 Q476 902 467 892 Q458 883 442 883 Q421 883 396 895 Q371 907 342 918 Q314 930 279 930 Q222 930 190 890 Q157 849 155 782 L265 782 Q267 799 278 808 Q289 816 305 816 Q327 816 350 806 Q373 795 401 784 Q429 774 463 774 M122 597 L306 597 L373 659 L441 597 L625 597 L478 727 L270 727",\u1EC6:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M314 -204 L521 -204 L521 -57 L314 -57",\u1EC7:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M264 -204 L471 -204 L471 -57 L264 -57",\u1ECC:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M385 -204 L592 -204 L592 -57 L385 -57",\u1ECD:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M277 -204 L483 -204 L483 -57 L277 -57",\u1ED0:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M678 914 L843 914 L964 1051 L772 1051",\u1ED1:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M570 714 L735 714 L856 851 L663 851",\u1ED2:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M719 914 L886 914 L790 1051 L600 1051",\u1ED3:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M610 714 L777 714 L682 851 L491 851",\u1ED4:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M709 894 L803 894 Q862 894 896 922 Q929 949 929 998 Q929 1044 896 1070 Q862 1097 803 1097 L674 1097 L674 1006 L791 1006 Q815 1006 815 988 Q815 980 809 975 Q803 970 791 970 L709 970",\u1ED5:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M601 694 L695 694 Q754 694 787 722 Q820 749 820 798 Q820 844 787 870 Q754 897 695 897 L566 897 L566 806 L683 806 Q707 806 707 788 Q707 780 700 775 Q694 770 683 770 L601 770",\u1ED6:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M578 974 Q636 974 668 1012 Q701 1051 703 1120 L592 1120 Q591 1102 582 1092 Q573 1083 558 1083 Q537 1083 512 1095 Q487 1107 458 1118 Q429 1130 394 1130 Q337 1130 304 1090 Q272 1049 270 982 L380 982 Q383 999 394 1008 Q405 1016 421 1016 Q443 1016 466 1006 Q489 995 516 984 Q544 974 578 974 M238 797 L421 797 L488 859 L556 797 L740 797 L593 927 L385 927",\u1ED7:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M469 774 Q528 774 560 812 Q593 851 595 920 L484 920 Q483 902 474 892 Q464 883 449 883 Q428 883 403 895 Q378 907 349 918 Q320 930 285 930 Q229 930 196 890 Q163 849 161 782 L272 782 Q274 799 285 808 Q296 816 312 816 Q334 816 357 806 Q380 795 408 784 Q435 774 469 774 M129 597 L312 597 L380 659 L448 597 L632 597 L484 727 L277 727",\u1ED8:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M385 -204 L592 -204 L592 -57 L385 -57",\u1ED9:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M277 -204 L483 -204 L483 -57 L277 -57","\u2002":"","\u2009":"","\u200B":"","\u2013":"M71 231 L71 389 L737 389 L737 231","\u2014":"M71 231 L71 389 L1069 389 L1069 231","\u2018":"M59 418 L186 745 L322 745 L252 418","\u2019":"M59 418 L129 745 L321 745 L196 418","\u201A":"M59 -137 L129 189 L320 189 L195 -137","\u201C":"M59 418 L186 745 L322 745 L252 418 M339 418 L465 745 L601 745 L531 418","\u201D":"M59 418 L129 745 L321 745 L196 418 M338 418 L408 745 L601 745 L474 418","\u201E":"M336 -137 L407 189 L598 189 L472 -137 M59 -137 L129 189 L320 189 L195 -137","\u2022":"M399 338 Q398 379 378 413 Q358 447 324 468 Q289 488 248 488 Q207 488 172 468 Q137 447 116 413 Q96 379 96 338 M248 185 Q289 185 324 206 Q358 226 378 261 Q391 283 396 308 L98 308 Q103 283 116 261 Q137 226 172 206 Q207 185 248 185","\u2026":"M345 0 L345 210 L555 210 L555 0 M635 0 L635 210 L846 210 L846 0 M55 0 L55 210 L265 210 L265 0","\u2032":"M58 408 L129 714 L303 714 L184 408","\u2033":"M58 408 L129 714 L303 714 L184 408 M312 408 L383 714 L557 714 L437 408","\u2039":"M232 48 L443 48 L255 263 L295 308 L83 308 L43 263 M322 338 L443 477 L232 477 L109 338","\u203A":"M43 48 L254 48 L443 263 L403 308 L191 308 L230 263 M377 338 L254 477 L43 477 L164 338","\u2044":"M153 338 L407 714 L269 714 L15 338 M-214 0 L-77 0 L132 308 L-6 308","\u20AC":"M351 338 Q351 348 351 357 Q351 369 352 381 L682 381 L682 490 L396 490 Q405 500 416 510 Q437 528 464 540 Q491 553 524 559 Q556 565 592 565 Q655 565 700 552 Q746 539 774 517 Q803 495 814 466 L1044 466 Q1036 527 1002 575 Q968 623 910 658 Q852 692 772 710 Q692 728 592 728 Q521 728 458 716 Q395 705 344 682 Q292 660 252 628 Q212 596 184 554 Q163 524 150 490 L36 490 L36 381 L128 381 Q127 369 127 357 Q127 348 127 338 M592 -14 Q726 -14 823 17 Q920 48 976 106 Q1033 165 1044 248 L814 248 Q803 219 775 197 Q747 175 701 162 Q655 149 592 149 Q519 149 465 174 Q424 193 396 224 L682 224 L682 308 L36 308 L36 224 L150 224 Q163 190 183 160 Q240 76 344 31 Q449 -14 592 -14","\u2122":"M564 338 L686 338 L686 563 L780 338 L894 338 L986 553 L986 338 L1116 338 L1116 714 L949 714 L842 452 L740 714 L564 714 M344 338 L344 602 L519 602 L519 714 L31 714 L31 602 L205 602 L205 338 M205 308 L344 308 L344 308 L205 308 M1116 308 L986 308 L986 308 L1116 308 M564 308 L686 308 L686 308 L564 308 M881 308 L793 308 L793 308 L881 308","\u2191":"M514 338 L514 387 L563 338 L772 338 L787 353 L419 721 L51 353 L66 338 L275 338 L323 387 L323 338 M323 0 L514 0 L514 308 L323 308 M245 308 L95 308 L169 233 M742 308 L593 308 L669 233","\u2193":"M419 -7 L734 308 L103 308 M514 338 L514 714 L323 714 L323 338 M764 338 L787 361 L669 481 L525 338 M311 338 L169 481 L51 361 L73 338","\u2212":"M56 233 L665 233 L665 308 L56 308 M665 338 L665 389 L56 389 L56 338"};var sn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),yi=(i,t,e)=>i+(t-i)*e,cs=(i,t,e)=>{let n=sn((e-i)/(t-i));return n*n*(3-2*n)},jd=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var zm=i=>{let t=new Nt(i);return new F(t.r,t.g,t.b)},Sh=14.2,Ll=7.3,tf=6.1,km=(Sh*Sh+Ll*Ll)/(2*Ll);var bh=`float h1( vec2 p ){ p = fract( p * vec2( .1031, .1030 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 ); }
float vn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3. - 2. * f ); return mix( mix( h1( i ), h1( i + vec2( 1., 0. ) ), f.x ), mix( h1( i + vec2( 0., 1. ) ), h1( i + 1. ), f.x ), f.y ); }`,wh="vec3 tone( vec3 c ){ c = max( c, 0. ); c = c / ( 1. + c * .34 ) * 1.18; float l = dot( c, vec3( .25, .6, .15 ) ); c = max( mix( vec3( l ), c, 1.10 ), 0. ); return pow( min( c, 1. ), vec3( 1. / 2.2 ) ); }";var F8=`uniform vec3 uKey, uKeyB, uRed, uSeat, uAmb; uniform float uMir, uScan, uLit, uHouse, uT, uName; uniform vec4 uScr; varying vec3 vN, vW, vC, vM, vL; ${bh} ${wh}
void main(){ vec3 N = normalize( vN ), P = vW, V = normalize( cameraPosition - P ); if ( uMir > .5 ){ P.y = -P.y; if ( P.y < -.004 ) discard; N.y = -N.y; V.y = -V.y; } if ( dot( N, V ) < 0. && uMir < .5 ) N = -N;
  vec3 col = vec3( 0. ); float nv = clamp( dot( N, V ), 0., 1. ), fr = pow( 1. - nv, 4. );
  // the screen is a lamp: two halves, each with the colour it is showing
  for ( int i = 0; i < 2; i++ ){ vec3 q = vec3( clamp( P.x, -uScr.x, uScr.x ), uScr.y + uScr.z * ( i == 0 ? .5 : -.5 ), uScr.w ), L = q - P; float d = length( L ); L /= d; float f = max( L.z * -1., 0. ); vec3 k = ( i == 0 ? uKey : uKeyB ); float at = f * 46. / ( 14. + d * d * .55 ); vec3 H = normalize( L + V );
    col += k * at * ( vC * ( max( dot( N, L ), 0. ) * .62 + .05 ) + vM.x * ( pow( max( dot( N, H ), 0. ), mix( 12., 90., vM.x ) ) * 1.4 + fr * .35 * smoothstep( -.3, .5, dot( N, L ) ) ) ); }
  // soft light of the room
  col += vC * uAmb * ( .55 + .45 * N.y );
  // the name: dark until the red line has passed
  if ( vM.z > .5 && vM.z < 1.5 ){ float sd = uScan - P.x, on = smoothstep( -.02, .5, sd ) * uLit; vec3 k1 = normalize( vec3( -.45, .55, .70 ) ), k2 = normalize( vec3( .75, .15, .62 ) );
    vec3 base = vC; float front = smoothstep( .6, .95, N.z );
    float hy = clamp( ( P.y - .2 ) / 4.6, 0., 1. ), pool = exp( -pow( ( P.x - uLx ) / 6.5, 2. ) ); vec3 full = base * ( vec3( 1.52, 1.40, 1.26 ) * max( dot( N, k1 ), 0. ) * ( .55 + .70 * pool ) * ( .60 + .55 * hy ) + vec3( .20, .16, .16 ) * max( dot( N, k2 ), 0. ) + vec3( .10, .05, .05 ) );
    full += vec3( 1., .93, .86 ) * pow( max( dot( reflect( -V, N ), k1 ), 0. ), 26. ) * .55 + uRed * fr * .5;
    vec3 sd2 = vec3( .30, .008, .02 ) * ( .25 + .9 * max( dot( N, k1 ), 0. ) + .5 * max( dot( N, k2 ), 0. ) ) + uRed * .55 * pow( max( dot( reflect( -V, N ), normalize( vec3( .6, .1, .6 ) ) ), 0. ), 7. ) + vec3( 1., .8, .7 ) * .5 * pow( max( dot( reflect( -V, N ), k1 ), 0. ), 18. ); full = mix( sd2, full, front );
    col = mix( col * .5 + uRed * ( .02 + fr * .35 ) * uName, full * uLit + col * mix( 1., .35, front ), on ); float e = exp( -abs( sd ) * 9. ); col += uRed * ( e * 5. + exp( -abs( sd ) * 1.6 ) * .7 ) * uName * step( -3., sd ); }
  // lamps that shine by themselves
  if ( vM.z > 1.5 && vM.z < 2.5 ) col = vC * uHouse * ( .85 + .15 * sin( uT * 1.3 + P.z ) );
  // the one lit seat
  { vec3 q = P - uSeat; float d = length( q.xz ), cone = ( 1. - smoothstep( .75, 1.5, d - max( q.y, 0. ) * -.05 ) ) * step( -.6, q.y ); vec3 L = normalize( vec3( 0., 9., 1.6 ) - q ); col += cone * uLit * uAmb.g * 0. + cone * uSeatOn( ) * vec3( 1.5, 1.32, 1.08 ) * ( vC * 2.6 * max( dot( N, L ), 0. ) + vM.x * pow( max( dot( N, normalize( L + V ) ), 0. ), 30. ) * .8 ); }
  float fog = 1. - exp( -pow( max( length( cameraPosition - vW ) - 16., 0. ) * .022, 1.6 ) ); col = mix( col, ( uKey + uKeyB ) * .05 + vec3( .012, .001, .003 ), fog * .55 );
  col = tone( col ); col += ( h1( gl_FragCoord.xy + fract( uT ) * 91. ) - .5 ) * .016; float al = 1.; if ( uMir > .5 ) al = .85 * exp( -P.y * .16 ); gl_FragColor = vec4( col, al ); }`.replace("uSeatOn( )","uSeatK").replace("uniform vec3 uKey","uniform float uSeatK, uLx; uniform vec3 uKey"),Hm=(i,t,e=.2,n=0)=>{i=i.index?i.toNonIndexed():i;let s=i.attributes.position.count,r=zm(t),a=new Float32Array(s*3),o=new Float32Array(s*3);for(let l=0;l<s;l++)a.set([r.x,r.y,r.z],l*3),o.set([e,0,n],l*3);i.setAttribute("aC",new Ne(a,3)),i.setAttribute("aM",new Ne(o,3));for(let l of Object.keys(i.attributes))["position","normal","aC","aM"].includes(l)||i.deleteAttribute(l);return i};var Gm=i=>{let t=new Ws,e=i.split(" "),n=0;for(;n<e.length;){let s=e[n][0],r=[+e[n].slice(1)];for(n++;n<e.length&&!/[MLQC]/.test(e[n][0]);)r.push(+e[n++]);s==="M"?t.moveTo(...r):s==="L"?t.lineTo(...r):s==="Q"?t.quadraticCurveTo(...r):t.bezierCurveTo(...r)}return t.toShapes(!1)},Vm=i=>{let e=document.createElement("canvas"),n=e.getContext("2d",{willReadFrequently:!0}),s="800 220px Zal, system-ui, sans-serif";n.font=s;let r=Math.ceil(n.measureText(i).width)+40,a=Math.ceil(220*1.8);e.width=r,e.height=a,n.font=s,n.fillStyle="#fff",n.textBaseline="alphabetic",n.fillText(i,20,220*1.25);let o=n.getImageData(0,0,r,a).data,l=3,c=Math.floor(r/l),h=Math.floor(a/l),d=(L,M)=>L<0||M<0||L>=c||M>=h?0:o[(M*l*r+L*l)*4+3]/255,u=new Map,f=L=>`${L[0].toFixed(3)},${L[1].toFixed(3)}`,p=(L,M,E,S)=>{let x=(.5-E)/(S-E||1e-6);return[L[0]+(M[0]-L[0])*x,L[1]+(M[1]-L[1])*x]};for(let L=-1;L<h;L++)for(let M=-1;M<c;M++){let E=[[M,L],[M+1,L],[M+1,L+1],[M,L+1]],S=E.map(Q=>d(...Q)),x=S.reduce((Q,R,U)=>Q|(R>.5?1<<U:0),0);if(!x||x===15)continue;let y=Q=>p(E[Q],E[(Q+1)%4],S[Q],S[(Q+1)%4]),A={1:[[3,0]],2:[[0,1]],3:[[3,1]],4:[[1,2]],5:[[3,0],[1,2]],6:[[0,2]],7:[[3,2]],8:[[2,3]],9:[[2,0]],10:[[0,1],[2,3]],11:[[2,1]],12:[[1,3]],13:[[1,0]],14:[[0,3]]}[x];for(let[Q,R]of A){let U=y(Q),P=y(R);u.set(f(U),P)}}let _=new Ws,m=1e3/220*l,g=220*1.25/l;for(;u.size;){let[L]=u.keys(),M=L,E=[];for(;u.has(M);){let S=u.get(M);u.delete(M),E.push(S),M=f(S)}E.length<8||(E=E.filter((S,x)=>x%2===0),E.forEach((S,x)=>{let y=(S[0]-20/l)*m,A=(g-S[1])*m;x?_.lineTo(y,A):_.moveTo(y,A)}),_.currentPath.closePath?.())}let v=[];try{v=_.toShapes(!0),v.length||(v=_.toShapes(!1))}catch{}return{shapes:v,w:(r-40)*1e3/220}},yl=i=>[...i].every(t=>t===" "||Lh[t]),Wm=(i,t)=>{let e=i.split(" "),n=[i],s=0,r=o=>Math.max(...o.map(l=>[...l].length+.5)),a=(o,l)=>{if(o===e.length){if(l.length>t)return;let c=Math.min(1/r(l),.34/l.length);c>s+1e-6&&(s=c,n=l);return}a(o+1,l.length?[...l.slice(0,-1),`${l[l.length-1]} ${e[o]}`]:[e[o]]),l.length&&a(o+1,[...l,e[o]])};return e.length<9&&a(0,[]),n};function Sl(i,t,e,n=t>9?2:3){let s=document.createElement("canvas").getContext("2d");s.font="800 200px Saija, Zal, sans-serif";let r=g=>s.measureText(g).width*5,a=Wm(i,n),o=a.map(g=>{if(!yl(g)){let M=Vm(g);return{parts:[{sh:M.shapes,x:0}],w:M.w}}let v=[],L=0;return[...g].forEach((M,E,S)=>{L=r(S.slice(0,E+1).join(""))-r(M)-E*26,M!==" "&&v.push({sh:Gm(Lh[M]),x:L})}),{parts:v,w:r(g)-([...g].length-1)*26}}),l=g=>/[gjpqy,;ĝşçÇŞ]/.test(g)||!yl(g)?.2:0,c=.98,h=Math.max(...o.map(g=>g.w)),d=(a.length-1)*c*1e3+730+l(a[a.length-1])*1e3,u=Math.min(t/h,e/d),f=[],p=Math.min(1.35,300*u),_=[];if(o.forEach((g,v)=>{_.push([g.w*u,((a.length-1-v)*c*1e3+l(a[a.length-1])*1e3+323)*u]);let L=(a.length-1-v)*c*1e3+l(a[a.length-1])*1e3;g.parts.forEach(M=>{if(!M.sh.length)return;let E=new ei(M.sh,{depth:p/u,bevelEnabled:!0,bevelThickness:10,bevelSize:7,bevelOffset:-5,bevelSegments:2,curveSegments:7});E.translate(M.x-g.w/2,L,0),f.push(E.index?E.toNonIndexed():E)})}),!f.length)return null;let m=Hm(nn(f.map(g=>{for(let v of Object.keys(g.attributes))v!=="position"&&v!=="normal"&&g.deleteAttribute(v);return g})),"#FFF1E0",.5,1);return m.scale(u,u,u),m.translate(0,0,-p/2),yl(a[a.length-1])||(m.computeBoundingBox(),m.translate(0,-m.boundingBox.min.y,0),m.boundingBox=null),{g:m,w:h*u,h:d*u,base:l(a[a.length-1])*1e3*u,dep:p,cuts:_,s:u,plain:yl(i)}}var O8=`uniform float uOpen, uT, uUp, uGust; varying vec3 vW, vN; varying vec2 vP; varying float vF;
const float A = ${Sh.toFixed(2)}, B = ${Ll.toFixed(2)}, R = ${km.toFixed(4)};
float lid( float x ){ return sqrt( max( R * R - x * x, 0. ) ) - ( R - B ); }
vec3 cloth( vec2 q ){ float x = q.x, t = q.y, top = max( lid( x ), 0. ) + 1.2, o = uOpen, slit = max( lid( x * 1.01 ) , 0. ) * ( .98 * o ) + .015, y = mix( top, slit, t );
  float sq = 1. - ( top - slit ) / top; // how gathered it is
  float w1 = x * 3.3 + sin( x * .9 ) * 1.2 + sin( x * .37 + 2. ) * 1.7 + t * .3, c1 = cos( w1 ), f = ( 1. - 2. * pow( abs( sin( w1 * .5 ) ), .92 ) ) * .52 + sin( x * 7.9 + 1.7 + sin( x * 1.9 ) * 1.1 ) * .10 + sin( x * .8 + .6 ) * .22 + c1 * .05;
  float sway = sin( uT * .55 + x * .35 + t * 1.8 ) * .10 * ( .25 + t ) + uGust * sin( uT * 5. + x * .8 + t * 3. ) * .22 * t;
  float swag = sin( ( t * 5.5 + .12 * cos( x * 1.45 ) * 5. ) * 6.2832 / 1.0 * .5 ) * .5 * sq * ( .3 + .7 * t );
  float z = f * ( .46 + sq * .30 ) + sway + swag * .9 + .25 * sq * t; y += swag * .12 * sq + sway * .2; return vec3( x, uUp * y, z ); }
void main(){ vec2 q = position.xy, e = vec2( .018, 0. ); vec3 p = cloth( q ), px = cloth( q + e.xy ) - p, py = cloth( q + e.yx * .5 ) - p; vec3 n = normalize( cross( px, py ) ); if ( n.z < 0. ) n = -n; vN = n; vP = q; vF = p.z; p.y += ${tf.toFixed(2)}; vec4 w = modelMatrix * vec4( p, 1. ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,B8=`uniform sampler2D uText; uniform vec4 uBox; uniform float uOpen, uTxt, uT, uFront, uGlow; uniform vec3 uRed, uKey; varying vec3 vW, vN; varying vec2 vP; varying float vF; ${bh} ${wh}
void main(){ vec3 N = normalize( vN ), V = normalize( cameraPosition - vW ); if ( dot( N, V ) < 0. ) N = -N; float nv = clamp( dot( N, V ), 0., 1. ); vec3 base = vec3( .200, .004, .016 );
  vec3 L1 = normalize( vec3( -.30, .34, .86 ) ), L2 = normalize( vec3( .62, -.10, .74 ) ); float sheen = pow( 1. - nv, 2.2 ); float sp = 1. - smoothstep( .35, 1.25, length( ( vW.xy - vec2( 0., ${tf.toFixed(2)} ) ) / vec2( uBox.z * .78, uBox.w * 1.55 ) ) );
  float ao = pow( smoothstep( -.42, .42, vF ), 1.25 ) * .90 + .10; vec3 col = base * ( .10 + ( 1.45 * max( dot( N, L1 ), 0. ) + .28 * max( dot( N, L2 ), 0. ) ) * ( .10 + 1.05 * sp ) * uFront ) * ao;
  col += vec3( .46, .022, .05 ) * sheen * ( .04 + .55 * sp ) * uFront * ( .3 + .7 * ao );
  // light from the title lamp, thrown onto the folds
  vec2 q = ( vW.xy - uBox.xy ) / uBox.zw * .5 + .5; q.x += vF * .004; if ( q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1. ){ float t = texture2D( uText, q ).r; col += t * uTxt * vec3( 1.95, 1.66, 1.38 ) * ( .42 + .90 * max( dot( N, L1 ), 0. ) ) * ( .62 + .38 * ao ); }
  // the red light behind the slit
  float d = 1. - vP.y; col += uRed * ( exp( -d * 34. ) * 2.2 + exp( -d * 8. ) * .26 ) * uGlow * ( .35 + .65 * ao ); col += uKey * exp( -d * 16. ) * .10 * uOpen;
  col *= .94 + .10 * vn( vW.xy * 60. ); col = tone( col ); col += ( h1( gl_FragCoord.xy + fract( uT ) * 71. ) - .5 ) * .018; gl_FragColor = vec4( col, 1. ); }`,z8=`uniform sampler2D uA, uB; uniform vec4 uFa, uFb; uniform sampler2D uIris; uniform float uMix, uOn, uT, uRedK, uDim, uMir, uEye, uPup, uAsp, uBlink; uniform vec2 uLook; uniform vec3 uRed; varying vec2 vU; varying vec3 vW; ${bh} ${wh}
vec3 pic( sampler2D m, vec4 f, vec2 u ){ vec2 q = f.xy + u * f.zw; vec3 c = texture2D( m, q ).rgb; return pow( c, vec3( 2.2 ) ); }
void main(){ vec2 u = vU; float line = 1. - uMix * 1.02 + .01, w = step( line, u.y ); vec3 c = mix( pic( uA, uFa, u ), pic( uB, uFb, u ), uMix <= 0. ? 0. : w ); float d = abs( u.y - line ); float act = step( .001, uMix ) * step( uMix, .999 );
  float inP = 0.; if ( uEye > .001 ){ vec2 q = ( u - .5 ) * vec2( uAsp, 1. ) * ( uAsp < 1. ? 1.86 : 1. ), m = q - uLook; float r = length( m ), ir = .47, pu = uPup, a = atan( m.y, m.x );
    vec3 sc = vec3( .86, .74, .68 ) * ( 1.06 - .75 * smoothstep( .35, 1.05, length( q * vec2( .82, 1.35 ) ) ) ) ; sc = mix( sc, vec3( .62, .10, .09 ), smoothstep( .55, 1.0, abs( q.x ) ) * .55 ); float ve = vn( vec2( a * 5., r * 9. ) ) ; sc *= .92 + .10 * ve;
    float rr = r < pu ? r / pu * .272 : .272 + ( r - pu ) / max( ir - pu, .01 ) * ( .965 - .272 ); vec4 I = texture2D( uIris, .5 + .5 * vec2( cos( a ), sin( a ) ) * min( rr, .985 ) ); vec3 ic = pow( I.rgb, vec3( 2.2 ) ) * 1.35; vec3 e = mix( sc * ( 1. - .55 * exp( -max( r - ir, 0. ) * 16. ) ), ic, smoothstep( ir + .006, ir - .012, r ) );
    vec2 hl = ( m - vec2( -.15, .19 ) ) * mat2( .97, .24, -.24, .97 ); float w2 = smoothstep( .012, 0., max( abs( hl.x ) - .075, abs( hl.y ) - .095 ) ) * ( 1. - smoothstep( .008, .002, abs( hl.x - .012 ) ) * .9 ); e += vec3( 1.1, 1.25, 1.4 ) * w2 * .85;
    float lidY = mix( .72, .0, uBlink ), cu = q.x * q.x * .34; float up = smoothstep( lidY - cu * lidY, lidY - cu * lidY - .025, q.y ) * smoothstep( -lidY + cu * lidY, -lidY + cu * lidY + .025, q.y ); e *= mix( .75, 1., smoothstep( lidY, lidY - .35, q.y ) ); vec3 skin = vec3( .10, .006, .014 ); e = mix( skin, e, up );
    inP = smoothstep( pu + .004, pu - .012, r ) * up; c = mix( e, mix( e, c, smoothstep( .17, .30, pu ) ), inP ); c += vec3( .25, .7, 1.2 ) * exp( -abs( r - pu ) * 30. ) * smoothstep( .16, .3, pu ) * uEye * .55; }
  c *= .96 + .04 * sin( vU.y * 900. ); vec2 e = min( u, 1. - u ); c *= .72 + .28 * smoothstep( 0., .16, min( e.x, e.y ) ); c *= uDim;
  float on = smoothstep( 0., 1., uOn ), slit = smoothstep( on * .5 + .002, on * .5 - .004, abs( u.y - .5 ) ); c = c * slit * ( 1. + ( 1. - on ) * 2.5 ) + uRed * exp( -abs( abs( u.y - .5 ) - on * .5 ) * 60. ) * ( 1. - on ) * step( .001, uOn ) * 3.;
  c += uRed * act * ( exp( -d * 260. ) * 5. + exp( -d * 22. ) * .55 ); float rl = fract( uRedK ); c += uRed * step( .001, uRedK ) * ( exp( -abs( u.y - ( 1. - rl ) ) * 320. ) * 3. + exp( -max( ( 1. - rl ) - u.y, 0. ) * 1e3 ) * 0. );
  c = tone( c * 1.22 ); gl_FragColor = vec4( c, uMir > .5 ? .42 * exp( vW.y * .16 ) : 1. ); }`;var Xm=Math.PI/180,ef=93*Xm,qe=Math.PI*2,us=i=>new Nt().setRGB(i[0]/255,i[1]/255,i[2]/255,Ke),zi=[42,5,8],cn=[255,250,241],de=i=>({value:i}),Qe=i=>(.299*i[0]+.587*i[1]+.114*i[2])/255,nr=i=>{let t=Math.max(...i),e=Math.min(...i);return t?(t-e)/t:0},Pe=(i,t,e)=>i.map((n,s)=>Math.round(n+(t[s]-n)*e)),ri=(i,t=1)=>`rgba(${i[0]},${i[1]},${i[2]},${t})`,Al="float ph( vec2 p ){ p = fract( p * vec2( 123.34, 345.45 ) ); p += dot( p, p + 34.345 ); return fract( p.x * p.y ); } float pn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3. - 2. * f ); return mix( mix( ph( i ), ph( i + vec2( 1, 0 ) ), f.x ), mix( ph( i + vec2( 0, 1 ) ), ph( i + 1. ), f.x ), f.y ); }",Ql=new Map,Xt=(i,t={})=>{let e=t.map||t.own?null:JSON.stringify([i,t.ao||0,t.cloth||0,t.glow||0,t.metal||0,t.gloss||0,t.side||0,t.inst||0]);if(e&&Ql.has(e))return Ql.get(e);let n=new Or({color:t.map?16777215:us(i),map:t.map||null,alphaTest:t.cut?.5:0,side:t.side??un,roughness:t.metal?.3:t.gloss?.28:.86,metalness:t.metal?1:0,envMapIntensity:t.metal?1.5:t.gloss?.6:.12});return t.metal&&(n.emissive=us(i),n.emissiveIntensity=.3),t.glow&&(n.emissive=t.map?new Nt(1,1,1):us(i),n.emissiveIntensity=t.glow,t.map&&(n.emissiveMap=t.lights||t.map)),n.onBeforeCompile=s=>{s.vertexShader=`varying vec3 vPp;
${s.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPp = position;`),s.fragmentShader=`varying vec3 vPp; ${Al}
${s.fragmentShader}`.replace("#include <map_fragment>",`#include <map_fragment>
 { vec2 q = vPp.xy + vPp.z * .7; ${t.metal?"":t.cloth?"float g = .5 + .25 * sin( q.x * 95. ) * sin( q.y * 95. ) + .5 * ( pn( q * 40. ) - .5 ); diffuseColor.rgb *= .80 + .30 * g;":"float g = pn( q * vec2( 46., 31. ) ) * .6 + pn( q * vec2( 9., 14. ) + 7. ) * .4; diffuseColor.rgb *= .92 + .12 * g;"} ${t.ao?`diffuseColor.rgb *= mix( .42, 1., smoothstep( -.05, ${(t.ao===!0?1.1:t.ao).toFixed(2)}, vPp.y ) );`:""} }`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.a = vViewPosition.z;`)},n.customProgramCacheKey=()=>["c",t.cloth?1:0,t.ao?t.ao===!0?1:t.ao:0,t.cut?1:0,t.map?1:0,t.metal?1:0].join("_"),e&&Ql.set(e,n),n},ai=(i,t)=>{let e=document.createElement("canvas");return e.width=Math.max(1,Math.round(i)),e.height=Math.max(1,Math.round(t)),[e,e.getContext("2d")]},hs=i=>{let t=new Os(i);return t.colorSpace=Ke,t.anisotropy=8,t.generateMipmaps=!0,t.minFilter=Bn,t},ki=(i,{edge:t=11,solid:e=!1,most:n=1100}={})=>{let s=Math.min(1,n/i.width,n/i.height),r=Math.max(1,Math.round(i.width*s)),a=Math.max(1,Math.round(i.height*s)),[o,l]=ai(r,a);l.drawImage(i,0,0,r,a);let c=0,h=0,d=r,u=a;{let v=l.getImageData(0,0,r,a).data,L=e?215:40,M=(x,y)=>v[(y*r+x)*4+3]>L,E=x=>{for(let y=0;y<r;y+=2)if(M(y,x))return!0;return!1},S=x=>{for(let y=0;y<a;y+=2)if(M(x,y))return!0;return!1};for(;h<a-1&&!E(h);)h++;for(;u>h+1&&!E(u-1);)u--;for(;c<r-1&&!S(c);)c++;for(;d>c+1&&!S(d-1);)d--}e&&(c+=2,h+=2,d-=2,u-=2);let f=d-c,p=u-h;if(f<5||p<5)return null;let _=e?0:t,[m,g]=ai(f+_*2,p+_*2);if(_){let[v,L]=ai(f+_*2,p+_*2);for(let M=0;M<28;M++){let E=M/28*qe;for(let S of[.86,.45])L.drawImage(o,c,h,f,p,_+Math.cos(E)*_*S,_+Math.sin(E)*_*S,f,p)}L.globalCompositeOperation="source-in",L.fillStyle="#FFFAF1",L.fillRect(0,0,v.width,v.height),g.drawImage(v,0,0)}return e&&(g.fillStyle="#FFFAF1",g.fillRect(0,0,m.width,m.height)),g.drawImage(o,c,h,f,p,_,_,f,p),{c:m,w:m.width,h:m.height,r:m.width/m.height}},of=i=>{let[,t]=ai(40,40);t.drawImage(i,0,0,40,40);let e=t.getImageData(0,0,40,40).data,n=new Map;for(let s=0;s<e.length;s+=4){if(e[s+3]<200)continue;let r=[e[s],e[s+1],e[s+2]];if(nr(r)<.5||Qe(r)<.16||Qe(r)>.86)continue;let a=r.map(l=>l>>5).join(),o=n.get(a)||{n:0,s:[0,0,0]};o.n++,r.forEach((l,c)=>{o.s[c]+=l}),n.set(a,o)}return[...n.values()].filter(s=>s.n>26).sort((s,r)=>r.n-s.n).slice(0,2).map(s=>s.s.map(r=>Math.round(r/s.n)))},lf=i=>{let[,t]=ai(24,24);t.drawImage(i,0,0,24,24);let e=t.getImageData(0,0,24,24).data,n=255,s=0,r=0;for(let a=0;a<e.length;a+=4){if(e[a+3]<60)continue;r++;let o=.3*e[a]+.59*e[a+1]+.11*e[a+2];n=Math.min(n,o),s=Math.max(s,o)}return r<60||s-n<9},nf=i=>{let t=i.getContext("2d"),e=t.getImageData(0,0,i.width,i.height).data,n=0,s=0;for(let r=0;r<e.length;r+=40)if(e[r+3]>200){let a=(.299*e[r]+.587*e[r+1]+.114*e[r+2])/255;(a<.975||Math.abs(e[r]-255)>3)&&(n+=a,s++)}return s<20||n/s>.8},$t=(i,t=0,e=0,n=0)=>(i.position.set(t,e,n),i),ue=(...i)=>{let t=new Yn;return i.filter(Boolean).forEach(e=>t.add(e)),t},oe=(i,t)=>{let e=new _e(i,t);return e.castShadow=e.receiveShadow=!0,e},Qn=(i,t,e,n,s={})=>oe((s.r===0?new Ie(i,t,e):new Bi(i,t,e,2,Math.min(s.r??.03,i/3,t/3,e/3))).translate(0,t/2,0),Xt(n,{ao:s.ao,glow:s.glow,metal:s.metal})),Eh=(i,t,e)=>{let n=new xn,s=-i/2;return e=Math.min(e,i/2,t/2),n.moveTo(s+e,0),n.lineTo(s+i-e,0),n.quadraticCurveTo(s+i,0,s+i,e),n.lineTo(s+i,t-e),n.quadraticCurveTo(s+i,t,s+i-e,t),n.lineTo(s+e,t),n.quadraticCurveTo(s,t,s,t-e),n.lineTo(s,e),n.quadraticCurveTo(s,0,s+e,0),n},sf=(i,t,e={})=>oe(new ei(i,{depth:e.t||.08,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelOffset:-.014,bevelSegments:1,curveSegments:e.seg||16}),Xt(t,{ao:e.ao,metal:e.metal,glow:e.glow})),qm=(i,t,{rim:e=.1,t:n=.12,back:s=!1,glow:r=0,color:a=cn}={})=>{let o=t/i.r,l=hs(i.c),c=ue(oe(new Bi(t+e*2,o+e*2,n,2,.035).translate(0,o/2+e,0),Xt(a))),h=(d,u)=>{let f=new _e(new We(t,o),Xt(null,{map:l,side:wn,glow:r}));f.position.set(0,o/2+e,d),f.rotation.y=u,f.receiveShadow=!0,c.add(f)};return h(n/2+.006,0),s&&h(-n/2-.006,Math.PI),c.userData={w:t+e*2,h:o+e*2},c},bl=(i,t,e=.26,n=[196,176,158])=>{let s=t/i.r,r=14,a=hs(i.c),o=new We(t,s).translate(0,s/2,0),l=new Ci(o,Xt(null,{map:a,cut:!0}),r),c=new ae,h=us(n);for(let u=0;u<r;u++)l.setMatrixAt(u,c.makeTranslation(0,0,u/(r-1)*e-e/2)),l.setColorAt(u,u===r-1?new Nt(1,1,1):h);l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1;let d=ue(l);return d.userData={w:t,h:s},d},Ym="attribute float aI; varying float vI; varying vec3 vN; varying float vD; void main(){ vI = aI; vec4 w = modelViewMatrix * instanceMatrix * vec4( position, 1. ); vN = normalMatrix * mat3( instanceMatrix ) * normal; vD = -w.z; gl_Position = projectionMatrix * w; }",Zm="uniform float uT, uOn, uRun; uniform vec3 uC; varying float vI, vD; varying vec3 vN; void main(){ float k = mix( 1., .28 + .95 * pow( .5 + .5 * sin( vI * 2.0944 - uT * 5. ), 2. ), uRun ); float n = .55 + .45 * normalize( vN ).z; gl_FragColor = vec4( uC * k * n * uOn * 3.4 + vec3( .09, .06, .04 ) * n, vD ); }",er=de(0),tr=(i,t=.075,{run:e=1,color:n=[1,.62,.24]}={})=>{let s=new Pi(t,10,8),r=i.length,a=new Float32Array(r);for(let c=0;c<r;c++)a[c]=c;s.setAttribute("aI",new Fn(a,1));let o=new Ci(s,new Ve({vertexShader:Ym,fragmentShader:Zm,uniforms:{uT:er,uOn:de(1),uRun:de(e),uC:de(new Nt(...n))}}),r),l=new ae;return i.forEach((c,h)=>o.setMatrixAt(h,l.makeTranslation(...c))),o.frustumCulled=!1,o},$m=(i,t,e,n,s,r)=>{let a=[[],[]],o=i/n;for(let l=0;l<n;l++){let h=[],d=[],u=-i/2+l*o,f=u+o,p=g=>{let v=g*Math.PI/2;return[Math.cos(v)*t-t,Math.sin(v)*e]};for(let g=0;g<=9;g++){let[v,L]=p(g/9);if(h.push(u,v,L,f,v,L),g<9){let M=g*2;d.push(M,M+2,M+1,M+1,M+2,M+3)}}let _=h.length/3;h.push((u+f)/2,-t,e);for(let g=0;g<=8;g++){let v=Math.PI+g/8*Math.PI;h.push((u+f)/2+Math.cos(v)*o/2,-t+Math.sin(v)*o*.5,e),g&&d.push(_,_+g,_+g+1)}let m=new we;m.setAttribute("position",new ce(h,3)),m.setIndex(d),m.computeVertexNormals(),a[l%2].push(m)}return ue(...a.map((l,c)=>oe(nn(l),Xt(c?r:s))))},wl=(i,t,e=1)=>{let s=new Bs(i,26,-Math.PI/2,Math.PI).scale(1,e,1),r=us(t),a=new Ci(s,Xt(t,{own:1}),34),o=new ae,l=r.clone().multiplyScalar(.72);for(let c=0;c<34;c++)a.setColorAt(c,c%2?r.clone().lerp(new Nt(1,1,1),.1):l);return a.material.color.set(16777215),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.userData.set=c=>{if(!(Math.abs((a.userData.k??-1)-c)<.002)){a.userData.k=c;for(let h=0;h<34;h++)a.setMatrixAt(h,o.makeRotationY((h/34-.5)*qe*Math.max(.004,c)-Math.PI/2*(1-c)));a.instanceMatrix.needsUpdate=!0}},a.userData.set(0),a},El=(i,t,e,n,s,r)=>{let a=[];for(let o=0;o<n;o++){let l=.72+.28*Math.sin(s+o*1.9),c=i/n*.72;a.push(new Pi(1,14,9,0,qe,0,Math.PI/2).scale(c,t*l,e/2).translate(-i/2+(o+.5)*i/n,0,0))}return oe(nn(a),Xt(r,{ao:t*.7}))},rf=(i,t,e=0)=>{let n=[new Oe(.05,.07,i,10).translate(0,i/2,0),new Oe(.17,.22,.16,14).translate(0,.08,0)];return e&&n.push(new Ie(Math.abs(e),.07,.07).translate(e/2,i-.1,0)),ue(oe(nn(n.map(s=>s.toNonIndexed())),Xt(t)),$t(tr([[0,0,0]],.22,{run:0,color:[1,.7,.34]}),0,i+.16,0))},Jm="varying vec3 vL, vN, vP; void main(){ vL = position; vN = normalMatrix * normal; vec4 w = modelViewMatrix * vec4( position, 1. ); vP = w.xyz; gl_Position = projectionMatrix * w; }",Km=`uniform sampler2D uI; uniform vec2 uLook; uniform float uA, uOpen, uPup; uniform vec3 uLid; varying vec3 vL, vN, vP; ${Al}
float lidY( float x ){ float k = clamp( 1. - x * x, 0., 1. ); return .60 * pow( k, .74 ); }
void main(){ vec3 N = normalize( vN ), E = normalize( -vP ); vec2 q = vL.xy / uA; if ( abs( q.x ) > 1.02 || abs( q.y ) > lidY( min( 1., abs( q.x ) ) ) + .03 ) discard; float y = lidY( q.x ), up = mix( -y * .55, y, uOpen ), lo = mix( -y * .55, -y, uOpen ); vec3 L1 = normalize( vec3( -.45, .8, .6 ) ), H = normalize( L1 + E ); vec3 c; float wet = 1.;
  if ( q.y > up || q.y < lo ){ float g = pn( vL.xy * 34. ); float e = min( abs( q.y - up ), abs( q.y - lo ) ); c = uLid * ( .25 + .85 * max( 0., dot( N, L1 ) ) ) * ( .86 + .2 * g ) * mix( .45, 1., smoothstep( 0., .05, e ) ); wet = .06; }
  else { vec2 p = q - uLook; float ir = .455, r = length( p ) / ir, a = atan( p.y, p.x ); vec3 sc = vec3( .92, .84, .78 ) * mix( vec3( 1. ), vec3( 1., .62, .56 ), smoothstep( .55, 1.02, abs( q.x ) ) ); sc *= .92 + .10 * pn( q * 9. );
    float rr = r < uPup ? r / uPup * .272 : .272 + ( r - uPup ) / max( 1. - uPup, .01 ) * .70; vec3 I = pow( texture2D( uI, .5 + .5 * vec2( cos( a ), sin( a ) ) * min( rr, .985 ) ).rgb, vec3( 2.2 ) ) * 2.1; c = mix( sc * ( 1. - .6 * exp( -max( r - 1., 0. ) * 9. ) ), I, smoothstep( 1.02, .975, r ) );
    c *= .20 + .95 * max( 0., dot( N, L1 ) * .75 + .25 ); float sh = smoothstep( 0., .34, up - q.y ) * smoothstep( 0., .16, q.y - lo ); c *= mix( .22, 1., sh ); c += I * .10 * smoothstep( 1., .9, r ); }
  float s = pow( max( 0., dot( N, H ) ), 260. ) * 9. + pow( max( 0., dot( N, normalize( normalize( vec3( .7, .25, .5 ) ) + E ) ) ), 70. ) * .55; c += vec3( 1., .95, .88 ) * s * wet; c += vec3( .30, .45, .9 ) * pow( 1. - max( 0., dot( N, E ) ), 3. ) * .35 * wet;
  gl_FragColor = vec4( c, -vP.z ); }`,af=(i,t,e)=>{let n=i*1.55,s=-Math.sqrt(n*n-i*i*1.16),r=new Pi(n,72,40,0,qe,0,Math.acos(-s/n)).rotateX(Math.PI/2).translate(0,0,s),a={uI:e,uLook:de(new it),uA:de(i),uOpen:de(1),uPup:de(.3),uLid:de(us(t))},o=new _e(r,new Ve({vertexShader:Jm,fragmentShader:Km,uniforms:a})),l=L=>{let M=new xn,E=40,S=[];for(let x=0;x<=E;x++){let y=-1+2*x/E;S.push([y*i*L,i*(.6*Math.pow(Math.max(0,1-y*y),.74)*L+(L-1)*.35)])}return S.forEach(([x,y],A)=>A?M.lineTo(x,y):M.moveTo(x,y)),S.slice().reverse().forEach(([x,y])=>M.lineTo(x,-y)),M},c=l(1.13);c.holes.push(l(1));let h=oe(new ei(c,{depth:i*.085,bevelEnabled:!0,bevelThickness:i*.035,bevelSize:i*.03,bevelOffset:-i*.03,bevelSegments:3,curveSegments:20}),Xt([233,176,92],{metal:!0}));{let L=h.geometry.attributes.position,M=(E,S)=>Math.sqrt(Math.max(0,n*n-E*E-S*S))+s;for(let E=0;E<L.count;E++)L.getZ(E)>i*.02?L.setZ(E,L.getZ(E)+Math.max(0,M(L.getX(E),L.getY(E)))-i*.02):L.setZ(E,-.02);h.geometry.computeVertexNormals()}let d=ue(o,h),u=0,f=0,p=0,_=0,m=1,g=2.4,v=0;return d.userData.tick=(L,M,E,S=0)=>{m-=L,m<0&&(m=.7+Math.random()*2.2,p=(Math.random()-.5)*.62,_=(Math.random()-.5)*.2);let x=E?E[0]*.42:p,y=E?E[1]*.16:_,A=1-Math.pow(9e-4,L);u+=(x-u)*A,f+=(y-f)*A,a.uLook.value.set(u,f),g-=L,g<0&&(g=2.2+Math.random()*3.6,v=1),v=Math.max(0,v-L*5.2),a.uOpen.value=(1-Math.sin(Math.PI*v)*.98)*(1-S),a.uPup.value=.3+.035*Math.sin(M*.8)},d.userData.a=i,d},jm="varying vec2 v; void main(){ v = uv; gl_Position = vec4( position.xy, 0., 1. ); }",Tl=(i,t)=>new Ve({vertexShader:jm,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1,blending:_i}),Th=class{constructor(t){this.r=t,this.cam=new ss(-1,1,1,-1,0,1),this.m=new _e(new We(2,2)),this.s=new Ri,this.s.add(this.m),this.m.frustumCulled=!1;let e=t.extensions.has("EXT_color_buffer_half_float")||t.extensions.has("EXT_color_buffer_float"),n=(s={})=>new je(4,4,{type:e?Mn:tn,depthBuffer:!1,minFilter:Ue,magFilter:Ue,...s});this.half=e,this.a=n({depthBuffer:!0,samples:4}),this.h=n(),this.b=[n(),n()],this.g=[n(),n()],this.w=[n(),n()],this.down=Tl("uniform sampler2D t; uniform vec2 p; varying vec2 v; void main(){ vec4 c = texture2D( t, v + p * vec2( -.5 ) ) + texture2D( t, v + p * vec2( .5, -.5 ) ) + texture2D( t, v + p * vec2( -.5, .5 ) ) + texture2D( t, v + p * .5 ); c *= .25; gl_FragColor = vec4( min( c.rgb, vec3( 12. ) ), c.a ); }",{t:de(null),p:de(new it)}),this.blur=Tl("uniform sampler2D t; uniform vec2 p; varying vec2 v; void main(){ vec4 c = texture2D( t, v ) * .1964825; c += ( texture2D( t, v + p * 1.4117647 ) + texture2D( t, v - p * 1.4117647 ) ) * .2969069; c += ( texture2D( t, v + p * 3.2941176 ) + texture2D( t, v - p * 3.2941176 ) ) * .0944704; c += ( texture2D( t, v + p * 5.1764706 ) + texture2D( t, v - p * 5.1764706 ) ) * .0103814; gl_FragColor = c; }",{t:de(null),p:de(new it)}),this.bright=Tl("uniform sampler2D t; varying vec2 v; void main(){ vec3 c = texture2D( t, v ).rgb; float l = max( c.r, max( c.g, c.b ) ); gl_FragColor = vec4( c * smoothstep( 1.05, 2.6, l ), 1. ); }",{t:de(null)}),this.out=Tl(`uniform sampler2D a, h, b, g, w; uniform float uF, uK, uT, uAsp, uFade; uniform vec3 uTint; varying vec2 v; float n2( vec2 p ){ return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
      void main(){ vec4 s = texture2D( a, v ); float d = max( .1, s.a ), db = max( .1, texture2D( b, v ).a ), co = ( 1. - uF / d ) * uK, cb = ( 1. - uF / db ) * uK, k = clamp( ( co < 0. ? -co * .6 : co ) - .12, 0., 1.6 ), kn = clamp( -cb - .42, 0., 1.3 ); k = max( k, kn ); vec3 c = mix( s.rgb, texture2D( h, v ).rgb, smoothstep( 0., .38, k ) ); c = mix( c, texture2D( b, v ).rgb, smoothstep( .30, 1.05, k ) );
        c += texture2D( g, v ).rgb * .30 + texture2D( w, v ).rgb * .34; vec2 q = ( v - .5 ) * vec2( min( uAsp, 1.25 ), min( 1. / uAsp, 1.1 ) ); c *= 1. - smoothstep( .22, .95, dot( q, q ) * 2.1 ) * .78; c = c * ( 1. + c * .055 ) / ( 1. + c * .30 ) * 1.16; c = max( vec3( 0. ), mix( vec3( dot( c, vec3( .3, .59, .11 ) ) ), c, 1.10 ) ); c = mix( c * 12.92, 1.055 * pow( c, vec3( 1. / 2.4 ) ) - .055, step( .0031308, c ) ); c += ( n2( gl_FragCoord.xy + fract( uT ) * 71. ) - .5 ) * .028; gl_FragColor = vec4( c * uFade, 1. ); }`,{a:de(this.a.texture),h:de(this.h.texture),b:de(this.b[0].texture),g:de(this.g[0].texture),w:de(this.w[0].texture),uF:de(20),uK:de(3),uT:er,uAsp:de(1),uTint:de(new F(1,1,1)),uFade:de(1)})}size(t,e){this.a.setSize(t,e);let n=(s,r)=>s.setSize(Math.max(2,Math.round(t/r)),Math.max(2,Math.round(e/r)));n(this.h,2),this.b.forEach(s=>n(s,4)),this.g.forEach(s=>n(s,6)),this.w.forEach(s=>n(s,16)),this.out.uniforms.uAsp.value=t/e}pass(t,e){this.m.material=t,this.r.setRenderTarget(e),this.r.render(this.s,this.cam)}copy(t,e){this.down.uniforms.t.value=t.texture,this.down.uniforms.p.value.set(1/t.width,1/t.height).multiplyScalar(1.5),this.pass(this.down,e)}soft(t,e=1){let n=this.blur.uniforms;for(let[s,r]of[[e/t[0].width,0],[0,e/t[0].height]])n.t.value=(s?t[0]:t[1]).texture,n.p.value.set(s,r),this.pass(this.blur,s?t[1]:t[0])}end(t,e){let n=this.out.uniforms;n.uF.value=t,n.uK.value=this.half?e:0,this.copy(this.a,this.h),this.copy(this.h,this.b[0]),this.soft(this.b,.9),this.bright.uniforms.t.value=this.h.texture,this.pass(this.bright,this.g[0]),this.soft(this.g),this.copy(this.g[0],this.w[0]),this.soft(this.w),this.soft(this.w,1.6),this.pass(this.out,null)}free(){[this.a,this.h,...this.b,...this.g,...this.w].forEach(t=>t.dispose())}},Rl=class{constructor(t,{calm:e=!1,touch:n=!1}={}){this.cv=t,this.calm=e,this.touch=n,this.q=1,this.slow=this.good=0;let s=this.r=new ra({canvas:t,antialias:!1,powerPreference:"high-performance"});s.setClearColor(524547,1),s.shadowMap.enabled=!0,s.shadowMap.type=rs,s.toneMapping=vn,this.lens=new Th(s),this.ref=new je(4,4,{type:this.lens.a.texture.type,generateMipmaps:!0,minFilter:Bn});let r=this.scene=new Ri;this.cam=new Ge(34,1,.4,160),this.vc=new Ge;let a=this.key=new Gs(16770760,2.15);a.position.set(-8,15,11),a.castShadow=!0,a.shadow.mapSize.setScalar(n?1536:2048);let o=a.shadow.camera;o.left=-12,o.right=12,o.top=17,o.bottom=-9,o.near=3,o.far=46,a.shadow.bias=-6e-4,a.shadow.normalBias=.03,a.shadow.radius=3.4;let l=this.rim=new Gs(8364031,.85);l.position.set(9,9,-10),this.hemi=new kr(16767426,3803668,.5),r.add(a,a.target,l,this.hemi),a.target.position.set(0,1.5,3),this.pt=[0,1,2].map(()=>{let h=new Vr(16754002,0,17,1.7);return r.add(h),h});{let h=new Ri,d=(f,p,_,m,g,v,L)=>{let M=new _e(new We(m,g),new ns({color:new Nt(...v).multiplyScalar(L),side:un}));M.position.set(f,p,_),M.lookAt(0,0,0),h.add(M)};h.background=new Nt(.05,.012,.02),d(-6,7,5,7,4,[1,.84,.62],9),d(8,3,2,2,7,[1,.5,.3],5),d(5,5,-8,8,3,[.35,.55,1],6),d(0,9,0,3,3,[1,.95,.85],7);let u=new Js(s);this.env=u.fromScene(h,.03).texture,r.environment=this.env,u.dispose()}this.B={uT:er,uA:de(new F(.2,.025,.045)),uB:de(new F(.012,.022,.085))};let c=new _e(new Pi(70,32,20),new Ve({side:Xe,depthWrite:!1,uniforms:this.B,vertexShader:"varying vec3 vP; void main(){ vP = normalize( position ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:`uniform float uT; uniform vec3 uA, uB; varying vec3 vP; ${Al} void main(){ float a = atan( vP.x, -vP.z ), h = vP.y; float n = pn( vec2( a * 2.2 + uT * .02, h * 5. ) ) * .6 + pn( vec2( a * 5. - uT * .015, h * 9. + 4. ) ) * .4; vec3 c = vec3( .010, .0018, .0035 ); c += uA * exp( -pow( ( h - .16 ) / .30, 2. ) ) * exp( -a * a * .55 ) * ( .45 + .9 * n ); c += uB * exp( -pow( ( h - .30 ) / .24, 2. ) ) * ( exp( -pow( ( a - 1.05 ) / .5, 2. ) ) + exp( -pow( ( a + 1.15 ) / .45, 2. ) ) ) * ( .3 + n ); gl_FragColor = vec4( c, 90. ); }`}));c.renderOrder=-10,r.add(c);{let h=n?34:52,d=new Bs(1,24),u=new Float32Array(h*4),f=new Float32Array(h*3);for(let _=0;_<h;_++){let m=(_/h-.5)*3.2+Math.sin(_*12.9)*.2;u.set([Math.sin(m)*44,2+Math.abs(Math.sin(_*7.7))*24,-Math.cos(m)*44,.5+Math.abs(Math.sin(_*3.3))*1.5],_*4);let g=_%7;f.set(g===0?[.25,.5,1.5]:g<3?[1.3,.3,.14]:[1.35,.74,.3],_*3)}d.setAttribute("aP",new Fn(u,4)),d.setAttribute("aCo",new Fn(f,3));let p=this.bokeh=new Ci(d,new Ve({transparent:!0,depthWrite:!1,blending:Wr,blendSrc:vi,blendDst:vi,blendSrcAlpha:Xr,blendDstAlpha:vi,uniforms:{uT:er},vertexShader:"attribute vec4 aP; attribute vec3 aCo; uniform float uT; varying vec2 vU; varying vec3 vC; void main(){ vU = position.xy; float s = aP.w * 1.15; vC = aCo * ( .55 + .45 * sin( uT * .7 + aP.x ) ); vec4 w = modelViewMatrix * vec4( aP.xyz + vec3( sin( uT * .13 + aP.y ) * .8, sin( uT * .17 + aP.x ) * .6, 0. ), 1. ); w.xy += position.xy * s; gl_Position = projectionMatrix * w; }",fragmentShader:"varying vec2 vU; varying vec3 vC; void main(){ float r = length( vU ); float a = smoothstep( 1., .9, r ) * ( .45 + .55 * smoothstep( .55, .98, r ) ); gl_FragColor = vec4( vC * a * .20, 1. ); }"}),h);p.frustumCulled=!1,r.add(p)}{let d=new we,u=[];for(let f=0;f<10;f++){let p=f/10*qe+Math.PI/2,_=(f+1)/10*qe+Math.PI/2,m=f%2?.42:1,g=f%2?1:.42;for(let v of[.34,-.34])u.push(0,0,v,...v>0?[Math.cos(p)*m,Math.sin(p)*m,0,Math.cos(_)*g,Math.sin(_)*g,0]:[Math.cos(_)*g,Math.sin(_)*g,0,Math.cos(p)*m,Math.sin(p)*m,0])}d.setAttribute("position",new ce(u,3)),d.computeVertexNormals(),this.stars=ue();for(let f=0;f<13;f++){let p=new _e(d,Xt([[255,238,214],[233,176,92],[120,160,255]][f%3],{glow:.1})),_=.42+.34*Math.abs(Math.sin(f*4.1)),m=new _e(new Oe(.012,.012,26,4).translate(0,13.6,0),Xt([120,84,70])),g=ue(p,m);p.scale.setScalar(_),g.position.set((f/12-.5)*40+Math.sin(f*9)*1.6,8.2+Math.sin(f*5.3)*3.4,-9-Math.abs(Math.sin(f*3.7))*9),g.userData.k=f,this.stars.add(g)}r.add(this.stars)}{let h=new Br({color:2361100});this.TU={uRef:de(this.ref.texture),uRM:de(new ae),uRk:de(1)},h.onBeforeCompile=u=>{Object.assign(u.uniforms,this.TU),u.vertexShader=`uniform mat4 uRM; varying vec4 vR; varying vec3 vWp;
${u.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWp = ( modelMatrix * vec4( position, 1. ) ).xyz; vR = uRM * vec4( vWp, 1. );`),u.fragmentShader=`uniform sampler2D uRef; uniform float uRk; varying vec4 vR; varying vec3 vWp; ${Al}
${u.fragmentShader}`.replace("#include <map_fragment>",`#include <map_fragment>
 float gr = pn( vec2( vWp.x * .7, vWp.z * 9. ) ) * .6 + pn( vec2( vWp.x * 2.2, vWp.z * 38. ) ) * .4; diffuseColor.rgb *= .62 + .75 * gr; diffuseColor.rgb *= exp( -dot( vWp.xz - vec2( 0., 4. ), vWp.xz - vec2( 0., 4. ) ) * .0035 );`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
 vec2 ru = vR.xy / vR.w + ( gr - .5 ) * vec2( .004, .012 ); vec3 rf = texture2D( uRef, ru, 1.6 ).rgb * .55 + texture2D( uRef, ru, 3.4 ).rgb * .45; float fr = .16 + .75 * pow( 1. - max( 0., normalize( vViewPosition ).y * 0. + dot( normalize( vViewPosition ), normalize( vNormal ) ) ), 3. ); gl_FragColor.rgb += min( rf, vec3( 3. ) ) * fr * uRk; gl_FragColor.a = vViewPosition.z;`)};let d=this.table=new _e(new We(150,150).rotateX(-Math.PI/2),h);d.receiveShadow=!0,r.add(d)}{let h=n?220:420,d=new we,u=new Float32Array(h*3),f=new Float32Array(h);for(let _=0;_<h;_++)u.set([(Math.random()-.5)*26,Math.random()*15,-6+Math.random()*20],_*3),f[_]=Math.random();d.setAttribute("position",new Ne(u,3)),d.setAttribute("aS",new Ne(f,1)),this.DU={uT:er,uPx:de(1),uK:de(1)};let p=new Fs(d,new Ve({transparent:!0,depthWrite:!1,blending:Wr,blendSrc:vi,blendDst:vi,blendSrcAlpha:Xr,blendDstAlpha:vi,uniforms:this.DU,vertexShader:"attribute float aS; uniform float uT, uPx; varying float vK; void main(){ vec3 p = position; p.x += sin( uT * .21 + aS * 40. ) * 1.1; p.y = mod( p.y + uT * ( .10 + .22 * aS ), 15. ); p.z += cos( uT * .17 + aS * 60. ) * 1.1; vec4 w = modelViewMatrix * vec4( p, 1. ); vK = ( .35 + .65 * sin( uT * ( .6 + aS ) + aS * 90. ) ) * smoothstep( 0., 1.5, p.y ) * smoothstep( 15., 9., p.y ); gl_PointSize = uPx * ( 24. + 46. * aS * aS ) / -w.z; gl_Position = projectionMatrix * w; }",fragmentShader:"uniform float uK; varying float vK; void main(){ float r = length( gl_PointCoord - .5 ); gl_FragColor = vec4( vec3( 1.2, .72, .38 ) * smoothstep( .5, .1, r ) * max( 0., vK ) * uK * .8, 1. ); }"}));p.frustumCulled=!1,r.add(p)}this.iris=de(new Fe),this.book=ue(),this.air=ue(),r.add(this.book,this.air),this.spreads=[],this.leaves=[],this.glowT=0,this.focus=20}async load(){await new Promise(t=>{let e=new Image;e.onload=()=>{let n=new Fe(e);n.colorSpace=En,n.anisotropy=8,n.needsUpdate=!0,this.iris.value=n,t()},e.onerror=t,e.src="/premiere/iris.webp"})}size(t,e){this.w=t,this.h=e;let n=Math.min(devicePixelRatio||1,this.touch?2:1.6,Math.sqrt(3e6/(t*e)))*this.q;this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.lens.size(Math.round(t*n),Math.round(e*n)),this.ref.setSize(Math.round(t*n*.38),Math.round(e*n*.38)),this.cam.aspect=t/e,this.tall=t/e<.8,this.DU.uPx.value=n*e/900}pace(t){this.n=(this.n||0)+1,!(this.n<90||t>.058||window.__hq)&&(t>.026?(this.slow++,this.good=0):(this.slow=Math.max(0,this.slow-.6),this.good++),this.slow>50&&this.q>.55?(this.slow=0,this.good=-900,this.q=Math.max(.55,this.q*.86),this.q<.72&&(this.TU.uRk.value=0),this.size(this.w,this.h)):this.good>420&&this.q<1&&(this.good=0,this.q=Math.min(1,this.q*1.1),this.size(this.w,this.h)))}make(t){this.clear();let e=this.tall,n=this.W=e?7.4:12.2,s=this.D=e?8.6:8,r=this.colours(t);this.col=r;let a=us(r.cover),o={h:0,s:0,l:0};a.getHSL(o),a.setHSL(o.h,Math.min(.85,o.s),.12),this.B.uA.value.set(.085+a.r*.16,.008+a.g*.12,.016+a.b*.16);let l=t?[this.shop(t,r),this.ride(t,r),this.garden(t,r),this.city(t,r),this.plot(r)].filter(Boolean):[this.plot(r)];this.spreads=l;let c=l.length,h=this.T=.15;this.leaves=[];for(let u=0;u<=c;u++){let f=ue(),p=u===0||u===c,_=(c-u)*h+(u===0?.07:u===c?-.07:0),m=p?.24:0,g=new Bi(n+m*2,p?.2:h*.94,s+m,2,p?.06:.012),v=oe(g,Xt(p?r.cover:[246,232,208],{cloth:p}));v.position.set(0,_,(s+m)/2-(p?.02:0)),f.add(v),f.position.y=.26;let L=(M,E)=>{let S=new _e(new We(n-.02,s-.02),Xt(M.color,M.map?{map:M.map,glow:M.glow||0,lights:M.lights}:{}));S.receiveShadow=!0,S.rotation.x=E?-Math.PI/2:Math.PI/2,S.position.set(0,_+(E?1:-1)*((p?.1:h*.47)+.008),s/2),f.add(S)};u<c&&L(l[u].wall,!1),u>0&&L(l[u-1].floor,!0),this.book.add(f),this.leaves.push({g:f,top:_+(p?.1:h*.47)+.014,a:0})}let d=oe(new Bi(n+.48,c*h+.5,.2,2,.07),Xt(r.cover,{cloth:!0}));d.position.set(0,.26+c*h/2,-.1),this.book.add(d),this.cover(t,r,this.leaves[0]),l.forEach(u=>{u.g=ue(),u.g.matrixAutoUpdate=!1,u.items.forEach((f,p)=>{f.n=p,f.u=0,f.v=0,u.g.add(f.o)}),this.book.add(u.g)}),this.thick=c*h+.4,this.angles(new Array(c).fill(0),0)}clear(){let t=new Set(Ql.values());this.book.traverse(e=>{e.geometry&&e.geometry.dispose();let n=e.material;n&&!t.has(n)&&(n.map?.dispose(),n.dispose()),e.isInstancedMesh&&e.dispose()}),this.book.clear(),this.spreads=[],this.eye=null}colours(t){let e=(t?.facts?.colors||[]).map(c=>c.v),n=e.filter(c=>nr(c)>.28&&Qe(c)>.1&&Qe(c)<.93).sort((c,h)=>nr(h)*(1-Math.abs(Qe(h)-.45))-nr(c)*(1-Math.abs(Qe(c)-.45))),s=[...n],r=c=>s.every(h=>Math.hypot(h[0]-c[0],h[1]-c[1],h[2]-c[2])>46);for(let c of[...t?.seen||[],...e.filter(h=>Qe(h)>.06&&Qe(h)<.9)])s.length<5&&r(c)&&s.push(c);for(let c of[[24,70,214],[255,180,46],[214,44,30],[20,104,92],[122,22,52]])s.length<5&&r(c)&&s.push(c);let a=[...s].sort((c,h)=>Qe(c)-Qe(h))[0],o=[...s].sort((c,h)=>Qe(h)-Qe(c))[0],l=t?n[0]||(t.seen||[])[0]||e.find(c=>Qe(c)<.5)||a:[22,60,200];return{all:s,dark:a,light:o,cover:l,night:Pe(Pe(l,[10,12,46],.72),[16,6,20],.35),seen:e.slice(0,5),pick:c=>s[(c%s.length+s.length)%s.length]}}cover(t,e,n){let{W:s,D:r,tall:a}=this,o=n.top+0,l={metal:!0},c=[235,180,96],h=(L,M,E,S=0)=>(L.rotation.x=-Math.PI/2,L.position.set(M,o+S,E),n.g.add(L),L),d=(L,M)=>{let E=s+.48-L*2,S=r+.24-L*2,x=Eh(E,S,.35),y=Eh(E-M*2,S-M*2,.28),A=new On(y.getPoints(8).map(Q=>new it(Q.x,Q.y+M)));return x.holes.push(A),oe(new ei(x,{depth:.035,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),Xt(c,l))};h(d(.36,.07),0,r+.24-.36-.02),h(d(.56,.03),0,r+.24-.56-.02);let u=a?1.75:1.85;this.eye=h(af(u,Pe(e.cover,[0,0,0],.18),this.iris),0,r*(a?.255:.245),.01);let f=(L,M,E,S)=>{let x=Sl(L,M,E,1);if(!x)return 0;x.g.scale(1,1,.2/x.dep),x.g.translate(0,0,.1);let y=oe(x.g,Xt(c,l));return h(y,0,S,0),x.h},p=t?t.facts.name&&t.facts.name.length<25?t.facts.name:t.facts.host.replace(/\.[a-z.]{2,6}$/,""):"a website",_=r*(a?.565:.555);f("Once upon",s*(a?.6:.46),a?.62:.86,_);let m=s*.8,g=a?1.95:2.35,v=Sl(p,m,g,t?2:1);if(v&&(v.g.scale(1,1,.26/v.dep),v.g.translate(0,0,.13),h(oe(v.g,Xt(c,l)),0,_+(a?.4:.36)+v.h)),a){let L=Sl("by Umang Saija",s*.42,.2,1);L&&(L.g.scale(1,1,.06/L.dep),L.g.translate(0,0,.03),h(oe(L.g,Xt(c,l)),0,r*.925))}}page(t,e,n=0,s=null){let[a,o]=ai(this.W*96,this.D*96);o.fillStyle=ri(t),o.fillRect(0,0,a.width,a.height),e?.(o,a.width,a.height,96);let l={color:t,map:hs(a),glow:n};if(s){let[c,h]=ai(this.W*96/2,this.D*96/2);h.fillStyle="#000",h.fillRect(0,0,c.width,c.height),h.scale(.5,.5),s(h,a.width,a.height,96),l.lights=hs(c)}return l}sky(t,e=!0){let n=(r,a,o,l)=>{for(let c=0;c<150;c++){let h=Math.abs(Math.sin(c*127.1)*43758.5)%1,d=Math.abs(Math.sin(c*311.7)*24634.6)%1,u=(Math.abs(Math.sin(c*74.7))*2.6+.9)*l;r.beginPath(),r.arc(h*a,d*o*.86,u,0,qe),r.fill()}},s=(r,a,o)=>{r.beginPath(),r.arc(a*(this.tall?.78:.84),o*.2,o*.085,0,qe),r.fill()};return this.page(t.night,(r,a,o)=>{let l=r.createLinearGradient(0,0,0,o);l.addColorStop(0,ri(Pe(t.night,[0,0,8],.35))),l.addColorStop(.62,ri(t.night)),l.addColorStop(1,ri(Pe(t.night,[255,130,60],.42))),r.fillStyle=l,r.fillRect(0,0,a,o),r.fillStyle="#ffe9c8",n(r,a,o,1),e&&s(r,a,o)},2.1,(r,a,o)=>{let l=r.createLinearGradient(0,o*.5,0,o);l.addColorStop(0,"#000"),l.addColorStop(1,ri(Pe(t.night,[255,120,50],.5),.3)),r.fillStyle=l,r.fillRect(0,0,a,o),r.fillStyle="#ffdca0",n(r,a,o,1.25),e&&(r.fillStyle="#ffe8c4",s(r,a,o))})}sign(t,e,n,s,r=.26){let a=ki(t);if(!a)return null;if(nf(a.c)){let[o,l]=ai(a.w+60,a.h+46),c=Qe(n.dark)>.4?zi:Pe(n.dark,[0,0,0],.25);l.fillStyle=ri(c),l.beginPath(),l.roundRect?l.roundRect(0,0,o.width,o.height,18):l.rect(0,0,o.width,o.height),l.fill(),l.drawImage(ki(t,{edge:1}).c,40,33,a.w-20,a.h-20),a={c:o,w:o.width,h:o.height,r:o.width/o.height}}return bl(a,Math.min(e,s*a.r),r)}item(t,e=0,n={}){return{o:t,delay:e,...n}}shop(t,e){let{W:n,D:s,tall:r}=this,a=t.pieces,o=[],l=e.cover,c=e.pick(1),h=e.pick(2),d=r?6.2:7.9,u=r?4.3:4.55,f=2.1,p=.5,_=p+f,m=Qe(l)>.86?Pe(l,c,.2):l,g=Qe(m)>.55?Pe(e.dark,[0,0,0],.2):cn,v=ue(),L=d-.9,M=u-1.25,E=.55,S=Eh(d,u,.06),x=new On([[-L/2,E],[L/2,E],[L/2,E+M],[-L/2,E+M]].map(I=>new it(...I)));if(S.holes.push(x),v.add($t(sf(S,m,{t:.22,ao:1.2}),0,0,_-.22),$t(Qn(.2,u,f-.2,m,{ao:1.2}),-d/2+.1,0,p+f/2-.1),$t(Qn(.2,u,f-.2,m,{ao:1.2}),d/2-.1,0,p+f/2-.1),$t(Qn(d,.2,f,m),0,u-.2,p+f/2)),a.hero){let I=ki(a.hero,{solid:!0,most:1400}),O=L/M,[V,B]=ai(1280,1280/O),W=Math.max(V.width/I.w,V.height/I.h);B.drawImage(I.c,(V.width-I.w*W)/2,(V.height-I.h*W)*.4,I.w*W,I.h*W);let z=new _e(new We(L,M),Xt(null,{map:hs(V),glow:.62}));z.position.set(0,E+M/2,_-.55),v.add(z,$t(Qn(L,.08,.5,g),0,E-.04,_-.28),$t(Qn(L+.1,.34,.5,Pe(m,[0,0,0],.2)),0,.1,_-.2))}{let I=[];I.push(new Ie(L+.1*2,.1,.16).translate(0,E-.1/2,0),new Ie(L+.1*2,.1,.16).translate(0,E+M+.1/2,0),new Ie(.1,M,.16).translate(-L/2-.1/2,E+M/2,0),new Ie(.1,M,.16).translate(L/2+.1/2,E+M/2,0)),v.add($t(oe(nn(I),Xt(g)),0,0,_+.06))}v.add($t($m(d+.3,.62,1.05,r?11:15,cn,Qe(c)>.9?l:c),0,E+M+.52,_+.02)),o.push(this.item(v,0));let y=ue($t(Qn(d+.4,.26,f+.4,g),0,u,p+f/2)),A=[];for(let I=0,O=r?15:21;I<O;I++)A.push([(I/(O-1)-.5)*(d+.1),u+.36,_+.1]);y.add(tr(A,.085));let Q=a.logo&&ki(a.logo,{edge:8});{let I=Q,O=r?1:1.15;if(I){let V=nf(I.c),B=Math.min(O*.62*I.r,d*.62),W=B+.8,z=u+.5,J=V?Qe(e.dark)>.4?zi:Pe(e.dark,[0,0,0],.3):cn,rt=ue(oe(new Bi(W,O,.24,2,.06).translate(0,O/2,0),Xt(J)),$t(bl(I,B,.14),0,(O-B/I.r)/2,.2)),ht=[],Ct=Math.round(W/.34),q=3;for(let st=0;st<=Ct;st++)ht.push([-W/2+st/Ct*W,0,.13]);for(let st=1;st<q;st++)ht.push([W/2,st/q*O,.13]);for(let st=Ct;st>=0;st--)ht.push([-W/2+st/Ct*W,O,.13]);for(let st=q-1;st>0;st--)ht.push([-W/2,st/q*O,.13]);rt.add(tr(ht,.07)),y.add($t(rt,0,z,_-.5),$t(Qn(.12,.5,.12,g),-W*.3,u+.1,_-.55),$t(Qn(.12,.5,.12,g),W*.3,u+.1,_-.55))}}if(o.push(this.item(y,.16)),a.head){let I=this.sign(a.head,r?n*.7:n*.5,e,r?1.75:1.8,.34);I&&(I.position.set(r?0:-n*.1,.16,s-(r?2.6:2.35)),I.rotation.y=r?0:.1,o.push(this.item(I,.34)))}let R=n/2-.55;o.push(this.item($t(rf(r?3.3:3.5,zi,0),-R,0,s-3.2),.28),this.item($t(rf(r?3.3:3.5,zi,0),R,0,s-3.2),.32)),(a.button||[]).slice(0,2).forEach((I,O)=>{let V=ki(I,{edge:9});if(!V)return;let B=Math.min(r?1.75:2.3,.78*V.r),W=O?-1:1,z=W*(R-B/2-.12),J=s-3.2,rt=2.35,ht=ue($t(bl(V,B,.12),0,-B/V.r-.16,0),$t(Qn(B*.9,.05,.05,zi),0,0,0),$t(Qn(.03,.18,.03,zi),-B*.36,-.17,0),$t(Qn(.03,.18,.03,zi),B*.36,-.17,0));o.push(this.item($t(ue(ht),z,rt,J),.42+O*.06,{sway:ht,k:O}))}),o.push(this.item($t(El(1.5,.75,.8,3,1,Pe([26,104,70],e.dark,.25)),-d/2-(r?-.3:.85),0,_+(r?.55:.1)),.22),this.item($t(El(1.5,.75,.8,3,2,Pe([26,104,70],e.dark,.25)),d/2+(r?-.3:.85),0,_+(r?.55:.1)),.26));let P=(I,O,V,B)=>{let W=wl(.62,Pe([30,122,82],h,.15),1.18);W.position.y=1.5;let z=ue(oe(new Oe(.06,.09,1.1,8).translate(0,.55,0),Xt([92,52,34])),W);z.scale.setScalar(V),o.push(this.item($t(z,I,0,O),B,{combs:[W]}))};return r||(P(-n/2+.8,1.5,1.25,.3),P(n/2-.8,1.7,1.05,.36)),{id:"door",wall:this.sky(e),floor:this.page([70,58,66],(I,O,V,B)=>{I.fillStyle="#5b4c57",I.fillRect(0,0,O,V);for(let W=0;W<40;W++)for(let z=-1;z<40;z++){let J=34+14*Math.abs(Math.sin(z*7.3+W*3.1));I.fillStyle=`rgba(${W%2?255:230},${210+J/4},200,${.05+.1*Math.abs(Math.sin(z*12.7+W*4.1))})`,I.beginPath(),I.roundRect?I.roundRect(z*B*.5+W%2*B*.25+2,W*B*.32+2,B*.5-4,B*.32-4,6):I.rect(z*B*.5,W*B*.32,B*.46,B*.28),I.fill()}I.fillStyle=ri(Pe(cn,l,.1),.9),I.fillRect(0,V-B*.42,O,B*.1)}),items:o,lights:[[0,3.1,_+1.3,26,[1,.66,.34]],[-R,3.6,s-3,17,[1,.62,.28]],[R,3.6,s-3,17,[1,.62,.28]]]}}ride(t,e){let n=(t.pieces.pic||[]).map(L=>ki(L,{solid:!0,most:700})).filter(Boolean).slice(0,7);if(n.length<2)return null;for(;n.length<5;)n.push(n[n.length%2]);let{W:s,D:r,tall:a}=this,o=[],l=e.cover,c=Qe(e.pick(1))>.9?e.pick(2):e.pick(1),h=a?3:3.45,d=r/2+.15,u=a?5.1:5.2,f=n.length,p=ue(),_=ue($t(oe(new Oe(h+.35,h+.5,.42,48).translate(0,.21,0),Xt(Pe(l,[0,0,0],.15))),0,0,0),$t(oe(new Oe(h+.15,h+.15,.12,48).translate(0,.48,0),Xt(Pe([226,190,146],l,.12))),0,0,0)),m=(L,M,E)=>Array.from({length:E},(S,x)=>[Math.cos(x/E*qe)*L,M,Math.sin(x/E*qe)*L]);_.add(tr(m(h+.42,.22,30),.08));{let M=[[],[]];for(let E=0;E<12;E++)M[E%2].push(new Oe(.62,.62,u-.5,3,1,!0,E/12*qe,qe/12).translate(0,u/2+.2,0));p.add(...M.map((E,S)=>oe(nn(E),Xt(S?l:cn))))}{let L=a?16:20,M=[[],[]],E=[[],[]],S=h+.75;for(let y=0;y<L;y++){let A=y/L*qe,Q=qe/L;M[y%2].push(new Ar(S,1.35,3,1,!0,A,Q).translate(0,u+.675+.25,0));let R=[],U=[],P=6;for(let O=0;O<=P;O++){let V=A+Q*O/P,B=Math.sin(V)*S,W=Math.cos(V)*S;if(R.push(B,u+.25,W,B,u-.12-Math.sin(O/P*Math.PI)*.28,W),O<P){let z=O*2;U.push(z,z+1,z+2,z+1,z+3,z+2)}}let I=new we;I.setAttribute("position",new ce(R,3)),I.setIndex(U),I.computeVertexNormals(),E[y%2].push(I)}p.add(...M.map((y,A)=>oe(nn(y),Xt(A?c:cn))),...E.map((y,A)=>oe(nn(y),Xt(A?cn:c)))),p.add(tr(m(S+.02,u+.27,34),.085));let x=wl(.42,l,1);x.position.y=u+1.95,p.add(x),this.tip=x}let g=n.map((L,M)=>{let E=a?1.7:2,S=Math.min(E,2.35*L.r),x=qm(L,S,{back:!0,rim:.08,glow:.2}),y=x.userData.h,A=ue($t(x,0,-y/2,0),$t(oe(new Oe(.045,.045,u-.6,8),Xt([235,180,96],{metal:!0})),0,0,-.12)),Q=M/f*qe,R=ue($t(A,0,0,h-.35));return R.rotation.y=Q,A.position.y=u/2+.15,A.userData.y=A.position.y,p.add(R),A});_.add(p);let v=t.pieces.pic.length;return o.push(this.item($t(_,0,0,d),0,{spin:p,cards:g,combs:[this.tip]})),a||[-1,1].forEach((L,M)=>{let E=[],S=[];[[0,0,1],[.7,.5,.7],[-.5,.7,.55]].forEach(([x,y,A],Q)=>{let R=wl(.55*A,e.pick(M+Q),1.15);R.position.set(x*L,1.5+A*1.7,y);let U=oe(new Oe(.012,.012,1.4+A*1.7,4).translate(0,(1.4+A*1.7)/2,0),Xt(cn));U.position.set(x*L,0,y),E.push(R,U),S.push(R)}),o.push(this.item($t(ue(...E),L*(s/2-.95),0,r*.62),.3+M*.08,{combs:S,bob:1}))}),{id:"shelves",count:v,wall:this.sky(e,!1),floor:this.page(Pe(c,[20,8,14],.35),(L,M,E)=>{L.save(),L.translate(M/2,E*.51);for(let S=0;S<36;S++)L.rotate(qe/36),L.fillStyle=S%2?ri(cn,.2):ri(zi,.16),L.beginPath(),L.moveTo(0,0),L.lineTo(M,-M*.0875),L.lineTo(M,M*.0875),L.fill();L.restore()}),items:o,lights:[[s*.3,5.4,d+7.5,34,[1,.78,.52]],[-s*.46,3.2,r*.95,13,[1,.5,.3]],[0,u-.2,d,9,[1,.66,.32]]]}}garden(t,e){let{W:n,D:s,tall:r}=this,a=[],o=[...e.seen.filter(p=>Qe(p)<.97&&Qe(p)>.05),...e.all].filter((p,_,m)=>m.findIndex(g=>Math.hypot(g[0]-p[0],g[1]-p[1],g[2]-p[2])<24)===_),l=p=>{let[_,m]=ai(300,110);return m.fillStyle="#FFFAF1",m.beginPath(),m.roundRect?m.roundRect(4,4,292,102,16):m.rect(4,4,292,102),m.fill(),m.fillStyle=ri(p),m.fillRect(22,24,62,62),m.fillStyle="#2A0508",m.font="700 37px 'Saija Text', sans-serif",m.textBaseline="middle",m.fillText(`#${p.map(g=>g.toString(16).padStart(2,"0")).join("").toUpperCase()}`,100,57),bl({c:_,w:300,h:110,r:300/110},1.28,.07)},c=r?[[0,1.6,4.7,1.25],[-2.3,1.5,3.3,.98],[2.35,1.7,3,.95],[-1.35,3.1,1.75,.66],[1.7,3.3,1.55,.62]]:[[0,1.9,4.6,1.42],[-3,1.7,3.5,1.16],[3.15,1.6,3.7,1.2],[-5,2.9,2.3,.86],[5.05,2.8,2.1,.84],[-1.55,3.2,1.75,.66],[1.75,3.1,1.6,.62]],h=new xn;h.moveTo(0,0),h.bezierCurveTo(.35,.12,.62,.42,.95,.5),h.bezierCurveTo(.62,.62,.2,.5,0,0),c.forEach(([p,_,m,g],v)=>{let L=o[v%o.length],M=wl(g,L,.92),E=[new Oe(.045,.07,m,8).translate(0,m/2,0).toNonIndexed()];for(let x=0;x<2;x++)E.push(new ei(h,{depth:.04,bevelEnabled:!1}).rotateY(x?Math.PI+.5:.4).translate(0,m*(.25+.22*x),0));M.position.y=m;let S=ue(oe(nn(E.map(x=>{for(let y of Object.keys(x.attributes))y!=="position"&&y!=="normal"&&x.deleteAttribute(y);return x})),Xt([38,122,84],{ao:.6})),M);if(v<Math.min(o.length,r?3:5)){let x=l(L);x.position.set(0,m-g*.92-.52,g*.25+.1),x.rotation.z=(v%2?1:-1)*.05,S.add(x)}S.position.set(p,0,_),a.push(this.item(S,.05+v*.07,{combs:[M],sway:S,k:v,soft:1}))}),a.push(this.item($t(El(n*.96,.85,1.1,r?7:12,2.2,[22,84,58]),0,0,.65),0),this.item($t(El(n*.9,.42,.7,r?9:16,5.1,[34,112,74]),0,0,s-.6),.1));let d=(t.pieces.words||[]).slice(0,2),u=r?[[0,5.3,.9],[0,6.75,.2]]:[[-n*.235,5.3,.16],[n*.245,5.9,.16]];d.forEach((p,_)=>{let m=this.sign(p,r?n*.78:n*.44,e,r?1.05:1.3,.3);if(!m)return;let[g,v,L]=u[_];m.position.set(g,L,v),m.rotation.y=r?0:-g*.035,a.push(this.item(m,.3+_*.09))});let f=new xn;f.moveTo(0,0),f.bezierCurveTo(.1,.5,.62,.62,.6,.22),f.bezierCurveTo(.58,.02,.3,0,.12,-.02),f.bezierCurveTo(.42,-.1,.42,-.42,.2,-.4),f.bezierCurveTo(.06,-.36,.02,-.14,0,0);for(let p=0;p<(r?4:7);p++){let _=new Fr(f,8),m=Xt(o[(p+1)%o.length],{glow:.22}),g=oe(_,m),v=oe(_,m);v.scale.x=-1;let L=ue(g,v);L.scale.setScalar(.7),a.push(this.item(ue(L),.5,{fly:L,wings:[g,v],k:p}))}return{id:"words",wall:this.sky(e),floor:this.page([24,70,50],(p,_,m)=>{for(let g=0;g<2600;g++){p.strokeStyle=g%3?"rgba(120,210,140,.20)":"rgba(6,30,20,.3)",p.lineWidth=2;let v=Math.abs(Math.sin(g*12.98)*43758)%1*_,L=Math.abs(Math.sin(g*78.2)*2434)%1*m;p.beginPath(),p.moveTo(v,L),p.lineTo(v+Math.sin(g)*7,L-16),p.stroke()}}),items:a,lights:[[0,4.2,s*.7,26,[1,.78,.5]],[-n*.36,2.2,s*.6,14,[1,.6,.36]],[n*.36,2.4,s*.6,14,[.7,.8,1]]]}}city(t,e){let n=t.pieces.long;if(!n)return null;let{W:s,D:r,tall:a}=this,o=ki(n,{solid:!0,most:3840});if(!o)return null;let l=a?2.35:2.7,c=Math.min(a?15:14.5,l*o.h/o.w),h=c*o.w/l/o.h,d=Math.max(4,Math.round(c/1.05)),u=c/d,f=hs(o.c),p=ue(),_=[],m=Xt(null,{map:f,side:wn,glow:.42});for(let M=0;M<d;M++){let E=[];for(let x=0;x<4;x++){let y=new We(l,u*.985).translate(0,u/2,l/2).rotateY(x*Math.PI/2),A=y.attributes.uv;for(let Q=0;Q<A.count;Q++)A.setY(Q,1-h+(M+A.getY(Q))/d*h);E.push(y)}let S=ue(oe(nn(E),m),$t(oe(new Ie(l+.16,.07,l+.16),Xt(cn)),0,u,0));S.userData.i=M,p.add(S),_.push(S)}let g=ue($t(Qn(l*.62,.4,l*.62,e.cover),0,0,0),$t(oe(new Oe(.03,.05,1.5,6).translate(0,.75,0),Xt(cn)),0,.4,0),$t(tr([[0,0,0]],.13,{run:0,color:[1.4,.16,.08]}),0,1.95,0));p.add(g),this.high=c+1.4;let v=[this.item($t(p,0,0,r*.47),0,{floors:_,seg:u,roof:g})],L=(M,E,S,x,y,A,Q)=>{let R=new Map,U=[];for(let I=0;I<M;I++){let O=A/M,V=-A/2+O*(I+.5);if(Math.abs(V)<l*.5+O*.5+.1&&Math.abs(E-r*.47)<l*.5+.9)continue;let B=S+(x-S)*Math.abs(Math.sin(y*3.1+I*2.3)),W=O*.82,z=.7+.35*Math.abs(Math.sin(I*5+y)),J=Pe(e.pick(I+y),[16,8,24],.3),rt=J.join();R.has(rt)||R.set(rt,[J,[]]),R.get(rt)[1].push(new Ie(W,B,z).translate(V,B/2,E)),I%3===0&&R.get(rt)[1].push(new Ie(W*.5,.3,z*.5).translate(V,B+.15,E));let ht=Math.max(2,Math.round(W/.3));for(let Ct=.32;Ct<B-.2;Ct+=.36)for(let q=0;q<ht;q++)Math.abs(Math.sin(I*31+q*7.7+Ct*53+y))<.34||U.push(new We(W/ht*.52,.17).translate(V+(q+.5-ht/2)*W/ht,Ct,E+z/2+.008))}let P=ue(...[...R.values()].map(([I,O])=>oe(nn(O),Xt(I,{ao:1.4}))));U.length&&P.add(new _e(nn(U),Xt([255,196,104],{glow:1.7}))),v.push(this.item(P,Q))};L(a?7:12,1,2.2,4.8,1,s*.97,.06),L(a?7:12,2.4,1.4,3.4,2,s*.97,.14),L(a?6:10,r-2.9,.9,2.3,4,s*.97,.22),L(a?6:11,r-1.45,.5,1.25,7,s*.95,.3);for(let M=0;M<4;M++){let E=[];for(let[y,A,Q]of[[0,0,.6],[.62,-.1,.44],[-.62,-.08,.46],[.2,.3,.42]])E.push(new Oe(Q,Q,.16,22).rotateX(Math.PI/2).translate(y,A,Math.abs(y)*.1));let S=oe(nn(E),Xt(cn)),x=ue(S);v.push(this.item(x,.45,{cloud:S,k:M,hi:c}))}{let M=new we;M.setAttribute("position",new ce([0,0,.7,-.55,.06,-.55,-.07,.02,-.5,0,0,.7,.07,.02,-.5,.55,.06,-.55,0,0,.7,-.07,.02,-.5,0,-.24,-.5,0,0,.7,0,-.24,-.5,.07,.02,-.5],3)),M.computeVertexNormals();let E=oe(M,Xt(cn,{glow:.15}));v.push(this.item(ue(E),.4,{plane:E,hi:c,r:l*1.15}))}return{id:"tower",wall:this.sky(e),floor:this.page(Pe(e.night,[30,20,40],.4),(M,E,S,x)=>{M.fillStyle="rgba(255,214,150,.55)";for(let y of[.23,.56,.8])for(let A=0;A<40;A++)M.fillRect(A*x*.5,S*y,x*.26,5)}),items:v,lights:[[0,2.6,r*.47+4.4,13,[1,.66,.36]],[-3.4,1.6,r*.6,14,[1,.55,.26]],[3.4,1.6,r*.6,14,[1,.55,.26]]]}}plot(t){let{W:e,D:n,tall:s}=this,r=[],a=s?2.35:2.75,o=af(a,[150,24,48],this.iris);o.position.set(0,a*.72+(s?1.15:.75),1.35);let l=ue(o,$t(oe(new Oe(a*.3,a*.46,s?1.05:.7,24).translate(0,(s?1.05:.7)/2,0),Xt(cn)),0,0,1),(()=>{let f=new xn().absellipse(0,0,a*1.2,a*.82,0,qe);return $t(sf(f,[255,243,226],{t:.22,seg:48}),0,o.position.y,1.1)})());o.position.z=1.36,r.push(this.item(l,.05,{eye:o}));let c=[],h=(f,p)=>{let _=Math.hypot(...f.map((g,v)=>p[v]-g)),m=Math.max(2,Math.round(_/.3));for(let g=0;g<m;g++){let v=(g+.5)/m,L=_/m*.58,M=f.map((S,x)=>S+(p[x]-S)*v),E=Math.abs(p[0]-f[0])>.01?0:Math.abs(p[1]-f[1])>.01?1:2;c.push(new Ie(E===0?L:.045,E===1?L:.045,E===2?L:.045).translate(...M))}},d=(f,p,_,m,g)=>{for(let v of[m,g])h([f,0,v],[f,_,v]),h([p,0,v],[p,_,v]),h([f,_,v],[p,_,v]),h([f,.03,v],[p,.03,v]);for(let v of[f,p])h([v,_,m],[v,_,g]),h([v,.03,m],[v,.03,g])};s?(d(-3.2,-.7,1.5,4.4,6.2),d(.3,3.2,.9,5.2,7)):(d(-5.6,-3.5,3,1.4,3.6),d(3.5,5.6,3.6,1.4,3.4),d(-4.6,-1.4,1.2,5,6.8),d(1.5,4.9,.8,5.2,7)),r.push(this.item(oe(nn(c),Xt([70,130,255],{glow:1.5})),.25));let u=(f,p,_,m)=>{f.strokeStyle="rgba(120,165,255,.34)",f.lineWidth=2;for(let g=0;g*m*.5<p+_;g++)f.beginPath(),f.moveTo(g*m*.5,0),f.lineTo(g*m*.5,_),f.moveTo(0,g*m*.5),f.lineTo(p,g*m*.5),f.stroke()};return{id:"blank",wall:this.page([14,30,92],u),floor:this.page([18,38,110],u),items:r,lights:[[0,3.6,6.2,22,[1,.82,.62]],[-4,2,5,15,[.35,.55,1]],[4,2,5,15,[.35,.55,1]]]}}angles(t,e,n=null,s=0){er.value=s;let r=this.leaves,a=this.spreads,o=Math.min(e,.033),l=this.calm||!e;r.forEach((p,_)=>{p.a=_<a.length?ef*sn(t[_]):0,p.g.rotation.x=-p.a});let c=null,h=0;a.forEach((p,_)=>{let m=r[_].a,g=r[_+1].a,v=m-g>.06&&m>.06;if(p.g.visible=v,p.open=sn((m-g)/ef),!v){p.items.forEach(y=>{y.u=0,y.v=0});return}p.open>h&&(h=p.open,c=p);let L=Math.cos(g),M=Math.sin(g),E=r[_+1].top,S=Math.cos(m),x=Math.sin(m);p.g.matrix.fromArray([1,0,0,0,0,x,S,0,0,M,L,0,0,.26+E*L,-E*M,1]),p.g.matrixWorldNeedsUpdate=!0,p.items.forEach(y=>{let A=cs(.22+y.delay*.8,.62+y.delay*.8,p.open);l?y.u=A:(y.v+=((A-y.u)*120-y.v*11)*o,y.u+=y.v*o);let Q=Math.max(.002,y.u);if(y.o.scale.y=Q,!y.soft){let R=.55+.45*sn(Q);y.o.scale.x=y.o.scale.z=R}if(y.combs&&y.combs.forEach((R,U)=>{R.userData.set(sn((Q-.35)/.65)),R.rotation.y=s*.16+U,y.bob&&(R.position.y+=Math.sin(s*1.1+U*2)*.0016)}),y.sway&&(y.sway.rotation.z=Math.sin(s*1.25+y.k*1.7)*(y.soft?.022:.07)+(y.v||0)*(y.soft?.012:.05)),y.spin&&(y.spin.rotation.y=s*.34,y.cards.forEach((R,U)=>{R.position.y=R.userData.y+Math.sin(s*1.5+U*1.9)*.2})),y.floors){let R=cs(.3,1,p.open)*(p.pull??1),U=0;y.floors.forEach((P,I)=>{let O=sn(R*(y.floors.length*.6+1)-I*.6),V=1-Math.pow(1-O,3);P.position.y=U,P.scale.y=Math.max(.012,V),P.rotation.y=(1-V)*.9*(I%2?1:-1)+Math.sin(s*.5+I*.32)*.016,U+=y.seg*P.scale.y}),y.roof.position.y=U,this.peak=U}if(y.fly){let R=y.k,U=s*(.42+.07*R)+R*2.1;y.fly.position.set(Math.sin(U)*this.W*(.18+.035*R),3.6+Math.sin(U*1.7+R)*1.3+R%3*.7,3.6+Math.cos(U*1.3)*2),y.fly.rotation.set(-.7,Math.cos(U)*1,0);let P=Math.sin(s*11+R*2)*.95;y.wings[0].rotation.y=-P,y.wings[1].rotation.y=P}if(y.cloud){let R=y.k,U=R*1.7+s*.06;y.cloud.position.set(Math.cos(U)*(this.tall?2.7:4),y.hi*(.52+.13*R),this.D*.47+Math.sin(U)*2.6)}if(y.plane){let R=s*.62,U=Math.min(this.peak||1,y.hi)*(.62+.28*Math.sin(s*.21));y.plane.position.set(Math.cos(R)*y.r*1.35,U,this.D*.47+Math.sin(R)*y.r*1.35),y.plane.rotation.set(0,-R,Math.sin(s)*.15-.35)}y.eye&&y.eye.userData.tick(l?.02:e,s,n,1-sn((Q-.5)*2.2))})}),this.eye&&(this.eye.visible=r[0].a<1.5,this.eye.userData.tick(e||.016,s,n,0));let d=l?1:1-Math.pow(.02,e),u=c&&h>.1?c.lights:[[0,this.thick*.62+.3,this.D+.55,15,[1,.6,.26]],[-this.W/2-.5,.6,this.D*.5,11,[1,.56,.24]],[this.W/2+.5,.6,this.D*.5,11,[1,.56,.24]]],f=c&&h>.1?cs(.1,.7,h):.9+.12*Math.sin(s*2.3)+(this.glowT||0);this.pt.forEach((p,_)=>{let[m,g,v,L,M]=u[_];p.position.lerp(new F(m,g,v),d),p.intensity+=(L*.36*f-p.intensity)*d,p.color.lerp(new Nt(...M),d)}),this.stars.children.forEach(p=>{p.children[0].rotation.y=s*.25+p.userData.k,p.rotation.z=Math.sin(s*.4+p.userData.k)*.02})}fly(t,e){let n=ki(t,{edge:8,solid:t.kind==="hero"||t.kind==="pic",most:520});if(!n)return;let s=this.tall,r=Math.min(t.kind==="hero"?s?4.4:5.4:s?3.6:4.4,(s?2.6:2.5)*n.r),a=new _e(new We(r,r/n.r,14,6),Xt(null,{map:hs(n.c),cut:!0,glow:.1}));a.castShadow=!0;let o=a.geometry.attributes.position;a.userData={t:0,i:e,s:e%2?1:-1,base:o.array.slice()},a.visible=!1,this.air.add(a)}flight(t,e){let n=0;for(let s of[...this.air.children]){let r=s.userData;r.t+=t*.46;let a=r.t,o=this.tall,l=o?5.2:6.2,c=cs(0,.42,a),h=cs(.62,1,a),d=[r.s*(o?9:15),l+5,-3],u=[r.s*(o?.5:2.1)*Math.sin(r.i*2.1+1),l+Math.sin(r.i)*.5,o?6.4:7.2],f=[0,this.thick*.55,this.D+.2];s.visible=!0,s.position.set(yi(yi(d[0],u[0],c),f[0],h),yi(yi(d[1],u[1],c),f[1],h*h),yi(yi(d[2],u[2],c),f[2],h)),s.rotation.set(yi(-.55,-1.45,h)+(1-c)*1.4,r.s*(1-c)*2.4+Math.sin(e*1.6+r.i)*.12,r.s*.06+(1-c)*r.s),s.scale.set(1-h*.55,1-h*.86,1);let p=s.geometry.attributes.position,_=r.base;for(let m=0;m<p.count;m++)p.setZ(m,Math.sin(_[m*3]*1.5+e*7+r.i)*(.05+.22*(1-c)+.2*h));p.needsUpdate=!0,n=Math.max(n,cs(.86,1,a)),a>=1.02&&(this.air.remove(s),s.geometry.dispose(),s.material.map.dispose(),s.material.dispose())}return this.glowT+=(n*1.7-(this.glowT||0))*(1-Math.pow(.02,t)),this.air.children.length}draw(){let{r:t,cam:e,scene:n}=this;if(e.updateMatrixWorld(),this.TU.uRk.value){let s=this.vc,r=e.position,a=new F;e.getWorldDirection(a),s.position.set(r.x,-r.y,r.z),s.up.set(0,-1,0),s.lookAt(r.x+a.x,-(r.y+a.y),r.z+a.z),s.projectionMatrix.copy(e.projectionMatrix),s.projectionMatrixInverse.copy(e.projectionMatrixInverse),s.updateMatrixWorld(),this.TU.uRM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),this.table.visible=!1;let o=t.shadowMap.autoUpdate;t.setRenderTarget(this.ref),t.clear(),t.render(n,s),t.shadowMap.autoUpdate=!1,this.table.visible=!0,t.setRenderTarget(this.lens.a),t.clear(),t.render(n,e),t.shadowMap.autoUpdate=o}else t.setRenderTarget(this.lens.a),t.clear(),t.render(n,e);this.lens.end(this.focus,this.dof??2.6)}end(){this.clear(),this.lens.free(),this.ref.dispose(),this.r.dispose(),this.r.forceContextLoss?.()}};var t4=22.857142857,e4=["pad","pulse","piano","drums"],n4=["open","name","bloom","hit0","hit1","hit2","shut","final"],Cl=(i,t,e)=>Math.min(1,Math.max(0,(e-i)/(t-i))),Il=class{constructor({dir:t="/premiere/sound/",layers:e=e4,ones:n=n4,loops:s={projector:4},loop:r=t4}={}){Object.assign(this,{dir:t,layers:e,ones:n,loops:s,loop:r}),this.on=!1,this.raw={},this.buf={},this.lay={},this.done={},this.live=new Set,this.rate=1}fetch(){if(this.got)return this.got;let t=async e=>{for(let n=0;n<2;n++)try{let s=await fetch(`${this.dir}${e}.mp3`);if(s.ok){this.raw[e]=await s.arrayBuffer();return}}catch{}};return this.all=[...this.ones.slice(0,2),...this.layers,...Object.keys(this.loops),...this.ones.slice(2)],this.got=Promise.all(this.all.map(t)),this.got}toggle(){this.on=!this.on,this.on?this.start():this.x&&(this.out.gain.setTargetAtTime(0,this.x.currentTime,.12),clearTimeout(this.off),this.off=setTimeout(()=>{this.on||this.x.suspend()},700))}async start(){clearTimeout(this.off);let t=window.AudioContext||window.webkitAudioContext;if(!t){this.on=!1;return}if(!this.x){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let r=this.x=new t,a=r.createDynamicsCompressor();a.threshold.value=-10,a.ratio.value=5,a.attack.value=.004,a.release.value=.22,this.out=r.createGain(),this.out.gain.value=0,this.room=r.createBiquadFilter(),this.room.type="lowpass",this.room.frequency.value=19e3,this.room.connect(a),a.connect(this.out),this.out.connect(r.destination),this.hid=()=>{document.hidden?r.suspend():this.on&&r.resume()},document.addEventListener("visibilitychange",this.hid)}let e=this.x;e.resume(),this.out.gain.cancelScheduledValues(e.currentTime),this.out.gain.setTargetAtTime(.95,e.currentTime,.25),await this.fetch();let n=r=>this.buf[r]||!this.raw[r]?null:new Promise(a=>{e.decodeAudioData(this.raw[r],o=>{this.buf[r]=o,delete this.raw[r],a()},()=>a())});if(await Promise.all(this.all.map(n)),this.lay[this.layers[0]]||this.dead)return;let s=e.currentTime+.06;for(let r of[...this.layers,...Object.keys(this.loops)]){let a=this.buf[r];if(!a)continue;let o=e.createBufferSource(),l=e.createGain();o.buffer=a,o.loop=!0,o.loopStart=.12,o.loopEnd=.12+(this.loops[r]||this.loop),l.gain.value=0,o.connect(l),l.connect(this.room),o.start(s,.2),this.lay[r]={s:o,g:l,v:0}}this.rate=1}hit(t,e=1,n=0){let s=this.buf[t];if(!s||!this.on||!this.lay[this.layers[0]])return;let r=this.x,a=r.createBufferSource(),o=r.createGain();a.buffer=s,o.gain.value=e,a.connect(o),o.connect(this.room),a.start(r.currentTime+n),this.live.add(a),a.onended=()=>this.live.delete(a)}again(){this.done={}}mix(t,e,n=.5){let s=this.lay[t];s&&Math.abs(s.v-e)>.004&&(s.v=e,s.g.gain.setTargetAtTime(e,this.x.currentTime,n))}motor(t){let e=this.x,n=e.currentTime;if(t!==this.ran){this.ran=t;for(let s in this.lay){let r=this.lay[s].s.playbackRate;r.cancelScheduledValues(n),r.setValueAtTime(r.value,n),r.linearRampToValueAtTime(t?1:.32,n+(t?.45:.8))}this.live.forEach(s=>{try{s.playbackRate.linearRampToValueAtTime(t?1:.32,n+.7)}catch{}}),this.room.frequency.cancelScheduledValues(n),this.room.frequency.setTargetAtTime(t?19e3:240,n,t?.16:.22),this.out.gain.cancelScheduledValues(n),this.out.gain.setTargetAtTime(t?.95:0,n+(t?0:.35),t?.18:.25)}}follow({p:t,P:e,open:n,opening:s,run:r,works:a}){let o=(m,g,v)=>{g&&!this.done[m]?(this.done[m]=1,v&&v()):!g&&this.done[m]&&(this.done[m]=0)},l=this.p0??t,c=Math.abs(t-l)<.12;this.p0=t,o("open",s,()=>this.hit("open",.8)),o("name",n>.42,()=>t<.4&&this.hit("name",.85)),o("bloom",t>e.site-.39,()=>c&&this.hit("bloom",.8));for(let m=0;m<a;m++)o(`h${m}`,t>e.show+m*.95-.06,()=>c&&this.hit(`hit${m}`,.7));if(o("shut",t>e.end+.03,()=>c&&this.hit("shut",.8)),o("final",t>e.end+.42,()=>c&&this.hit("final",.9)),!this.on||!this.lay.pad)return;this.motor(r);let h=Cl(e.show-.16,e.show-.02,t),d=Cl(e.end+.3,e.end+.42,t),u=Cl(e.site-.1,e.site+.35,t),f=Cl(e.pull-.1,e.seat-.1,t),p=s?1:0,_=1-d;this.mix("pad",(.34+.26*p*Math.min(1,n*2)-.22*h)*_,d?.12:.7),this.mix("pulse",.52*f*(1-u)*_,.6),this.mix("piano",.78*u*(1-h)*_,.5),this.mix("drums",a?.74*h*_:0,d||h<1?.14:.3),this.mix("projector",(.3*f-.16*u)*_,.4)}end(){this.dead=!0,this.x&&(document.removeEventListener("visibilitychange",this.hid),this.x.close().catch(()=>{}))}};var Gi=document.querySelector(".pb"),fn=i=>Gi.querySelector(i),J8=Gi.innerHTML,li=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},Si=matchMedia("(prefers-reduced-motion: reduce)").matches,la=matchMedia("(pointer: coarse)").matches,ds=Math.PI/180,i4={bad_url:"That address does not look right. Try something like allbirds.com",slow_down:"That is enough paper for now. Come back in an hour.",blocked:"That website does not let robots in, so I cannot cut it. Try another one.",password:"That website is behind a password.",open:"That website did not open. Check the address.",empty:"There was nothing on that page to cut out.",used_up:"All of today\u2019s paper is used up. New paper arrives at 5:30 in the morning, India time.",busy:"Someone else is folding right now. Try again in a minute.",offline:"No connection. Try again."},s4={logo:"your name",hero:"the big picture",head:"the headline",button:"a button",pic:"a picture",words:"more words",long:"the whole page"},r4=i=>i.toLocaleString("en-US"),a4=i=>`#${i.map(t=>t.toString(16).padStart(2,"0")).join("").toUpperCase()}`,Vt=null,Vi=innerWidth,Ln=innerHeight,ke="idle",Wi=null,Ch=!0,ir="",yn=new Il({dir:"/paper/sound/",layers:["low","top"],ones:["snip","turn0","turn1","pop"],loops:{},loop:25.714285714}),Ul=fn(".pm-q"),ff=()=>{Ul.dataset.on=yn.on?1:0,Ul.setAttribute("aria-label",yn.on?"Turn off the sound":"Turn on the sound"),Ul.setAttribute("aria-pressed",yn.on)};Ul.addEventListener("click",()=>{yn.toggle(),ff()});ff();var cf={},o4=i=>{dn.forEach((t,e)=>{if(ke==="open")for(let[n,s,r,a]of[[`t${e}`,t+.02,`turn${e%2}`,.7],[`p${e}`,t+.5,"pop",.6]]){let o=rn>s;o&&!cf[n]&&rn<s+.25&&yn.hit(r,a),cf[n]=o}}),!(!yn.on||!yn.lay.low)&&(yn.motor(i),yn.mix("low",ke==="open"?.62:.42,.6),yn.mix("top",ke==="open"?.62:ke==="cut"?.3:.16,.8))};try{if(new URLSearchParams(location.search).has("flat"))throw 0;Vt=new Rl(fn("canvas"),{calm:Si,touch:la})}catch{Vt=null,Gi.classList.add("flat")}var dn=[],Xi=0,Fl=[],hn=[],Ol=0,l4=(i,t)=>[Math.sin(i*ds)*Math.cos(t*ds),Math.sin(t*ds),Math.cos(i*ds)*Math.cos(t*ds)],c4=(i,t,e)=>Math.max(i/2/(Math.tan(e*ds/2)*(Vi/Ln)),t/2/Math.tan(e*ds/2)),oi=(i,t,e,n,s,r)=>{let a=l4(t,e),o=c4(n,s,r);return[i[0]+a[0]*o,i[1]+a[1]*o,i[2]+a[2]*o,...i,r]};function Ph(){if(!Vt)return;let i=Vt.tall,t=i?40:34,e=Vt.W,n=Vt.D;hn=[];let s=(r,...a)=>hn.push([r,...a]);s(0,...oi([0,.4,n/2+.1],i?-9:-17,i?47:36,e*(i?1.44:1.42),n*(i?1.5:1.42),t),.13),s(.16,...oi([0,.6,n*.62],i?5:9,i?34:19,e*(i?1.24:1.22),n*1.15,t),.05),Vt.spreads.forEach((r,a)=>{let o=dn[a],l=a%2?1:-1,c=e*(i?1.16:1.2),h=i?13.8:11.8,d=i?3.4:3.1,u=i?.11:.125;if(s(o+.5,...oi([0,d-.3,2.6],-l*13,19,c*1.14,h*1.12,t),u),r.id==="tower"){let f=Math.max(7,Vt.high||7);s(o+.95,...oi([0,2.6,3.8],-24,7,e*.74,7.5,t),u),s(o+1.45,...oi([0,f*.74,3.6],6,3,e*(i?.74:.62),8,t),u),s(o+2.05,...oi([0,f*.44,3.2],27,8,e*1.12,f*1.3+1.8,t),u)}else if(r.id==="blank")s(o+1,...oi([0,i?2.6:2.7,2.2],0,9,c*(i?.92:.98),h*(i?1.1:1.12),t),i?.19:.15);else{let f={door:i?[0,3,3,.92]:[.3,3,2.8,.84],shelves:i?[0,3.5,4.4,.92]:[0,3.2,4.2,.82],words:i?[0,3.4,2.8,.92]:[-.4,3.1,3,.9]}[r.id];s(o+.93,...oi([l*.5,d,2.8],l*19,11,c,h*1.02,t),u),s(o+1.38,...oi([f[0],f[1],f[2]],l*5,7,c*f[3],h*f[3]*1.05,t),u),s(o+1.8,...oi([-l*.4,d,2.9],-l*17,13,c*1,h*1.03,t),u)}}),hn.length>2&&s(99,...hn[hn.length-1].slice(1))}var h4=i=>{let t=0;for(;t<hn.length-2&&i>hn[t+1][0];)t++;if(hn.length<2)return hn[0].slice(1);let e=hn[Math.max(0,t-1)],n=hn[t],s=hn[t+1],r=hn[Math.min(hn.length-1,t+2)],a=s[0]-n[0],o=sn((i-n[0])/a),l=(c,h)=>c*h<=0?0:2*c*h/(c+h);return n.slice(1).map((c,h)=>{let d=h+1,u=(s[d]-n[d])/a,f=t?(n[d]-e[d])/(n[0]-e[0]):0,p=r!==s?(r[d]-s[d])/(r[0]-s[0]):0,_=t?l(f,u)*a:0,m=r!==s?l(u,p)*a:0,g=o*o,v=g*o;return(2*v-3*g+1)*c+(v-2*g+o)*_+(-2*v+3*g)*s[d]+(v-g)*m})},u4=i=>{let t=i/96*.0254;return t>=.995?`${t.toFixed(1)} metres`:`${Math.round(t*100)} centimetres`},pf=(i,t)=>({door:["Once upon a time, there was a front page.",ir==="practice"?"A made-up shop, for practice. Yours would stand here.":`The real ${t.host}, ${Ch?"cut out just now":"cut out today"}.`],shelves:["Its pictures went for a ride.",t.pics===1?"There is one on the page.":`${r4(t.pics)} of them live on that page.`],words:["Its colours grew wild.",`${[...t.colors].map((e,n)=>[e.v,(nr(e.v)>.25?0:/^(255,){2}255$|^(0,){2}0$/.test(String(e.v))?200:100)+n]).sort((e,n)=>e[1]-n[1]).slice(0,3).map(e=>a4(e[0])).join(", ")}${t.fonts[0]&&!/^(system-ui|-apple|ui-|blinkmac|sans-serif|serif|inherit)/i.test(t.fonts[0])?`, written in ${t.fonts[0].replace(/[-_]+/g," ").slice(0,30)}`:""}.`],tower:[`It grew ${u4(t.tall)} tall.`,"That is how far every visitor travels, top to bottom."],blank:["The next chapter is your launch.",""]})[i];function mf(){dn=Vt.spreads.map((t,e)=>.22+e*1.95+(Vt.spreads.findIndex(n=>n.id==="tower")>-1&&e>Vt.spreads.findIndex(n=>n.id==="tower")?.35:0)),Xi=dn[dn.length-1]+1.25,fn(".pb-t").style.height=`${(Xi+1)*100}vh`;let i=fn(".pb-c");i.replaceChildren(),Fl=[],Vt.spreads.forEach((t,e)=>{let[n,s]=pf(t.id,Wi.facts);if(t.id==="blank"){let a=fn(".pb-e");Fl.push({a:dn[e]+.82,b:99,e:a});return}let r=li("div","pb-w");r.append(li("h2","",n),li("p","",s)),i.append(r),Fl.push({a:dn[e]+.72,b:(dn[e+1]??99)+.06,e:r})}),Ph()}var gf=0,hf=performance.now(),rn=0,Hi=0,sr=null,xf=0,_f=0,Pl=0,Dl=0,Ih=0,Qh=0,Ah=0,Hn=!Si,Li=0,Nl=0,ci=-1,bi=0,rr=!1,qi=!1,uf=!1,df="",d4=0,ar=fn(".pm-p"),f4=ar.querySelector(".r"),p4=ar.querySelector("b"),or=()=>{let i=qi?"again":Hn?"stop":"play";i!==df&&(df=i,ar.dataset.m=i,p4.textContent={again:"Again",stop:"Stop",play:"Play"}[i],ar.setAttribute("aria-label",{again:"Open the book again",stop:"Stop the book",play:"Turn the pages"}[i]))};or();var m4=i=>{for(let t=0;t<dn.length;t++){let e=dn[t],n=dn[t+1]??Xi+1;if(i<e)return .22/1.1;if(i<e+.9)return .9/3.3;if(i<n){let s=Vt.spreads[t].id;return(n-e-.9)/(s==="tower"?7.4:s==="blank"?1.4:6.2)}}return .4},vf=()=>Hn&&!qi&&!rr&&!d4&&performance.now()>bi;function g4(i,t){let e=scrollY;ci>=0&&Math.abs(e-ci)>6&&(bi=Math.max(bi,i+1500),ci=-1),vf()?(ci<0&&(Li=e/Ln),Nl+=(m4(Li)-Nl)*(1-Math.pow(.03,t)),Li=Math.min(Xi,Li+Nl*t),scrollTo(0,Li*Ln),ci=scrollY):(Li=e/Ln,ci=-1,Nl=0);let n=rn>Xi-.1;n!==qi&&(qi=n,n?(uf=Hn,Hn=!1):Hn=uf),or(),f4.style.strokeDashoffset=(1-sn(rn/(Xi-.1))).toFixed(4)}function Mf(i){gf=requestAnimationFrame(Mf);let t=Math.min(.06,(i-hf)/1e3||.016);if(hf=i,document.hidden||!Vt||!hn.length)return;if(Hi+=t,ke==="open"){Ol+=t,Ih=Math.min(1,Ih+t*.9),Ol>(Si?0:1.1)&&g4(i,t);let v=sn(ci>=0&&vf()?Li:scrollY/Ln,0,Xi);rn+=(v-rn)*(Si?1:1-Math.pow(.005,t)),Math.abs(v-rn)<4e-4&&(rn=v)}else rn=0;let e=1-Math.pow(.02,t);Pl+=(xf-Pl)*e,Dl+=(_f-Dl)*e,Qh+=((ke==="cut"?.045+.012*Math.sin(Hi*2.4):ke==="idle"?.014+.008*Math.sin(Hi*.9):0)-Qh)*(1-Math.pow(.04,t));let n=Vt.spreads.map((v,L)=>ke==="open"?jd(sn((rn-dn[L])/.9)):0);n[0]=Math.max(n[0],Si?0:Qh),Vt.pull=1,Vt.angles(n,t,la||ke==="cut"?null:[Pl,-Dl],Hi),Vt.flight(t,Hi);let s=h4(rn),r=sr?1-Math.pow(ke==="open"?.0015:.03,t):1;sr=sr?sr.map((v,L)=>v+(s[L]-v)*r):s;let[a,o,l,c,h,d,u,f]=sr,p=Math.hypot(a-c,o-h,l-d),_=Vt.cam,m=Si?[0,0]:la?[Math.sin(Hi*.42)*.8,Math.sin(Hi*.33)*.4]:[Pl*1.3+Math.sin(Hi*.3)*.25,Dl];_.position.set(a+m[0]*p*.045,Math.max(.4,o-m[1]*p*.03),l),_.lookAt(c,h,d),Vt.focus=Math.hypot(_.position.x-c,_.position.y-h,_.position.z-d),Vt.dof=ke==="open"?2.7:2.2,Ah+=((ke==="cut"?1:0)-Ah)*(1-Math.pow(.05,t)),_.fov=u*(1+Ah*(Vt.tall?.16:.14)),_.setViewOffset(Vi,Ln,0,f*Ln,Vi,Ln),Vt.draw(),Vt.pace(t),o4(ke!=="open"||Hn||qi||rr||performance.now()<bi);for(let v of Fl){let L=ke==="open"?Math.min(sn((rn-v.a)/.12),sn((v.b-rn)/.12)):0;L!==v.v&&(v.v=L,v.e.style.opacity=L.toFixed(3),v.e.style.visibility=L>.01?"visible":"hidden",v.e.style.setProperty("--y",`${((1-L)*26).toFixed(1)}px`))}ar.classList.toggle("on",ke==="open")}var x4=()=>{let i=innerWidth,t=innerHeight;if(la&&i===Vi&&Math.abs(t-Ln)<140&&Vt?.w)return;let e=Vt&&Vt.w&&i/t<.8!==Vt.tall;Vi=i,Ln=t,Vt&&(yf(),Vt.size(Vi,Ln),e&&(Vt.make(Wi),Wi&&mf()),Ph(),sr=null)},yf=()=>{Vt.r.domElement.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%"};addEventListener("resize",x4);addEventListener("pointermove",i=>{la||(xf=i.clientX/Vi*2-1,_f=i.clientY/Ln*2-1)},{passive:!0});var zl=i=>{bi=Math.max(bi,performance.now()+i)};addEventListener("wheel",()=>zl(1400),{passive:!0});addEventListener("touchstart",i=>{i.target.closest?.("button,input,a")||(rr=!0)},{passive:!0});for(let i of["touchend","touchcancel"])addEventListener(i,()=>{rr&&(rr=!1,zl(1700))});addEventListener("scroll",()=>{!rr&&ci<0&&performance.now()<bi&&zl(900)},{passive:!0});addEventListener("keydown",i=>{ke==="open"&&(/^(Arrow|Page|Home|End)/.test(i.key)?zl(1600):i.key===" "&&!i.target.closest("a,button,input")&&(i.preventDefault(),Lf()))});var _4=()=>{rn=Li=0,ci=-1,qi=!1,Hn=!0,Ol=.3,bi=0,scrollTo(0,0),or()},Lf=()=>{if(qi)return _4();Hn=!Hn,bi=0,or()};ar.addEventListener("click",Lf);"scrollRestoration"in history&&(history.scrollRestoration="manual");var Dh=fn("form"),fs=Dh.url,Bl=fn(".pb-n"),K8=Dh.querySelector("button"),oa=i=>{ke=i,Gi.dataset.st=i},v4=i=>new Promise(t=>{let e=new Image;e.onload=()=>{e.kind=i.k,e.said=i.x,t(e)},e.onerror=()=>t(null),e.src=`data:image/webp;base64,${i.d}`});async function M4(i,t){let e=i.body.getReader(),n=new TextDecoder,s="",r=async a=>{let o;for(;(o=s.indexOf(`
`))>-1;){let l=s.slice(0,o);s=s.slice(o+1),l.trim()&&await t(JSON.parse(l))}a&&s.trim()&&await t(JSON.parse(s))};for(;;){let{value:a,done:o}=await e.read();if(o)break;s+=n.decode(a,{stream:!0}),await r()}await r(!0)}var Nh=i=>{try{return new URL(/^[a-z][a-z0-9+.-]*:/i.test(i)?i:`https://${i}`).hostname.replace(/^www\./,"")}catch{return i.replace(/^https?:\/\/(www\.)?/,"").split(/[/?#]/)[0].slice(0,60)}},y4=i=>{try{let t=new URL(/^[a-z][a-z0-9+.-]*:/i.test(i)?i:`https://${i}`);for(let e of[...t.searchParams.keys()])/^(utm_|srsltid|gclid|gbraid|wbraid|gad_|fbclid|msclkid|ttclid|igsh|mc_|_ga|_gl|ref|si$)/i.test(e)&&t.searchParams.delete(e);return t.hash="",t.href}catch{return i}};async function Uh(i){if(ke==="cut")return;let t={button:[],pic:[],words:[]},e=null,n=null,s=0;ir=i==="practice"?"practice":"",Ch=!0,oa("cut"),Bl.textContent="";let r=fn(".pb-m b"),a=fn(".pb-m p"),o=Nh(i);r.textContent=ir?"Fetching the practice shop":`Finding ${o}`,a.textContent=ir?"":"A real browser reads the page. About 20 seconds.";let l=performance.now();try{let c=ir?await fetch("/paper/practice.txt"):await fetch("/api/paper",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:y4(i)})});if(/json/.test(c.headers.get("content-type"))&&!/ndjson/.test(c.headers.get("content-type")))throw(await c.json()).error||"broke";Ch=c.headers.get("x-cut")!=="earlier",await M4(c,async h=>{if(h.t==="queue"){a.textContent="The scissors are busy for a moment. Yours is next.";return}if(h.t==="step"){h.s==="cut"&&(r.textContent="Sharpening the scissors");return}if(h.t==="facts"){e=h;return}if(h.t==="end"){n=h;return}if(h.t!=="piece")return;let d=await v4(h);!d||(h.k==="pic"||h.k==="hero")&&lf(d)||(r.textContent=`Cutting out ${s4[h.k]}`,a.textContent=h.x&&h.k!=="pic"?`\u201C${h.x.length>60?`${h.x.slice(0,58)}\u2026`:h.x}\u201D`:"",Array.isArray(t[h.k])?t[h.k].push(d):t[h.k]=d,Vt&&h.k!=="long"&&(Vt.fly(d,s++),yn.hit("snip",.6),await new Promise(u=>setTimeout(u,Si?0:430))))})}catch(c){n={error:typeof c=="string"?c:"offline"}}if(!n||n.error||!e||!(t.hero||t.head||t.pic.length)){oa("idle"),Bl.textContent=i4[n&&n.error||"empty"]||"The paper tore. Try again.",fs.focus({preventScroll:!0});return}Wi={facts:e,pieces:t,seen:[t.hero,...t.pic].filter(Boolean).flatMap(c=>of(c))},r.textContent="Binding the book";for(let c=0;Vt&&!Si&&c<60&&Vt.air.children.length;c++)await new Promise(h=>setTimeout(h,60));if(a.textContent="",await new Promise(c=>setTimeout(c,60)),history.replaceState(null,"",ir?"/paper/":`/paper/?site=${encodeURIComponent(e.host)}`),document.title=`Once upon ${e.name||e.host}`,fn(".pb-e .bt").href=`/book/?for=${encodeURIComponent(e.name||e.host)}`,!Vt){S4();return}Vt.make(Wi),mf();try{await Promise.race([Vt.r.compileAsync(Vt.scene,Vt.cam),new Promise(c=>setTimeout(c,2500))])}catch{}scrollTo(0,0),rn=Li=0,ci=-1,Ol=Ih=0,qi=!1,Hn=!Si,or(),oa("open")}var L4=i=>{let t=document.createElement("canvas");t.width=60,t.height=30;let e=t.getContext("2d");e.drawImage(i,0,0,60,30);let n=e.getImageData(0,0,60,30).data,s=0,r=0;for(let a=0;a<n.length;a+=4)n[a+3]>90&&(s+=.3*n[a]+.59*n[a+1]+.11*n[a+2],r++);return r&&s/r>175};function S4(){let i=Wi.pieces,t=fn(".pb-c");t.replaceChildren();let e=(r,...a)=>{let[o,l]=pf(r,Wi.facts),c=li("section","pb-f");c.append(li("h2","",o),li("p","",l),...a.filter(Boolean)),t.append(c)},n=(r,a)=>r?(r.className=a||"",r.alt=r.said||"",r):null;if(e("door",n(i.hero,"w"),n(i.head,i.head&&!L4(i.head)?"h":"")),i.pic.length){let r=li("div","pb-g");r.append(...i.pic.map(a=>n(a))),e("shelves",r)}let s=li("div","pb-s");Wi.facts.colors.slice(0,5).forEach(r=>{let a=li("i");a.style.background=`rgb(${r.v})`,s.append(a)}),e("words",s),e("tower",n(i.long,"w")),oa("open"),scrollTo(0,0)}Dh.addEventListener("submit",i=>{i.preventDefault();let t=fs.value.trim();if(t&&(fs.value=Nh(t)),!t){Bl.textContent="Type a website first.",fs.focus();return}fs.blur(),Uh(t)});fs.addEventListener("input",()=>{Bl.textContent=""});Gi.querySelectorAll(".pb-x").forEach(i=>i.addEventListener("click",()=>Uh("practice")));fn(".pb-r").addEventListener("click",()=>{history.replaceState(null,"","/paper/"),location.reload()});var Rh=fn(".pb-l");Rh.addEventListener("click",async()=>{let i=location.href;try{await navigator.clipboard.writeText(i)}catch{let e=li("textarea");e.value=i,document.body.append(e),e.select(),document.execCommand("copy"),e.remove()}Rh.textContent="Link copied",setTimeout(()=>{Rh.textContent="Copy the link to this book"},1800)});(async()=>{if(oa("idle"),Vt){try{await Promise.race([Promise.all(["800 60px Saija","800 60px Zal","600 18px 'Saija Text'"].map(t=>document.fonts.load(t))),new Promise(t=>setTimeout(t,3500))])}catch{}await Vt.load(),yf(),Vt.size(Vi,Ln),Vt.make(null),dn=[9],Ph(),gf=requestAnimationFrame(Mf),Gi.classList.add("lit"),yn.fetch(),Gi.api={snd:yn,S:Vt,get p(){return rn},get st(){return ke},get stop(){return Xi},get T(){return dn},halt(){Hn=!1,or()}}}else Gi.classList.add("lit");let i=new URLSearchParams(location.search).get("site");i&&i.length<200&&(fs.value=Nh(i),Uh(i))})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
