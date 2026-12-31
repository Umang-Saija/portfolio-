(()=>{var $c=0,gl=1,jc=2;var Zs=1,th=2,ls=3,Nn=0,Ye=1,Ge=2,Ei=0,cs=1,hi=2,_l=3,xl=4,eh=5;var Ai=100,nh=101,ih=102,sh=103,rh=104,ah=200,oh=201,lh=202,ch=203,vl=204,Ml=205,hh=206,uh=207,dh=208,fh=209,ph=210,mh=211,gh=212,_h=213,xh=214,Xr=0,qr=1,Yr=2,Yi=3,Zr=4,Kr=5,Jr=6,$r=7,yl=0,vh=1,Mh=2,un=0,Ll=1,Sl=2,bl=3,Ql=4,wl=5,Tl=6,El=7;var Al=300,Yn=301,ui=302,Ks=303,Js=304,jr=1e3,An=1001,ta=1002,Me=1003,Ia=1004;var Rl=1005;var qe=1006,yh=1007;var Zn=1008;var an=1009,Cl=1010,Il=1011,hs=1012,Pa=1013,yn=1014,Je=1015,Ln=1016,Na=1017,Da=1018,Ri=1020,Pl=35902,Nl=35899,Dl=1021,Ul=1022,Sn=1023,Cn=1026,Dn=1027,Fl=1028,Ua=1029,di=1030,Fa=1031;var Oa=1033,$s=33776,js=33777,tr=33778,er=33779,Ba=35840,za=35841,ka=35842,Ga=35843,Va=36196,Ha=37492,Wa=37496,Xa=37488,qa=37489,nr=37490,Ya=37491,Za=37808,Ka=37809,Ja=37810,$a=37811,ja=37812,to=37813,eo=37814,no=37815,io=37816,so=37817,ro=37818,ao=37819,oo=37820,lo=37821,co=36492,ho=36494,uo=36495,fo=36283,po=36284,ir=36285,mo=36286;var Qs=2300,ea=2301,Hr=2302,rl=2303,al=2400,ol=2401,ll=2402;var Lh=3200;var Ol=0,Sh=1,on="",en="srgb",Si="srgb-linear",ws="linear",ce="srgb";var Wr=7680;var bh=519,Qh=512,wh=513,Th=514,Bl=515,Eh=516,Ah=517,zl=518,kl=519,Rh=35044;var Gl="300 es",cn=2e3,Ts=2001;function Tu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Eu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Eu.Float16Array=Float16Array);function Au(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ch(){let i=Es("canvas");return i.style.display="block",i}var vc={},Zi=null;function Vl(...i){let t="THREE."+i.shift();Zi?Zi("log",t,...i):console.log(t,...i)}function Ih(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=Ih(i);let t="THREE."+i.shift();if(Zi)Zi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=Ih(i);let t="THREE."+i.shift();if(Zi)Zi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Rn(...i){let t=i.join(" ");t in vc||(vc[t]=!0,Vt(...i))}function Ph(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nh={[Xr]:Xr,[Yr]:Jr,[Zr]:Zr,[Yi]:Kr,[qr]:qr,[Jr]:Yr,[$r]:$r,[Kr]:Yi},In=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Po=Math.PI/180,na=180/Math.PI;function us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function Ru(i,t){return(i%t+t)%t}function No(i,t,e){return(1-e)*i+e*t}function go(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Iu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Kl=class Kl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kl.prototype.isVector2=!0;var xt=Kl,Pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==p||h!==m){let d=l*u+c*p+h*m+f*v;d<0&&(u=-u,p=-p,m=-m,v=-v,d=-d);let g=1-o;if(d<.9995){let Q=Math.acos(d),w=Math.sin(Q);g=Math.sin(g*Q)/w,o=Math.sin(o*Q)/w,l=l*g+u*o,c=c*g+p*o,h=h*g+m*o,f=f*g+v*o}else{l=l*g+u*o,c=c*g+p*o,h=h*g+m*o,f=f*g+v*o;let Q=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=Q,c*=Q,h*=Q,f*=Q}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*p-c*u,t[e+1]=l*m+h*u+c*f-o*p,t[e+2]=c*m+h*p+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Jl=class Jl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Do.copy(this).projectOnVector(t),this.sub(Do)}reflect(t){return this.sub(Do.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jl.prototype.isVector3=!0;var D=Jl,Do=new D,Mc=new Pn,$l=class $l{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],v=s[0],d=s[3],g=s[6],Q=s[1],w=s[4],M=s[7],T=s[2],S=s[5],_=s[8];return r[0]=a*v+o*Q+l*T,r[3]=a*d+o*w+l*S,r[6]=a*g+o*M+l*_,r[1]=c*v+h*Q+f*T,r[4]=c*d+h*w+f*S,r[7]=c*g+h*M+f*_,r[2]=u*v+p*Q+m*T,r[5]=u*d+p*w+m*S,r[8]=u*g+p*M+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,m=e*f+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uo.makeScale(t,e)),this}rotate(t){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uo.makeRotation(-t)),this}translate(t,e){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};$l.prototype.isMatrix3=!0;var Wt=$l,Uo=new Wt,yc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lc=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pu(){let i={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===on?ws:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Si]:{primaries:t,whitePoint:n,transfer:ws,toXYZ:yc,fromXYZ:Lc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:yc,fromXYZ:Lc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var ie=Pu();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ni,ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ni===void 0&&(Ni=Es("canvas")),Ni.width=t.width,Ni.height=t.height;let s=Ni.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ni}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Es("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nu=0,Ki=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fo(s[a].image)):r.push(Fo(s[a]))}else r=Fo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Du=0,Oo=new D,De=class i extends In{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=An,s=An,r=qe,a=Zn,o=Sn,l=an,c=i.DEFAULT_ANISOTROPY,h=on){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=us(),this.name="",this.source=new Ki(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oo).x}get height(){return this.source.getSize(Oo).y}get depth(){return this.source.getSize(Oo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jr:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jr:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Al;De.DEFAULT_ANISOTROPY=1;var jl=class jl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],v=l[2],d=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+d)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(p+1)/2,T=(g+1)/2,S=(h+u)/4,_=(f+v)/4,L=(m+d)/4;return w>M&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=_/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=L/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=L/r),this.set(n,s,r,e),this}let Q=Math.sqrt((d-m)*(d-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(Q)<.001&&(Q=1),this.x=(d-m)/Q,this.y=(f-v)/Q,this.z=(u-h)/Q,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jl.prototype.isVector4=!0;var oe=jl,sa=class extends In{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new De({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ki(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends sa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},As=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ra=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ca=class Ca{constructor(t,e,n,s,r,a,o,l,c,h,f,u,p,m,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,p,m,v,d)}set(t,e,n,s,r,a,o,l,c,h,f,u,p,m,v,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=m,g[11]=v,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ca().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),a=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,m=c*h,v=c*f;e[0]=u+v*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,m=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,m=o*h,v=o*f;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=m*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+m,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uu,t,Fu)}lookAt(t,e,n){let s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),jn.crossVectors(n,je),jn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),jn.crossVectors(n,je)),jn.normalize(),mr.crossVectors(je,jn),s[0]=jn.x,s[4]=mr.x,s[8]=je.x,s[1]=jn.y,s[5]=mr.y,s[9]=je.y,s[2]=jn.z,s[6]=mr.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],v=n[6],d=n[10],g=n[14],Q=n[3],w=n[7],M=n[11],T=n[15],S=s[0],_=s[4],L=s[8],A=s[12],R=s[1],N=s[5],O=s[9],P=s[13],B=s[2],G=s[6],j=s[10],F=s[14],et=s[3],W=s[7],Y=s[11],dt=s[15];return r[0]=a*S+o*R+l*B+c*et,r[4]=a*_+o*N+l*G+c*W,r[8]=a*L+o*O+l*j+c*Y,r[12]=a*A+o*P+l*F+c*dt,r[1]=h*S+f*R+u*B+p*et,r[5]=h*_+f*N+u*G+p*W,r[9]=h*L+f*O+u*j+p*Y,r[13]=h*A+f*P+u*F+p*dt,r[2]=m*S+v*R+d*B+g*et,r[6]=m*_+v*N+d*G+g*W,r[10]=m*L+v*O+d*j+g*Y,r[14]=m*A+v*P+d*F+g*dt,r[3]=Q*S+w*R+M*B+T*et,r[7]=Q*_+w*N+M*G+T*W,r[11]=Q*L+w*O+M*j+T*Y,r[15]=Q*A+w*P+M*F+T*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],v=t[7],d=t[11],g=t[15],Q=l*p-c*u,w=o*p-c*f,M=o*u-l*f,T=a*p-c*h,S=a*u-l*h,_=a*f-o*h;return e*(v*Q-d*w+g*M)-n*(m*Q-d*T+g*S)+s*(m*w-v*T+g*_)-r*(m*M-v*S+d*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],v=t[13],d=t[14],g=t[15],Q=e*o-n*a,w=e*l-s*a,M=e*c-r*a,T=n*l-s*o,S=n*c-r*o,_=s*c-r*l,L=h*v-f*m,A=h*d-u*m,R=h*g-p*m,N=f*d-u*v,O=f*g-p*v,P=u*g-p*d,B=Q*P-w*O+M*N+T*R-S*A+_*L;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/B;return t[0]=(o*P-l*O+c*N)*G,t[1]=(s*O-n*P-r*N)*G,t[2]=(v*_-d*S+g*T)*G,t[3]=(u*S-f*_-p*T)*G,t[4]=(l*R-a*P-c*A)*G,t[5]=(e*P-s*R+r*A)*G,t[6]=(d*M-m*_-g*w)*G,t[7]=(h*_-u*M+p*w)*G,t[8]=(a*O-o*R+c*L)*G,t[9]=(n*R-e*O-r*L)*G,t[10]=(m*S-v*M+g*Q)*G,t[11]=(f*M-h*S-p*Q)*G,t[12]=(o*A-a*N-l*L)*G,t[13]=(e*N-n*A+s*L)*G,t[14]=(v*w-m*T-d*Q)*G,t[15]=(h*T-f*w+u*Q)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,m=r*f,v=a*h,d=a*f,g=o*f,Q=l*c,w=l*h,M=l*f,T=n.x,S=n.y,_=n.z;return s[0]=(1-(v+g))*T,s[1]=(p+M)*T,s[2]=(m-w)*T,s[3]=0,s[4]=(p-M)*S,s[5]=(1-(u+g))*S,s[6]=(d+Q)*S,s[7]=0,s[8]=(m+w)*_,s[9]=(d-Q)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Di.set(s[0],s[1],s[2]).length(),o=Di.set(s[4],s[5],s[6]).length(),l=Di.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pn.copy(this);let c=1/a,h=1/o,f=1/l;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=f,pn.elements[9]*=f,pn.elements[10]*=f,e.setFromRotationMatrix(pn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=cn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===cn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ts)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=cn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===cn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ts)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ca.prototype.isMatrix4=!0;var _e=Ca,Di=new D,pn=new _e,Uu=new D(0,0,0),Fu=new D(1,1,1),jn=new D,mr=new D,je=new D,Sc=new _e,bc=new Pn,si=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bc.setFromEuler(this),this.setFromQuaternion(bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ou=0,Qc=new D,Ui=new Pn,zn=new _e,gr=new D,xs=new D,Bu=new D,zu=new Pn,wc=new D(1,0,0),Tc=new D(0,1,0),Ec=new D(0,0,1),Ac={type:"added"},ku={type:"removed"},Fi={type:"childadded",child:null},Bo={type:"childremoved",child:null},zo=!0,ko=!0,Mn=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new si,n=new Pn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Wt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=zo,this.matrixWorldAutoUpdate=ko,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(wc,t)}rotateY(t){return this.rotateOnAxis(Tc,t)}rotateZ(t){return this.rotateOnAxis(Ec,t)}translateOnAxis(t,e){return Qc.copy(t).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wc,t)}translateY(t){return this.translateOnAxis(Tc,t)}translateZ(t){return this.translateOnAxis(Ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gr.copy(t):gr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(xs,gr,this.up):zn.lookAt(gr,xs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(zn),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ac),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ku),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ac),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,t,Bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ko}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ko=t}};Mn.DEFAULT_UP=new D(0,1,0);var vn=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gu={type:"move"},Ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,n),g=this._getHandJoint(c,v);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},xi={h:0,s:0,l:0};function Go(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Ru(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Go(a,r,t+1/3),this.g=Go(a,r,t),this.b=Go(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=Dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return ie.workingToColorSpace(ke.copy(this),t),Math.round(te(ke.r*255,0,255))*65536+Math.round(te(ke.g*255,0,255))*256+Math.round(te(ke.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(ke.copy(this),e);let n=ke.r,s=ke.g,r=ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=en){ie.workingToColorSpace(ke.copy(this),t);let e=ke.r,n=ke.g,s=ke.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mn),this.setHSL(mn.h+t,mn.s+e,mn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mn),t.getHSL(xi),mn.s===0&&(mn.h=xi.h),xi.s===0&&(xi.h=mn.h);let n=No(mn.h,xi.h,e),s=No(mn.s,xi.s,e),r=No(mn.l,xi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new ee;ee.NAMES=Dh;var Cs=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gn=new D,kn=new D,Vo=new D,Gn=new D,Oi=new D,Bi=new D,Rc=new D,Ho=new D,Wo=new D,Xo=new D,qo=new oe,Yo=new oe,Zo=new oe,Is=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),kn.subVectors(n,e),Vo.subVectors(t,e);let a=gn.dot(gn),o=gn.dot(kn),l=gn.dot(Vo),c=kn.dot(kn),h=kn.dot(Vo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return qo.setScalar(0),Yo.setScalar(0),Zo.setScalar(0),qo.fromBufferAttribute(t,e),Yo.fromBufferAttribute(t,n),Zo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(qo,r.x),a.addScaledVector(Yo,r.y),a.addScaledVector(Zo,r.z),a}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),kn.subVectors(t,e),gn.cross(kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),gn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Oi.subVectors(s,n),Bi.subVectors(r,n),Ho.subVectors(t,n);let l=Oi.dot(Ho),c=Bi.dot(Ho);if(l<=0&&c<=0)return e.copy(n);Wo.subVectors(t,s);let h=Oi.dot(Wo),f=Bi.dot(Wo);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Oi,a);Xo.subVectors(t,r);let p=Oi.dot(Xo),m=Bi.dot(Xo);if(m>=0&&p<=m)return e.copy(r);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Bi,o);let d=h*m-p*f;if(d<=0&&f-h>=0&&p-m>=0)return Rc.subVectors(r,s),o=(f-h)/(f-h+(p-m)),e.copy(s).addScaledVector(Rc,o);let g=1/(d+v+u);return a=v*g,o=u*g,e.copy(n).addScaledVector(Oi,a).addScaledVector(Bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ri=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(t.matrixWorld),this.union(_r)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(vs),xr.subVectors(this.max,vs),zi.subVectors(t.a,vs),ki.subVectors(t.b,vs),Gi.subVectors(t.c,vs),!Ko(Vu,zi,ki,Gi,xr)))return!1;ti.subVectors(ki,zi),ei.subVectors(Gi,ki),vi.subVectors(zi,Gi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-vi.z,vi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,vi.z,0,-vi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-vi.y,vi.x,0];return Ko(e,zi,ki,Gi,xr)?(vr.crossVectors(ti,ei),e=[vr.x,vr.y,vr.z],Ko(e,zi,ki,Gi,xr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vn=[new D,new D,new D,new D,new D,new D,new D,new D],_n=new D,_r=new ri,zi=new D,ki=new D,Gi=new D,ti=new D,ei=new D,vi=new D,vs=new D,xr=new D,vr=new D,Mi=new D,Vu=[1,0,0,0,1,0,0,0,1];function Ko(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Mi.fromArray(i,r);let o=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=t.dot(Mi),c=e.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Te=new D,Mr=new xt,Hu=0,Ne=class extends In{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rh,this.updateRanges=[],this.gpuType=Je,this.version=0,this._normalizationScale=t!==void 0?Hl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mr.fromBufferAttribute(this,e),Mr.applyMatrix3(t),this.setXY(e,Mr.x,Mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.array)}};var $i=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ji=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wu=new ri,Ms=new D,Jo=new D,bi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);let e=Ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(Jo)),this.expandByPoint(Ms.copy(t.center).sub(Jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xu=0,ln=new _e,$o=new Mn,Vi=new D,tn=new ri,ys=new ri,Tn=new D,yr=new D,Lr=new D,Ue=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tu(t)?ji:$i)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return $o.lookAt(t),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(yr.addVectors(this.boundingBox.min,tn.min),Lr.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(yr),this.boundingBox.expandByPoint(Lr)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(yr.addVectors(tn.min,ys.min),Lr.addVectors(tn.max,ys.max),tn.expandByPoint(yr),tn.expandByPoint(Lr)):(tn.expandByPoint(ys.min),tn.expandByPoint(ys.max))}tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Tn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Tn.fromBufferAttribute(o,c),l&&(Vi.fromBufferAttribute(t,c),Tn.add(Vi)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new D,l[A]=new D;let h=new D,f=new D,u=new D,p=new xt,m=new xt,v=new xt,d=new D,g=new D;function Q(A,R,N){c[A]=c[R]=c[N]=1,h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),f.sub(h),u.sub(h),m.sub(p),v.sub(p);let O=1/(m.x*v.y-v.x*m.y);isFinite(O)&&(d.copy(f).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(O),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(O),o[A].add(d),o[R].add(d),o[N].add(d),l[A].add(g),l[R].add(g),l[N].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,R=w.length;A<R;++A){let N=w[A],O=N.start,P=N.count;for(let B=O,G=Math.min(t.count,O+P);B<G;B+=3)Q(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new D,T=new D,S=new D,_=new D;function L(A){S.fromBufferAttribute(s,A),_.copy(S);let R=o[A];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),T.crossVectors(_,R);let O=T.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,O)}for(let A=0,R=n.count;A<R;++A)c[A]&&L(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),v=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let g=0;g<h;g++)u[m++]=c[p++]}return new Ne(u,h,f)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jo=new D,qu=new D,Yu=new Wt,xn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jo.subVectors(n,e).cross(qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(jo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yu.getNormalMatrix(t),s=this.coplanarPoint(jo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zu=0,ai=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=us(),this.name="",this.type="Material",this.blending=cs,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=Ml,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hn=new D,tl=new D,Sr=new D,br=new D,Ps=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tl.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),br.copy(this.origin).sub(tl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Sr),o=br.dot(this.direction),l=-br.dot(Sr),c=br.lengthSq(),h=Math.abs(1-a*a),f,u,p,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let v=1/h;f*=v,u*=v,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tl).addScaledVector(Sr,u),p}intersectSphere(t,e){if(t.radius<0)return null;Hn.subVectors(t.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,m=e.x-a.x,v=e.y-a.y,d=e.z-a.z,g=n.x-a.x,Q=n.y-a.y,w=n.z-a.z,M=Math.abs(l),T=Math.abs(c),S=Math.abs(h),_,L,A,R,N,O,P,B,G,j,F,et;if(M>=T&&M>=S?(A=l,O=f,G=m,et=g,l>=0?(_=c,L=h,R=u,N=p,P=v,B=d,j=Q,F=w):(_=h,L=c,R=p,N=u,P=d,B=v,j=w,F=Q)):T>=S?(A=c,O=u,G=v,et=Q,c>=0?(_=h,L=l,R=p,N=f,P=d,B=m,j=w,F=g):(_=l,L=h,R=f,N=p,P=m,B=d,j=g,F=w)):(A=h,O=p,G=d,et=w,h>=0?(_=l,L=c,R=f,N=u,P=m,B=v,j=g,F=Q):(_=c,L=l,R=u,N=f,P=v,B=m,j=Q,F=g)),A===0)return null;let W=_/A,Y=L/A,dt=1/A,wt=R-W*O,Ft=N-Y*O,tt=P-W*G,Mt=B-Y*G,lt=j-W*et,At=F-Y*et,yt=lt*Mt-At*tt,Rt=wt*At-Ft*lt,he=tt*Ft-Mt*wt;if(s){if(yt<0||Rt<0||he<0)return null}else if((yt<0||Rt<0||he<0)&&(yt>0||Rt>0||he>0))return null;let Ot=yt+Rt+he;if(Ot===0)return null;let Xt=dt*(yt*O+Rt*G+he*et);return(Ot>0?Xt<0:Xt>0)?null:this.at(Xt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Cc=new _e,yi=new Ps,Qr=new bi,Ic=new D,wr=new D,Tr=new D,Er=new D,Pc=new D,Nc=new D,Dc=new D,Ar=new xt,Rr=new xt,Cr=new xt,el=new oe,Ir=new oe,Uc=new D,Pr=new D,pe=class extends Mn{constructor(t=new Ue,e=new ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ir.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(el.fromBufferAttribute(a[c],e),o?Ir.addScaledVector(el,f):Ir.addScaledVector(el.sub(n),f))}n.add(Ir)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(Qr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Qr,Ic)===null||yi.origin.distanceToSquared(Ic)>(t.far-t.near)**2))&&(Cc.copy(r).invert(),yi.copy(t.ray).applyMatrix4(Cc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let d=u[m],g=a[d.materialIndex],Q=Math.max(d.start,p.start),w=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let M=Q,T=w;M<T;M+=3){let S=o.getX(M),_=o.getX(M+1),L=o.getX(M+2);s=Nr(this,g,t,n,c,h,f,S,_,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let d=m,g=v;d<g;d+=3){let Q=o.getX(d),w=o.getX(d+1),M=o.getX(d+2);s=Nr(this,a,t,n,c,h,f,Q,w,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let d=u[m],g=a[d.materialIndex],Q=Math.max(d.start,p.start),w=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let M=Q,T=w;M<T;M+=3){let S=M,_=M+1,L=M+2;s=Nr(this,g,t,n,c,h,f,S,_,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let d=m,g=v;d<g;d+=3){let Q=d,w=d+1,M=d+2;s=Nr(this,a,t,n,c,h,f,Q,w,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Ku(i,t,e,n,s,r,a,o){let l;if(t.side===Ye?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Nn,o),l===null)return null;Pr.copy(o),Pr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pr);return c<e.near||c>e.far?null:{distance:c,point:Pr.clone(),object:i}}function Nr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,wr),i.getVertexAttribute("position",l,Tr),i.getVertexAttribute("position",c,Er);let h=Ku(i,t,e,n,wr,Tr,Er,Uc);if(h){let f=new D;Is.getBarycoord(Uc,wr,Tr,Er,f),s&&(i.getVertexAttribute("uv",o,Ar),i.getVertexAttribute("uv",l,Rr),i.getVertexAttribute("uv",c,Cr),h.uv=new xt().addScaledVector(Ar,f.x).addScaledVector(Rr,f.y).addScaledVector(Cr,f.z)),r&&(i.getVertexAttribute("uv1",o,Ar),i.getVertexAttribute("uv1",l,Rr),i.getVertexAttribute("uv1",c,Cr),h.uv1=new xt().addScaledVector(Ar,f.x).addScaledVector(Rr,f.y).addScaledVector(Cr,f.z)),a&&(i.getVertexAttribute("normal",o,Pc),i.getVertexAttribute("normal",l,Nc),i.getVertexAttribute("normal",c,Dc),h.normal=new D().addScaledVector(Pc,f.x).addScaledVector(Nc,f.y).addScaledVector(Dc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};Is.getNormal(wr,Tr,Er,u.normal),h.face=u,h.barycoord=f}return h}var aa=class extends De{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Me,h=Me,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Li=new bi,Ju=new xt(.5,.5),Dr=new D,Qi=class{constructor(t=new xn,e=new xn,n=new xn,s=new xn,r=new xn,a=new xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=cn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],m=r[8],v=r[9],d=r[10],g=r[11],Q=r[12],w=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,p-h,g-m,T-Q).normalize(),s[1].setComponents(c+a,p+h,g+m,T+Q).normalize(),s[2].setComponents(c+o,p+f,g+v,T+w).normalize(),s[3].setComponents(c-o,p-f,g-v,T-w).normalize(),n)s[4].setComponents(l,u,d,M).normalize(),s[5].setComponents(c-l,p-u,g-d,T-M).normalize();else if(s[4].setComponents(c-l,p-u,g-d,T-M).normalize(),e===cn)s[5].setComponents(c+l,p+u,g+d,T+M).normalize();else if(e===Ts)s[5].setComponents(l,u,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);let e=Ju.distanceTo(t.center);return Li.radius=.7071067811865476+e,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dr.x=s.normal.x>0?t.max.x:t.min.x,Dr.y=s.normal.y>0?t.max.y:t.min.y,Dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fc=new _e,oa=class i{constructor(){this.coordinateSystem=cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Fc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(Fc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var la=class extends ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Oc=new _e,cl=new Ps,Ur=new bi,Fr=new D,Ns=class extends Mn{constructor(t=new Ue,e=new la){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),Ur.radius+=r,t.ray.intersectsSphere(Ur)===!1)return;Oc.copy(s).invert(),cl.copy(t.ray).applyMatrix4(Oc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=u,v=p;m<v;m++){let d=c.getX(m);Fr.fromBufferAttribute(f,d),Bc(Fr,d,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=u,v=p;m<v;m++)Fr.fromBufferAttribute(f,m),Bc(Fr,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bc(i,t,e,n,s,r,a){let o=cl.distanceSqToPoint(i);if(o<e){let l=new D;cl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ds=class extends De{constructor(t=[],e=Yn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ns=class extends De{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xn=class extends De{constructor(t,e,n=yn,s,r,a,o=Me,l=Me,c,h=Cn,f=1){if(h!==Cn&&h!==Dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ki(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Us=class extends Xn{constructor(t,e=yn,n=Yn,s,r,a=Me,o=Me,l,c=Cn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fs=class extends De{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ke=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(f,2));function m(v,d,g,Q,w,M,T,S,_,L,A){let R=M/_,N=T/L,O=M/2,P=T/2,B=S/2,G=_+1,j=L+1,F=0,et=0,W=new D;for(let Y=0;Y<j;Y++){let dt=Y*N-P;for(let wt=0;wt<G;wt++){let Ft=wt*R-O;W[v]=Ft*Q,W[d]=dt*w,W[g]=B,c.push(W.x,W.y,W.z),W[v]=0,W[d]=0,W[g]=S>0?1:-1,h.push(W.x,W.y,W.z),f.push(wt/_),f.push(1-Y/L),F+=1}}for(let Y=0;Y<L;Y++)for(let dt=0;dt<_;dt++){let wt=u+dt+G*Y,Ft=u+dt+G*(Y+1),tt=u+(dt+1)+G*(Y+1),Mt=u+(dt+1)+G*Y;l.push(wt,Ft,Mt),l.push(Ft,tt,Mt),et+=6}o.addGroup(p,et,A),p+=et,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Os=class i extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],m=0,v=[],d=n/2,g=0;Q(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(p,2));function Q(){let M=new D,T=new D,S=0,_=(e-t)/n;for(let L=0;L<=r;L++){let A=[],R=L/r,N=R*(e-t)+t;for(let O=0;O<=s;O++){let P=O/s,B=P*l+o,G=Math.sin(B),j=Math.cos(B);T.x=N*G,T.y=-R*n+d,T.z=N*j,f.push(T.x,T.y,T.z),M.set(G,_,j).normalize(),u.push(M.x,M.y,M.z),p.push(P,1-R),A.push(m++)}v.push(A)}for(let L=0;L<s;L++)for(let A=0;A<r;A++){let R=v[A][L],N=v[A+1][L],O=v[A+1][L+1],P=v[A][L+1];(t>0||A!==0)&&(h.push(R,N,P),S+=3),(e>0||A!==r-1)&&(h.push(N,O,P),S+=3)}c.addGroup(g,S,0),g+=S}function w(M){let T=m,S=new xt,_=new D,L=0,A=M===!0?t:e,R=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,d*R,0),u.push(0,R,0),p.push(.5,.5),m++;let N=m;for(let O=0;O<=s;O++){let B=O/s*l+o,G=Math.cos(B),j=Math.sin(B);_.x=A*j,_.y=d*R,_.z=A*G,f.push(_.x,_.y,_.z),u.push(0,R,0),S.x=G*.5+.5,S.y=j*.5*R+.5,p.push(S.x,S.y),m++}for(let O=0;O<s;O++){let P=T+O,B=N+O;M===!0?h.push(B,B+1,P):h.push(B+1,B,P),L+=3}c.addGroup(g,L,M===!0?1:2),g+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new xt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new _e;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(te(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(te(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},is=class extends sn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ca=class extends is{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var zc=new D,kc=new D,nl=new Wl,il=new Wl,sl=new Wl,ha=class extends sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(kc.subVectors(s[0],s[1]).add(s[0]),c=kc);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(zc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p),d=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),m<1e-4&&(m=v),d<1e-4&&(d=v),nl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,v,d),il.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,v,d),sl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,v,d)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),il.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),sl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(nl.calc(l),il.calc(l),sl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function $u(i,t){let e=1-i;return e*e*t}function ju(i,t){return 2*(1-i)*i*t}function td(i,t){return i*i*t}function Ss(i,t,e,n){return $u(i,t)+ju(i,e)+td(i,n)}function ed(i,t){let e=1-i;return e*e*e*t}function nd(i,t){let e=1-i;return 3*e*e*i*t}function id(i,t){return 3*(1-i)*i*i*t}function sd(i,t){return i*i*i*t}function bs(i,t,e,n,s){return ed(i,t)+nd(i,e)+id(i,n)+sd(i,s)}var Bs=class extends sn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bs(t,s.x,r.x,a.x,o.x),bs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends sn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bs(t,s.x,r.x,a.x,o.x),bs(t,s.y,r.y,a.y,o.y),bs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zs=class extends sn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends sn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ks=class extends sn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ss(t,s.x,r.x,a.x),Ss(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends sn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ss(t,s.x,r.x,a.x),Ss(t,s.y,r.y,a.y),Ss(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gs=class extends sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Gc(o,l.x,c.x,h.x,f.x),Gc(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},hl=Object.freeze({__proto__:null,ArcCurve:ca,CatmullRomCurve3:ha,CubicBezierCurve:Bs,CubicBezierCurve3:ua,EllipseCurve:is,LineCurve:zs,LineCurve3:da,QuadraticBezierCurve:ks,QuadraticBezierCurve3:fa,SplineCurve:Gs}),pa=class extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new hl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qn=class extends pa{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new zs(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ks(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Bs(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Gs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new is(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wi=class extends qn{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new qn().fromJSON(s))}return this}};function rd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Uh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=hd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let p=i[u],m=i[u+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Vs(r,a,e,o,l,c,0),a}function Uh(i,t,e,n,s){let r;if(s===yd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Vc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Vc(a/n|0,i[a],i[a+1],r);return r&&ss(r,r.next)&&(Ws(r),r=r.next),r}function Ti(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ss(e,e.next)||ve(e.prev,e,e.next)===0)){if(Ws(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&md(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?od(i,n,s,r):ad(i)){t.push(l.i,i.i,c.i),Ws(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ld(Ti(i),t),Vs(i,t,e,n,s,r,2)):a===2&&cd(i,t,e,n,s,r):Vs(Ti(i),t,e,n,s,r,1);break}}}function ad(i){let t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=p&&Ls(s,o,r,l,a,c,m.x,m.y)&&ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function od(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(o,l,c),m=Math.min(h,f,u),v=Math.max(o,l,c),d=Math.max(h,f,u),g=ul(p,m,t,e,n),Q=ul(v,d,t,e,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=g&&M&&M.z<=Q;){if(w.x>=p&&w.x<=v&&w.y>=m&&w.y<=d&&w!==s&&w!==a&&Ls(o,h,l,f,c,u,w.x,w.y)&&ve(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=p&&M.x<=v&&M.y>=m&&M.y<=d&&M!==s&&M!==a&&Ls(o,h,l,f,c,u,M.x,M.y)&&ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=g;){if(w.x>=p&&w.x<=v&&w.y>=m&&w.y<=d&&w!==s&&w!==a&&Ls(o,h,l,f,c,u,w.x,w.y)&&ve(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=Q;){if(M.x>=p&&M.x<=v&&M.y>=m&&M.y<=d&&M!==s&&M!==a&&Ls(o,h,l,f,c,u,M.x,M.y)&&ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ld(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ss(n,s)&&Oh(n,e,e.next,s)&&Hs(n,s)&&Hs(s,n)&&(t.push(n.i,e.i,s.i),Ws(e),Ws(e.next),e=i=s),e=e.next}while(e!==i);return Ti(e)}function cd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xd(a,o)){let l=Bh(a,o);a=Ti(a,a.next),l=Ti(l,l.next),Vs(a,t,e,n,s,r,0),Vs(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function hd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Uh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_d(c))}s.sort(ud);for(let r=0;r<s.length;r++)e=dd(s[r],e);return e}function ud(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function dd(i,t){let e=fd(i,t);if(!e)return t;let n=Bh(e,i);return Ti(n,n.next),Ti(e,e.next)}function fd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ss(i,e))return e;do{if(ss(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Fh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Hs(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&pd(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function pd(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function md(i,t,e,n){let s=i;do s.z===0&&(s.z=ul(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gd(s)}function gd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function ul(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _d(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ls(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Fh(i,t,e,n,s,r,a,o)}function xd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vd(i,t)&&(Hs(i,t)&&Hs(t,i)&&Md(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||ss(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ss(i,t){return i.x===t.x&&i.y===t.y}function Oh(i,t,e,n){let s=Br(ve(i,t,e)),r=Br(ve(i,t,n)),a=Br(ve(e,n,i)),o=Br(ve(e,n,t));return!!(s!==r&&a!==o||s===0&&Or(i,e,t)||r===0&&Or(i,n,t)||a===0&&Or(e,i,n)||o===0&&Or(e,t,n))}function Or(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Br(i){return i>0?1:i<0?-1:0}function vd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Oh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hs(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function Md(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bh(i,t){let e=dl(i.i,i.x,i.y),n=dl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vc(i,t,e,n){let s=dl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var fl=class{static triangulate(t,e,n=2){return rd(t,e,n)}},ii=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Hc(t),Wc(n,t);let a=t.length;e.forEach(Hc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Wc(n,e[l]);let o=fl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Hc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Wc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var rs=class i extends Ue{constructor(t=new wi([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,Q=e.UVGenerator!==void 0?e.UVGenerator:Ld,w,M=!1,T,S,_,L;if(g){w=g.getSpacedPoints(h),M=!0,u=!1;let it=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,it),S=new D,_=new D,L=new D}u||(d=0,p=0,m=0,v=0);let A=o.extractPoints(c),R=A.shape,N=A.holes;!ii.isClockWise(R)&&(R=R.reverse());for(let it=0,pt=N.length;it<pt;it++){let ft=N[it];ii.isClockWise(ft)&&(N[it]=ft.reverse())}function P(it){let ft=10000000000000001e-36,vt=it[0];for(let gt=1;gt<=it.length;gt++){let kt=gt%it.length,Pt=it[kt],Kt=Pt.x-vt.x,Yt=Pt.y-vt.y,se=Kt*Kt+Yt*Yt,C=Math.max(Math.abs(Pt.x),Math.abs(Pt.y),Math.abs(vt.x),Math.abs(vt.y)),xe=ft*C*C;if(se<=xe){it.splice(kt,1),gt--;continue}vt=Pt}}P(R),N.forEach(P);let B=N.length,G=R;for(let it=0;it<B;it++){let pt=N[it];R=R.concat(pt)}function j(it,pt,ft){return pt||Gt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(pt,ft)}let F=R.length;function et(it,pt,ft){let vt,gt,kt,Pt=it.x-pt.x,Kt=it.y-pt.y,Yt=ft.x-it.x,se=ft.y-it.y,C=Pt*Pt+Kt*Kt,xe=Pt*se-Kt*Yt;if(Math.abs(xe)>Number.EPSILON){let Zt=Math.sqrt(C),le=Math.sqrt(Yt*Yt+se*se),k=pt.x-Kt/Zt,_t=pt.y+Pt/Zt,$=ft.x-se/le,at=ft.y+Yt/le,b=(($-k)*se-(at-_t)*Yt)/(Pt*se-Kt*Yt);vt=k+Pt*b-it.x,gt=_t+Kt*b-it.y;let x=vt*vt+gt*gt;if(x<=2)return new xt(vt,gt);kt=Math.sqrt(x/2)}else{let Zt=!1;Pt>Number.EPSILON?Yt>Number.EPSILON&&(Zt=!0):Pt<-Number.EPSILON?Yt<-Number.EPSILON&&(Zt=!0):Math.sign(Kt)===Math.sign(se)&&(Zt=!0),Zt?(vt=-Kt,gt=Pt,kt=Math.sqrt(C)):(vt=Pt,gt=Kt,kt=Math.sqrt(C/2))}return new xt(vt/kt,gt/kt)}let W=[];for(let it=0,pt=G.length,ft=pt-1,vt=it+1;it<pt;it++,ft++,vt++)ft===pt&&(ft=0),vt===pt&&(vt=0),W[it]=et(G[it],G[ft],G[vt]);let Y=[],dt,wt=W.concat();for(let it=0,pt=B;it<pt;it++){let ft=N[it];dt=[];for(let vt=0,gt=ft.length,kt=gt-1,Pt=vt+1;vt<gt;vt++,kt++,Pt++)kt===gt&&(kt=0),Pt===gt&&(Pt=0),dt[vt]=et(ft[vt],ft[kt],ft[Pt]);Y.push(dt),wt=wt.concat(dt)}let Ft;if(d===0)Ft=ii.triangulateShape(G,N);else{let it=[],pt=[];for(let ft=0;ft<d;ft++){let vt=ft/d,gt=p*Math.cos(vt*Math.PI/2),kt=m*Math.sin(vt*Math.PI/2)+v;for(let Pt=0,Kt=G.length;Pt<Kt;Pt++){let Yt=j(G[Pt],W[Pt],kt);Rt(Yt.x,Yt.y,-gt),vt===0&&it.push(Yt)}for(let Pt=0,Kt=B;Pt<Kt;Pt++){let Yt=N[Pt];dt=Y[Pt];let se=[];for(let C=0,xe=Yt.length;C<xe;C++){let Zt=j(Yt[C],dt[C],kt);Rt(Zt.x,Zt.y,-gt),vt===0&&se.push(Zt)}vt===0&&pt.push(se)}}Ft=ii.triangulateShape(it,pt)}let tt=Ft.length,Mt=m+v;for(let it=0;it<F;it++){let pt=u?j(R[it],wt[it],Mt):R[it];M?(_.copy(T.normals[0]).multiplyScalar(pt.x),S.copy(T.binormals[0]).multiplyScalar(pt.y),L.copy(w[0]).add(_).add(S),Rt(L.x,L.y,L.z)):Rt(pt.x,pt.y,0)}for(let it=1;it<=h;it++)for(let pt=0;pt<F;pt++){let ft=u?j(R[pt],wt[pt],Mt):R[pt];M?(_.copy(T.normals[it]).multiplyScalar(ft.x),S.copy(T.binormals[it]).multiplyScalar(ft.y),L.copy(w[it]).add(_).add(S),Rt(L.x,L.y,L.z)):Rt(ft.x,ft.y,f/h*it)}for(let it=d-1;it>=0;it--){let pt=it/d,ft=p*Math.cos(pt*Math.PI/2),vt=m*Math.sin(pt*Math.PI/2)+v;for(let gt=0,kt=G.length;gt<kt;gt++){let Pt=j(G[gt],W[gt],vt);Rt(Pt.x,Pt.y,f+ft)}for(let gt=0,kt=N.length;gt<kt;gt++){let Pt=N[gt];dt=Y[gt];for(let Kt=0,Yt=Pt.length;Kt<Yt;Kt++){let se=j(Pt[Kt],dt[Kt],vt);M?Rt(se.x,se.y+w[h-1].y,w[h-1].x+ft):Rt(se.x,se.y,f+ft)}}}lt(),At();function lt(){let it=s.length/3;if(u){let pt=0,ft=F*pt;for(let vt=0;vt<tt;vt++){let gt=Ft[vt];he(gt[2]+ft,gt[1]+ft,gt[0]+ft)}pt=h+d*2,ft=F*pt;for(let vt=0;vt<tt;vt++){let gt=Ft[vt];he(gt[0]+ft,gt[1]+ft,gt[2]+ft)}}else{for(let pt=0;pt<tt;pt++){let ft=Ft[pt];he(ft[2],ft[1],ft[0])}for(let pt=0;pt<tt;pt++){let ft=Ft[pt];he(ft[0]+F*h,ft[1]+F*h,ft[2]+F*h)}}n.addGroup(it,s.length/3-it,0)}function At(){let it=s.length/3,pt=0;yt(G,pt),pt+=G.length;for(let ft=0,vt=N.length;ft<vt;ft++){let gt=N[ft];yt(gt,pt),pt+=gt.length}n.addGroup(it,s.length/3-it,1)}function yt(it,pt){let ft=it.length;for(;--ft>=0;){let vt=ft,gt=ft-1;gt<0&&(gt=it.length-1);for(let kt=0,Pt=h+d*2;kt<Pt;kt++){let Kt=F*kt,Yt=F*(kt+1),se=pt+vt+Kt,C=pt+gt+Kt,xe=pt+gt+Yt,Zt=pt+vt+Yt;Ot(se,C,xe,Zt)}}}function Rt(it,pt,ft){l.push(it),l.push(pt),l.push(ft)}function he(it,pt,ft){Xt(it),Xt(pt),Xt(ft);let vt=s.length/3,gt=Q.generateTopUV(n,s,vt-3,vt-2,vt-1);$t(gt[0]),$t(gt[1]),$t(gt[2])}function Ot(it,pt,ft,vt){Xt(it),Xt(pt),Xt(vt),Xt(pt),Xt(ft),Xt(vt);let gt=s.length/3,kt=Q.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);$t(kt[0]),$t(kt[1]),$t(kt[3]),$t(kt[1]),$t(kt[2]),$t(kt[3])}function Xt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function $t(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Sd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hl[s.type]().fromJSON(s)),new i(n,t.options)}},Ld={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,a),new xt(o,l),new xt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],m=t[s*3+2],v=t[r*3],d=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new xt(a,1-l),new xt(c,1-f),new xt(u,1-m),new xt(v,1-g)]:[new xt(o,1-l),new xt(h,1-f),new xt(p,1-m),new xt(d,1-g)]}};function Sd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hn=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],m=[],v=[],d=[];for(let g=0;g<h;g++){let Q=g*u-a;for(let w=0;w<c;w++){let M=w*f-r;m.push(M,-Q,0),v.push(0,0,1),d.push(w/o),d.push(1-g/l)}}for(let g=0;g<l;g++)for(let Q=0;Q<o;Q++){let w=Q+c*g,M=Q+c*(g+1),T=Q+1+c*(g+1),S=Q+1+c*g;p.push(w,M,S),p.push(M,T,S)}this.setIndex(p),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ci(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Xc(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Xc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ve(i){let t={};for(let e=0;e<i.length;e++){let n=Ci(i[e]);for(let s in n)t[s]=n[s]}return t}function Xc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var zh={clone:Ci,merge:Ve},Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ci(t.uniforms),this.uniformsGroups=bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ma=class extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ga=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_a=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xa=class extends oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ol:r=t,o=2*e-n;break;case ll:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ol:a=t,l=2*n-e;break;case ll:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),v=m*m,d=v*m,g=-u*d+2*u*v-u*m,Q=(1+u)*d+(-1.5-2*u)*v+(-.5+u)*m+1,w=(-1-p)*d+(1.5+p)*v+.5*m,M=p*d-p*v;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+Q*a[c+T]+w*a[l+T]+M*a[f+T];return r}},va=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Ma=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ya=class extends oi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),v=1-m;for(let d=0;d!==o;++d)r[d]=a[c+d]*v+a[l+d]*m;return r}let u=o*2,p=t-1;for(let m=0;m!==o;++m){let v=a[c+m],d=a[l+m],g=p*u+m*2,Q=f[g],w=f[g+1],M=t*u+m*2,T=h[M],S=h[M+1],_=Ed(n,e,Q,T,s);r[m]=kh(_,v,w,S,d)}return r}};function kh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Td(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ed(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=kh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Td(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hi(e,this.TimeBufferType),this.values=Hi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hi(t.times,Array),values:Hi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),zr(t.settings)&&(n.settings={inTangents:Hi(t.settings.inTangents,Array),outTangents:Hi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qs:e=this.InterpolantFactoryMethodDiscrete;break;case ea:e=this.InterpolantFactoryMethodLinear;break;case Hr:e=this.InterpolantFactoryMethodSmooth;break;case rl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Hr;case this.InterpolantFactoryMethodBezier:return rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;zr(this.settings)&&(qc(this.settings.inTangents,t),qc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;zr(this.settings)&&(Yc(this.settings.inTangents,t),Yc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Au(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let v=e[f+m];if(v!==e[u+m]||v!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,zr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Yc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=ea;var li=class extends rn{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Qs;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};La.prototype.ValueTypeName="color";var Sa=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="number";var ba=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xs=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}};Xs.prototype.ValueTypeName="quaternion";Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends rn{constructor(t,e,n){super(t,e,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Qs;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="vector";var wa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gh=new wa,Ta=class{constructor(t){this.manager=t!==void 0?t:Gh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=new D,Gr=new Pn,En=new D,qs=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(kr,Gr,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kr,Gr,En.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(kr,Gr,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kr,Gr,En.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ni=new D,Zc=new xt,Kc=new xt,Xe=class extends qs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return na*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,Zc,Kc),e.subVectors(Kc,Zc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ea=class extends qs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ys=class extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Wi=-90,Xi=1,as=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(Wi,Xi,t,e);s.layers=this.layers,this.add(s);let r=new Xe(Wi,Xi,t,e);r.layers=this.layers,this.add(r);let a=new Xe(Wi,Xi,t,e);a.layers=this.layers,this.add(a);let o=new Xe(Wi,Xi,t,e);o.layers=this.layers,this.add(o);let l=new Xe(Wi,Xi,t,e);l.layers=this.layers,this.add(l);let c=new Xe(Wi,Xi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Aa=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ql="\\[\\]\\.:\\/",Ad=new RegExp("["+ql+"]","g"),Yl="[^"+ql+"]",Rd="[^"+ql.replace("\\.","")+"]",Cd=/((?:WC+[\/:])*)/.source.replace("WC",Yl),Id=/(WCOD+)?/.source.replace("WCOD",Rd),Pd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),Nd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),Dd=new RegExp("^"+Cd+Id+Pd+Nd+"$"),Ud=["material","materials","bones","map"],Vr=["__proto__","constructor","prototype"],pl=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ad,"")}static parseTrackName(t){let e=Dd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ud.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vr.includes(n)||Vr.includes(e.objectIndex)||Vr.includes(s)||Vr.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=pl;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z1=new Float32Array(1);var tc=class tc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};tc.prototype.isMatrix2=!0;var ml=tc,Jc=new xt,Ra=class{constructor(t=new xt(1/0,1/0),e=new xt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jc.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jc).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var os=class{constructor(){this.type="ShapePath",this.color=new ee,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new qn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,f=c.length;for(let u=0,p=f-1;u<f;p=u++){let m=c[u],v=c[p];m.y>l.y!=v.y>l.y&&l.x<(v.x-m.x)*(l.y-m.y)/(v.y-m.y)+m.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new xt);if(t(h,l))return h;let f=h.y,u=[],p=l.length;for(let m=0;m<p;m++){let v=l[m],d=l[(m+1)%p];if(v.y>f!=d.y>f){let g=v.x+(f-v.y)*(d.x-v.x)/(d.y-v.y);u.push(g)}}return u.length>1&&(u.sort((m,v)=>m-v),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Vt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=ii.area(c);if(h===0)continue;let f=new Ra;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:e(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new wi;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new qn;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function Zl(i,t,e,n){let s=Fd(n);switch(e){case Dl:return i*t;case Fl:return i*t/s.components*s.byteLength;case Ua:return i*t/s.components*s.byteLength;case di:return i*t*2/s.components*s.byteLength;case Fa:return i*t*2/s.components*s.byteLength;case Ul:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case Oa:return i*t*4/s.components*s.byteLength;case $s:case js:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tr:case er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:case Ga:return Math.max(i,16)*Math.max(t,8)/4;case Ba:case ka:return Math.max(i,8)*Math.max(t,8)/2;case Va:case Ha:case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:case nr:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case co:case ho:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fo:case po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ir:case mo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fd(i){switch(i){case an:case Cl:return{byteLength:1,components:1};case hs:case Il:case Ln:return{byteLength:2,components:1};case Na:case Da:return{byteLength:2,components:4};case yn:case Pa:case Je:return{byteLength:4,components:1};case Pl:case Nl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wd(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let v=u[p],d=u[m];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++p,u[p]=d)}u.length=p+1;for(let m=0,v=u.length;m<v;m++){let d=u[m];i.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tf=`#ifdef USE_BATCHING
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
#endif`,ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,af=`#ifdef USE_IRIDESCENCE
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
#endif`,of=`#ifdef USE_BUMPMAP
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gf=`#define PI 3.141592653589793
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
} // validated`,_f=`vec3 transformedNormal = objectNormal;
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
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,If=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pf=`#ifdef USE_GRADIENTMAP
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
}`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ff=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Of=`#ifdef USE_ANISOTROPY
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
#endif`,Bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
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
#endif`,Hf=`uniform sampler2D dfgLUT;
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
}`,Wf=`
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,np=`#if defined( USE_POINTS_UV )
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
#endif`,ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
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
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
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
#endif`,cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mp=`#ifdef USE_NORMALMAP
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
#endif`,gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cp=`float getShadowMask() {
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
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform float backgroundBlurriness;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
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
}`,jp=`#if DEPTH_PACKING == 3200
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
}`,t0=`#define DISTANCE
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
}`,e0=`#define DISTANCE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`uniform float scale;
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#define LAMBERT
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
}`,c0=`#define LAMBERT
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
}`,h0=`#define MATCAP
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
}`,u0=`#define MATCAP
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
}`,d0=`#define NORMAL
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
}`,f0=`#define NORMAL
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
}`,p0=`#define PHONG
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
}`,m0=`#define PHONG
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
}`,g0=`#define STANDARD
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
}`,_0=`#define STANDARD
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
}`,x0=`#define TOON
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
}`,v0=`#define TOON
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
}`,M0=`uniform float size;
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
}`,y0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,S0=`uniform vec3 color;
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
}`,b0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Xd,alphahash_pars_fragment:qd,alphamap_fragment:Yd,alphamap_pars_fragment:Zd,alphatest_fragment:Kd,alphatest_pars_fragment:Jd,aomap_fragment:$d,aomap_pars_fragment:jd,batching_pars_vertex:tf,batching_vertex:ef,begin_vertex:nf,beginnormal_vertex:sf,bsdfs:rf,iridescence_fragment:af,bumpmap_pars_fragment:of,clipping_planes_fragment:lf,clipping_planes_pars_fragment:cf,clipping_planes_pars_vertex:hf,clipping_planes_vertex:uf,color_fragment:df,color_pars_fragment:ff,color_pars_vertex:pf,color_vertex:mf,common:gf,defaultnormal_vertex:_f,displacementmap_pars_vertex:xf,displacementmap_vertex:vf,emissivemap_fragment:Mf,emissivemap_pars_fragment:yf,colorspace_fragment:Lf,colorspace_pars_fragment:Sf,envmap_fragment:bf,envmap_common_pars_fragment:Qf,envmap_pars_fragment:wf,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Of,envmap_vertex:Ef,fog_vertex:Af,fog_pars_vertex:Rf,fog_fragment:Cf,fog_pars_fragment:If,gradientmap_pars_fragment:Pf,lightmap_pars_fragment:Nf,lights_lambert_fragment:Df,lights_lambert_pars_fragment:Uf,lights_pars_begin:Ff,lights_toon_fragment:Bf,lights_toon_pars_fragment:zf,lights_phong_fragment:kf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Hf,lights_fragment_begin:Wf,lights_fragment_maps:Xf,lights_fragment_end:qf,lightprobes_pars_fragment:Yf,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:Kf,logdepthbuf_pars_vertex:Jf,logdepthbuf_vertex:$f,map_fragment:jf,map_pars_fragment:tp,map_particle_fragment:ep,map_particle_pars_fragment:np,metalnessmap_fragment:ip,metalnessmap_pars_fragment:sp,morphinstance_vertex:rp,morphcolor_vertex:ap,morphnormal_vertex:op,morphtarget_pars_vertex:lp,morphtarget_vertex:cp,normal_fragment_begin:hp,normal_fragment_maps:up,normal_pars_fragment:dp,normal_pars_vertex:fp,normal_vertex:pp,normalmap_pars_fragment:mp,clearcoat_normal_fragment_begin:gp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:xp,iridescence_pars_fragment:vp,opaque_fragment:Mp,packing:yp,premultiplied_alpha_fragment:Lp,project_vertex:Sp,dithering_fragment:bp,dithering_pars_fragment:Qp,roughnessmap_fragment:wp,roughnessmap_pars_fragment:Tp,shadowmap_pars_fragment:Ep,shadowmap_pars_vertex:Ap,shadowmap_vertex:Rp,shadowmask_pars_fragment:Cp,skinbase_vertex:Ip,skinning_pars_vertex:Pp,skinning_vertex:Np,skinnormal_vertex:Dp,specularmap_fragment:Up,specularmap_pars_fragment:Fp,tonemapping_fragment:Op,tonemapping_pars_fragment:Bp,transmission_fragment:zp,transmission_pars_fragment:kp,uv_pars_fragment:Gp,uv_pars_vertex:Vp,uv_vertex:Hp,worldpos_vertex:Wp,background_vert:Xp,background_frag:qp,backgroundCube_vert:Yp,backgroundCube_frag:Zp,cube_vert:Kp,cube_frag:Jp,depth_vert:$p,depth_frag:jp,distance_vert:t0,distance_frag:e0,equirect_vert:n0,equirect_frag:i0,linedashed_vert:s0,linedashed_frag:r0,meshbasic_vert:a0,meshbasic_frag:o0,meshlambert_vert:l0,meshlambert_frag:c0,meshmatcap_vert:h0,meshmatcap_frag:u0,meshnormal_vert:d0,meshnormal_frag:f0,meshphong_vert:p0,meshphong_frag:m0,meshphysical_vert:g0,meshphysical_frag:_0,meshtoon_vert:x0,meshtoon_frag:v0,points_vert:M0,points_frag:y0,shadow_vert:L0,shadow_frag:S0,sprite_vert:b0,sprite_frag:Q0},ar=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ds(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Ei});r.uniforms.tEquirect.value=e;let a=new pe(s,r),o=e.minFilter;return e.minFilter===Zn&&(e.minFilter=qe),new as(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},vo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new as(1,10,null),this._boxMesh=new pe(new Ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Yn||t.mapping===ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mo(i,t,e){return new ar(i,{minFilter:Zn,generateMipmaps:t,type:Ln,colorSpace:Si,depthBuffer:e})}function fs(i,t,e){return new Re({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Ye,blending:Ei,depthTest:!1,depthWrite:!1})}function Vh(i){return fs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hh(i){return fs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var w0=256,Wh=256,T0=512,ic=class{constructor(t){this._cubeMapGenerator=new vo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(go(6/r),16),w0),o=Math.min(2*a,Wh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Mo(a,!1,!1),n.texture.minFilter=qe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=E0());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yn||t.mapping===ui?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(go(s),Wh),T0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function E0(){return fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Qt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Fn={basic:{uniforms:Ve([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ve([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ve([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ve([Qt.common,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.roughnessmap,Qt.metalnessmap,Qt.fog,Qt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ve([Qt.common,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.gradientmap,Qt.fog,Qt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ve([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ve([Qt.points,Qt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ve([Qt.common,Qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ve([Qt.common,Qt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ve([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ve([Qt.sprite,Qt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Ve([Qt.common,Qt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Ve([Qt.lights,Qt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Fn.physical={uniforms:Ve([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var _o={r:0,b:0,g:0},A0=new _e,uu=new Wt;uu.set(-1,0,0,0,1,0,0,0,1);function R0(i,t,e,n,s,r){let a=new ee(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,m=null;function v(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let _=S.mapping;(_===Yn||_===ui||_===Ks||_===Js)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(T):S=t.get(S)}return S}function d(T){let S=T.background,_=p.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(T,_));let L=T.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==L){let A=S.image;if(!(A&&(S.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;m===null&&(m=new ic(i)),_.renderTarget=m.fromTexture(S,L,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=L}return _.renderTarget.texture}function g(T){let S=!1,_=v(T);_===null?w(a,o):_&&_.isColor&&(w(_,1),S=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function Q(T,S){let _=v(S);_&&_.isCubeTexture?(c===void 0&&(c=new pe(new Ke(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Ci(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(uu),c.material.toneMapped=ie.getTransfer(_.colorSpace)!==ce,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new pe(new hn(2,2),new Re({name:"BackgroundMaterial",uniforms:Ci(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ie.getTransfer(_.colorSpace)!==ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,S){T.getRGB(_o,Xl(i)),e.buffers.color.setClear(_o.r,_o.g,_o.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:g,addToRenderList:Q,dispose:M}}function C0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,O,P,B,G){let j=!1,F=f(N,B,P,O);r!==F&&(r=F,c(r.object)),j=p(N,B,P,G),j&&m(N,B,P,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,M(N,O,P,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,O,P,B){let G=B.wireframe===!0,j=n[O.id];j===void 0&&(j={},n[O.id]=j);let F=N.isInstancedMesh===!0?N.id:0,et=j[F];et===void 0&&(et={},j[F]=et);let W=et[P.id];W===void 0&&(W={},et[P.id]=W);let Y=W[G];return Y===void 0&&(Y=u(l()),W[G]=Y),Y}function u(N){let O=[],P=[],B=[];for(let G=0;G<e;G++)O[G]=0,P[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:B,object:N,attributes:{},index:null}}function p(N,O,P,B){let G=r.attributes,j=O.attributes,F=0,et=P.getAttributes();for(let W in et)if(et[W].location>=0){let dt=G[W],wt=j[W];if(wt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(wt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(wt=N.instanceColor)),dt===void 0||dt.attribute!==wt||wt&&dt.data!==wt.data)return!0;F++}return r.attributesNum!==F||r.index!==B}function m(N,O,P,B){let G={},j=O.attributes,F=0,et=P.getAttributes();for(let W in et)if(et[W].location>=0){let dt=j[W];dt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(dt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(dt=N.instanceColor));let wt={};wt.attribute=dt,dt&&dt.data&&(wt.data=dt.data),G[W]=wt,F++}r.attributes=G,r.attributesNum=F,r.index=B}function v(){let N=r.newAttributes;for(let O=0,P=N.length;O<P;O++)N[O]=0}function d(N){g(N,0)}function g(N,O){let P=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;P[N]=1,B[N]===0&&(i.enableVertexAttribArray(N),B[N]=1),G[N]!==O&&(i.vertexAttribDivisor(N,O),G[N]=O)}function Q(){let N=r.newAttributes,O=r.enabledAttributes;for(let P=0,B=O.length;P<B;P++)O[P]!==N[P]&&(i.disableVertexAttribArray(P),O[P]=0)}function w(N,O,P,B,G,j,F){F===!0?i.vertexAttribIPointer(N,O,P,G,j):i.vertexAttribPointer(N,O,P,B,G,j)}function M(N,O,P,B){v();let G=B.attributes,j=P.getAttributes(),F=O.defaultAttributeValues;for(let et in j){let W=j[et];if(W.location>=0){let Y=G[et];if(Y===void 0&&(et==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),et==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),Y!==void 0){let dt=Y.normalized,wt=Y.itemSize,Ft=t.get(Y);if(Ft===void 0)continue;let tt=Ft.buffer,Mt=Ft.type,lt=Ft.bytesPerElement,At=Mt===i.INT||Mt===i.UNSIGNED_INT||Y.gpuType===Pa;if(Y.isInterleavedBufferAttribute){let yt=Y.data,Rt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,he=Y.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Ot=0;Ot<W.locationSize;Ot++)g(W.location+Ot,yt.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ot=0;Ot<W.locationSize;Ot++)d(W.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Ot=0;Ot<W.locationSize;Ot++)w(W.location+Ot,wt/W.locationSize,Mt,dt,Rt*lt,(he+wt/W.locationSize*Ot)*lt,At)}else{if(Y.isInstancedBufferAttribute){for(let yt=0;yt<W.locationSize;yt++)g(W.location+yt,Y.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let yt=0;yt<W.locationSize;yt++)d(W.location+yt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let yt=0;yt<W.locationSize;yt++)w(W.location+yt,wt/W.locationSize,Mt,dt,wt*lt,wt/W.locationSize*yt*lt,At)}}else if(F!==void 0){let dt=F[et];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(W.location,dt);break;case 3:i.vertexAttrib3fv(W.location,dt);break;case 4:i.vertexAttrib4fv(W.location,dt);break;default:i.vertexAttrib1fv(W.location,dt)}}}}Q()}function T(){A();for(let N in n){let O=n[N];for(let P in O){let B=O[P];for(let G in B){let j=B[G];for(let F in j)h(j[F].object),delete j[F];delete B[G]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let P in O){let B=O[P];for(let G in B){let j=B[G];for(let F in j)h(j[F].object),delete j[F];delete B[G]}}delete n[N.id]}function _(N){for(let O in n){let P=n[O];for(let B in P){let G=P[B];if(G[N.id]===void 0)continue;let j=G[N.id];for(let F in j)h(j[F].object),delete j[F];delete G[N.id]}}}function L(N){for(let O in n){let P=n[O],B=N.isInstancedMesh===!0?N.id:0,G=P[B];if(G!==void 0){for(let j in G){let F=G[j];for(let et in F)h(F[et].object),delete F[et];delete G[j]}delete P[B],Object.keys(P).length===0&&delete n[O]}}}function A(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:L,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:d,disableUnusedAttributes:Q}}function I0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function P0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Sn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let L=_===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==an&&_!==Je&&!L&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),Q=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:Q,maxVaryings:w,maxFragmentUniforms:M,maxSamples:T,samples:S}}function N0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new xn,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!d)r?h(null):c();else{let Q=r?0:n,w=Q*4,M=g.clippingState||null;l.value=M,M=h(m,u,w,p);for(let T=0;T!==w;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=Q}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,m){let v=f!==null?f.length:0,d=null;if(v!==0){if(d=l.value,m!==!0||d===null){let g=p+v*4,Q=u.matrixWorldInverse;o.getNormalMatrix(Q),(d===null||d.length<g)&&(d=new Float32Array(g));for(let w=0,M=p;w!==v;++w,M+=4)a.copy(f[w]).applyMatrix4(Q,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}var Xh=256,D0=3,U0=20,du=256,fu=16,F0=3,O0=new D,B0=new ee,yo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=O0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(B0));let d=new as(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xh,go(t))}_fromTexture(t,e){t.mapping===Yn||t.mapping===ui?this._setSize(t.image.length===0?Xh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mo(t,!1,!1),n=Math.log2(t)-D0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=z0(),this._integrationMaterial=k0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-F0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(du*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=G0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function z0(){return fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${du}u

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
	`)}function k0(){return fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fu}},`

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
	`)}function G0(){return fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U0}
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
	`)}function V0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ks||p===Js)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new ar(m.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===Ks||p===Js,v=p===Yn||p===ui;if(m||v){let d=e.get(u),g=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new yo(i)),d=m?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let Q=u.image;return m&&Q&&Q.height>0||v&&Q&&l(Q)?(n===null&&(n=new yo(i)),d=m?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,p){return p===Ks?u.mapping=Yn:p===Js&&(u.mapping=ui),u}function l(u){let p=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function H0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Rn("WebGLRenderer: "+n+" extension not supported."),s}}}function W0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let d in m.attributes)t.remove(m.attributes[d]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let d in v)t.update(v[d],i.ARRAY_BUFFER)}function f(m){let v=m.index,d=m.attributes.position,g=0;if(d===void 0)return;let Q=v!==null?v.count:d.count-1,w=d.count>=65535?ji:$i,M=new w(Math.ceil(Q/3)*6,1),T=M.array;if(v!==null){let _=v.array;g=v.version;for(let L=0,A=0;L<Q;L+=3){let R=_[L+0],N=_[L+1],O=_[L+2];T[A++]=R,T[A++]=N,T[A++]=N,T[A++]=O,T[A++]=O,T[A++]=R}}else{g=d.version;for(let _=0,L=0;_<Q;_+=3){let A=_+0,R=_+1,N=_+2;T[L++]=A,T[L++]=R,T[L++]=R,T[L++]=N,T[L++]=N,T[L++]=A}}M.version=g;let S=r.get(m);S&&t.remove(S),r.set(m,M)}function u(m){let v=r.get(m);if(v){let d=m.index;d!==null&&v.version<d.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function X0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let v=0;for(let d=0;d<p;d++)v+=u[d];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function q0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Y0(i,t,e){let n=new WeakMap,s=new oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let A=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],Q=o.morphAttributes.color||[],w=0;p===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let M=o.attributes.position.count*w,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*T*4*f),_=new As(S,M,T,f);_.type=Je,_.needsUpdate=!0;let L=w*4;for(let R=0;R<f;R++){let N=d[R],O=g[R],P=Q[R],B=M*T*4*R;for(let G=0;G<N.count;G++){let j=G*L;p===!0&&(s.fromBufferAttribute(N,G),S[B+j+0]=s.x,S[B+j+1]=s.y,S[B+j+2]=s.z,S[B+j+3]=0),m===!0&&(s.fromBufferAttribute(O,G),S[B+j+4]=s.x,S[B+j+5]=s.y,S[B+j+6]=s.z,S[B+j+7]=0),v===!0&&(s.fromBufferAttribute(P,G),S[B+j+8]=s.x,S[B+j+9]=s.y,S[B+j+10]=s.z,S[B+j+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new xt(M,T)},n.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Z0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var K0={[Ll]:"LINEAR_TONE_MAPPING",[Sl]:"REINHARD_TONE_MAPPING",[bl]:"CINEON_TONE_MAPPING",[Ql]:"ACES_FILMIC_TONE_MAPPING",[Tl]:"AGX_TONE_MAPPING",[El]:"NEUTRAL_TONE_MAPPING",[wl]:"CUSTOM_TONE_MAPPING"};function J0(i,t,e,n,s,r){let a=new nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ue;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let f=new ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pe(h,f),p=new Ea(-1,1,1,-1,0,1),m=null,v=null,d=!1,g,Q=null,w=[],M=!1,T=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let L=0;L<w.length;L++){let A=w[L];A.setSize&&A.setSize(S,_)}},this.setEffects=function(S){w=S,M=w.length>0&&w[0].isRenderPass===!0;let _=a.width,L=a.height;w.length>0&&o===null&&(o=new nn(_,L,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new nn(_,L,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&w.some(R=>R.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Xn(_,L),r===!0&&(c.format=Dn,c.type=Ri)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let R=0;R<w.length;R++){let N=w[R];N.setSize&&N.setSize(_,L),A&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,_){if(d||S.toneMapping===un&&w.length===0)return!1;if(Q=_,_!==null){let L=_.width,A=_.height;(a.width!==L||a.height!==A)&&this.setSize(L,A)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=un,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,d=!0;let _=performance.now(),L=(_-T)/1e3;T=_;let A=a,R=o;for(let N=0;N<w.length;N++){let O=w[N];O.enabled!==!1&&(O.render(S,R,A,L),O.needsSwap!==!1&&(A=R,R=R===o?l:o))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,f.defines={},ie.getTransfer(m)===ce&&(f.defines.SRGB_TRANSFER="");let N=K0[v];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(Q),S.render(u,p),Q=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var pu=new De,mu=new Xn(1,1),gu=new Us(1),_u=new As,xu=new ra,vu=new Ds,qh=[],Yh=[],Zh=new Float32Array(16),Kh=new Float32Array(9),Jh=new Float32Array(4);function ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qh[s];if(r===void 0&&(r=new Float32Array(s),qh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function So(i,t){let e=Yh[t];e===void 0&&(e=new Int32Array(t),Yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function t3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function e3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function n3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;Jh.set(n),i.uniformMatrix2fv(this.addr,!1,Jh),Ie(e,n)}}function i3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;Kh.set(n),i.uniformMatrix3fv(this.addr,!1,Kh),Ie(e,n)}}function s3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;Zh.set(n),i.uniformMatrix4fv(this.addr,!1,Zh),Ie(e,n)}}function r3(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function a3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function o3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function l3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function c3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function u3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function d3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function bo(i){return i.version===0&&(i.compareFunction=kl,i.needsUpdate=!0),i}function f3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bo(mu):r=pu,e.setTexture2D(t||r,s)}function p3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xu,s)}function m3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bo(gu):r=vu,e.setTextureCube(t||r,s)}function g3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_u,s)}function _3(i){switch(i){case 5126:return $0;case 35664:return j0;case 35665:return t3;case 35666:return e3;case 35674:return n3;case 35675:return i3;case 35676:return s3;case 5124:case 35670:return r3;case 35667:case 35671:return a3;case 35668:case 35672:return o3;case 35669:case 35673:return l3;case 5125:return c3;case 36294:return h3;case 36295:return u3;case 36296:return d3;case 35678:case 36198:case 36298:case 36306:case 35682:return f3;case 35679:case 36299:case 36307:return p3;case 35680:case 36300:case 36308:case 36293:return m3;case 36289:case 36303:case 36311:case 36292:return g3}}function x3(i,t){i.uniform1fv(this.addr,t)}function v3(i,t){let e=ps(t,this.size,2);i.uniform2fv(this.addr,e)}function M3(i,t){let e=ps(t,this.size,3);i.uniform3fv(this.addr,e)}function y3(i,t){let e=ps(t,this.size,4);i.uniform4fv(this.addr,e)}function L3(i,t){let e=ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function S3(i,t){let e=ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b3(i,t){let e=ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Q3(i,t){i.uniform1iv(this.addr,t)}function w3(i,t){i.uniform2iv(this.addr,t)}function T3(i,t){i.uniform3iv(this.addr,t)}function E3(i,t){i.uniform4iv(this.addr,t)}function A3(i,t){i.uniform1uiv(this.addr,t)}function R3(i,t){i.uniform2uiv(this.addr,t)}function C3(i,t){i.uniform3uiv(this.addr,t)}function I3(i,t){i.uniform4uiv(this.addr,t)}function P3(i,t,e){let n=this.cache,s=t.length,r=So(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=bo(mu):a=pu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function N3(i,t,e){let n=this.cache,s=t.length,r=So(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xu,r[a])}function D3(i,t,e){let n=this.cache,s=t.length,r=So(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=bo(gu):a=vu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function U3(i,t,e){let n=this.cache,s=t.length,r=So(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_u,r[a])}function F3(i){switch(i){case 5126:return x3;case 35664:return v3;case 35665:return M3;case 35666:return y3;case 35674:return L3;case 35675:return S3;case 35676:return b3;case 5124:case 35670:return Q3;case 35667:case 35671:return w3;case 35668:case 35672:return T3;case 35669:case 35673:return E3;case 5125:return A3;case 36294:return R3;case 36295:return C3;case 36296:return I3;case 35678:case 36198:case 36298:case 36306:case 35682:return P3;case 35679:case 36299:case 36307:return N3;case 35680:case 36300:case 36308:case 36293:return D3;case 36289:case 36303:case 36311:case 36292:return U3}}var sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_3(e.type)}},rc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F3(e.type)}},ac=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ec=/(\w+)(\])?(\[|\.)?/g;function $h(i,t){i.seq.push(t),i.map[t.id]=t}function O3(i,t,e){let n=i.name,s=n.length;for(ec.lastIndex=0;;){let r=ec.exec(n),a=ec.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$h(e,c===void 0?new sc(o,i,t):new rc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new ac(o),$h(e,f)),e=f}}}var ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);O3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function jh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var B3=37297,z3=0;function k3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var tu=new Wt;function G3(i){ie._getMatrix(tu,ie.workingColorSpace,i);let t=`mat3( ${tu.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case ws:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function eu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+k3(i.getShaderSource(t),o)}else return r}function V3(i,t){let e=G3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H3={[Ll]:"Linear",[Sl]:"Reinhard",[bl]:"Cineon",[Ql]:"ACESFilmic",[Tl]:"AgX",[El]:"Neutral",[wl]:"Custom"};function W3(i,t){let e=H3[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xo=new D;function X3(){ie.getLuminanceCoefficients(xo);let i=xo.x.toFixed(4),t=xo.y.toFixed(4),e=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function Y3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function rr(i){return i!==""}function nu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function iu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var K3=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(K3,J3)}function J3(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return oc(e)}var $3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(i){return i.replace($3,j3)}function j3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ru(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var t1={[Zs]:"SHADOWMAP_TYPE_PCF",[ls]:"SHADOWMAP_TYPE_VSM"};function e1(i){return t1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n1={[ui]:"ENVMAP_MODE_REFRACTION"};function i1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":n1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var s1={[yl]:"ENVMAP_BLENDING_MULTIPLY",[vh]:"ENVMAP_BLENDING_MIX",[Mh]:"ENVMAP_BLENDING_ADD"};function r1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":s1[i.combine]||"ENVMAP_BLENDING_NONE"}function a1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=e1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=i1(e),f=r1(e),u=q3(e),p=Y3(r),m=s.createProgram(),v,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(rr).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(rr).join(`
`),d.length>0&&(d+=`
`)):(v=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),d=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==un?"#define TONE_MAPPING":"",e.toneMapping!==un?Jt.tonemapping_pars_fragment:"",e.toneMapping!==un?W3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,V3("linearToOutputTexel",e.outputColorSpace),X3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),a=oc(a),a=nu(a,e),a=iu(a,e),o=oc(o),o=nu(o,e),o=iu(o,e),a=su(a),o=su(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",e.glslVersion===Gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let Q=g+v+a,w=g+d+o,M=jh(s,s.VERTEX_SHADER,Q),T=jh(s,s.FRAGMENT_SHADER,w);s.attachShader(m,M),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(T)||"",B=N.trim(),G=O.trim(),j=P.trim(),F=!0,et=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let W=eu(s,M,"vertex"),Y=eu(s,T,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+W+`
`+Y)}else B!==""?Vt("WebGLProgram: Program Info Log:",B):(G===""||j==="")&&(et=!1);et&&(R.diagnostics={runnable:F,programLog:B,vertexShader:{log:G,prefix:v},fragmentShader:{log:j,prefix:d}})}s.deleteShader(M),s.deleteShader(T),_=new ds(s,m),L=Z3(s,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let L;this.getAttributes=function(){return L===void 0&&S(this),L};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,B3)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z3++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var o1=0,lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cc(t),e.set(t,n)),n}},cc=class{constructor(t){this.id=o1++,this.code=t,this.usedTimes=0}};function l1(i){return i===di||i===nr||i===ir}function c1(i,t,e,n,s,r){let a=new Rs,o=new lc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,L,A,R,N,O){let P=R.fog,B=N.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=t.get(_.envMap||G,j),et=u[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Vt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let Y=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,dt=Y!==void 0?Y.length:0,wt=0;B.morphAttributes.position!==void 0&&(wt=1),B.morphAttributes.normal!==void 0&&(wt=2),B.morphAttributes.color!==void 0&&(wt=3);let Ft,tt,Mt,lt;if(et){let bt=Fn[et];Ft=bt.vertexShader,tt=bt.fragmentShader}else{Ft=_.vertexShader,tt=_.fragmentShader;let bt=o.getVertexShaderStage(_),qt=o.getFragmentShaderStage(_);o.update(_,bt,qt),Mt=bt.id,lt=qt.id}let At=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Rt=N.isInstancedMesh===!0,he=N.isBatchedMesh===!0,Ot=!!_.map,Xt=!!_.matcap,$t=!!F,it=$t&&F.isPMREMTexture===!0,pt=!!_.aoMap,ft=!!_.lightMap,vt=!!_.bumpMap&&_.wireframe===!1,gt=!!_.normalMap,kt=!!_.displacementMap,Pt=!!_.emissiveMap,Kt=!!_.metalnessMap,Yt=!!_.roughnessMap,se=_.anisotropy>0,C=_.clearcoat>0,xe=_.diffuseRoughness>0,Zt=_.dispersion>0,le=_.retroreflectivity>0,k=_.iridescence>0,_t=_.sheen>0,$=_.transmission>0,at=se&&!!_.anisotropyMap,b=C&&!!_.clearcoatMap,x=C&&!!_.clearcoatNormalMap,U=C&&!!_.clearcoatRoughnessMap,Z=xe&&!!_.diffuseRoughnessMap,J=k&&!!_.iridescenceMap,ht=k&&!!_.iridescenceThicknessMap,ot=_t&&!!_.sheenColorMap,X=_t&&!!_.sheenRoughnessMap,K=!!_.specularMap,ut=!!_.specularColorMap,Tt=!!_.specularIntensityMap,E=$&&!!_.transmissionMap,H=$&&!!_.thicknessMap,nt=!!_.gradientMap,rt=!!_.alphaMap,ct=_.alphaTest>0,mt=!!_.alphaHash,Ct=!!_.extensions,st=un;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(st=i.toneMapping);let Bt=it?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,It={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:Ft,fragmentShader:tt,defines:_.defines,customVertexShaderID:Mt,customFragmentShaderID:lt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:he,batchingColor:he&&N._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&N.instanceColor!==null,instancingMorph:Rt&&N.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ot,matcap:Xt,envMap:$t,envMapMode:$t&&F.mapping,envMapPMREM:it,envMapMaxLod:it?Bt.length-1:null,envMapSize:it?Bt[0].width:null,aoMap:pt,lightMap:ft,bumpMap:vt,normalMap:gt,displacementMap:kt,emissiveMap:Pt,normalMapObjectSpace:gt&&_.normalMapType===Sh,normalMapTangentSpace:gt&&_.normalMapType===Ol,packedNormalMap:gt&&_.normalMapType===Ol&&l1(_.normalMap.format),metalnessMap:Kt,roughnessMap:Yt,anisotropy:se,anisotropyMap:at,clearcoat:C,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:U,diffuseRoughness:xe,diffuseRoughnessMap:Z,dispersion:Zt,retroreflection:le,iridescence:k,iridescenceMap:J,iridescenceThicknessMap:ht,sheen:_t,sheenColorMap:ot,sheenRoughnessMap:X,specularMap:K,specularColorMap:ut,specularIntensityMap:Tt,transmission:$,transmissionMap:E,thicknessMap:H,gradientMap:nt,opaque:_.transparent===!1&&_.blending===cs&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:ct,alphaHash:mt,combine:_.combine,mapUv:Ot&&p(_.map.channel),aoMapUv:pt&&p(_.aoMap.channel),lightMapUv:ft&&p(_.lightMap.channel),bumpMapUv:vt&&p(_.bumpMap.channel),normalMapUv:gt&&p(_.normalMap.channel),displacementMapUv:kt&&p(_.displacementMap.channel),emissiveMapUv:Pt&&p(_.emissiveMap.channel),metalnessMapUv:Kt&&p(_.metalnessMap.channel),roughnessMapUv:Yt&&p(_.roughnessMap.channel),anisotropyMapUv:at&&p(_.anisotropyMap.channel),clearcoatMapUv:b&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:X&&p(_.sheenRoughnessMap.channel),specularMapUv:K&&p(_.specularMap.channel),specularColorMapUv:ut&&p(_.specularColorMap.channel),specularIntensityMapUv:Tt&&p(_.specularIntensityMap.channel),transmissionMapUv:E&&p(_.transmissionMap.channel),thicknessMapUv:H&&p(_.thicknessMap.channel),alphaMapUv:rt&&p(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(gt||se),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Ot||rt),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&gt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:wt,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Ot&&_.map.isVideoTexture===!0&&ie.getTransfer(_.map.colorSpace)===ce,decodeVideoTextureEmissive:Pt&&_.emissiveMap.isVideoTexture===!0&&ie.getTransfer(_.emissiveMap.colorSpace)===ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ge,flipSided:_.side===Ye,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ct&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&_.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function v(_){let L=[];if(_.shaderID?L.push(_.shaderID):(L.push(_.customVertexShaderID),L.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)L.push(A),L.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(d(L,_),g(L,_)),L.push(_.customProgramCacheKey),L.join()}function d(_,L){_.push(L.precision),_.push(L.outputColorSpace),_.push(L.envMapMode),_.push(L.envMapPMREM),_.push(L.envMapMaxLod),_.push(L.envMapSize),_.push(L.mapUv),_.push(L.alphaMapUv),_.push(L.lightMapUv),_.push(L.aoMapUv),_.push(L.bumpMapUv),_.push(L.normalMapUv),_.push(L.displacementMapUv),_.push(L.emissiveMapUv),_.push(L.metalnessMapUv),_.push(L.roughnessMapUv),_.push(L.anisotropyMapUv),_.push(L.clearcoatMapUv),_.push(L.clearcoatNormalMapUv),_.push(L.clearcoatRoughnessMapUv),_.push(L.diffuseRoughnessMapUv),_.push(L.iridescenceMapUv),_.push(L.iridescenceThicknessMapUv),_.push(L.sheenColorMapUv),_.push(L.sheenRoughnessMapUv),_.push(L.specularMapUv),_.push(L.specularColorMapUv),_.push(L.specularIntensityMapUv),_.push(L.transmissionMapUv),_.push(L.thicknessMapUv),_.push(L.combine),_.push(L.fogExp2),_.push(L.sizeAttenuation),_.push(L.morphTargetsCount),_.push(L.numSunLights),_.push(L.numDirLights),_.push(L.numPointLights),_.push(L.numSpotLights),_.push(L.numSpotLightMaps),_.push(L.numHemiLights),_.push(L.numRectAreaLights),_.push(L.numSunLightShadows),_.push(L.numDirLightShadows),_.push(L.numPointLightShadows),_.push(L.numSpotLightShadows),_.push(L.numSpotLightShadowsWithMaps),_.push(L.numLightProbeGrids),_.push(L.shadowMapType),_.push(L.toneMapping),_.push(L.numClippingPlanes),_.push(L.numClipIntersection),_.push(L.depthPacking)}function g(_,L){a.disableAll(),L.instancing&&a.enable(0),L.instancingColor&&a.enable(1),L.instancingMorph&&a.enable(2),L.matcap&&a.enable(3),L.envMap&&a.enable(4),L.normalMapObjectSpace&&a.enable(5),L.normalMapTangentSpace&&a.enable(6),L.clearcoat&&a.enable(7),L.iridescence&&a.enable(8),L.alphaTest&&a.enable(9),L.vertexColors&&a.enable(10),L.vertexAlphas&&a.enable(11),L.vertexUv1s&&a.enable(12),L.vertexUv2s&&a.enable(13),L.vertexUv3s&&a.enable(14),L.vertexTangents&&a.enable(15),L.anisotropy&&a.enable(16),L.alphaHash&&a.enable(17),L.batching&&a.enable(18),L.dispersion&&a.enable(19),L.retroreflection&&a.enable(24),L.diffuseRoughness&&a.enable(25),L.batchingColor&&a.enable(20),L.gradientMap&&a.enable(21),L.packedNormalMap&&a.enable(22),L.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),L.fog&&a.enable(0),L.useFog&&a.enable(1),L.flatShading&&a.enable(2),L.logarithmicDepthBuffer&&a.enable(3),L.reversedDepthBuffer&&a.enable(4),L.skinning&&a.enable(5),L.morphTargets&&a.enable(6),L.morphNormals&&a.enable(7),L.morphColors&&a.enable(8),L.premultipliedAlpha&&a.enable(9),L.shadowMapEnabled&&a.enable(10),L.doubleSided&&a.enable(11),L.flipSided&&a.enable(12),L.useDepthPacking&&a.enable(13),L.dithering&&a.enable(14),L.transmission&&a.enable(15),L.sheen&&a.enable(16),L.opaque&&a.enable(17),L.pointsUvs&&a.enable(18),L.decodeVideoTexture&&a.enable(19),L.decodeVideoTextureEmissive&&a.enable(20),L.alphaToCoverage&&a.enable(21),L.numLightProbeGrids>0&&a.enable(22),L.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function Q(_){let L=u[_.type],A;if(L){let R=Fn[L];A=zh.clone(R.uniforms)}else A=_.uniforms;return A}function w(_,L){let A=h.get(L);return A!==void 0?++A.usedTimes:(A=new a1(i,L,_,s),c.push(A),h.set(L,A)),A}function M(_){if(--_.usedTimes===0){let L=c.indexOf(_);c[L]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:Q,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:S}}function h1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function u1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function au(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,m,v,d,g){let Q=i[t];return Q===void 0?(Q={id:u.id,object:u,geometry:p,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:d,group:g},i[t]=Q):(Q.id=u.id,Q.object=u,Q.geometry=p,Q.material=m,Q.materialVariant=a(u),Q.groupOrder=v,Q.renderOrder=u.renderOrder,Q.z=d,Q.group=g),t++,Q}function l(u,p,m,v,d,g,Q){Q.reversedDepth===!0&&(d=-d);let w=o(u,p,m,v,d,g);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(u,p,m,v,d,g){let Q=o(u,p,m,v,d,g);m.transmission>0?n.unshift(Q):m.transparent===!0?s.unshift(Q):e.unshift(Q)}function h(u,p){e.length>1&&e.sort(u||u1),n.length>1&&n.sort(p||au),s.length>1&&s.sort(p||au)}function f(){for(let u=t,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function d1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ou,i.set(n,[a])):s>=r.length?(a=new ou,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function f1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new ee};break;case"SpotLight":e={position:new D,direction:new D,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function p1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var m1=0;function g1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _1(i){let t=new f1,e=p1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new _e,a=new _e;function o(c){let h=0,f=0,u=0,p=0,m=0,v=0,d=0,g=0,Q=0,w=0,M=0,T=0,S=0,_=0,L=0,A=0;c.sort(g1);for(let N=0,O=c.length;N<O;N++){let P=c[N],B=P.color,G=P.intensity,j=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===di?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*G,f+=B.g*G,u+=B.b*G;else if(P.isSunLight){let et=t.get(P);if(et.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Y=e.get(P);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=Y,n.sunShadowMap[m]=F;let dt=W.getViewportCount();for(let wt=0;wt<dt;wt++)n.sunShadowMatrix[v+wt]=W.getMatrix(wt),n.sunShadowCascade[v+wt]=W._cascadeData[wt];v+=dt,m++}n.sun[p]=et,p++}else if(P.isDirectionalLight){let et=t.get(P);if(et.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,Y=e.get(P);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=P.shadow.matrix,T++}n.directional[d]=et,d++}else if(P.isSpotLight){let et=t.get(P);et.position.setFromMatrixPosition(P.matrixWorld),et.color.copy(B).multiplyScalar(G),et.distance=j,et.coneCos=Math.cos(P.angle),et.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),et.decay=P.decay,n.spot[Q]=et;let W=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,W.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[Q]=W.matrix,P.castShadow){let Y=e.get(P);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,n.spotShadow[Q]=Y,n.spotShadowMap[Q]=F,_++}Q++}else if(P.isRectAreaLight){let et=t.get(P);et.color.copy(B).multiplyScalar(G),et.halfWidth.set(P.width*.5,0,0),et.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=et,w++}else if(P.isPointLight){let et=t.get(P);if(et.color.copy(P.color).multiplyScalar(P.intensity),et.distance=P.distance,et.decay=P.decay,P.castShadow){let W=P.shadow,Y=e.get(P);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,Y.shadowCameraNear=W.camera.near,Y.shadowCameraFar=W.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=et,g++}else if(P.isHemisphereLight){let et=t.get(P);et.skyColor.copy(P.color).multiplyScalar(G),et.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[M]=et,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Qt.LTC_FLOAT_1,n.rectAreaLTC2=Qt.LTC_FLOAT_2):(n.rectAreaLTC1=Qt.LTC_HALF_1,n.rectAreaLTC2=Qt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==p||R.directionalLength!==d||R.pointLength!==g||R.spotLength!==Q||R.rectAreaLength!==w||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==_||R.numSpotMaps!==L)&&(n.sun.length=p,n.directional.length=d,n.spot.length=Q,n.rectArea.length=w,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,R.sunLength=p,R.directionalLength=d,R.pointLength=g,R.spotLength=Q,R.rectAreaLength=w,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=_,R.numSpotMaps=L,n.version=m1++)}function l(c,h){let f=0,u=0,p=0,m=0,v=0,d=0,g=h.matrixWorldInverse;for(let Q=0,w=c.length;Q<w;Q++){let M=c[Q];if(M.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let T=n.hemi[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),d++}}}return{setup:o,setupView:l,state:n}}function lu(i){let t=new _1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function x1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new lu(i),t.set(s,[o])):r>=a.length?(o=new lu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var v1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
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
}`,y1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],L1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],cu=new _e,sr=new D,nc=new D;function S1(i,t,e){let n=new Qi,s=new xt,r=new xt,a=new oe,o=new ga,l=new _a,c={},h=e.maxTextureSize,f={[Nn]:Ye,[Ye]:Nn,[Ge]:Ge},u=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:v1,fragmentShader:M1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ue;m.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pe(m,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let g=this.type;this.render=function(S,_,L){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===th&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let A=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ei),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=g!==this.type;P&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(G=>G.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,G=S.length;B<G;B++){let j=S[B],F=j.shadow;if(F===void 0){Vt("WebGLShadowMap:",j,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let et=F.getFrameExtents();s.multiply(et),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,F.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ls){if(j.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new nn(s.x,s.y,{format:di,type:Ln,minFilter:qe,magFilter:qe,generateMipmaps:!1}),F.map.texture.name=j.name+".shadowMap",F.map.depthTexture=new Xn(s.x,s.y,Je),F.map.depthTexture.name=j.name+".shadowMapDepth",F.map.depthTexture.format=Cn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Me,F.map.depthTexture.magFilter=Me}else j.isPointLight?(F.map=new ar(s.x),F.map.depthTexture=new Us(s.x,yn)):(F.map=new nn(s.x,s.y),F.map.depthTexture=new Xn(s.x,s.y,yn)),F.map.depthTexture.name=j.name+".shadowMap",F.map.depthTexture.format=Cn,this.type===Zs?(F.map.depthTexture.compareFunction=W?zl:Bl,F.map.depthTexture.minFilter=qe,F.map.depthTexture.magFilter=qe):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Me,F.map.depthTexture.magFilter=Me);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();j.isPointLight!==!0&&F.updateMatrices(j,L);let dt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:L.layers;for(let wt=0;wt<Y;wt++){let Ft=F.getCamera(wt);if(j.isPointLight){let tt=F.camera,Mt=F.matrix,lt=j.distance||tt.far;lt!==tt.far&&(tt.far=lt,tt.updateProjectionMatrix()),sr.setFromMatrixPosition(j.matrixWorld),tt.position.copy(sr),nc.copy(tt.position),nc.add(y1[wt]),tt.up.copy(L1[wt]),tt.lookAt(nc),tt.updateMatrixWorld(),Mt.makeTranslation(-sr.x,-sr.y,-sr.z),cu.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),F._frustum.setFromProjectionMatrix(cu,tt.coordinateSystem,tt.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(F.map),i.clear());let tt=F.getViewport(wt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),O.viewport(a)}n=F.getFrustum(wt),M(_,L,Ft,j,dt,this.type)}F.isPointLightShadow!==!0&&this.type===ls&&Q(F,L),F.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(A,R,N)};function Q(S,_){let L=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new nn(s.x,s.y,{format:di,type:Ln}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,L,u,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,L,p,v,null)}function w(S,_,L,A){let R=null,N=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=L.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=R.uuid,P=_.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let G=B[P];G===void 0&&(G=R.clone(),B[P]=G,_.addEventListener("dispose",T)),R=G}if(R.visible=_.visible,R.wireframe=_.wireframe,A===ls?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:f[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,L.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=L}return R}function M(S,_,L,A,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===ls)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let B=t.update(S),G=S.material;if(Array.isArray(G)){let j=B.groups;for(let F=0,et=j.length;F<et;F++){let W=j[F],Y=G[W.materialIndex];if(Y&&Y.visible){let dt=w(S,Y,A,N);S.onBeforeShadow(i,S,_,L,B,dt,W),i.renderBufferDirect(L,null,B,dt,S,W),S.onAfterShadow(i,S,_,L,B,dt,W)}}}else if(G.visible){let j=w(S,G,A,N);S.onBeforeShadow(i,S,_,L,B,j,null),i.renderBufferDirect(L,null,B,j,S,null),S.onAfterShadow(i,S,_,L,B,j,null)}}let P=S.children;for(let B=0,G=P.length;B<G;B++)M(P[B],_,L,A,R,N)}function T(S){S.target.removeEventListener("dispose",T);for(let L in c){let A=c[L],R=S.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function b1(i,t){function e(){let E=!1,H=new oe,nt=null,rt=new oe(0,0,0,0);return{setMask:function(ct){nt!==ct&&!E&&(i.colorMask(ct,ct,ct,ct),nt=ct)},setLocked:function(ct){E=ct},setClear:function(ct,mt,Ct,st,Bt){Bt===!0&&(ct*=st,mt*=st,Ct*=st),H.set(ct,mt,Ct,st),rt.equals(H)===!1&&(i.clearColor(ct,mt,Ct,st),rt.copy(H))},reset:function(){E=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let E=!1,H=!1,nt=null,rt=null,ct=null;return{setReversed:function(mt){if(H!==mt){let Ct=t.get("EXT_clip_control");mt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),H=mt;let st=ct;ct=null,this.setClear(st)}},getReversed:function(){return H},setTest:function(mt){mt?yt(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(mt){nt!==mt&&!E&&(i.depthMask(mt),nt=mt)},setFunc:function(mt){if(H&&(mt=Nh[mt]),rt!==mt){switch(mt){case Xr:i.depthFunc(i.NEVER);break;case qr:i.depthFunc(i.ALWAYS);break;case Yr:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case Zr:i.depthFunc(i.EQUAL);break;case Kr:i.depthFunc(i.GEQUAL);break;case Jr:i.depthFunc(i.GREATER);break;case $r:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=mt}},setLocked:function(mt){E=mt},setClear:function(mt){ct!==mt&&(ct=mt,H&&(mt=1-mt),i.clearDepth(mt))},reset:function(){E=!1,nt=null,rt=null,ct=null,H=!1}}}function s(){let E=!1,H=null,nt=null,rt=null,ct=null,mt=null,Ct=null,st=null,Bt=null;return{setTest:function(It){E||(It?yt(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(It){H!==It&&!E&&(i.stencilMask(It),H=It)},setFunc:function(It,bt,qt){(nt!==It||rt!==bt||ct!==qt)&&(i.stencilFunc(It,bt,qt),nt=It,rt=bt,ct=qt)},setOp:function(It,bt,qt){(mt!==It||Ct!==bt||st!==qt)&&(i.stencilOp(It,bt,qt),mt=It,Ct=bt,st=qt)},setLocked:function(It){E=It},setClear:function(It){Bt!==It&&(i.clearStencil(It),Bt=It)},reset:function(){E=!1,H=null,nt=null,rt=null,ct=null,mt=null,Ct=null,st=null,Bt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,m=[],v=null,d=!1,g=null,Q=null,w=null,M=null,T=null,S=null,_=null,L=new ee(0,0,0),A=0,R=!1,N=null,O=null,P=null,B=null,G=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,et=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=et>=1):W.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=et>=2);let Y=null,dt={},wt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),tt=new oe().fromArray(wt),Mt=new oe().fromArray(Ft);function lt(E,H,nt,rt){let ct=new Uint8Array(4),mt=i.createTexture();i.bindTexture(E,mt),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<nt;Ct++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(H,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(H+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return mt}let At={};At[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(i.DEPTH_TEST),a.setFunc(Yi),gt(!1),kt(gl),yt(i.CULL_FACE),ft(Ei);function yt(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function Rt(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function he(E,H){return E===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===H&&u[i.READ_FRAMEBUFFER]===H?!1:(i.bindFramebuffer(i.FRAMEBUFFER,H),u[i.DRAW_FRAMEBUFFER]=H,u[i.READ_FRAMEBUFFER]=H,!0):u[E]===H?!1:(i.bindFramebuffer(E,H),u[E]=H,!0)}function Ot(E){return E===i.FRAMEBUFFER&&(E=i.DRAW_FRAMEBUFFER),u[E]||null}function Xt(E,H){let nt=m,rt=!1;if(E){nt=p.get(H),nt===void 0&&(nt=[],p.set(H,nt));let ct=E.textures;if(nt.length!==ct.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ct=ct.length;mt<Ct;mt++)nt[mt]=i.COLOR_ATTACHMENT0+mt;nt.length=ct.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function $t(E){return v!==E?(i.useProgram(E),v=E,!0):!1}let it={[Ai]:i.FUNC_ADD,[nh]:i.FUNC_SUBTRACT,[ih]:i.FUNC_REVERSE_SUBTRACT};it[sh]=i.MIN,it[rh]=i.MAX;let pt={[ah]:i.ZERO,[oh]:i.ONE,[lh]:i.SRC_COLOR,[vl]:i.SRC_ALPHA,[ph]:i.SRC_ALPHA_SATURATE,[dh]:i.DST_COLOR,[hh]:i.DST_ALPHA,[ch]:i.ONE_MINUS_SRC_COLOR,[Ml]:i.ONE_MINUS_SRC_ALPHA,[fh]:i.ONE_MINUS_DST_COLOR,[uh]:i.ONE_MINUS_DST_ALPHA,[mh]:i.CONSTANT_COLOR,[gh]:i.ONE_MINUS_CONSTANT_COLOR,[_h]:i.CONSTANT_ALPHA,[xh]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(E,H,nt,rt,ct,mt,Ct,st,Bt,It){if(E===Ei){d===!0&&(Rt(i.BLEND),d=!1);return}if(d===!1&&(yt(i.BLEND),d=!0),E!==eh){if(E!==g||It!==R){if((Q!==Ai||T!==Ai)&&(i.blendEquation(i.FUNC_ADD),Q=Ai,T=Ai),It)switch(E){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFunc(i.ONE,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",E);break}else switch(E){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _l:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xl:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",E);break}w=null,M=null,S=null,_=null,L.set(0,0,0),A=0,g=E,R=It}return}ct=ct||H,mt=mt||nt,Ct=Ct||rt,(H!==Q||ct!==T)&&(i.blendEquationSeparate(it[H],it[ct]),Q=H,T=ct),(nt!==w||rt!==M||mt!==S||Ct!==_)&&(i.blendFuncSeparate(pt[nt],pt[rt],pt[mt],pt[Ct]),w=nt,M=rt,S=mt,_=Ct),(st.equals(L)===!1||Bt!==A)&&(i.blendColor(st.r,st.g,st.b,Bt),L.copy(st),A=Bt),g=E,R=!1}function vt(E,H){E.side===Ge?Rt(i.CULL_FACE):yt(i.CULL_FACE);let nt=E.side===Ye;H&&(nt=!nt),gt(nt),E.blending===cs&&E.transparent===!1?ft(Ei):ft(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let rt=E.stencilWrite;o.setTest(rt),rt&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Kt(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(E){N!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),N=E)}function kt(E){E!==$c?(yt(i.CULL_FACE),E!==O&&(E===gl?i.cullFace(i.BACK):E===jc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),O=E}function Pt(E){E!==P&&(F&&i.lineWidth(E),P=E)}function Kt(E,H,nt){E?(yt(i.POLYGON_OFFSET_FILL),(B!==H||G!==nt)&&(B=H,G=nt,a.getReversed()&&(H=-H,nt=-nt),i.polygonOffset(H,nt))):Rt(i.POLYGON_OFFSET_FILL)}function Yt(E){E?yt(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function se(E){E===void 0&&(E=i.TEXTURE0+j-1),Y!==E&&(i.activeTexture(E),Y=E)}function C(E,H,nt){nt===void 0&&(Y===null?nt=i.TEXTURE0+j-1:nt=Y);let rt=dt[nt];rt===void 0&&(rt={type:void 0,texture:void 0},dt[nt]=rt),(rt.type!==E||rt.texture!==H)&&(Y!==nt&&(i.activeTexture(nt),Y=nt),i.bindTexture(E,H||At[E]),rt.type=E,rt.texture=H)}function xe(){let E=dt[Y];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function Zt(){try{i.compressedTexImage2D(...arguments)}catch(E){Gt("WebGLState:",E)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(E){Gt("WebGLState:",E)}}function k(){try{i.texSubImage2D(...arguments)}catch(E){Gt("WebGLState:",E)}}function _t(){try{i.texSubImage3D(...arguments)}catch(E){Gt("WebGLState:",E)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(E){Gt("WebGLState:",E)}}function at(){try{i.compressedTexSubImage3D(...arguments)}catch(E){Gt("WebGLState:",E)}}function b(){try{i.texStorage2D(...arguments)}catch(E){Gt("WebGLState:",E)}}function x(){try{i.texStorage3D(...arguments)}catch(E){Gt("WebGLState:",E)}}function U(){try{i.texImage2D(...arguments)}catch(E){Gt("WebGLState:",E)}}function Z(){try{i.texImage3D(...arguments)}catch(E){Gt("WebGLState:",E)}}function J(E){return f[E]!==void 0?f[E]:i.getParameter(E)}function ht(E,H){f[E]!==H&&(i.pixelStorei(E,H),f[E]=H)}function ot(E){tt.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),tt.copy(E))}function X(E){Mt.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),Mt.copy(E))}function K(E,H){let nt=c.get(H);nt===void 0&&(nt=new WeakMap,c.set(H,nt));let rt=nt.get(E);rt===void 0&&(rt=i.getUniformBlockIndex(H,E.name),i.uniformBlockBinding(H,rt,rt),nt.set(E,rt))}function ut(E,H,nt){let ct=c.get(H).get(E);l[ct]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,nt),l[ct]=nt)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Y=null,dt={},u={},l={},p=new WeakMap,m=[],v=null,d=!1,g=null,Q=null,w=null,M=null,T=null,S=null,_=null,L=new ee(0,0,0),A=0,R=!1,N=null,O=null,P=null,B=null,G=null,tt.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Rt,bindFramebuffer:he,getBoundFramebuffer:Ot,drawBuffers:Xt,useProgram:$t,setBlending:ft,setMaterial:vt,setFlipSided:gt,setCullFace:kt,setLineWidth:Pt,setPolygonOffset:Kt,setScissorTest:Yt,activeTexture:se,bindTexture:C,unbindTexture:xe,compressedTexImage2D:Zt,compressedTexImage3D:le,texImage2D:U,texImage3D:Z,pixelStorei:ht,getParameter:J,updateUBOMapping:K,uniformBlockBinding:ut,texStorage2D:b,texStorage3D:x,texSubImage2D:k,texSubImage3D:_t,compressedTexSubImage2D:$,compressedTexSubImage3D:at,scissor:ot,viewport:X,reset:Tt}}function Q1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,f=new Set,u,p=new WeakMap,m=new Set,v=new FinalizationRegistry(b=>m.delete(b)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,x){return d?new OffscreenCanvas(b,x):Es("canvas")}function Q(b,x,U){let Z=1,J=at(b);if((J.width>U||J.height>U)&&(Z=U/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ht=Math.floor(Z*J.width),ot=Math.floor(Z*J.height);u===void 0&&(u=g(ht,ot));let X=x?g(ht,ot):u;return X.width=ht,X.height=ot,X.getContext("2d").drawImage(b,0,0,ht,ot),Vt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ht+"x"+ot+")."),X}else return"data"in b&&Vt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function w(b){return b.type===Je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function M(b){i.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(b,x,U,Z,J,ht=!1){if(b!==null){if(i[b]!==void 0)return i[b];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ot;Z&&(ot=t.get("EXT_texture_norm16"),ot||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=x;if(x===i.RED&&(U===i.FLOAT&&(X=i.R32F),U===i.HALF_FLOAT&&(X=i.R16F),U===i.UNSIGNED_BYTE&&(X=i.R8),U===i.UNSIGNED_SHORT&&ot&&(X=ot.R16_EXT),U===i.SHORT&&ot&&(X=ot.R16_SNORM_EXT)),x===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.R8UI),U===i.UNSIGNED_SHORT&&(X=i.R16UI),U===i.UNSIGNED_INT&&(X=i.R32UI),U===i.BYTE&&(X=i.R8I),U===i.SHORT&&(X=i.R16I),U===i.INT&&(X=i.R32I)),x===i.RG&&(U===i.FLOAT&&(X=i.RG32F),U===i.HALF_FLOAT&&(X=i.RG16F),U===i.UNSIGNED_BYTE&&(X=i.RG8),U===i.UNSIGNED_SHORT&&ot&&(X=ot.RG16_EXT),U===i.SHORT&&ot&&(X=ot.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RG8UI),U===i.UNSIGNED_SHORT&&(X=i.RG16UI),U===i.UNSIGNED_INT&&(X=i.RG32UI),U===i.BYTE&&(X=i.RG8I),U===i.SHORT&&(X=i.RG16I),U===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGB8UI),U===i.UNSIGNED_SHORT&&(X=i.RGB16UI),U===i.UNSIGNED_INT&&(X=i.RGB32UI),U===i.BYTE&&(X=i.RGB8I),U===i.SHORT&&(X=i.RGB16I),U===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),U===i.UNSIGNED_INT&&(X=i.RGBA32UI),U===i.BYTE&&(X=i.RGBA8I),U===i.SHORT&&(X=i.RGBA16I),U===i.INT&&(X=i.RGBA32I)),x===i.RGB&&(U===i.UNSIGNED_SHORT&&ot&&(X=ot.RGB16_EXT),U===i.SHORT&&ot&&(X=ot.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),x===i.RGBA){let K=ht?ws:ie.getTransfer(J);U===i.FLOAT&&(X=i.RGBA32F),U===i.HALF_FLOAT&&(X=i.RGBA16F),U===i.UNSIGNED_BYTE&&(X=K===ce?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&ot&&(X=ot.RGBA16_EXT),U===i.SHORT&&ot&&(X=ot.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(b,x){let U;return b?x===null||x===yn||x===Ri?U=i.DEPTH24_STENCIL8:x===Je?U=i.DEPTH32F_STENCIL8:x===hs&&(U=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===yn||x===Ri?U=i.DEPTH_COMPONENT24:x===Je?U=i.DEPTH_COMPONENT32F:x===hs&&(U=i.DEPTH_COMPONENT16),U}function L(b,x){return w(b)===!0||b.isFramebufferTexture&&b.minFilter!==Me&&b.minFilter!==qe?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function A(b){let x=new WeakRef(b);n.get(b).__ref=x,m.add(x),v.register(b,x,x)}function R(b){let x=n.get(b).__ref;x!==void 0&&(m.delete(x),v.unregister(x))}function N(b){P(b.target)}function O(b){B(b.target)}function P(b){b.removeEventListener("dispose",N),R(b),j(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&f.delete(b)}function B(b){b.removeEventListener("dispose",O),R(b),et(b)}function G(){for(let b of m){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?B(x):P(x))}m.clear(),f.clear()}function j(b){let x=n.get(b);if(x.__webglInit===void 0)return;let U=b.source,Z=p.get(U);if(Z){let J=Z[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&F(b),Object.keys(Z).length===0&&p.delete(U)}n.remove(b)}function F(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let U=b.source,Z=p.get(U);delete Z[x.__cacheKey],a.memory.textures--}function et(b){let x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let U=b.depthTexture;if(U&&U.renderTarget===b&&P(U),b.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let ht=0;ht<x.__webglFramebuffer[J].length;ht++)i.deleteFramebuffer(x.__webglFramebuffer[J][ht]);else i.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)i.deleteFramebuffer(x.__webglFramebuffer[J]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let Z=b.textures;for(let J=0,ht=Z.length;J<ht;J++){let ot=n.get(Z[J]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(Z[J])}n.remove(b)}let W=0;function Y(){W=0}function dt(){return W}function wt(b){W=b}function Ft(){let b=W;return b>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,b}function tt(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function Mt(b,x){let U=n.get(b);if(b.isVideoTexture&&_t(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){let Z=b.image;if(Z===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(U,b,x);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+x)}function lt(b,x){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){ft(U,b,x);return}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+x)}function At(b,x){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){ft(U,b,x);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+x)}function yt(b,x){let U=n.get(b);if(b.version>0&&U.__version!==b.version){vt(U,b,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+x)}let Rt={[jr]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},he={[Me]:i.NEAREST,[Ia]:i.NEAREST_MIPMAP_NEAREST,[Rl]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[yh]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},Ot={[Qh]:i.NEVER,[kl]:i.ALWAYS,[wh]:i.LESS,[Bl]:i.LEQUAL,[Th]:i.EQUAL,[zl]:i.GEQUAL,[Eh]:i.GREATER,[Ah]:i.NOTEQUAL};function Xt(b,x){let U=x.magFilter,Z=x.minFilter;if(x.type===Je&&x.format!==Cn&&x.format!==Dn&&t.has("OES_texture_float_linear")===!1&&((U!==Me||Z!==Me&&Z!==Ia)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Me,Z=Z!==Me&&Z!==qe&&x.mipmaps.length>0?Ia:Me),i.texParameteri(b,i.TEXTURE_WRAP_S,Rt[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Rt[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Rt[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,he[U]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,he[Z]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Ot[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Me||x.minFilter!==Rl&&x.minFilter!==Zn||x.type===Je&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function $t(b,x){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",N),A(x));let Z=x.source,J=p.get(Z);J===void 0&&(J={},p.set(Z,J));let ht=tt(x);if(ht!==b.__cacheKey){J[ht]===void 0&&(J[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),J[ht].usedTimes++;let ot=J[b.__cacheKey];ot!==void 0&&(J[b.__cacheKey].usedTimes--,ot.usedTimes===0&&F(x)),b.__cacheKey=ht,b.__webglTexture=J[ht].texture}return U}function it(b,x,U){return Math.floor(Math.floor(b/U)/x)}function pt(b,x,U,Z){let ht=b.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,U,Z,x.data);else{ht.sort((Tt,E)=>Tt.start-E.start);let ot=0;for(let Tt=1;Tt<ht.length;Tt++){let E=ht[ot],H=ht[Tt],nt=E.start+E.count,rt=it(H.start,x.width,4),ct=it(E.start,x.width,4);H.start<=nt+1&&rt===ct&&it(H.start+H.count-1,x.width,4)===rt?E.count=Math.max(E.count,H.start+H.count-E.start):(++ot,ht[ot]=H)}ht.length=ot+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Tt=0,E=ht.length;Tt<E;Tt++){let H=ht[Tt],nt=Math.floor(H.start/4),rt=Math.ceil(H.count/4),ct=nt%x.width,mt=Math.floor(nt/x.width),Ct=rt,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,ct,mt,Ct,st,U,Z,x.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function ft(b,x,U){let Z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=i.TEXTURE_3D);let J=$t(b,x),ht=x.source;e.bindTexture(Z,b.__webglTexture,i.TEXTURE0+U);let ot=n.get(ht);if(ht.version!==ot.__version||J===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let st=ie.getPrimaries(ie.workingColorSpace),Bt=x.colorSpace===on?null:ie.getPrimaries(x.colorSpace),It=x.colorSpace===on||st===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=Q(x.image,!1,s.maxTextureSize);K=$(x,K);let ut=r.convert(x.format,x.colorSpace),Tt=r.convert(x.type),E=S(x.internalFormat,ut,Tt,x.normalized,x.colorSpace,x.isVideoTexture);Xt(Z,x);let H,nt=x.mipmaps,rt=x.isVideoTexture!==!0,ct=ot.__version===void 0||J===!0,mt=ht.dataReady,Ct=L(x,K);if(x.isDepthTexture)E=_(x.format===Dn,x.type),ct&&(rt?e.texStorage2D(i.TEXTURE_2D,1,E,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,E,K.width,K.height,0,ut,Tt,null));else if(x.isDataTexture)if(nt.length>0){rt&&ct&&e.texStorage2D(i.TEXTURE_2D,Ct,E,nt[0].width,nt[0].height);for(let st=0,Bt=nt.length;st<Bt;st++)H=nt[st],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,H.width,H.height,ut,Tt,H.data):e.texImage2D(i.TEXTURE_2D,st,E,H.width,H.height,0,ut,Tt,H.data);x.generateMipmaps=!1}else rt?(ct&&e.texStorage2D(i.TEXTURE_2D,Ct,E,K.width,K.height),mt&&pt(x,K,ut,Tt)):e.texImage2D(i.TEXTURE_2D,0,E,K.width,K.height,0,ut,Tt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){rt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,E,nt[0].width,nt[0].height,K.depth);for(let st=0,Bt=nt.length;st<Bt;st++)if(H=nt[st],x.format!==Sn)if(ut!==null)if(rt){if(mt)if(x.layerUpdates.size>0){let It=Zl(H.width,H.height,x.format,x.type);for(let bt of x.layerUpdates){let qt=H.data.subarray(bt*It/H.data.BYTES_PER_ELEMENT,(bt+1)*It/H.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,bt,H.width,H.height,1,ut,qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,H.width,H.height,K.depth,ut,H.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,E,H.width,H.height,K.depth,0,H.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,H.width,H.height,K.depth,ut,Tt,H.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,E,H.width,H.height,K.depth,0,ut,Tt,H.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{rt&&ct&&e.texStorage2D(i.TEXTURE_2D,Ct,E,nt[0].width,nt[0].height);for(let st=0,Bt=nt.length;st<Bt;st++)H=nt[st],x.format!==Sn?ut!==null?rt?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,H.width,H.height,ut,H.data):e.compressedTexImage2D(i.TEXTURE_2D,st,E,H.width,H.height,0,H.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?mt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,H.width,H.height,ut,Tt,H.data):e.texImage2D(i.TEXTURE_2D,st,E,H.width,H.height,0,ut,Tt,H.data)}else if(x.isDataArrayTexture)if(rt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,E,K.width,K.height,K.depth),mt)if(x.layerUpdates.size>0){let st=Zl(K.width,K.height,x.format,x.type);for(let Bt of x.layerUpdates){let It=K.data.subarray(Bt*st/K.data.BYTES_PER_ELEMENT,(Bt+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Bt,K.width,K.height,1,ut,Tt,It)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ut,Tt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,E,K.width,K.height,K.depth,0,ut,Tt,K.data);else if(x.isData3DTexture)rt?(ct&&e.texStorage3D(i.TEXTURE_3D,Ct,E,K.width,K.height,K.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ut,Tt,K.data)):e.texImage3D(i.TEXTURE_3D,0,E,K.width,K.height,K.depth,0,ut,Tt,K.data);else if(x.isFramebufferTexture){if(ct)if(rt)e.texStorage2D(i.TEXTURE_2D,Ct,E,K.width,K.height);else{let st=K.width,Bt=K.height;for(let It=0;It<Ct;It++)e.texImage2D(i.TEXTURE_2D,It,E,st,Bt,0,ut,Tt,null),st>>=1,Bt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==st){st.appendChild(K),f.add(x),st.onpaint=qt=>{let ye=qt.changedElements;for(let Ee of f)ye.includes(Ee.image)&&(Ee.needsUpdate=!0)},st.requestPaint();return}let Bt;try{Bt=st.getElementImageDefaultSize(K)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;st.requestPaint();return}let It=Math.ceil(Bt.width),bt=Math.ceil(Bt.height);if(It===0||bt===0)return;(ct||b.__width!==It||b.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=It,b.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:It,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&ct){let st=at(nt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,E,st.width,st.height)}for(let st=0,Bt=nt.length;st<Bt;st++)H=nt[st],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ut,Tt,H):e.texImage2D(i.TEXTURE_2D,st,E,ut,Tt,H);x.generateMipmaps=!1}else if(rt){if(ct){let st=at(K);e.texStorage2D(i.TEXTURE_2D,Ct,E,st.width,st.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Tt,K)}else e.texImage2D(i.TEXTURE_2D,0,E,ut,Tt,K);w(x)&&x.mipmapsAutoUpdate===!0&&M(Z),ot.__version=ht.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function vt(b,x,U){if(x.image.length!==6)return;let Z=$t(b,x),J=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+U);let ht=n.get(J);if(J.version!==ht.__version||Z===!0){e.activeTexture(i.TEXTURE0+U);let ot=ie.getPrimaries(ie.workingColorSpace),X=x.colorSpace===on?null:ie.getPrimaries(x.colorSpace),K=x.colorSpace===on||ot===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ut=x.isCompressedTexture||x.image[0].isCompressedTexture,Tt=x.image[0]&&x.image[0].isDataTexture,E=[];for(let bt=0;bt<6;bt++)!ut&&!Tt?E[bt]=Q(x.image[bt],!0,s.maxCubemapSize):E[bt]=Tt?x.image[bt].image:x.image[bt],E[bt]=$(x,E[bt]);let H=E[0],nt=r.convert(x.format,x.colorSpace),rt=r.convert(x.type),ct=S(x.internalFormat,nt,rt,x.normalized,x.colorSpace),mt=x.isVideoTexture!==!0,Ct=ht.__version===void 0||Z===!0,st=J.dataReady,Bt=L(x,H);Xt(i.TEXTURE_CUBE_MAP,x);let It;if(x.isDepthTexture){if(ct=_(x.format===Dn,x.type),Ct)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,H.width,H.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ct,H.width,H.height,0,nt,rt,null)}else if(ut){mt&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,ct,H.width,H.height);for(let bt=0;bt<6;bt++){It=E[bt].mipmaps;for(let qt=0;qt<It.length;qt++){let ye=It[qt];x.format!==Sn?nt!==null?mt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt,0,0,ye.width,ye.height,nt,ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt,ct,ye.width,ye.height,0,ye.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt,0,0,ye.width,ye.height,nt,rt,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt,ct,ye.width,ye.height,0,nt,rt,ye.data)}}}else{if(It=x.mipmaps,mt&&Ct){It.length>0&&Bt++;let bt=at(E[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,ct,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Tt){mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,E[bt].width,E[bt].height,nt,rt,E[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ct,E[bt].width,E[bt].height,0,nt,rt,E[bt].data);for(let qt=0;qt<It.length;qt++){let Ee=It[qt].image[bt].image;mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt+1,0,0,Ee.width,Ee.height,nt,rt,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt+1,ct,Ee.width,Ee.height,0,nt,rt,Ee.data)}}else{mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,nt,rt,E[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ct,nt,rt,E[bt]);for(let qt=0;qt<It.length;qt++){let ye=It[qt];mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt+1,0,0,nt,rt,ye.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt+1,ct,nt,rt,ye.image[bt])}}}w(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ht.__version=J.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function gt(b,x,U,Z,J,ht){let ot=r.convert(U.format,U.colorSpace),X=r.convert(U.type),K=S(U.internalFormat,ot,X,U.normalized,U.colorSpace),ut=n.get(x),Tt=n.get(U);if(Tt.__renderTarget=x,!ut.__hasExternalTextures){let E=Math.max(1,x.width>>ht),H=Math.max(1,x.height>>ht);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,ht,K,E,H,x.depth,0,ot,X,null):e.texImage2D(J,ht,K,E,H,0,ot,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),k(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,J,Tt.__webglTexture,0,le(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,J,Tt.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(b,x,U){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let Z=x.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,ht=_(x.stencilBuffer,J),ot=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;k(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(x),ht,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(x),ht,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ht,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,b)}else{let Z=x.textures;for(let J=0;J<Z.length;J++){let ht=Z[J],ot=r.convert(ht.format,ht.colorSpace),X=r.convert(ht.type),K=S(ht.internalFormat,ot,X,ht.normalized,ht.colorSpace);k(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(x),K,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(b,x,U){let Z=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(x.depthTexture);J.__renderTarget=x;let ht=Z?x.depthTexture.image[0]:x.depthTexture.image;(!J.__webglTexture||ht.width!==x.width||ht.height!==x.height)&&(ht.width=x.width,ht.height=x.height,x.depthTexture.needsUpdate=!0),Z?yt(x.depthTexture,0):Mt(x.depthTexture,0);let ot=J.__webglTexture,X=le(x),K=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,ut=x.depthTexture.format===Dn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Cn)k(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,K,ot,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ut,K,ot,0);else if(x.depthTexture.format===Dn)k(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,K,ot,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ut,K,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(b){let x=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let Z=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=Z}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(U)for(let Z=0;Z<6;Z++)Pt(x.__webglFramebuffer[Z],b,Z);else b.texture.mipmaps.length>0?Pt(x.__webglFramebuffer[0],b,0):Pt(x.__webglFramebuffer,b,0);else if(U){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=i.createRenderbuffer(),kt(x.__webglDepthbuffer[Z],b,!1);else{let J=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=x.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ht)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),kt(x.__webglDepthbuffer,b,!1);else{let J=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(b,x,U){let Z=n.get(b);x!==void 0&&gt(Z.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Kt(b)}function se(b){let x=b.texture,U=n.get(b),Z=n.get(x);b.addEventListener("dispose",O),A(b);let J=b.textures,ht=b.isWebGLCubeRenderTarget===!0,ot=J.length>1;if(ot||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=x.version,a.memory.textures++),ht){U.__webglFramebuffer=[];for(let X=0;X<6;X++)if(x.mipmaps.length>0){U.__webglFramebuffer[X]=[];for(let K=0;K<x.mipmaps.length;K++)U.__webglFramebuffer[X][K]=i.createFramebuffer()}else U.__webglFramebuffer[X]=i.createFramebuffer()}else{if(x.mipmaps.length>0){U.__webglFramebuffer=[];for(let X=0;X<x.mipmaps.length;X++)U.__webglFramebuffer[X]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ot)for(let X=0,K=J.length;X<K;X++){let ut=n.get(J[X]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&k(b)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let X=0;X<J.length;X++){let K=J[X];U.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[X]);let ut=r.convert(K.format,K.colorSpace),Tt=r.convert(K.type),E=S(K.internalFormat,ut,Tt,K.normalized,K.colorSpace,b.isXRRenderTarget===!0),H=le(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,E,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,U.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(U.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,x);for(let X=0;X<6;X++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)gt(U.__webglFramebuffer[X][K],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,K);else gt(U.__webglFramebuffer[X],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);w(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let X=0,K=J.length;X<K;X++){let ut=J[X],Tt=n.get(ut),E=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(E=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(E,Tt.__webglTexture),Xt(E,ut),gt(U.__webglFramebuffer,b,ut,i.COLOR_ATTACHMENT0+X,E,0),w(ut)&&M(E)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(X=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,Z.__webglTexture),Xt(X,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)gt(U.__webglFramebuffer[K],b,x,i.COLOR_ATTACHMENT0,X,K);else gt(U.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,X,0);w(x)?M(X):x.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&Kt(b)}function C(b){let x=b.textures;for(let U=0,Z=x.length;U<Z;U++){let J=x[U];if(w(J)&&J.mipmapsAutoUpdate===!0){let ht=T(b),ot=n.get(J).__webglTexture;e.bindTexture(ht,ot),M(ht),e.unbindTexture()}}}let xe=[];function Zt(b){if(b.samples>0){if(k(b)===!1){let x=b.textures,U=b.width,Z=b.height,J=i.COLOR_BUFFER_BIT,ht=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(b),X=x.length>1;if(X)for(let ut=0;ut<x.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let ut=0;ut<x.length;ut++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[ut]);let Tt=n.get(x[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,U,Z,0,0,U,Z,J,i.NEAREST),l===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+ut),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&xe.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let ut=0;ut<x.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,ot.__webglColorRenderbuffer[ut]);let Tt=n.get(x[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function le(b){return Math.min(s.maxSamples,b.samples)}function k(b){let x=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function _t(b){let x=a.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function $(b,x){let U=b.colorSpace,Z=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==Si&&U!==on&&(ie.getTransfer(U)===ce?(Z!==Sn||J!==an)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",U)),x}function at(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=Y,this.getTextureUnits=dt,this.setTextureUnits=wt,this.setTexture2D=Mt,this.setTexture2DArray=lt,this.setTexture3D=At,this.setTextureCube=yt,this.rebindTextures=Yt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=k,this.dispose=G}function w1(i,t){function e(n,s=on){let r,a=ie.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===Na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cl)return i.BYTE;if(n===Il)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===Pa)return i.INT;if(n===yn)return i.UNSIGNED_INT;if(n===Je)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===Dl)return i.ALPHA;if(n===Ul)return i.RGB;if(n===Sn)return i.RGBA;if(n===Cn)return i.DEPTH_COMPONENT;if(n===Dn)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===Ua)return i.RED_INTEGER;if(n===di)return i.RG;if(n===Fa)return i.RG_INTEGER;if(n===Oa)return i.RGBA_INTEGER;if(n===$s||n===js||n===tr||n===er)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===za||n===ka||n===Ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Ha||n===Wa||n===Xa||n===qa||n===nr||n===Ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Va||n===Ha)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xa)return r.COMPRESSED_R11_EAC;if(n===qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nr)return r.COMPRESSED_RG11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Za||n===Ka||n===Ja||n===$a||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Za)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===to)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===no)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===io)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===so)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ro)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ao)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===co||n===ho||n===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===co)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fo||n===po||n===ir||n===mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ri?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var T1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`,hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Re({vertexShader:T1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uc=class extends In{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null,v=typeof XRWebGLBinding<"u",d=new hc,g={},Q=e.getContextAttributes(),w=null,M=null,T=[],S=[],_=new xt,L=null,A=null,R=new Xe;R.viewport=new oe;let N=new Xe;N.viewport=new oe;let O=[R,N],P=new Aa,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let Mt=T[tt];return Mt===void 0&&(Mt=new Ji,T[tt]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(tt){let Mt=T[tt];return Mt===void 0&&(Mt=new Ji,T[tt]=Mt),Mt.getGripSpace()},this.getHand=function(tt){let Mt=T[tt];return Mt===void 0&&(Mt=new Ji,T[tt]=Mt),Mt.getHandSpace()};function j(tt){let Mt=S.indexOf(tt.inputSource);if(Mt===-1)return;let lt=T[Mt];lt!==void 0&&(lt.update(tt.inputSource,tt.frame,c||a),lt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function F(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",et);for(let tt=0;tt<T.length;tt++){let Mt=S[tt];Mt!==null&&(S[tt]=null,T[tt].disconnect(Mt))}B=null,G=null,d.reset();for(let tt in g)delete g[tt];if(t.setRenderTarget(w),p=null,u=null,f=null,s=null,M=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(_.width,_.height,!1),A!==null){let tt=A.camera;tt.fov=A.fov,tt.zoom=A.zoom,tt.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",F),s.addEventListener("inputsourceschange",et),Q.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,At=null,yt=null;Q.depth&&(yt=Q.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=Q.stencil?Dn:Cn,At=Q.stencil?Ri:yn);let Rt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new nn(u.textureWidth,u.textureHeight,{format:Sn,type:an,depthTexture:new Xn(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:Q.stencil,colorSpace:t.outputColorSpace,samples:Q.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let lt={antialias:Q.antialias,alpha:!0,depth:Q.depth,stencil:Q.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new nn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:an,colorSpace:t.outputColorSpace,stencilBuffer:Q.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function et(tt){for(let Mt=0;Mt<tt.removed.length;Mt++){let lt=tt.removed[Mt],At=S.indexOf(lt);At>=0&&(S[At]=null,T[At].disconnect(lt))}for(let Mt=0;Mt<tt.added.length;Mt++){let lt=tt.added[Mt],At=S.indexOf(lt);if(At===-1){for(let Rt=0;Rt<T.length;Rt++)if(Rt>=S.length){S.push(lt),At=Rt;break}else if(S[Rt]===null){S[Rt]=lt,At=Rt;break}if(At===-1)break}let yt=T[At];yt&&yt.connect(lt)}}function W(tt,Mt){Mt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(Mt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let Mt=tt.near,lt=tt.far;d.texture!==null&&(d.depthNear>0&&(Mt=d.depthNear),d.depthFar>0&&(lt=d.depthFar)),P.near=N.near=R.near=Mt,P.far=N.far=R.far=lt,(B!==P.near||G!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,G=P.far),P.layers.mask=tt.layers.mask|6,R.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;let At=tt.parent,yt=P.cameras;W(P,At);for(let Rt=0;Rt<yt.length;Rt++)W(yt[Rt],At);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&tt.isPerspectiveCamera&&(A={camera:tt,fov:tt.fov,zoom:tt.zoom}),Y(tt,P,At)};function Y(tt,Mt,lt){lt===null?tt.matrix.copy(Mt.matrixWorld):(tt.matrix.copy(lt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(Mt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(Mt.projectionMatrix),tt.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=na*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(tt){l=tt,u!==null&&(u.fixedFoveation=tt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=tt)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(P)},this.getCameraTexture=function(tt){return g[tt]};let dt=null;function wt(tt,Mt){if(h=Mt.getViewerPose(c||a),m=Mt,h!==null){let lt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let At=!1;lt.length!==P.cameras.length&&(P.cameras.length=0,At=!0);for(let Ot=0;Ot<lt.length;Ot++){let Xt=lt[Ot],$t=null;if(p!==null)$t=p.getViewport(Xt);else{let pt=f.getViewSubImage(u,Xt);$t=pt.viewport,Ot===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let it=O[Ot];it===void 0&&(it=new Xe,it.layers.enable(Ot),it.viewport=new oe,O[Ot]=it),it.matrix.fromArray(Xt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Xt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set($t.x,$t.y,$t.width,$t.height),Ot===0&&(P.matrix.copy(it.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),At===!0&&P.cameras.push(it)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Ot=f.getDepthInformation(lt[0]);Ot&&Ot.isValid&&Ot.texture&&d.init(Ot,s.renderState)}if(yt&&yt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Ot=0;Ot<lt.length;Ot++){let Xt=lt[Ot].camera;if(Xt){let $t=g[Xt];$t||($t=new Fs,g[Xt]=$t);let it=f.getCameraImage(Xt);$t.sourceTexture=it}}}}for(let lt=0;lt<T.length;lt++){let At=S[lt],yt=T[lt];At!==null&&yt!==void 0&&yt.update(At,Mt,c||a)}dt&&dt(tt,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),m=null}let Ft=new hu;Ft.setAnimationLoop(wt),this.setAnimationLoop=function(tt){dt=tt},this.dispose=function(){}}},A1=new _e,Mu=new Wt;Mu.set(-1,0,0,0,1,0,0,0,1);function R1(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,Xl(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,Q,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),f(d,g)):g.isMeshPhongMaterial?(r(d,g),h(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),u(d,g),g.isMeshPhysicalMaterial&&p(d,g,M)):g.isMeshMatcapMaterial?(r(d,g),m(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),v(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(a(d,g),g.isLineDashedMaterial&&o(d,g)):g.isPointsMaterial?l(d,g,Q,w):g.isSpriteMaterial?c(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===Ye&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===Ye&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let Q=t.get(g),w=Q.envMap,M=Q.envMapRotation;w&&(d.envMap.value=w,d.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Mu),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function a(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function o(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function l(d,g,Q,w){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*Q,d.scale.value=w*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function c(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function f(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function u(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function p(d,g,Q){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ye&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=Q.texture,d.transmissionSamplerSize.value.set(Q.width,Q.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,g){g.matcap&&(d.matcap.value=g.matcap)}function v(d,g){let Q=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(Q.matrixWorld),d.nearDistance.value=Q.shadow.camera.near,d.farDistance.value=Q.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C1(i,t,e,n){let s={},r={};function a(Q,w){let M=w.program;n.uniformBlockBinding(Q,M,s[Q.id])}function o(Q,w){let M=s[Q.id];M===void 0&&(m(Q),M=l(Q),s[Q.id]=M,Q.addEventListener("dispose",d));let T=w.program;n.updateUBOMapping(Q,T);let S=t.render.frame;r[Q.id]!==S&&(c(Q),r[Q.id]=S)}function l(Q){let w=i.createBuffer(),M=Q.__size,T=Q.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(Q){let w=s[Q.id],M=Q.uniforms,T=Q.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,_=M.length;S<_;S++){let L=M[S];if(Array.isArray(L))for(let A=0,R=L.length;A<R;A++)h(L[A],S,A,T);else h(L,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(Q,w,M,T){if(u(Q,w,M,T)===!0){let S=Q.__offset,_=Q.value;if(Array.isArray(_)){let L=0;for(let A=0;A<_.length;A++){let R=_[A],N=v(R,!0);f(R,Q.__data,L),L+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,Q.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,Q.__data)}}function f(Q,w,M){typeof Q=="number"||typeof Q=="boolean"?w[M]=Q:Q.isMatrix3?(w[M]=Q.elements[0],w[M+1]=Q.elements[1],w[M+2]=Q.elements[2],w[M+3]=0,w[M+4]=Q.elements[3],w[M+5]=Q.elements[4],w[M+6]=Q.elements[5],w[M+7]=0,w[M+8]=Q.elements[6],w[M+9]=Q.elements[7],w[M+10]=Q.elements[8],w[M+11]=0):ArrayBuffer.isView(Q)?w.set(Q.subarray(0,w.length-M),M):Q.toArray(w,M)}function u(Q,w,M,T){let S=Q.value,_=w+"_"+M;if(Array.isArray(S)){T[_]===void 0&&(T[_]=[]);let L=T[_],A=!1;for(let R=0;R<S.length;R++)p(S[R],L,R)===!0&&(A=!0);return A}return p(S,T,_)}function p(Q,w,M){if(w[M]===void 0)return typeof Q=="number"||typeof Q=="boolean"?w[M]=Q:ArrayBuffer.isView(Q)?w[M]=Q.slice():w[M]=Q.clone(),!0;{let T=w[M];if(typeof Q=="number"||typeof Q=="boolean"){if(T!==Q)return w[M]=Q,!0}else{if(ArrayBuffer.isView(Q))return!0;if(T.equals(Q)===!1)return T.copy(Q),!0}}return!1}function m(Q){let w=Q.uniforms,M=0,T=16;for(let _=0,L=w.length;_<L;_++){let A=Array.isArray(w[_])?w[_]:[w[_]];for(let R=0,N=A.length;R<N;R++){let O=A[R],P=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(w[_])||Array.isArray(O.value),G=M;for(let F=0,et=P.length;F<et;F++){let W=P[F],Y=v(W,B),dt=M%T,wt=dt%Y.boundary,Ft=dt+wt;M+=wt,Ft!==0&&T-Ft<Y.storage&&(M+=T-Ft),F===0&&(G=M),M+=Y.storage}let j=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new j((M-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let S=M%T;return S>0&&(M+=T-S),Q.__size=M,Q.__cache={},this}function v(Q,w){let M={boundary:0,storage:0};return typeof Q=="number"||typeof Q=="boolean"?(M.boundary=4,M.storage=4):Q.isVector2?(M.boundary=8,M.storage=8):Q.isVector3||Q.isColor?(M.boundary=16,M.storage=12):Q.isVector4?(M.boundary=16,M.storage=16):Q.isMatrix3?(M.boundary=16,M.storage=48):Q.isMatrix4?(M.boundary=16,M.storage=64):Q.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(Q)?(M.boundary=16,M.storage=Q.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",Q),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(Q){let w=Q.target;w.removeEventListener("dispose",d),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let Q in s)i.deleteBuffer(s[Q]);s={},r={}}return{bind:a,update:o,dispose:g}}var I1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Un=null;function P1(){return Un===null&&(Un=new aa(I1,16,16,di,Ln),Un.name="DFG_LUT",Un.minFilter=qe,Un.magFilter=qe,Un.wrapS=An,Un.wrapT=An,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}var Lo=class{constructor(t={}){let{canvas:e=Ch(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=an}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=p,d=new Set([Oa,Fa,Ua]),g=new Set([an,yn,hs,Ri,Na,Da]),Q=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,_=[],L=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,O=null,P=null,B=null,G=null;this._outputColorSpace=en;let j=0,F=0,et=null,W=-1,Y=null,dt=new oe,wt=new oe,Ft=null,tt=new ee(0),Mt=0,lt=e.width,At=e.height,yt=1,Rt=null,he=null,Ot=new oe(0,0,lt,At),Xt=new oe(0,0,lt,At),$t=!1,it=new Qi,pt=new oa,ft=!1,vt=!1,gt=new _e,kt=new D,Pt=new oe,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function se(){return et===null?yt:1}let C=n;function xe(y,I){return e.getContext(y,I)}let Zt,le,k,_t,$,at,b,x,U,Z,J,ht,ot,X,K,ut,Tt,E,H,nt,rt,ct,mt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",bt,!1),C===null){let I="webgl2";if(C=xe(I,y),C===null)throw xe(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(y){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Gt("WebGLRenderer: "+y.message),y}function Ct(){Zt=new H0(C),Zt.init(),rt=new w1(C,Zt),le=new P0(C,Zt,t,rt),k=new b1(C,Zt),le.reversedDepthBuffer&&u&&k.buffers.depth.setReversed(!0),P=C.createFramebuffer(),B=C.createFramebuffer(),G=C.createFramebuffer(),_t=new q0(C),$=new h1,at=new Q1(C,Zt,k,$,le,rt,_t),b=new V0(R),x=new Wd(C),ct=new C0(C,x),U=new W0(C,x,_t,ct),Z=new Z0(C,U,x,ct,_t),E=new Y0(C,le,at),K=new N0($),J=new c1(R,b,Zt,le,ct,K),ht=new R1(R,$),ot=new d1,X=new x1(Zt),Tt=new R0(R,b,k,Z,m,l),ut=new S1(R,Z,le),mt=new C1(C,_t,le,k),H=new I0(C,Zt,_t),nt=new X0(C,Zt,_t),_t.programs=J.programs,R.capabilities=le,R.extensions=Zt,R.properties=$,R.renderLists=ot,R.shadowMap=ut,R.state=k,R.info=_t}v!==an&&(A=new J0(v,e.width,e.height,o,s,r));let st=new uc(R,C);this.xr=st,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let y=Zt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Zt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(y){y===void 0||y===yt||(yt=y,this.setSize(lt,At,!1))},this.getSize=function(y){return y.set(lt,At)},this.setSize=function(y,I,q=!0){if(st.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=y,At=I,e.width=Math.floor(y*yt),e.height=Math.floor(I*yt),q===!0&&(e.style.width=y+"px",e.style.height=I+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(lt*yt,At*yt).floor()},this.setDrawingBufferSize=function(y,I,q){lt=y,At=I,yt=q,e.width=Math.floor(y*q),e.height=Math.floor(I*q),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(v===an){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(dt)},this.getViewport=function(y){return y.copy(Ot)},this.setViewport=function(y,I,q,z){y.isVector4?Ot.set(y.x,y.y,y.z,y.w):Ot.set(y,I,q,z),k.viewport(dt.copy(Ot).multiplyScalar(se()).round())},this.getScissor=function(y){return y.copy(Xt)},this.setScissor=function(y,I,q,z){y.isVector4?Xt.set(y.x,y.y,y.z,y.w):Xt.set(y,I,q,z),k.scissor(wt.copy(Xt).multiplyScalar(se()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(y){k.setScissorTest($t=y)},this.setOpaqueSort=function(y){Rt=y},this.setTransparentSort=function(y){he=y},this.getClearColor=function(y){return y.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,q=!0){let z=0;if(y){let V=!1;if(et!==null){let Lt=et.texture.format;V=d.has(Lt)}if(V){let Lt=et.texture.type,Nt=g.has(Lt),St=Tt.getClearColor(),Et=Tt.getClearAlpha(),zt=St.r,Ht=St.g,ne=St.b;Nt?(Q[0]=zt,Q[1]=Ht,Q[2]=ne,Q[3]=Et,C.clearBufferuiv(C.COLOR,0,Q)):(w[0]=zt,w[1]=Ht,w[2]=ne,w[3]=Et,C.clearBufferiv(C.COLOR,0,w))}else z|=C.COLOR_BUFFER_BIT}I&&(z|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&C.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),A!==null&&A.dispose(),Tt.dispose(),ot.dispose(),X.dispose(),at.dispose(),$.dispose(),b.dispose(),Z.dispose(),U.dispose(),ct.dispose(),mt.dispose(),J.dispose(),st.dispose(),st.removeEventListener("sessionstart",Ii),st.removeEventListener("sessionend",ue),we.stop()};function Bt(y){y.preventDefault(),Vl("WebGLRenderer: Context Lost."),N=!0}function It(){Vl("WebGLRenderer: Context Restored."),N=!1;let y=_t.autoReset,I=ut.enabled,q=ut.autoUpdate,z=ut.needsUpdate,V=ut.type;Ct(),_t.autoReset=y,ut.enabled=I,ut.autoUpdate=q,ut.needsUpdate=z,ut.type=V}function bt(y){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function qt(y){let I=y.target;I.removeEventListener("dispose",qt),ye(I)}function ye(y){Ee(y),$.remove(y)}function Ee(y){let I=$.get(y).programs;I!==void 0&&(I.forEach(function(q){J.releaseProgram(q)}),(y.isShaderMaterial||y.isNodeMaterial)&&J.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,q,z,V,Lt){I===null&&(I=Kt);let Nt=V.isMesh&&V.matrixWorld.determinantAffine()<0,St=Co(y,I,q,z,V);k.setMaterial(z,Nt);let Et=q.index,zt=1;if(z.wireframe===!0){if(Et=U.getWireframeAttribute(q),Et===void 0)return;zt=2}let Ht=q.drawRange,ne=q.attributes.position,Ut=Ht.start*zt,jt=(Ht.start+Ht.count)*zt;Lt!==null&&(Ut=Math.max(Ut,Lt.start*zt),jt=Math.min(jt,(Lt.start+Lt.count)*zt)),Et!==null?(Ut=Math.max(Ut,0),jt=Math.min(jt,Et.count)):ne!=null&&(Ut=Math.max(Ut,0),jt=Math.min(jt,ne.count));let Le=jt-Ut;if(Le<0||Le===1/0)return;ct.setup(V,z,St,q,Et);let fe,de=H;if(Et!==null&&(fe=x.get(Et),de=nt,de.setIndex(fe)),V.isMesh)z.wireframe===!0?(k.setLineWidth(z.wireframeLinewidth*se()),de.setMode(C.LINES)):de.setMode(C.TRIANGLES);else if(V.isLine){let Oe=z.linewidth;Oe===void 0&&(Oe=1),k.setLineWidth(Oe*se()),V.isLineSegments?de.setMode(C.LINES):V.isLineLoop?de.setMode(C.LINE_LOOP):de.setMode(C.LINE_STRIP)}else V.isPoints?de.setMode(C.POINTS):V.isSprite&&de.setMode(C.TRIANGLES);if(V.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))de.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Oe=V._multiDrawStarts,Dt=V._multiDrawCounts,We=V._multiDrawCount,ae=Et?x.get(Et).bytesPerElement:1,gi=$.get(z).currentProgram.getUniforms();for(let Be=0;Be<We;Be++)gi.setValue(C,"_gl_DrawID",Be),de.render(Oe[Be]/ae,Dt[Be])}else if(V.isInstancedMesh)de.renderInstances(Ut,Le,V.count);else if(q.isInstancedBufferGeometry){let Oe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Dt=Math.min(q.instanceCount,Oe);de.renderInstances(Ut,Le,Dt)}else de.render(Ut,Le)};function fi(y,I,q,z){O!==null&&y.isNodeMaterial&&O.setObject(z,y),ft===!0&&K.setState(y,q,!1),y.transparent===!0&&y.side===Ge&&y.forceSinglePass===!1?(y.side=Ye,y.needsUpdate=!0,mi(y,I,z),y.side=Nn,y.needsUpdate=!0,mi(y,I,z),y.side=Ge):mi(y,I,z)}this.compile=function(y,I,q=null){q===null&&(q=y),O!==null&&O.renderStart(y,I,q),S=X.get(q),S.init(I),L.push(S),q.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),y!==q&&y.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),vt=this.localClippingEnabled,ft=K.init(this.clippingPlanes,vt),ft===!0&&K.setGlobalState(this.clippingPlanes,I),O!==null&&ut.render(S.state.shadowsArray,q,I);let z=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Lt=V.material;if(Lt)if(Array.isArray(Lt))for(let Nt=0;Nt<Lt.length;Nt++){let St=Lt[Nt];fi(St,q,I,V),z.add(St)}else fi(Lt,q,I,V),z.add(Lt)}),S=L.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(y,I,q=null){let z=this.compile(y,I,q);return new Promise(V=>{function Lt(){if(z.forEach(function(Nt){let Et=$.get(Nt).currentProgram;(Et===void 0||Et.isReady())&&z.delete(Nt)}),z.size===0){V(y);return}setTimeout(Lt,10)}Zt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let bn=null;function _s(y){bn&&bn(y)}function Ii(){we.stop()}function ue(){we.start()}let we=new hu;we.setAnimationLoop(_s),typeof self<"u"&&we.setContext(self),this.setAnimationLoop=function(y){bn=y,st.setAnimationLoop(y),y===null?we.stop():we.start()},st.addEventListener("sessionstart",Ii),st.addEventListener("sessionend",ue),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(y,I);let q=st.enabled===!0&&st.isPresenting===!0,z=A!==null&&(et===null||q)&&A.begin(R,et);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(I),I=st.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,I,et),S=X.get(y,L.length),S.init(I),S.state.textureUnits=at.getTextureUnits(),L.push(S),gt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?pt.setFromArrayCamera(I):it.setFromProjectionMatrix(gt,cn,I.reversedDepth),vt=this.localClippingEnabled,ft=K.init(this.clippingPlanes,vt),T=ot.get(y,_.length),T.init(),_.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Nt=R.xr.getDepthSensingMesh();Nt!==null&&Kn(Nt,I,-1/0,R.sortObjects)}Kn(y,I,0,R.sortObjects),T.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(Rt,he),Yt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Yt&&Tt.addToRenderList(T,y),this.info.autoReset===!0&&this.info.reset(),ft===!0&&K.beginShadows();let V=S.state.shadowsArray;if(ut.render(V,y,I),ft===!0&&K.endShadows(),(z&&A.hasRenderPass())===!1){let Nt=T.opaque,St=T.transmissive;if(S.setupLights(),I.isArrayCamera){let Et=I.cameras;if(St.length>0)for(let zt=0,Ht=Et.length;zt<Ht;zt++){let ne=Et[zt];Qn(Nt,St,y,ne)}Yt&&Tt.render(y);for(let zt=0,Ht=Et.length;zt<Ht;zt++){let ne=Et[zt];ur(T,y,ne,ne.viewport)}}else St.length>0&&Qn(Nt,St,y,I),Yt&&Tt.render(y),ur(T,y,I)}et!==null&&F===0&&(at.updateMultisampleRenderTarget(et),at.updateRenderTargetMipmap(et)),z&&A.end(R),y.isScene===!0&&y.onAfterRender(R,y,I),ct.resetDefaultState(),W=-1,Y=null,L.pop(),L.length>0?(S=L[L.length-1],at.setTextureUnits(S.state.textureUnits),ft===!0&&K.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,O!==null&&O.renderEnd()};function Kn(y,I,q,z){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){let Nt=I.isArrayCamera?pt:it;if(!y.frustumCulled||y.intersectsFrustum(Nt)){z&&Pt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(gt);let St=Z.update(y),Et=y.material;Et.visible&&T.push(y,St,Et,q,Pt.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){let Nt=I.isArrayCamera?pt:it;if(!y.frustumCulled||y.intersectsFrustum(Nt)){let St=Z.update(y),Et=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Pt.copy(y.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Pt.copy(St.boundingSphere.center)),Pt.applyMatrix4(y.matrixWorld).applyMatrix4(gt)),Array.isArray(Et)){let zt=St.groups;for(let Ht=0,ne=zt.length;Ht<ne;Ht++){let Ut=zt[Ht],jt=Et[Ut.materialIndex];jt&&jt.visible&&T.push(y,St,jt,q,Pt.z,Ut,I)}}else Et.visible&&T.push(y,St,Et,q,Pt.z,null,I)}}}let Lt=y.children;for(let Nt=0,St=Lt.length;Nt<St;Nt++)Kn(Lt[Nt],I,q,z)}function ur(y,I,q,z){let{opaque:V,transmissive:Lt,transparent:Nt}=y;S.setupLightsView(q),ft===!0&&K.setGlobalState(R.clippingPlanes,q),z&&k.viewport(dt.copy(z)),V.length>0&&Jn(V,I,q),Lt.length>0&&Jn(Lt,I,q),Nt.length>0&&Jn(Nt,I,q),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function Qn(y,I,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Ut=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new nn(1,1,{generateMipmaps:!0,type:Ut?Ln:an,minFilter:Zn,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let Lt=S.state.transmissionRenderTarget[z.id],Nt=z.viewport||dt;Lt.setSize(Nt.z*R.transmissionResolutionScale,Nt.w*R.transmissionResolutionScale);let St=R.getRenderTarget(),Et=R.getActiveCubeFace(),zt=R.getActiveMipmapLevel();R.setRenderTarget(Lt),R.getClearColor(tt),Mt=R.getClearAlpha(),Mt<1&&R.setClearColor(16777215,.5),R.clear(),Yt&&Tt.render(q);let Ht=R.toneMapping;R.toneMapping=un;let ne=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),ft===!0&&K.setGlobalState(R.clippingPlanes,z),Jn(y,q,z),at.updateMultisampleRenderTarget(Lt),at.updateRenderTargetMipmap(Lt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let jt=0,Le=I.length;jt<Le;jt++){let fe=I[jt],{object:de,geometry:Oe,material:Dt,group:We}=fe;if(Dt.side===Ge&&de.layers.test(z.layers)){let ae=Dt.side;Dt.side=Ye,Dt.needsUpdate=!0,pi(de,q,z,Oe,Dt,We),Dt.side=ae,Dt.needsUpdate=!0,Ut=!0}}Ut===!0&&(at.updateMultisampleRenderTarget(Lt),at.updateRenderTargetMipmap(Lt))}R.setRenderTarget(St,Et,zt),R.setClearColor(tt,Mt),ne!==void 0&&(z.viewport=ne),R.toneMapping=Ht}function Jn(y,I,q){let z=I.isScene===!0?I.overrideMaterial:null;for(let V=0,Lt=y.length;V<Lt;V++){let Nt=y[V],{object:St,geometry:Et,group:zt}=Nt,Ht=Nt.material;Ht.allowOverride===!0&&z!==null&&(Ht=z),St.layers.test(q.layers)&&pi(St,I,q,Et,Ht,zt)}}function pi(y,I,q,z,V,Lt){O!==null&&V.isNodeMaterial&&O.setObject(y,V),y.onBeforeRender(R,I,q,z,V,Lt),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(R,I,q,z,y,Lt),V.transparent===!0&&V.side===Ge&&V.forceSinglePass===!1?(V.side=Ye,V.needsUpdate=!0,R.renderBufferDirect(q,I,z,V,y,Lt),V.side=Nn,V.needsUpdate=!0,R.renderBufferDirect(q,I,z,V,y,Lt),V.side=Ge):R.renderBufferDirect(q,I,z,V,y,Lt),y.onAfterRender(R,I,q,z,V,Lt)}function Pi(y){let I=0;for(let q of y)q.texture!==null&&I++;return I}function mi(y,I,q){I.isScene!==!0&&(I=Kt);let z=$.get(y),V=S.state.lights,Lt=S.state.shadowsArray,Nt=V.state.version,St=J.getParameters(y,V.state,Lt,I,q,S.state.lightProbeGridArray),Et=J.getProgramCacheKey(St),zt=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,z.fog=I.fog;let Ht=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=b.get(y.envMap||z.environment,Ht),z.envMapRotation=z.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,zt===void 0&&(y.addEventListener("dispose",qt),zt=new Map,z.programs=zt,z.programVariants=new Map);let ne=zt.get(Et);if(ne!==void 0){if(z.currentProgram===ne&&z.lightsStateVersion===Nt)return fr(y,St),ne}else St.uniforms=J.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,q,St),y.onBeforeCompile(St,R),ne=J.acquireProgram(St,Et),zt.set(Et,ne),z.uniforms=St.uniforms;let Ut=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ut.clippingPlanes=K.uniform),fr(y,St),z.needsLights=wu(y),z.lightsStateVersion=Nt,z.needsLights&&(Ut.ambientLightColor.value=V.state.ambient,Ut.sunLights.value=V.state.sun,Ut.sunLightShadows.value=V.state.sunShadow,Ut.directionalLights.value=V.state.directional,Ut.directionalLightShadows.value=V.state.directionalShadow,Ut.spotLights.value=V.state.spot,Ut.spotLightShadows.value=V.state.spotShadow,Ut.rectAreaLights.value=V.state.rectArea,Ut.ltc_1.value=V.state.rectAreaLTC1,Ut.ltc_2.value=V.state.rectAreaLTC2,Ut.pointLights.value=V.state.point,Ut.pointLightShadows.value=V.state.pointShadow,Ut.hemisphereLights.value=V.state.hemi,Ut.sunShadowMatrix.value=V.state.sunShadowMatrix,Ut.sunShadowCascade.value=V.state.sunShadowCascade,Ut.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ut.spotLightMatrix.value=V.state.spotLightMatrix,Ut.spotLightMap.value=V.state.spotLightMap,Ut.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=Pi(S.state.lightProbeGridArray),z.currentProgram=ne,z.uniformsList=null,ne}function Ro(y,I,q,z,V){let Lt=$.get(y),Nt=Lt.currentProgram.id+","+z+","+V,St=Lt.programVariants.get(Nt);return St===void 0?(St=mi(y,I,q),Lt.programVariants.set(Nt,St)):(Lt.currentProgram=St,Lt.uniformsList=null,Lt.outputColorSpace=z,Lt.toneMapping=V),St}function dr(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=ds.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function fr(y,I){let q=$.get(y);q.outputColorSpace=I.outputColorSpace,q.batching=I.batching,q.batchingColor=I.batchingColor,q.instancing=I.instancing,q.instancingColor=I.instancingColor,q.instancingMorph=I.instancingMorph,q.skinning=I.skinning,q.morphTargets=I.morphTargets,q.morphNormals=I.morphNormals,q.morphColors=I.morphColors,q.morphTargetsCount=I.morphTargetsCount,q.numClippingPlanes=I.numClippingPlanes,q.numIntersection=I.numClipIntersection,q.vertexAlphas=I.vertexAlphas,q.vertexTangents=I.vertexTangents,q.toneMapping=I.toneMapping}function Co(y,I,q,z,V){I.isScene!==!0&&(I=Kt),at.resetTextureUnits();let Lt=I.fog,Nt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?I.environment:null,St=et===null?R.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ie.workingColorSpace,Et=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,zt=b.get(z.envMap||Nt,Et),Ht=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ne=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ut=!!q.morphAttributes.position,jt=!!q.morphAttributes.normal,Le=!!q.morphAttributes.color,fe=un;z.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(fe=R.toneMapping);let de=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Oe=de!==void 0?de.length:0,Dt=$.get(z),We=S.state.lights;if(ft===!0&&(vt===!0||y!==Y)){let me=y===Y&&z.id===W;K.setState(z,y,me)}let ae=!1,gi=!1;z.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==We.state.version||V.isBatchedMesh&&Dt.batching===!1||!V.isBatchedMesh&&Dt.batching===!0||V.isBatchedMesh&&Dt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Dt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Dt.instancing===!1||!V.isInstancedMesh&&Dt.instancing===!0||V.isSkinnedMesh&&Dt.skinning===!1||!V.isSkinnedMesh&&Dt.skinning===!0||V.isInstancedMesh&&Dt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Dt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Dt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Dt.instancingMorph===!1&&V.morphTexture!==null||Dt.envMap!==zt||z.fog===!0&&Dt.fog!==Lt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==K.numPlanes||Dt.numIntersection!==K.numIntersection)||Dt.vertexAlphas!==Ht||Dt.vertexTangents!==ne||Dt.morphTargets!==Ut||Dt.morphNormals!==jt||Dt.morphColors!==Le||Dt.morphTargetsCount!==Oe||Dt.numLightProbeGrids!==Pi(S.state.lightProbeGridArray)?ae=!0:(Dt.outputColorSpace!==St||Dt.toneMapping!==fe)&&(gi=!0):(ae=!0,Dt.__version=z.version);let Be=Dt.currentProgram;(ae===!0||gi===!0)&&(Be=gi===!0?Ro(z,I,V,St,fe):mi(z,I,V),O&&z.isNodeMaterial&&O.onUpdateProgram(z,Be,Dt));let pr=!1,$n=!1,_i=!1,re=Be.getUniforms(),Pe=Dt.uniforms;if(k.useProgram(Be.program)&&(pr=!0,$n=!0,_i=!0),z.id!==W&&(W=z.id,$n=!0),pr||Y!==y){k.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),re.setValue(C,"projectionMatrix",y.projectionMatrix),re.setValue(C,"viewMatrix",y.matrixWorldInverse);let Ae=re.map.cameraPosition;Ae!==void 0&&Ae.setValue(C,kt.setFromMatrixPosition(y.matrixWorld)),le.logarithmicDepthBuffer&&re.setValue(C,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&re.setValue(C,"isOrthographic",y.isOrthographicCamera===!0),Y!==y&&(Y=y,$n=!0,_i=!0)}if(Dt.needsLights&&(We.state.sunShadowMap.length>0&&re.setValue(C,"sunShadowMap",We.state.sunShadowMap,at),We.state.directionalShadowMap.length>0&&re.setValue(C,"directionalShadowMap",We.state.directionalShadowMap,at),We.state.spotShadowMap.length>0&&re.setValue(C,"spotShadowMap",We.state.spotShadowMap,at),We.state.pointShadowMap.length>0&&re.setValue(C,"pointShadowMap",We.state.pointShadowMap,at)),V.isSkinnedMesh){re.setOptional(C,V,"bindMatrix"),re.setOptional(C,V,"bindMatrixInverse");let me=V.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),re.setValue(C,"boneTexture",me.boneTexture,at))}V.isBatchedMesh&&(re.setOptional(C,V,"batchingTexture"),re.setValue(C,"batchingTexture",V._matricesTexture,at),re.setOptional(C,V,"batchingIdTexture"),re.setValue(C,"batchingIdTexture",V._indirectTexture,at),re.setOptional(C,V,"batchingColorTexture"),V._colorsTexture!==null&&re.setValue(C,"batchingColorTexture",V._colorsTexture,at));let fn=q.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&E.update(V,q,Be),($n||Dt.receiveShadow!==V.receiveShadow)&&(Dt.receiveShadow=V.receiveShadow,re.setValue(C,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&I.environment!==null&&(Pe.envMapIntensity.value=I.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=P1()),$n){if(re.setValue(C,"toneMappingExposure",R.toneMappingExposure),Dt.needsLights&&Io(Pe,_i),Lt&&z.fog===!0&&ht.refreshFogUniforms(Pe,Lt),ht.refreshMaterialUniforms(Pe,z,yt,At,S.state.transmissionRenderTarget[y.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let me=M,Ae=0;for(let wn of S.state.lightProbeGridArray)wn.texture!==null&&(me.textures[Ae]=wn.texture,me.min[Ae]=wn.boundingBox.min,me.max[Ae]=wn.boundingBox.max,me.resolution[Ae]=wn.resolution,me.intensity[Ae]=wn.intensity,Ae++);for(let wn in me)me[wn].length=Ae;Pe.probesSH.value=me.textures,Pe.probesMin.value=me.min,Pe.probesMax.value=me.max,Pe.probesResolution.value=me.resolution,Pe.probesIntensity.value=me.intensity}ds.upload(C,dr(Dt),Pe,at)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ds.upload(C,dr(Dt),Pe,at),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&re.setValue(C,"center",V.center),re.setValue(C,"modelViewMatrix",V.modelViewMatrix),re.setValue(C,"normalMatrix",V.normalMatrix),re.setValue(C,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let me=z.uniformsGroups;for(let Ae=0,wn=me.length;Ae<wn;Ae++){let xc=me[Ae];mt.update(xc,Be),mt.bind(xc,Be)}}return Be}function Io(y,I){y.ambientLightColor.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function wu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(y,I,q){let z=$.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),$.get(y.texture).__webglTexture=I,$.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let q=$.get(y);q.__webglFramebuffer=I,q.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,q=0){et=y,j=I,F=q;let z=null,V=!1,Lt=!1;if(y){let St=$.get(y);if(St.__useDefaultFramebuffer!==void 0){k.bindFramebuffer(C.FRAMEBUFFER,St.__webglFramebuffer),dt.copy(y.viewport),wt.copy(y.scissor),Ft=y.scissorTest,k.viewport(dt),k.scissor(wt),k.setScissorTest(Ft),W=-1;return}else if(St.__webglFramebuffer===void 0)at.setupRenderTarget(y);else if(St.__hasExternalTextures)at.rebindTextures(y,$.get(y.texture).__webglTexture,$.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ht=y.depthTexture;if(St.__boundDepthTexture!==Ht){if(Ht!==null&&$.has(Ht)&&(y.width!==Ht.image.width||y.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(y)}}let Et=y.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(Lt=!0);let zt=$.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(zt[I])?z=zt[I][q]:z=zt[I],V=!0):y.samples>0&&at.useMultisampledRTT(y)===!1?z=$.get(y).__webglMultisampledFramebuffer:Array.isArray(zt)?z=zt[q]:z=zt,dt.copy(y.viewport),wt.copy(y.scissor),Ft=y.scissorTest}else dt.copy(Ot).multiplyScalar(yt).round(),wt.copy(Xt).multiplyScalar(yt).round(),Ft=$t;if(q!==0&&(z=P),k.bindFramebuffer(C.FRAMEBUFFER,z)&&k.drawBuffers(y,z),k.viewport(dt),k.scissor(wt),k.setScissorTest(Ft),V){let St=$.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+I,St.__webglTexture,q)}else if(Lt){let St=I;for(let Et=0;Et<y.textures.length;Et++){let zt=$.get(y.textures[Et]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Et,zt.__webglTexture,q,St)}}else if(y!==null&&q!==0){let St=$.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,St.__webglTexture,q)}W=-1};function _c(y){let I=$.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=le.textureFormatReadable(y.format),I.__typeReadable=le.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,q,z,V,Lt,Nt,St=0){if(!(y&&y.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=$.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Nt!==void 0&&(Et=Et[Nt]),Array.isArray(Et)&&(Et=Et[0]),Et){let zt=k.getBoundFramebuffer(C.READ_FRAMEBUFFER);k.bindFramebuffer(C.READ_FRAMEBUFFER,Et);try{let Ht=y.textures[St],ne=Ht.format,Ut=Ht.type;y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+St);let jt=_c(Ht);if(jt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-z&&q>=0&&q<=y.height-V&&C.readPixels(I,q,z,V,rt.convert(ne),rt.convert(Ut),Lt)}finally{k.bindFramebuffer(C.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(y,I,q,z,V,Lt,Nt,St=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=$.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Nt!==void 0&&(Et=Et[Nt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(I>=0&&I<=y.width-z&&q>=0&&q<=y.height-V){let zt=k.getBoundFramebuffer(C.READ_FRAMEBUFFER);k.bindFramebuffer(C.READ_FRAMEBUFFER,Et);let Ht=y.textures[St],ne=Ht.format,Ut=Ht.type;y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+St);let jt=_c(Ht);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Le),C.bufferData(C.PIXEL_PACK_BUFFER,Lt.byteLength,C.STREAM_READ),C.readPixels(I,q,z,V,rt.convert(ne),rt.convert(Ut),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),k.bindFramebuffer(C.READ_FRAMEBUFFER,zt);let fe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Ph(C,fe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Le),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Lt),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Le),C.deleteSync(fe),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,q=0){let z=Math.pow(2,-q),V=Math.floor(y.image.width*z),Lt=Math.floor(y.image.height*z),Nt=I!==null?I.x:0,St=I!==null?I.y:0;at.setTexture2D(y,0),k.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,q,0,0,Nt,St,V,Lt),k.unbindTexture()},this.copyTextureToTexture=function(y,I,q=null,z=null,V=0,Lt=0){let Nt,St,Et,zt,Ht,ne,Ut,jt,Le,fe=y.isCompressedTexture?y.mipmaps[Lt]:y.image;if(q!==null)Nt=q.max.x-q.min.x,St=q.max.y-q.min.y,Et=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,Ht=q.min.y,ne=q.isBox3?q.min.z:0;else{let re=Math.pow(2,-V);Nt=Math.floor(y.width*re),St=Math.floor(y.height*re),y.isDataArrayTexture?Et=fe.depth:y.isData3DTexture?Et=Math.floor(fe.depth*re):Et=1,zt=0,Ht=0,ne=0}z!==null?(Ut=z.x,jt=z.y,Le=z.z):(Ut=0,jt=0,Le=0);let de=rt.convert(I.format),Oe=rt.convert(I.type),Dt;I.isData3DTexture?(at.setTexture3D(I,0),Dt=C.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(at.setTexture2DArray(I,0),Dt=C.TEXTURE_2D_ARRAY):(at.setTexture2D(I,0),Dt=C.TEXTURE_2D),k.activeTexture(C.TEXTURE0),k.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,I.flipY),k.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),k.pixelStorei(C.UNPACK_ALIGNMENT,I.unpackAlignment);let We=k.getParameter(C.UNPACK_ROW_LENGTH),ae=k.getParameter(C.UNPACK_IMAGE_HEIGHT),gi=k.getParameter(C.UNPACK_SKIP_PIXELS),Be=k.getParameter(C.UNPACK_SKIP_ROWS),pr=k.getParameter(C.UNPACK_SKIP_IMAGES);k.pixelStorei(C.UNPACK_ROW_LENGTH,fe.width),k.pixelStorei(C.UNPACK_IMAGE_HEIGHT,fe.height),k.pixelStorei(C.UNPACK_SKIP_PIXELS,zt),k.pixelStorei(C.UNPACK_SKIP_ROWS,Ht),k.pixelStorei(C.UNPACK_SKIP_IMAGES,ne);let $n=y.isDataArrayTexture||y.isData3DTexture,_i=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let re=$.get(y),Pe=$.get(I),fn=$.get(re.__renderTarget),me=$.get(Pe.__renderTarget);k.bindFramebuffer(C.READ_FRAMEBUFFER,fn.__webglFramebuffer),k.bindFramebuffer(C.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ae=0;Ae<Et;Ae++)$n&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,$.get(y).__webglTexture,V,ne+Ae),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,$.get(I).__webglTexture,Lt,Le+Ae)),C.blitFramebuffer(zt,Ht,zt+Nt,Ht+St,Ut,jt,Ut+Nt,jt+St,C.DEPTH_BUFFER_BIT,C.NEAREST);k.bindFramebuffer(C.READ_FRAMEBUFFER,null),k.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||$.has(y)){let re=$.get(y),Pe=$.get(I);k.bindFramebuffer(C.READ_FRAMEBUFFER,B),k.bindFramebuffer(C.DRAW_FRAMEBUFFER,G);for(let fn=0;fn<Et;fn++)$n?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,re.__webglTexture,V,ne+fn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,re.__webglTexture,V),_i?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pe.__webglTexture,Lt,Le+fn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Pe.__webglTexture,Lt),V!==0?C.blitFramebuffer(zt,Ht,zt+Nt,Ht+St,Ut,jt,Ut+Nt,jt+St,C.COLOR_BUFFER_BIT,C.NEAREST):_i?C.copyTexSubImage3D(Dt,Lt,Ut,jt,Le+fn,zt,Ht,Nt,St):C.copyTexSubImage2D(Dt,Lt,Ut,jt,zt,Ht,Nt,St);k.bindFramebuffer(C.READ_FRAMEBUFFER,null),k.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else _i?y.isDataTexture||y.isData3DTexture?C.texSubImage3D(Dt,Lt,Ut,jt,Le,Nt,St,Et,de,Oe,fe.data):I.isCompressedArrayTexture?C.compressedTexSubImage3D(Dt,Lt,Ut,jt,Le,fe.width,fe.height,Et,de,fe.data):C.texSubImage3D(Dt,Lt,Ut,jt,Le,Nt,St,Et,de,Oe,fe):y.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Lt,Ut,jt,Nt,St,de,Oe,fe.data):y.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Lt,Ut,jt,fe.width,fe.height,de,fe.data):C.texSubImage2D(C.TEXTURE_2D,Lt,Ut,jt,Nt,St,de,Oe,fe);k.pixelStorei(C.UNPACK_ROW_LENGTH,We),k.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ae),k.pixelStorei(C.UNPACK_SKIP_PIXELS,gi),k.pixelStorei(C.UNPACK_SKIP_ROWS,Be),k.pixelStorei(C.UNPACK_SKIP_IMAGES,pr),Lt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&C.generateMipmap(Dt),k.unbindTexture()},this.initRenderTarget=function(y){$.get(y).__webglFramebuffer===void 0&&at.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?at.setTextureCube(y,0):y.isData3DTexture?at.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?at.setTexture2DArray(y,0):at.setTexture2D(y,0),k.unbindTexture()},this.resetState=function(){j=0,F=0,et=null,k.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};function On(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ue;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=yu(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][u]);let m=yu(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function yu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Je:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ne(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<e;m++){let v=h.getComponent(u,m);o.setComponent(u+f,m,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var D1=new Float64Array(1),h5=new Int32Array(D1.buffer);var or=new D;function dn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;or.copy(t),or[n]=0,or.normalize();let c=.5*a/(a+o),h=1-or.angleTo(i)/l;return Math.sign(or[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Qo=class i extends Ke{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,m=f.length/6,v=new D,d=.5/a;for(let g=0,Q=0;g<f.length;g+=3,Q+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/m)){case 0:v.set(1,0,0),p[Q+0]=dn(v,c,"z","y",r,n),p[Q+1]=1-dn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),p[Q+0]=1-dn(v,c,"z","y",r,n),p[Q+1]=1-dn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),p[Q+0]=1-dn(v,c,"x","z",r,t),p[Q+1]=dn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),p[Q+0]=1-dn(v,c,"x","z",r,t),p[Q+1]=1-dn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),p[Q+0]=1-dn(v,c,"x","y",r,t),p[Q+1]=1-dn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),p[Q+0]=dn(v,c,"x","y",r,t),p[Q+1]=1-dn(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var dc={"!":"M254 338 L286 502 L286 714 L65 714 L65 502 L97 338 M70 0 L280 0 L280 210 L70 210 M111 267 L239 267 L248 308 L103 308",'"':"M56 389 L56 714 L236 714 L236 389 M323 389 L323 714 L503 714 L503 389","#":"M774 338 L787 409 L951 409 L974 549 L811 549 L840 714 L675 714 L646 549 L435 549 L464 714 L300 714 L271 549 L98 549 L76 409 L246 409 L233 338 L398 338 L410 409 L622 409 L609 338 M550 0 L715 0 L744 165 L916 165 L939 305 L769 305 L769 308 L604 308 L603 305 L392 305 L393 308 L228 308 L227 305 L63 305 L40 165 L203 165 L174 0 L339 0 L368 165 L579 165",$:"M810 338 Q782 371 734 393 Q677 420 591 430 L493 442 L493 575 Q503 574 512 572 Q548 565 568 552 Q589 538 593 518 L817 518 Q813 568 786 607 Q759 646 710 673 Q660 700 590 714 Q545 723 493 726 L493 814 L365 814 L365 726 Q313 722 268 713 Q195 697 144 668 Q93 638 66 596 Q39 555 39 502 Q39 456 56 420 Q74 383 108 357 Q121 347 137 338 M365 -102 L493 -102 L493 -13 Q564 -10 621 1 Q697 16 748 46 Q799 76 825 119 Q851 162 851 219 Q851 270 830 308 L213 308 Q259 296 316 288 L365 283 L365 142 Q338 148 316 157 Q292 167 276 182 Q259 197 252 216 L29 216 Q33 161 62 118 Q91 76 145 46 Q199 16 275 1 Q316 -7 365 -11 M493 136 L493 267 L570 258 Q589 255 602 249 Q614 243 620 234 Q626 225 626 211 Q626 188 604 171 Q581 154 541 144 Q519 139 493 136 M365 458 L328 462 Q308 464 294 472 Q279 479 271 490 Q263 501 263 514 Q263 535 282 550 Q301 564 338 572 Q350 574 365 576","%":"M253 338 L299 338 Q338 341 371 351 Q413 365 444 390 Q474 416 490 452 Q506 488 506 531 Q506 591 478 634 Q449 678 398 702 Q347 725 276 725 Q223 725 180 712 Q138 698 108 672 Q78 647 62 612 Q46 576 46 531 Q46 473 74 430 Q102 386 154 362 Q198 342 253 338 M916 -11 Q969 -11 1011 2 Q1053 16 1083 42 Q1113 67 1129 103 Q1145 139 1145 184 Q1145 242 1117 286 Q1110 298 1100 308 L730 308 Q711 288 699 263 Q683 227 683 184 Q683 124 712 80 Q741 37 793 13 Q845 -11 916 -11 M484 338 L676 338 L975 714 L783 714 M215 0 L407 0 L652 308 L461 308 M916 107 Q893 107 876 116 Q860 125 852 142 Q843 160 843 184 Q843 202 848 216 Q852 230 862 240 Q872 249 886 254 Q899 258 916 258 Q939 258 954 250 Q970 241 978 224 Q987 208 987 184 Q987 165 982 151 Q978 137 969 128 Q960 118 947 112 Q934 107 916 107 M276 456 Q253 456 236 465 Q220 474 212 491 Q204 508 204 531 Q204 549 208 563 Q213 577 222 586 Q231 596 244 602 Q258 607 276 607 Q299 607 315 598 Q331 589 340 572 Q348 555 348 531 Q348 513 344 499 Q339 485 330 476 Q320 466 307 461 Q294 456 276 456 M1064 338 Q1052 346 1038 353 Q987 376 916 376 Q863 376 820 363 Q791 353 767 338","&":"M664 0 L928 0 L732 175 Q752 199 769 222 Q794 256 811 293 Q815 301 818 308 L623 308 Q616 297 608 287 L583 308 L326 308 L483 166 Q464 156 443 149 Q409 137 366 137 Q334 137 308 148 Q282 158 268 176 Q253 195 253 220 Q253 238 264 260 Q274 281 302 301 Q307 305 312 308 L84 308 Q67 287 57 264 Q42 227 42 191 Q42 144 64 106 Q85 69 126 43 Q166 17 222 3 Q277 -11 344 -11 Q446 -11 515 12 Q565 29 604 55 M550 338 L500 383 Q538 402 568 428 Q601 456 620 489 Q639 522 639 558 Q639 610 610 646 Q581 683 528 704 Q475 724 400 724 Q318 724 261 700 Q204 677 175 638 Q146 598 146 551 Q146 505 170 466 Q189 437 220 406 Q211 402 202 397 Q146 370 112 338 M397 475 Q397 476 397 476 Q373 496 359 516 Q345 536 345 557 Q345 573 351 584 Q357 594 369 600 Q381 605 395 605 Q417 605 432 593 Q446 581 446 560 Q446 541 438 522 Q429 502 411 486 Q405 480 397 475 M829 338 Q834 355 839 373 L656 373 Q649 355 641 338","'":"M56 389 L56 714 L236 714 L236 389","(":"M476 -169 L476 6 Q425 17 387 44 Q349 71 324 112 Q300 154 287 207 Q275 254 274 308 L71 308 Q72 200 101 116 Q131 27 186 -34 Q241 -94 315 -128 Q389 -162 476 -169 M274 338 Q275 380 282 417 Q290 461 306 498 Q323 536 347 565 Q371 594 403 614 Q435 633 476 641 L476 816 Q406 811 344 788 Q283 764 232 724 Q182 683 146 625 Q110 567 90 491 Q72 422 71 338",")":"M35 -169 Q105 -164 166 -141 Q228 -118 278 -78 Q329 -38 366 20 Q402 77 422 153 Q440 223 441 308 L237 308 Q236 266 229 228 Q221 184 204 148 Q188 111 164 82 Q140 54 108 34 Q76 15 35 6 M441 338 Q439 445 411 528 Q381 617 326 678 Q271 740 197 774 Q123 809 35 816 L35 641 Q86 631 124 604 Q162 576 186 534 Q211 492 224 439 Q235 392 237 338","*":"M212 354 L86 420 L164 515 L51 529 L72 659 L203 623 L186 754 L324 754 L308 623 L443 659 L458 527 L345 518 L424 420 L303 355 L254 454","+":"M282 6 L438 6 L438 233 L665 233 L665 308 L56 308 L56 233 L282 233 M665 338 L665 389 L438 389 L438 615 L282 615 L282 389 L56 389 L56 338",",":"M35 -153 L113 210 L326 210 L187 -153","-":"M71 229 L71 391 L491 391 L491 229",".":"M55 0 L55 210 L265 210 L265 0","/":"M30 0 L474 714 L716 714 L271 0","0":"M875 338 Q875 348 875 357 Q875 466 824 550 Q772 633 678 680 Q585 728 456 728 Q391 728 335 716 Q279 703 232 680 Q185 657 148 624 Q112 591 87 550 Q62 509 49 460 Q36 412 36 357 Q36 348 36 338 L255 338 Q255 348 255 357 Q255 385 260 412 Q266 438 278 461 Q289 484 305 504 Q321 523 344 536 Q366 550 394 558 Q422 565 456 565 Q522 565 566 536 Q611 508 634 461 Q656 414 656 357 Q656 348 655 338 M456 -14 Q520 -14 576 -2 Q632 11 678 34 Q725 57 762 90 Q798 123 824 164 Q849 206 862 254 Q869 280 872 308 L651 308 Q651 306 650 303 Q644 277 633 254 Q622 230 605 211 Q588 192 566 178 Q544 164 516 156 Q489 149 456 149 Q389 149 344 178 Q300 206 277 254 Q265 280 259 308 L38 308 Q47 229 87 165 Q138 81 232 34 Q327 -14 456 -14","1":"M461 338 L461 714 L245 714 L245 571 L34 571 L34 410 L245 410 L245 338 M245 0 L461 0 L461 308 L245 308","2":"M41 0 L798 0 L798 161 L350 161 Q374 173 397 184 Q420 196 447 208 Q474 220 508 234 L593 271 Q636 289 670 308 L227 308 Q210 299 194 290 Q139 258 105 222 Q71 187 56 146 Q41 104 41 53 M715 338 Q761 373 782 413 Q804 453 804 502 Q804 574 762 624 Q719 675 638 702 Q557 729 444 729 Q324 729 238 702 Q151 674 102 621 Q54 568 45 491 L267 491 Q275 529 318 548 Q360 566 436 566 Q503 566 541 548 Q579 531 579 498 Q579 482 566 467 Q554 452 525 436 Q496 421 446 400 L327 353 Q309 346 292 338","3":"M760 338 Q748 346 733 352 Q702 366 659 370 Q698 378 727 391 Q777 414 800 450 Q823 485 823 529 Q823 573 800 610 Q777 646 730 673 Q682 700 610 714 Q538 729 439 729 Q336 729 264 708 Q192 688 146 654 Q101 621 78 582 Q56 544 52 507 L271 507 Q276 521 289 532 Q302 544 323 552 Q344 560 374 564 Q403 568 440 568 Q497 568 532 559 Q567 550 584 534 Q602 519 602 497 Q602 478 592 464 Q582 451 564 445 Q545 439 520 439 L348 439 L348 338 M443 -15 Q546 -15 620 2 Q693 18 740 48 Q787 77 810 117 Q832 157 832 204 Q832 250 809 290 Q803 300 795 308 L348 308 L348 290 L531 290 Q556 290 573 283 Q590 276 599 264 Q608 251 608 233 Q608 215 598 200 Q588 184 568 172 Q548 161 517 154 Q486 148 443 148 Q400 148 368 152 Q337 157 316 166 Q295 174 282 186 Q268 197 262 212 L41 212 Q44 174 64 134 Q85 94 132 60 Q178 27 254 6 Q330 -15 443 -15","4":"M527 0 L738 0 L738 148 L867 148 L867 308 L21 308 L21 148 L527 148 M738 338 L738 714 L524 714 L42 338 L299 338 L527 516 L527 338","5":"M811 338 Q801 357 787 374 Q742 425 665 451 Q588 477 494 477 Q436 477 387 468 Q338 458 303 439 Q283 429 267 416 L287 553 L779 553 L779 714 L105 714 L49 338 L349 338 Q387 347 436 347 Q483 347 518 338 M440 -15 Q542 -15 616 4 Q689 23 737 58 Q785 92 808 140 Q832 187 832 244 Q832 279 823 308 L582 308 Q585 306 588 302 Q608 280 608 246 Q608 222 596 203 Q584 184 561 172 Q538 159 506 154 Q475 148 435 148 Q397 148 368 151 Q339 154 318 161 Q297 168 283 178 Q269 189 262 205 L41 205 Q46 164 70 124 Q93 85 140 54 Q186 22 260 4 Q334 -15 440 -15 M45 308 L43 295 L260 295 Q268 302 276 308","6":"M819 338 Q813 349 807 359 Q772 411 702 440 Q631 470 526 470 Q455 470 396 456 Q337 442 297 417 Q272 402 256 382 Q257 433 270 468 Q284 508 310 532 Q337 555 374 565 Q411 575 458 575 Q495 575 524 570 Q554 565 574 556 Q593 546 599 530 L821 530 Q814 587 776 632 Q737 677 659 703 Q581 729 455 729 Q386 729 329 717 Q272 705 226 682 Q179 660 144 628 Q110 595 87 554 Q64 512 52 462 Q41 412 41 354 Q41 346 41 338 M444 -15 Q553 -15 628 4 Q704 23 752 58 Q799 92 820 138 Q842 185 842 239 Q842 276 831 308 L539 308 Q542 308 544 307 Q582 298 600 279 Q618 260 618 233 Q618 213 608 197 Q598 181 577 170 Q556 160 523 154 Q490 148 444 148 Q383 148 344 158 Q305 168 287 187 Q269 206 269 233 Q269 253 278 268 Q288 284 309 295 Q325 303 348 308 L42 308 Q48 215 81 149 Q121 67 210 26 Q298 -15 444 -15","7":"M656 338 L796 538 L796 714 L20 714 L20 551 L561 551 L408 338 M165 0 L420 0 L635 308 L387 308","8":"M749 338 Q732 349 713 357 Q678 371 638 376 Q674 381 703 396 Q749 418 775 454 Q801 491 801 535 Q801 596 757 640 Q713 683 632 706 Q550 729 439 729 Q355 729 289 716 Q223 703 176 678 Q128 653 104 617 Q79 581 79 535 Q79 491 106 454 Q132 418 179 396 Q209 381 245 376 Q221 373 198 366 Q161 356 132 338 M439 -15 Q536 -15 610 0 Q683 15 732 42 Q781 70 806 110 Q832 150 832 199 Q832 255 800 295 Q794 302 787 308 L93 308 Q77 293 65 274 Q46 241 46 199 Q46 133 90 85 Q135 37 223 11 Q311 -15 439 -15 M439 147 Q379 147 342 156 Q304 166 286 183 Q269 200 269 224 Q269 242 278 256 Q288 271 309 282 Q330 292 362 297 Q395 302 439 302 Q498 302 536 292 Q573 283 590 266 Q608 248 608 224 Q608 206 598 192 Q589 177 568 167 Q548 157 516 152 Q484 147 439 147 M439 448 Q388 448 354 456 Q319 463 302 477 Q285 491 285 511 Q285 526 294 538 Q304 550 324 558 Q343 566 372 570 Q400 574 439 574 Q491 574 526 566 Q560 559 577 545 Q594 531 594 511 Q594 491 577 477 Q560 463 526 456 Q491 448 439 448","9":"M841 338 Q842 349 842 360 Q842 484 802 566 Q762 647 674 688 Q585 729 439 729 Q330 729 254 710 Q178 691 131 656 Q84 622 62 576 Q41 529 41 475 Q41 408 76 356 Q82 347 89 338 M427 -15 Q496 -15 553 -3 Q610 9 656 32 Q703 54 738 86 Q772 119 796 160 Q819 202 830 252 Q836 279 839 308 L625 308 Q622 272 613 246 Q598 206 572 182 Q546 159 508 149 Q471 139 425 139 Q388 139 358 144 Q328 149 308 158 Q289 168 283 184 L61 184 Q68 127 107 82 Q146 38 224 12 Q303 -15 427 -15 M438 397 Q377 397 338 406 Q300 416 282 435 Q264 454 264 481 Q264 502 274 518 Q284 533 305 544 Q326 554 359 560 Q392 566 438 566 Q501 566 540 556 Q578 546 596 527 Q613 508 613 481 Q613 461 604 446 Q594 430 573 419 Q552 408 518 402 Q485 397 438 397 M120 308 Q146 288 181 273 Q251 244 357 244 Q428 244 486 258 Q545 272 586 298 Q594 303 602 308",":":"M75 0 L75 210 L286 210 L286 0 M75 322 L75 533 L286 533 L286 322",";":"M125 306 L125 517 L336 517 L336 306 M45 -153 L124 210 L337 210 L198 -153","<":"M665 23 L665 204 L286 308 L56 308 L56 225 M376 338 L665 417 L665 599 L56 396 L56 338","=":"M56 106 L665 106 L665 260 L56 260 M56 360 L665 360 L665 514 L56 514",">":"M56 23 L665 225 L665 308 L434 308 L56 204 M665 338 L665 396 L56 599 L56 417 L344 338","?":"M580 338 Q585 340 589 342 Q630 358 662 375 Q694 392 716 414 Q738 436 750 464 Q762 493 762 532 Q762 591 724 636 Q686 680 610 704 Q533 729 415 729 Q298 729 218 705 Q139 681 95 634 Q51 586 40 511 L254 511 Q259 533 276 549 Q293 565 325 572 Q357 580 405 580 Q449 580 478 575 Q507 570 522 557 Q537 544 537 523 Q537 507 528 496 Q519 485 502 475 Q484 465 460 454 Q435 444 405 431 Q344 405 317 377 Q298 358 288 338 M272 0 L483 0 L483 189 L272 189 M274 240 L481 240 L481 250 Q481 273 496 289 Q505 299 519 308 L279 308 Q274 287 274 267","@":"M846 308 L334 308 Q329 306 325 304 Q297 288 281 262 Q265 236 265 198 Q265 138 315 100 Q365 61 461 61 Q533 61 584 82 Q636 103 670 146 L670 142 Q670 114 683 98 Q696 83 718 78 Q739 72 763 72 L873 72 Q911 72 942 86 Q972 100 996 125 Q1019 150 1035 184 Q1051 219 1060 261 Q1065 284 1067 308 L957 308 Q956 300 955 292 Q952 267 946 248 Q940 230 930 218 Q920 206 908 200 Q896 195 881 195 L846 195 M165 338 Q170 390 191 435 Q218 494 271 538 Q324 583 402 608 Q479 632 579 632 Q678 632 750 610 Q821 587 868 547 Q914 507 936 457 Q959 407 959 350 Q959 344 958 338 L1068 338 Q1068 343 1068 349 Q1068 430 1039 500 Q1010 569 950 620 Q891 672 798 700 Q706 729 580 729 Q453 729 355 698 Q257 666 190 609 Q122 552 87 475 Q59 411 54 338 M480 -130 L733 -130 L733 -31 L493 -31 Q419 -31 358 -8 Q298 16 254 60 Q211 105 188 168 Q164 230 164 307 Q164 308 164 308 L53 308 Q53 307 53 305 Q53 206 85 126 Q117 46 174 -11 Q232 -68 310 -99 Q388 -130 480 -130 M846 338 L846 361 Q846 423 818 463 Q789 503 730 524 Q670 544 579 544 Q495 544 436 530 Q376 516 342 484 Q307 453 296 400 L480 400 Q488 420 511 429 Q534 438 572 438 Q612 438 636 428 Q661 418 661 392 L661 388 Q661 374 652 368 Q643 362 625 359 L467 344 Q449 341 431 338 M520 183 Q491 183 473 192 Q455 202 455 221 Q455 235 466 244 Q476 253 499 256 L599 267 Q616 270 632 272 Q648 275 661 281 L661 272 Q661 255 646 234 Q630 213 599 198 Q568 183 520 183",A:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338",B:"M784 338 Q774 344 763 348 Q724 364 674 368 Q711 374 740 386 Q789 407 814 446 Q840 484 840 538 Q840 621 781 668 Q722 714 616 714 L58 714 L58 338 M58 0 L615 0 Q695 0 752 23 Q809 46 839 90 Q869 133 869 194 Q869 248 841 288 Q834 299 824 308 L58 308 M274 161 L274 290 L583 290 Q601 290 615 282 Q629 274 637 259 Q645 244 645 224 Q645 205 638 191 Q630 177 616 169 Q602 161 583 161 M274 436 L274 553 L564 553 Q591 553 606 537 Q622 521 622 495 Q622 477 615 464 Q608 450 594 443 Q581 436 563 436",C:"M246 338 Q246 348 246 357 Q246 390 254 418 Q261 445 276 468 Q290 492 311 510 Q332 527 359 540 Q386 552 418 558 Q451 565 488 565 Q547 565 593 552 Q639 539 668 514 Q698 490 709 455 L939 455 Q928 542 871 602 Q814 663 717 696 Q620 728 488 728 Q416 728 354 716 Q291 705 240 682 Q188 660 147 628 Q106 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 M488 -14 Q621 -14 718 18 Q815 50 872 111 Q928 172 939 259 L709 259 Q698 224 668 200 Q639 175 594 162 Q548 149 488 149 Q413 149 359 174 Q305 200 275 246 Q258 274 251 308 L24 308 Q33 225 78 160 Q135 76 240 31 Q344 -14 488 -14",D:"M937 338 Q937 348 937 357 Q937 444 907 510 Q877 577 824 622 Q770 668 700 691 Q629 714 548 714 L58 714 L58 338 L274 338 L274 551 L519 551 Q552 551 586 540 Q621 530 650 508 Q679 485 696 448 Q714 411 714 357 Q714 347 714 338 M58 0 L548 0 Q613 0 671 15 Q729 30 778 59 Q827 88 862 131 Q898 174 918 231 Q930 267 935 308 L710 308 Q707 294 703 282 Q691 249 672 226 Q652 204 626 190 Q601 176 574 170 Q546 163 519 163 L274 163 L274 308 L58 308",E:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308",F:"M734 338 L734 423 L274 423 L274 551 L774 551 L774 714 L58 714 L58 338 M58 0 L274 0 L274 269 L734 269 L734 308 L58 308",G:"M431 -14 Q502 -14 563 2 Q624 19 671 53 Q703 76 727 107 L727 0 L932 0 L932 308 L509 308 L509 247 L703 247 Q683 214 652 192 Q620 170 578 160 Q536 149 488 149 Q415 149 360 174 Q306 199 276 245 Q258 273 251 308 L24 308 Q31 252 54 203 Q87 134 144 86 Q202 38 276 12 Q349 -14 431 -14 M246 338 Q246 348 246 357 Q246 390 254 418 Q261 446 276 469 Q291 492 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q550 565 593 552 Q636 540 662 520 Q689 501 700 480 L930 480 Q922 536 888 581 Q853 626 796 659 Q739 692 662 710 Q585 728 489 728 Q418 728 356 716 Q293 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 M932 338 L932 387 L509 387 L509 338",H:"M870 338 L870 714 L655 714 L655 437 L274 437 L274 714 L58 714 L58 338 M58 0 L274 0 L274 274 L655 274 L655 0 L870 0 L870 308 L58 308",I:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308",J:"M7 0 L247 0 Q323 0 382 28 Q442 56 476 110 Q510 164 510 240 L510 308 L294 308 L294 271 Q294 218 264 190 Q233 163 181 163 L7 163 M510 338 L510 714 L294 714 L294 338",K:"M664 338 Q655 349 646 357 Q626 378 604 392 Q581 407 552 417 L879 714 L609 714 L274 396 L274 714 L58 714 L58 338 M58 0 L274 0 L274 165 L379 258 Q405 282 430 279 Q454 276 474 248 L654 0 L914 0 L689 307 Q688 308 688 308 L58 308",L:"M58 0 L737 0 L737 163 L274 163 L274 308 L58 308 M274 338 L274 714 L58 714 L58 338",M:"M253 338 L253 473 L308 338 L511 338 L365 714 L58 714 L58 338 M584 338 L761 338 L815 471 L815 338 L1024 338 L1024 714 L732 714 M523 308 L320 308 L446 0 L622 0 L748 308 L573 308 L548 245 M815 308 L815 0 L1024 0 L1024 308 M58 0 L253 0 L253 308 L58 308",N:"M253 338 L253 456 L352 338 L616 338 L300 714 L58 714 L58 338 M641 308 L377 308 L637 0 L878 0 L878 308 L684 308 L684 258 M684 338 L878 338 L878 714 L684 714 M58 0 L253 0 L253 308 L58 308",O:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14",P:"M804 338 Q811 351 817 364 Q836 410 836 468 Q836 525 816 571 Q797 617 760 648 Q724 680 672 697 Q619 714 551 714 L58 714 L58 338 M58 0 L274 0 L274 220 L551 220 Q619 220 672 237 Q724 254 760 286 Q772 297 782 308 L58 308 M274 385 L274 551 L532 551 Q567 551 590 529 Q612 507 612 468 Q612 442 602 424 Q591 405 573 395 Q555 385 532 385",Q:"M914 0 L1016 0 L1016 148 L959 148 Q928 148 897 158 Q897 159 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q722 294 722 292 L703 308 L517 308 L494 283 L617 174 Q616 174 616 173 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 Q560 -14 622 -2 Q684 9 736 32 Q751 38 765 45 Q795 23 824 14 Q864 0 914 0 M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M545 338 L669 338 L601 398",R:"M709 338 Q730 345 747 355 Q798 383 820 426 Q843 468 843 518 Q843 583 812 626 Q781 670 723 692 Q665 714 583 714 L58 714 L58 338 M58 0 L274 0 L274 246 L492 246 Q545 246 572 224 Q598 201 610 160 L658 0 L883 0 L825 193 Q810 242 786 272 Q768 295 743 308 L58 308 M274 408 L274 551 L548 551 Q573 551 596 536 Q620 520 620 480 Q620 454 609 438 Q598 422 582 415 Q565 408 548 408",S:"M810 338 Q782 371 734 393 Q677 420 591 430 L328 462 Q308 464 294 472 Q279 479 271 490 Q263 501 263 514 Q263 535 282 550 Q301 564 338 572 Q375 579 426 579 Q476 579 512 572 Q548 565 568 552 Q589 538 593 518 L817 518 Q813 568 786 607 Q759 646 710 673 Q660 700 590 714 Q520 728 432 728 Q341 728 268 712 Q195 697 144 668 Q93 638 66 596 Q39 555 39 502 Q39 456 56 420 Q74 383 108 357 Q121 347 137 338 M448 -14 Q546 -14 622 1 Q697 16 748 46 Q799 76 825 119 Q851 162 851 219 Q851 270 830 308 L213 308 Q259 296 316 288 L570 258 Q589 255 602 249 Q614 243 620 234 Q626 225 626 211 Q626 188 604 171 Q581 154 541 144 Q501 135 448 135 Q408 135 374 140 Q341 146 316 156 Q292 167 276 182 Q259 197 252 216 L29 216 Q33 161 62 118 Q91 76 145 46 Q199 16 275 1 Q351 -14 448 -14",T:"M532 338 L532 553 L827 553 L827 714 L22 714 L22 553 L317 553 L317 338 M317 0 L532 0 L532 308 L317 308",U:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338",V:"M361 0 L616 0 L766 308 L560 308 L501 179 L442 308 L211 308 M428 338 L255 714 L14 714 L197 338 M780 338 L963 714 L747 714 L574 338",W:"M590 338 L640 494 L691 338 L897 338 L776 714 L532 714 L415 338 M907 308 L701 308 L802 0 L1051 0 L1142 308 L962 308 L937 213 M233 0 L482 0 L580 308 L406 308 L376 214 L351 308 L141 308 M343 338 L243 714 L20 714 L132 338 M970 338 L1151 338 L1262 714 L1067 714",X:"M630 338 L600 372 L916 714 L673 714 L483 501 L304 714 L32 714 L344 360 L324 338 M16 0 L259 0 L463 232 L657 0 L929 0 L656 308 L297 308",Y:"M613 338 L890 714 L662 714 L461 428 L259 714 L10 714 L289 338 M343 0 L559 0 L559 264 L591 308 L311 308 L343 264",Z:"M540 338 L783 541 L783 714 L64 714 L64 551 L498 551 L242 338 M43 0 L800 0 L800 163 L330 163 L504 308 L206 308 L43 173","[":"M271 338 L271 661 L450 661 L450 816 L82 816 L82 338 M82 -169 L450 -169 L450 -14 L271 -14 L271 308 L82 308","\\":"M475 0 L30 714 L272 714 L716 0","]":"M403 338 L403 816 L34 816 L34 661 L213 661 L213 338 M34 -169 L403 -169 L403 308 L213 308 L213 -14 L34 -14","^":"M38 435 L196 714 L438 714 L596 435 L402 435 L298 634 L337 634 L231 435",_:"M51 -159 L51 0 L717 0 L717 -159","`":"M221 597 L102 734 L293 734 L388 597",a:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",b:"M477 -14 Q519 -14 560 -4 Q600 7 635 28 Q670 50 696 82 Q722 115 737 159 Q752 203 752 258 Q752 285 748 308 L530 308 Q540 284 540 257 Q540 237 534 218 Q529 199 517 183 Q505 167 488 155 Q470 143 446 136 Q423 129 395 129 Q347 129 314 147 Q282 165 266 194 Q249 224 249 257 Q249 278 255 296 Q257 303 259 308 L44 308 L44 0 L251 0 L251 65 Q265 51 284 37 Q317 14 365 0 Q413 -14 477 -14 M743 338 Q733 379 713 410 Q674 470 611 499 Q548 528 477 528 Q413 528 365 514 Q317 500 284 477 Q265 463 251 449 L251 714 L44 714 L44 338 L278 338 Q288 350 301 359 Q319 371 342 378 Q366 385 395 385 Q443 385 475 367 Q496 355 511 338",c:"M381 -14 Q484 -14 556 11 Q629 36 670 80 Q712 125 720 186 L506 186 Q489 163 458 146 Q426 129 380 129 Q331 129 300 146 Q268 163 252 192 Q237 221 237 257 Q237 279 242 298 Q244 303 246 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q108 55 188 20 Q267 -14 381 -14 M499 338 L718 338 Q706 397 669 438 Q628 482 556 505 Q484 528 381 528 Q312 528 256 515 Q200 502 157 478 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L262 338 Q272 351 287 361 Q304 372 327 378 Q350 385 380 385 Q411 385 436 378 Q461 372 479 359 Q491 350 499 338",d:"M299 -14 Q355 -14 402 -2 Q449 9 485 32 Q508 46 525 64 L525 0 L732 0 L732 308 L517 308 Q527 284 527 257 Q527 237 521 218 Q515 199 504 183 Q492 167 474 155 Q457 143 434 136 Q411 129 382 129 Q335 129 302 147 Q269 165 253 194 Q237 224 237 257 Q237 278 243 296 Q244 303 247 308 L29 308 Q25 284 25 258 Q25 166 64 106 Q104 45 166 16 Q229 -14 299 -14 M732 338 L732 714 L525 714 L525 450 Q511 464 493 477 Q460 500 412 514 Q364 528 299 528 Q257 528 217 518 Q177 507 142 486 Q108 465 81 433 Q54 401 40 357 Q37 348 35 338 L266 338 Q276 350 289 359 Q307 371 330 378 Q354 385 382 385 Q430 385 462 367 Q484 355 498 338",e:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338",f:"M332 338 L332 383 L488 383 L488 514 L332 514 L332 520 Q332 547 348 564 Q365 580 397 580 L488 580 L488 714 L316 714 Q256 714 214 692 Q171 669 148 627 Q124 585 124 525 L124 514 L12 514 L12 383 L124 383 L124 338 M124 0 L332 0 L332 308 L124 308",g:"M392 -204 Q455 -204 515 -192 Q575 -180 624 -152 Q674 -124 703 -78 Q732 -32 732 35 L732 308 L521 308 Q527 292 527 272 Q527 252 520 234 Q514 217 502 203 Q491 189 474 179 Q456 169 433 164 Q410 158 382 158 Q336 158 304 172 Q272 187 254 213 Q237 239 237 272 Q237 292 242 308 L27 308 Q25 291 25 273 Q25 187 64 130 Q103 73 167 44 Q231 16 303 16 Q366 16 413 30 Q460 45 493 68 Q511 81 525 95 L525 18 Q525 -15 508 -36 Q491 -57 462 -67 Q432 -77 394 -77 Q344 -77 310 -66 Q275 -55 266 -33 L60 -33 Q69 -91 114 -129 Q160 -167 232 -186 Q304 -204 392 -204 M732 338 L732 514 L525 514 L525 449 Q511 463 493 477 Q460 500 413 514 Q366 528 303 528 Q260 528 219 518 Q178 508 143 488 Q108 468 81 438 Q54 408 40 366 Q35 353 32 338 L259 338 Q260 340 261 342 Q274 356 292 366 Q309 376 332 381 Q355 386 382 386 Q430 386 462 372 Q489 360 506 338",h:"M287 338 Q298 350 312 358 Q341 375 381 375 Q443 375 469 339 Q469 339 470 338 L699 338 Q693 381 677 415 Q650 469 600 498 Q549 528 475 528 Q413 528 366 512 Q320 497 287 469 Q267 453 251 434 L251 714 L44 714 L44 338 M44 0 L251 0 L251 238 Q251 278 266 308 L44 308 M702 308 L485 308 Q496 280 496 240 L496 0 L703 0 L703 283 Q703 296 702 308",i:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M45 567 L251 567 L251 714 L45 714",j:"M-25 -190 L96 -190 Q149 -190 188 -168 Q228 -147 250 -109 Q272 -71 272 -21 L272 308 L64 308 L64 -3 Q64 -26 50 -41 Q37 -56 12 -56 L-25 -56 M272 338 L272 514 L64 514 L64 338 M65 567 L272 567 L272 714 L65 714",k:"M44 0 L251 0 L251 105 L308 158 Q333 181 356 178 Q379 176 396 152 L506 0 L746 0 L588 216 Q559 254 535 274 Q511 294 476 307 L477 308 L44 308 M251 338 L251 714 L44 714 L44 338 M510 338 L705 514 L466 514 L280 338",l:"M251 338 L251 714 L44 714 L44 338 M44 0 L251 0 L251 308 L44 308",m:"M276 338 Q286 352 301 361 Q323 375 352 375 Q389 375 412 349 Q416 344 419 338 L666 338 Q677 352 692 361 Q714 375 743 375 Q769 375 787 363 Q801 355 810 338 L1030 338 Q1024 382 1009 417 Q985 469 938 498 Q892 528 824 528 Q780 528 734 514 Q688 499 653 469 Q634 452 622 430 Q613 451 599 467 Q572 499 532 514 Q492 528 445 528 Q405 528 362 514 Q319 500 284 470 Q266 453 252 431 L252 514 L45 514 L45 338 M650 308 L430 308 Q435 288 435 261 L435 0 L642 0 L642 254 Q642 285 650 308 M45 0 L252 0 L252 254 Q252 285 260 308 L45 308 M1032 308 L821 308 Q825 288 825 261 L825 0 L1032 0 L1032 291 Q1032 300 1032 308",n:"M288 338 Q300 350 315 358 Q346 375 390 375 Q431 375 458 359 Q472 351 482 338 L716 338 Q712 363 704 386 Q689 431 660 463 Q630 495 586 512 Q542 528 483 528 Q422 528 373 512 Q324 497 289 470 Q268 453 252 434 L252 514 L45 514 L45 338 M719 308 L500 308 Q511 280 511 240 L511 0 L720 0 L720 283 Q720 296 719 308 M45 0 L252 0 L252 238 Q252 278 267 308 L45 308",o:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338",p:"M45 -190 L252 -190 L252 64 Q266 50 284 37 Q317 14 365 0 Q413 -14 478 -14 Q520 -14 560 -4 Q600 7 634 28 Q669 49 696 81 Q722 113 737 157 Q752 201 752 256 Q752 284 748 308 L530 308 Q540 284 540 257 Q540 237 534 218 Q529 199 517 183 Q505 167 488 155 Q470 143 446 136 Q423 129 395 129 Q347 129 314 147 Q282 165 266 194 Q249 224 249 257 Q249 278 255 296 Q257 302 259 308 L45 308 M742 338 Q733 378 712 409 Q673 469 611 498 Q549 528 478 528 Q413 528 365 514 Q317 500 284 477 Q266 464 252 450 L252 514 L45 514 L45 338 L279 338 Q289 350 302 359 Q320 371 343 378 Q366 385 395 385 Q442 385 475 367 Q496 355 511 338",q:"M525 -190 L732 -190 L732 308 L517 308 Q527 284 527 257 Q527 237 521 218 Q515 199 504 183 Q492 167 474 155 Q457 143 434 136 Q411 129 382 129 Q335 129 302 147 Q269 165 253 194 Q237 224 237 257 Q237 278 243 296 Q244 302 247 308 L29 308 Q25 284 25 256 Q25 164 64 104 Q104 44 166 15 Q229 -14 299 -14 Q364 -14 412 0 Q460 14 493 37 Q511 50 525 64 M732 338 L732 514 L525 514 L525 450 Q511 464 493 477 Q460 500 412 514 Q364 528 299 528 Q257 528 217 518 Q177 507 142 486 Q108 464 81 432 Q54 399 40 355 Q37 347 35 338 L266 338 Q276 350 289 359 Q307 371 330 378 Q354 385 382 385 Q430 385 462 367 Q484 355 498 338",r:"M409 338 Q415 339 421 339 L495 339 L495 514 L452 514 Q389 514 346 495 Q304 476 278 434 Q264 410 252 376 L252 514 L45 514 L45 338 M45 0 L252 0 L252 159 Q252 213 273 254 Q291 287 320 308 L45 308",s:"M350 -14 Q425 -14 484 -3 Q542 8 583 30 Q624 53 645 86 Q666 118 666 162 Q666 213 640 245 Q615 277 572 294 Q551 303 527 308 L48 308 Q61 274 94 250 Q147 212 261 198 L422 179 Q438 176 446 171 Q454 166 454 154 Q454 142 442 133 Q431 124 408 119 Q384 114 350 114 Q314 114 288 118 Q263 122 250 130 Q237 139 233 151 L26 151 Q30 116 50 86 Q69 56 108 34 Q146 11 206 -2 Q266 -14 350 -14 M309 338 L284 342 Q267 344 258 350 Q248 355 248 366 Q248 376 257 384 Q266 391 285 396 Q304 400 333 400 Q365 400 386 396 Q407 393 418 386 Q429 380 432 369 L637 369 Q631 418 600 454 Q569 489 506 508 Q442 528 337 528 Q264 528 208 516 Q153 503 116 480 Q78 458 59 426 Q40 395 40 356 Q40 347 41 338",t:"M338 338 L338 383 L515 383 L515 514 L338 514 L338 653 L130 653 L130 514 L12 514 L12 383 L130 383 L130 338 M313 0 L515 0 L515 134 L412 134 Q373 134 356 154 Q338 174 338 209 L338 308 L130 308 L130 174 Q130 92 180 46 Q229 0 313 0",u:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338",v:"M279 0 L512 0 L675 308 L477 308 L407 165 L338 308 L117 308 M324 338 L239 514 L8 514 L101 338 M691 338 L784 514 L577 514 L492 338",w:"M205 0 L408 0 L513 308 L360 308 L324 204 L293 308 L90 308 M724 308 L550 308 L656 0 L849 0 L959 308 L791 308 L759 205 M523 338 L531 364 L540 338 L714 338 L653 514 L430 514 L370 338 M284 338 L231 514 L14 514 L79 338 M800 338 L970 338 L1033 514 L853 514",x:"M5 0 L235 0 L367 148 L496 0 L761 0 L505 268 L543 308 L207 308 L252 260 M572 338 L740 514 L510 514 L391 381 L279 514 L13 514 L179 338",y:"M96 -190 L228 -190 Q319 -190 376 -153 Q434 -116 478 -37 L670 308 L471 308 L415 198 L355 308 L129 308 L303 12 L286 -16 Q271 -39 254 -48 Q236 -58 210 -58 L96 -58 M339 338 L243 514 L8 514 L111 338 M687 338 L785 514 L575 514 L486 338",z:"M23 0 L651 0 L651 129 L305 129 L556 308 L252 308 L23 144 M598 338 L642 370 L642 514 L34 514 L34 385 L358 385 L293 338","{":"M525 -169 L525 -11 Q487 -7 459 6 Q431 18 413 38 Q395 58 386 86 Q378 114 378 149 L378 167 Q378 213 363 246 Q348 278 322 297 Q314 303 304 308 L66 308 L66 237 Q125 233 150 205 Q176 177 176 122 L176 67 Q176 9 202 -36 Q227 -82 274 -113 Q321 -144 385 -158 Q449 -173 525 -169 M307 338 Q315 343 322 349 Q348 368 363 400 Q378 433 378 478 L378 497 Q378 532 387 560 Q396 587 414 608 Q432 628 460 640 Q488 653 525 657 L525 816 Q449 820 385 805 Q321 790 274 758 Q227 727 202 682 Q176 636 176 577 L176 523 Q176 469 150 441 Q125 413 66 409 L66 338","|":"M92 -190 L92 816 L283 816 L283 -190","}":"M35 -169 Q112 -173 176 -158 Q240 -144 288 -113 Q335 -82 360 -36 Q385 9 385 67 L385 122 Q385 177 411 205 Q437 233 496 237 L496 308 L258 308 Q248 303 239 297 Q213 278 198 246 Q184 213 184 167 L184 149 Q184 114 175 86 Q166 58 148 38 Q129 18 101 6 Q73 -7 35 -11 M496 338 L496 409 Q437 413 411 441 Q385 469 385 523 L385 577 Q385 636 360 682 Q335 727 288 758 Q240 790 176 805 Q112 820 35 816 L35 657 Q72 653 100 640 Q128 628 146 608 Q165 587 174 560 Q184 532 184 497 L184 478 Q184 433 198 400 Q213 368 239 349 Q246 343 255 338","~":"M504 208 Q469 208 434 216 Q398 225 365 236 Q332 247 304 256 Q277 265 257 265 Q241 265 230 260 Q220 254 214 242 Q207 230 206 214 L56 214 Q56 291 80 334 Q104 378 140 396 Q177 415 216 415 Q250 415 286 406 Q321 397 354 386 Q387 375 415 366 Q443 357 462 357 Q478 357 489 362 Q500 368 506 380 Q511 391 512 407 L665 407 Q665 332 641 288 Q617 245 580 226 Q543 208 504 208","\xA0":"","\xA1":"M65 0 L286 0 L286 212 L267 308 L84 308 L65 212 M70 504 L280 504 L280 714 L70 714 M261 338 L239 447 L111 447 L90 338","\xA2":"M327 -102 L422 -102 L422 -13 Q499 -9 556 11 Q629 36 670 80 Q712 125 720 186 L506 186 Q489 163 458 146 Q442 138 422 134 L422 308 L327 308 L327 136 Q312 140 299 146 Q268 163 252 192 Q237 221 237 257 Q237 279 242 298 Q244 303 246 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q108 55 188 20 Q247 -6 327 -12 M499 338 L718 338 Q706 397 669 438 Q628 482 556 505 Q499 523 422 527 L422 615 L327 615 L327 526 Q290 523 256 515 Q200 502 157 478 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L262 338 Q272 351 287 361 Q304 372 327 378 Q327 378 327 378 L327 338 L422 338 L422 381 Q429 380 436 378 Q461 372 479 359 Q491 350 499 338","\xA3":"M611 338 L611 398 L327 398 Q321 423 317 447 Q312 471 312 489 Q312 510 322 527 Q331 544 349 556 Q367 568 393 574 Q419 580 453 580 Q497 580 527 574 Q557 568 574 556 Q590 543 596 521 L818 521 Q815 569 792 608 Q769 646 725 673 Q681 700 614 714 Q546 729 453 729 Q364 729 296 713 Q228 697 182 668 Q137 638 114 598 Q91 557 91 507 Q91 477 98 452 Q105 428 115 405 Q116 401 118 398 L51 398 L51 338 M71 0 L808 0 L808 163 L284 163 Q309 188 325 221 Q333 240 338 262 L611 262 L611 308 L51 308 L51 262 L136 262 Q135 256 134 251 Q129 227 114 203 Q100 179 71 154","\xA4":"M139 46 L219 127 Q248 114 282 106 Q317 97 358 97 Q397 97 432 106 Q467 114 496 127 L576 46 L659 128 L583 204 Q598 227 605 252 Q612 276 612 303 Q612 306 612 308 L463 308 Q463 305 463 302 Q463 267 433 242 Q403 218 358 218 Q312 218 282 242 Q252 267 252 302 Q252 305 252 308 L103 308 Q103 306 103 303 Q103 276 110 252 Q118 227 133 204 L56 129 M608 338 Q607 346 605 353 Q598 377 583 400 L659 476 L576 558 L496 477 Q467 491 432 498 Q397 506 358 506 Q317 506 283 498 Q249 491 220 477 L139 558 L56 476 L132 400 Q118 377 110 353 Q108 346 107 338 L262 338 Q269 351 282 361 Q312 386 358 386 Q404 386 434 361 Q446 351 453 338","\xA5":"M819 338 L819 371 L651 371 L904 714 L676 714 L475 428 L273 714 L24 714 L278 371 L102 371 L102 338 M102 267 L355 267 L357 264 L357 213 L102 213 L102 109 L357 109 L357 0 L572 0 L572 109 L819 109 L819 213 L572 213 L572 264 L574 267 L819 267 L819 308 L102 308","\xA6":"M87 -190 L278 -190 L278 211 L87 211 M87 415 L278 415 L278 816 L87 816","\xA7":"M779 338 Q779 343 779 347 Q779 380 760 404 Q742 429 704 446 Q667 464 608 475 L318 531 Q292 537 282 546 Q272 555 271 566 Q271 579 282 590 Q294 600 322 606 Q349 612 397 612 Q445 612 476 606 Q508 600 526 589 Q543 578 549 563 L749 563 Q737 610 702 646 Q668 682 598 702 Q529 723 410 723 Q285 723 212 701 Q139 679 108 643 Q77 607 77 563 Q77 527 96 495 Q116 463 164 443 Q130 433 107 416 Q84 398 72 375 Q64 358 61 338 L261 338 Q257 347 257 357 Q257 373 267 384 Q277 395 294 399 Q310 403 329 400 L529 363 Q548 360 559 354 Q570 347 576 338 M442 -51 Q556 -51 627 -30 Q698 -9 732 28 Q765 65 765 110 Q765 135 757 156 Q749 178 730 197 Q710 216 677 231 Q709 239 732 255 Q754 271 766 295 Q770 301 772 308 L581 308 Q580 297 572 288 Q563 277 547 272 Q531 268 511 271 L310 308 Q310 308 310 308 L62 308 Q65 286 78 268 Q96 243 134 225 Q173 207 233 195 L530 138 Q554 134 562 126 Q570 118 570 109 Q570 95 556 84 Q541 73 512 68 Q483 62 441 62 Q389 62 358 70 Q326 79 310 92 Q294 105 289 117 L88 117 Q94 81 115 50 Q136 20 176 -2 Q217 -25 282 -38 Q347 -51 442 -51","\xA8":"M102 571 L102 714 L282 714 L282 571 M349 571 L349 714 L527 714 L527 571","\xA9":"M1044 338 Q1044 340 1044 342 Q1044 419 1012 488 Q979 556 916 610 Q853 663 760 694 Q668 724 547 724 Q426 724 334 694 Q241 663 178 610 Q115 556 83 488 Q51 419 51 342 Q51 340 51 338 L168 338 Q168 341 168 343 Q168 401 192 452 Q217 503 265 542 Q313 580 384 602 Q455 623 547 623 Q641 623 712 602 Q782 580 830 542 Q877 503 901 452 Q925 401 925 343 Q925 341 925 338 M547 -41 Q668 -41 760 -10 Q853 21 916 74 Q979 127 1012 196 Q1037 250 1042 308 L923 308 Q918 269 901 233 Q877 182 830 143 Q782 104 712 82 Q641 60 547 60 Q455 60 384 82 Q313 104 265 143 Q217 182 193 233 Q176 269 170 308 L52 308 Q58 250 83 196 Q115 127 178 74 Q241 21 334 -10 Q426 -41 547 -41 M279 338 L420 338 Q420 342 420 345 Q420 366 426 384 Q432 402 444 416 Q456 429 472 438 Q488 447 508 452 Q527 456 549 456 Q587 456 610 447 Q634 438 646 425 Q658 412 662 400 L808 400 Q803 443 774 480 Q744 516 688 539 Q633 562 548 562 Q497 562 455 551 Q413 540 380 520 Q348 501 325 474 Q302 447 290 414 Q278 382 278 345 Q278 342 279 338 M548 123 Q633 123 690 146 Q747 170 778 208 Q808 245 813 290 L666 290 Q662 277 648 262 Q635 248 611 238 Q587 229 549 229 Q512 229 483 242 Q454 256 437 282 Q429 294 425 308 L282 308 Q288 268 311 233 Q344 183 404 153 Q464 123 548 123",\u00AA:"M225 377 Q286 377 328 396 Q371 416 398 451 L398 387 L551 387 L551 612 Q551 659 528 692 Q505 725 452 742 Q400 758 311 758 Q247 758 200 745 Q152 732 122 706 Q92 680 82 639 L236 639 Q239 651 256 658 Q274 665 312 665 Q348 665 370 657 Q393 649 393 633 L393 632 Q393 621 384 617 Q374 613 362 611 L228 599 Q179 595 140 584 Q102 572 79 550 Q56 527 56 488 Q56 457 73 432 Q90 406 128 392 Q165 377 225 377 M56 278 L551 278 L551 308 L56 308 M268 473 Q245 473 230 481 Q215 489 215 506 Q215 517 222 524 Q230 532 250 534 L337 546 Q349 547 364 549 Q379 551 393 555 L393 551 Q393 536 384 522 Q375 508 358 497 Q342 486 319 480 Q296 473 268 473 M551 338 L551 349 L56 349 L56 338","\xAB":"M232 48 L443 48 L255 263 L295 308 L83 308 L43 263 M553 48 L764 48 L577 263 L616 308 L404 308 L364 263 M322 338 L443 477 L232 477 L109 338 M431 338 L643 338 L764 477 L553 477","\xAC":"M510 54 L665 54 L665 308 L56 308 L56 234 L510 234 M665 338 L665 389 L56 389 L56 338","\xAE":"M480 338 Q534 367 564 412 Q596 461 596 517 Q596 574 564 622 Q532 670 470 700 Q409 729 320 729 Q230 729 168 700 Q107 670 76 622 Q45 574 45 517 Q45 461 76 412 Q105 367 160 338 M320 360 Q251 360 204 382 Q158 403 134 439 Q111 475 111 518 Q111 561 134 596 Q158 631 204 652 Q251 673 320 673 Q389 673 436 652 Q482 631 506 596 Q530 561 530 518 Q530 475 506 439 Q482 403 436 382 Q389 360 320 360 M191 400 L270 400 L270 479 L322 479 Q339 479 348 473 Q356 467 362 452 L377 400 L461 400 L440 463 Q432 485 422 495 Q411 505 394 506 Q420 514 434 532 Q448 549 448 571 Q448 601 424 618 Q401 635 360 635 L191 635 M270 535 L270 579 L340 579 Q349 579 357 574 Q365 570 365 557 Q365 545 357 540 Q349 535 340 535 M320 304 Q353 304 382 308 L258 308 Q287 304 320 304","\xAF":"M101 590 L101 713 L563 713 L563 590","\xB0":"M252 336 Q196 336 150 362 Q103 388 76 432 Q50 476 50 531 Q50 587 76 631 Q103 675 150 701 Q196 727 252 727 Q308 727 354 701 Q399 675 426 631 Q453 587 453 531 Q453 476 426 432 Q399 388 354 362 Q308 336 252 336 M252 461 Q281 461 300 482 Q319 502 319 531 Q319 560 300 581 Q281 602 252 602 Q222 602 203 581 Q184 560 184 531 Q184 502 203 482 Q222 461 252 461","\xB1":"M437 338 L437 346 L665 346 L665 500 L437 500 L437 635 L283 635 L283 500 L56 500 L56 346 L283 346 L283 338 M56 11 L665 11 L665 165 L56 165 M283 211 L437 211 L437 308 L283 308","\xB2":"M36 372 L36 414 Q36 453 52 481 Q68 509 102 532 Q135 554 185 574 Q215 587 248 598 Q280 609 302 622 Q325 636 325 654 Q325 667 308 678 Q291 690 252 690 Q209 690 190 678 Q172 665 169 654 L36 654 Q43 708 95 747 Q147 786 259 786 Q359 786 411 752 Q463 718 463 654 Q463 631 454 612 Q446 594 430 579 Q414 564 390 551 Q366 538 334 526 Q320 520 306 514 Q291 509 276 502 Q260 496 244 488 Q227 481 212 474 L461 474 L461 372","\xB3":"M259 365 Q173 365 124 386 Q75 406 56 437 Q36 468 36 500 L170 500 Q173 490 182 482 Q190 475 208 471 Q227 467 259 467 Q291 467 309 473 Q327 479 334 489 Q341 499 341 509 Q341 521 331 530 Q321 538 298 538 L215 538 L215 622 L294 622 Q308 622 318 626 Q328 629 332 636 Q337 642 337 651 Q337 665 322 678 Q306 691 258 691 Q232 691 214 686 Q197 681 187 674 Q177 667 172 657 L41 657 Q42 683 64 712 Q85 742 132 764 Q180 786 259 786 Q343 786 389 768 Q435 751 454 725 Q472 699 472 672 Q472 641 453 618 Q434 594 388 583 Q440 573 458 548 Q477 523 477 494 Q477 466 464 442 Q451 419 424 402 Q398 384 357 374 Q316 365 259 365","\xB4":"M102 597 L195 734 L388 734 L267 597",\u00B5:"M45 -190 L252 -190 L252 -5 Q265 -8 280 -11 Q294 -14 314 -14 Q377 -14 430 17 Q483 48 512 95 L512 0 L709 0 L709 308 L502 308 L502 272 Q502 232 486 202 Q471 172 441 156 Q411 139 368 139 Q329 139 304 155 Q278 171 265 202 Q252 232 252 274 L252 308 L45 308 M252 338 L252 514 L45 514 L45 338 M709 338 L709 514 L502 514 L502 338","\xB6":"M473 338 L473 714 L299 714 Q246 714 198 694 Q151 673 115 636 Q79 600 58 552 Q38 503 38 447 Q38 391 58 343 Q59 340 60 338 M353 -190 L473 -190 L473 308 L76 308 Q92 281 114 257 Q150 221 198 200 Q246 180 299 180 L353 180 M539 -190 L659 -190 L659 308 L539 308 M539 338 L659 338 L659 714 L539 714","\xB7":"M95 229 L95 440 L306 440 L306 229","\xB8":"M225 -234 Q184 -234 158 -222 Q131 -210 118 -189 Q105 -168 102 -145 L189 -145 Q194 -157 205 -162 Q216 -166 228 -166 Q247 -166 257 -157 Q267 -148 267 -133 Q267 -120 258 -111 Q249 -102 232 -102 Q222 -102 214 -106 Q207 -110 202 -115 L133 -74 L192 10 L277 10 L239 -44 Q259 -43 286 -50 Q312 -58 332 -78 Q353 -98 353 -135 Q353 -184 317 -209 Q281 -234 225 -234","\xB9":"M137 372 L137 594 L20 594 L20 698 L137 698 L137 779 L275 779 L275 372",\u00BA:"M308 376 Q368 376 414 390 Q459 404 491 430 Q523 455 540 490 Q556 525 556 567 Q556 624 527 667 Q498 710 442 734 Q387 758 308 758 Q249 758 203 744 Q157 730 125 704 Q93 679 77 644 Q61 609 61 567 Q61 511 90 468 Q118 425 174 400 Q229 376 308 376 M308 474 Q279 474 256 486 Q234 497 222 518 Q211 539 211 567 Q211 588 218 605 Q224 622 237 635 Q250 648 268 654 Q286 661 308 661 Q338 661 360 649 Q381 637 394 616 Q406 595 406 567 Q406 546 398 529 Q391 512 378 500 Q366 487 348 480 Q330 474 308 474 M61 278 L556 278 L556 308 L61 308 M556 338 L556 349 L61 349 L61 338","\xBB":"M43 48 L254 48 L443 263 L403 308 L191 308 L230 263 M364 48 L576 48 L764 263 L724 308 L512 308 L552 263 M377 338 L254 477 L43 477 L164 338 M486 338 L697 338 L576 477 L364 477","\xBC":"M794 0 L923 0 L923 71 L992 71 L992 171 L923 171 L923 308 L678 308 L530 182 L530 71 L794 71 M137 338 L275 338 L275 714 L137 714 L137 633 L20 633 L20 529 L137 529 M524 338 L778 714 L640 714 L386 338 M157 0 L294 0 L503 308 L365 308 M714 338 L923 338 L923 407 L794 407 M655 171 L794 288 L794 171 M137 307 L275 307 L275 308 L137 308","\xBD":"M584 0 L1009 0 L1009 102 L760 102 Q775 109 792 116 Q808 124 824 130 Q839 136 854 142 Q869 148 882 153 Q914 165 938 178 Q963 191 979 206 Q995 221 1003 240 Q1011 259 1011 282 Q1011 296 1008 308 L853 308 Q855 307 856 306 Q873 295 873 282 Q873 263 850 250 Q828 237 796 226 Q763 214 733 202 Q683 182 650 160 Q616 137 600 108 Q584 80 584 41 M137 338 L275 338 L275 714 L137 714 L137 633 L20 633 L20 529 L137 529 M524 338 L778 714 L640 714 L386 338 M157 0 L294 0 L503 308 L365 308 M606 338 L998 338 Q985 363 959 380 Q907 414 807 414 Q695 414 643 375 Q620 358 606 338 M744 308 L590 308 Q586 295 584 281 L718 281 Q721 293 739 305 Q741 307 744 308 M137 307 L275 307 L275 308 L137 308","\xBE":"M90 338 L427 338 Q452 355 464 378 Q477 401 477 429 Q477 458 458 483 Q440 508 388 518 Q434 529 453 552 Q472 576 472 607 Q472 634 454 660 Q435 686 389 704 Q343 721 259 721 Q180 721 132 699 Q85 677 64 648 Q42 618 41 592 L172 592 Q177 602 187 609 Q197 616 214 621 Q232 626 258 626 Q306 626 322 613 Q337 600 337 586 Q337 577 332 570 Q328 564 318 560 Q308 557 294 557 L215 557 L215 473 L298 473 Q321 473 331 464 Q341 456 341 444 Q341 434 334 424 Q327 414 309 408 Q291 402 259 402 Q227 402 208 406 Q190 410 182 418 Q173 425 170 435 L36 435 Q36 403 56 372 Q68 353 90 338 M935 0 L1064 0 L1064 71 L1133 71 L1133 171 L1064 171 L1064 308 L820 308 L671 182 L671 71 L935 71 M665 338 L920 714 L781 714 L527 338 M298 0 L436 0 L645 308 L506 308 M855 338 L1064 338 L1064 407 L935 407 M796 171 L935 288 L935 171 M259 300 Q311 300 350 308 L166 308 Q205 300 259 300","\xBF":"M386 -15 Q503 -15 582 9 Q662 33 706 81 Q751 129 761 203 L548 203 Q544 181 526 166 Q508 150 476 142 Q444 134 397 134 Q354 134 324 139 Q294 144 279 158 Q264 171 264 191 Q264 207 274 218 Q283 229 300 239 Q317 249 342 260 Q367 270 397 283 Q425 296 446 308 L94 308 Q90 304 85 300 Q63 278 52 250 Q40 221 40 182 Q40 123 78 78 Q115 34 192 10 Q269 -15 386 -15 M319 525 L529 525 L529 714 L319 714 M486 338 Q512 365 520 393 Q528 421 528 447 L528 474 L320 474 L320 464 Q320 442 306 426 Q291 409 266 396 Q242 384 212 372 Q172 356 140 339 Q139 339 138 338",\u00C0:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M401 797 L568 797 L473 934 L282 934",\u00C1:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M393 797 L558 797 L679 934 L487 934",\u00C2:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934",\u00C3:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M252 796 L369 796 Q370 811 380 822 Q390 834 407 834 Q428 834 458 822 Q488 809 522 796 Q555 784 586 784 Q621 784 648 802 Q676 820 693 854 Q710 887 710 934 L593 934 Q593 921 584 910 Q575 898 555 898 Q534 898 504 910 Q475 923 442 935 Q409 947 377 947 Q342 947 314 929 Q285 911 269 878 Q253 844 252 796",\u00C4:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M268 792 L447 792 L447 935 L268 935 M514 792 L693 792 L693 935 L514 935",\u00C5:"M783 338 L594 713 Q602 722 608 733 Q625 762 625 799 Q625 837 606 866 Q587 896 554 912 Q522 929 480 929 Q439 929 406 912 Q373 896 354 866 Q335 837 335 799 Q335 762 352 733 Q358 722 367 713 L178 338 L383 338 L472 529 L561 338 M8 0 L225 0 L291 140 L653 140 L719 0 L954 0 L798 308 L575 308 L581 296 L364 296 L369 308 L163 308 M480 742 Q454 742 436 757 Q418 772 418 799 Q418 824 436 840 Q454 855 480 855 Q506 855 524 840 Q541 824 541 799 Q541 772 524 757 Q506 742 480 742",\u00C6:"M1342 338 L1342 435 L877 435 L877 551 L1381 551 L1381 714 L549 714 L259 338 L499 338 L661 553 L661 338 M-2 0 L243 0 L345 134 L661 134 L661 0 L1382 0 L1381 163 L877 163 L877 280 L1342 280 L1342 308 L661 308 L661 298 L468 298 L476 308 L236 308",\u00C7:"M485 -234 Q541 -234 577 -209 Q613 -184 613 -135 Q613 -98 593 -78 Q573 -58 546 -50 Q519 -43 500 -44 L521 -13 Q634 -10 718 18 Q815 50 872 111 Q928 172 939 259 L709 259 Q698 224 668 200 Q639 175 594 162 Q548 149 488 149 Q413 149 359 174 Q305 200 275 246 Q258 274 251 308 L24 308 Q33 225 78 160 Q135 76 239 31 Q325 -6 436 -12 L393 -74 L462 -115 Q467 -110 474 -106 Q482 -102 492 -102 Q509 -102 518 -111 Q527 -120 527 -133 Q527 -148 517 -157 Q507 -166 488 -166 Q476 -166 465 -162 Q454 -157 449 -145 L362 -145 Q365 -168 378 -189 Q391 -210 418 -222 Q444 -234 485 -234 M246 338 Q246 348 246 357 Q246 390 254 418 Q261 445 276 468 Q290 492 311 510 Q332 527 359 540 Q386 552 418 558 Q451 565 488 565 Q547 565 593 552 Q639 539 668 514 Q698 490 709 455 L939 455 Q928 542 871 602 Q814 663 717 696 Q620 728 488 728 Q416 728 354 716 Q291 705 240 682 Q188 660 147 628 Q106 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338",\u00C8:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M339 797 L506 797 L410 934 L220 934",\u00C9:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M331 797 L496 797 L617 934 L425 934",\u00CA:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934",\u00CB:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M205 792 L384 792 L384 935 L205 935 M452 792 L631 792 L631 935 L452 935",\u00CC:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M87 797 L254 797 L158 934 L-32 934",\u00CD:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M79 797 L244 797 L365 934 L172 934",\u00CE:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M-85 797 L98 797 L166 863 L233 797 L418 797 L267 934 L65 934",\u00CF:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M-47 792 L132 792 L132 935 L-47 935 M200 792 L379 792 L379 935 L200 935",\u00D0:"M1003 338 Q1004 348 1004 357 Q1004 444 974 510 Q943 577 890 622 Q837 668 766 691 Q695 714 614 714 L124 714 L124 411 L11 411 L11 338 L546 338 L546 411 L340 411 L340 551 L585 551 Q619 551 654 540 Q688 530 716 508 Q745 485 763 448 Q781 411 781 357 Q781 347 780 338 M124 0 L614 0 Q679 0 738 15 Q796 30 844 59 Q893 88 929 131 Q965 174 984 231 Q997 267 1001 308 L776 308 Q774 294 769 282 Q758 249 738 226 Q718 204 693 190 Q668 176 640 170 Q612 163 585 163 L340 163 L340 301 L546 301 L546 308 L11 308 L11 301 L124 301",\u00D1:"M253 338 L253 456 L352 338 L616 338 L300 714 L58 714 L58 338 M641 308 L377 308 L637 0 L878 0 L878 308 L684 308 L684 258 M684 338 L878 338 L878 714 L684 714 M58 0 L253 0 L253 308 L58 308 M241 796 L357 796 Q358 811 368 822 Q379 834 395 834 Q416 834 446 822 Q476 809 510 796 Q544 784 575 784 Q610 784 637 802 Q664 820 681 854 Q698 887 698 934 L582 934 Q582 921 572 910 Q563 898 543 898 Q522 898 492 910 Q463 923 430 935 Q397 947 365 947 Q330 947 302 929 Q274 911 258 878 Q242 844 241 796",\u00D2:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M409 797 L576 797 L481 934 L290 934",\u00D3:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M402 797 L567 797 L688 934 L495 934",\u00D4:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934",\u00D5:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M261 796 L377 796 Q378 811 388 822 Q398 834 415 834 Q436 834 466 822 Q496 809 530 796 Q563 784 595 784 Q630 784 657 802 Q684 820 701 854 Q718 887 718 934 L602 934 Q601 921 592 910 Q583 898 563 898 Q542 898 512 910 Q483 923 450 935 Q417 947 385 947 Q350 947 322 929 Q293 911 278 878 Q262 844 261 796",\u00D6:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M276 792 L455 792 L455 935 L276 935 M522 792 L701 792 L701 935 L522 935","\xD7":"M192 -7 L363 165 L534 -7 L645 104 L473 275 L507 308 L219 308 L253 275 L81 104 M537 338 L645 446 L534 557 L363 385 L192 557 L81 446 L189 338",\u00D8:"M955 338 Q955 348 955 357 Q955 471 898 554 Q885 572 871 588 L956 662 L849 779 L737 682 Q736 682 736 683 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q544 565 589 551 L347 338 L588 338 L712 448 Q730 408 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q433 149 388 163 L553 308 L313 308 L264 266 Q255 286 250 308 L24 308 Q34 225 78 160 Q91 142 105 126 L21 52 L128 -65 L239 32 Q240 31 241 31 Q346 -14 488 -14",\u00D9:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M381 797 L548 797 L453 934 L262 934",\u00DA:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M373 797 L538 797 L659 934 L467 934",\u00DB:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M209 797 L393 797 L460 863 L528 797 L712 797 L562 934 L360 934",\u00DC:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M247 792 L427 792 L427 935 L247 935 M494 792 L673 792 L673 935 L494 935",\u00DD:"M613 338 L890 714 L662 714 L461 428 L259 714 L10 714 L289 338 M343 0 L559 0 L559 264 L591 308 L311 308 L343 264 M364 797 L529 797 L650 934 L457 934",\u00DE:"M274 442 L532 442 Q567 442 590 420 Q612 397 612 358 Q612 348 610 338 L835 338 Q836 348 836 358 Q836 416 816 462 Q797 507 760 539 Q724 571 672 588 Q619 604 551 604 L274 604 L274 714 L58 714 L58 338 L274 338 M58 0 L274 0 L274 112 L551 112 Q619 112 672 128 Q724 145 760 177 Q797 209 817 255 Q827 280 832 308 L599 308 Q589 293 573 284 Q555 275 532 275 L274 275 L274 308 L58 308",\u00DF:"M243 338 L243 461 Q243 503 260 530 Q277 557 309 571 Q341 585 385 585 Q441 585 474 563 Q506 541 506 502 Q506 480 496 466 Q486 451 466 444 Q446 437 419 437 L347 437 L347 338 L688 338 Q673 351 654 361 Q626 376 589 383 Q612 391 630 401 Q667 422 685 454 Q703 486 703 531 Q703 566 686 600 Q669 635 632 664 Q595 693 534 710 Q473 728 385 728 Q278 728 200 694 Q121 661 78 601 Q36 541 36 460 L36 338 M716 308 L451 308 Q475 306 492 298 Q513 286 524 266 Q535 246 535 222 Q535 196 524 176 Q512 157 488 146 Q465 134 430 134 L322 134 L322 0 L447 0 Q546 0 612 26 Q679 53 712 100 Q746 146 746 206 Q746 256 724 296 Q720 302 716 308 M36 0 L243 0 L243 308 L36 308",\u00E0:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M294 597 L461 597 L366 734 L175 734 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E1:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M287 597 L452 597 L573 734 L380 734 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E2:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E3:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M146 596 L262 596 Q263 611 274 622 Q284 634 300 634 Q321 634 351 622 Q381 609 415 596 Q449 584 480 584 Q515 584 542 602 Q570 620 586 654 Q603 687 603 734 L487 734 Q487 721 478 710 Q468 698 448 698 Q427 698 398 710 Q368 723 335 735 Q302 747 270 747 Q235 747 207 729 Q179 711 163 678 Q147 644 146 596 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E4:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M160 571 L340 571 L340 714 L160 714 M407 571 L585 571 L585 714 L407 714 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E5:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M374 554 Q415 554 448 570 Q480 587 499 617 Q518 647 518 686 Q518 725 499 754 Q480 783 448 800 Q415 816 374 816 Q332 816 300 800 Q267 783 248 754 Q229 725 229 686 Q229 647 248 617 Q267 587 300 570 Q332 554 374 554 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119 M374 629 Q347 629 330 644 Q312 660 312 686 Q312 711 330 726 Q347 742 374 742 Q400 742 418 726 Q435 711 435 686 Q435 660 418 644 Q400 629 374 629",\u00E6:"M238 -14 Q281 -14 327 -8 Q373 -2 418 14 Q464 31 504 63 Q528 82 549 107 Q569 82 593 60 Q630 26 688 6 Q745 -14 834 -14 Q943 -14 1013 10 Q1083 33 1120 71 Q1156 109 1167 154 L953 154 Q935 136 909 128 Q883 119 835 119 Q803 119 778 126 Q753 134 736 147 Q718 160 706 177 Q695 194 689 215 L1173 215 Q1173 266 1164 308 L292 308 L249 304 Q204 300 164 290 Q123 279 91 260 Q59 242 42 213 Q24 184 24 141 Q24 71 80 28 Q135 -14 238 -14 M1157 338 Q1154 347 1151 355 Q1129 413 1086 452 Q1042 491 978 510 Q915 528 833 528 Q771 528 722 518 Q673 507 636 485 Q614 472 595 455 Q580 471 561 484 Q529 505 482 516 Q435 528 369 528 Q280 528 212 510 Q144 493 102 456 Q59 419 48 361 L253 361 Q260 383 290 392 Q321 401 363 401 Q386 401 406 398 Q425 394 439 389 Q453 384 461 376 Q469 367 469 355 L469 354 Q469 345 464 338 L708 338 Q714 347 722 355 Q739 373 766 384 Q793 395 831 395 Q858 395 880 390 Q901 385 918 375 Q936 365 948 349 Q953 344 956 338 M313 119 Q276 119 256 131 Q236 143 236 164 Q236 181 248 191 Q259 201 286 204 L396 218 Q415 220 434 224 Q453 227 469 233 L469 223 Q469 203 458 184 Q448 166 428 151 Q409 136 380 128 Q350 119 313 119",\u00E7:"M379 -234 Q434 -234 470 -209 Q507 -184 507 -135 Q507 -98 486 -78 Q466 -58 439 -50 Q412 -43 393 -44 L415 -13 Q496 -10 556 11 Q629 36 670 80 Q712 125 720 186 L506 186 Q489 163 458 146 Q426 129 380 129 Q331 129 300 146 Q268 163 252 192 Q237 221 237 257 Q237 279 242 298 Q244 303 246 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q108 55 188 20 Q248 -6 330 -12 L287 -74 L355 -115 Q360 -110 368 -106 Q375 -102 386 -102 Q403 -102 412 -111 Q421 -120 421 -133 Q421 -148 411 -157 Q401 -166 382 -166 Q369 -166 358 -162 Q347 -157 342 -145 L256 -145 Q259 -168 272 -189 Q285 -210 311 -222 Q337 -234 379 -234 M499 338 L718 338 Q706 397 669 438 Q628 482 556 505 Q484 528 381 528 Q312 528 256 515 Q200 502 157 478 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L262 338 Q272 351 287 361 Q304 372 327 378 Q350 385 380 385 Q411 385 436 378 Q461 372 479 359 Q491 350 499 338",\u00E8:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M294 597 L461 597 L366 734 L175 734",\u00E9:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M286 597 L452 597 L572 734 L380 734",\u00EA:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734",\u00EB:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M160 571 L340 571 L340 714 L160 714 M407 571 L585 571 L585 714 L407 714",\u00EC:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M69 597 L236 597 L140 734 L-50 734",\u00ED:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M61 597 L226 597 L347 734 L155 734",\u00EE:"M44 0 L251 0 L251 308 L44 308 M-103 597 L80 597 L148 663 L216 597 L400 597 L249 734 L47 734 M251 338 L251 514 L44 514 L44 338",\u00EF:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M-66 571 L115 571 L115 714 L-66 714 M181 571 L360 571 L360 714 L181 714",\u00F0:"M730 338 Q726 375 717 410 Q702 468 672 521 Q641 574 595 622 L646 636 L624 714 L523 686 Q504 700 484 714 L240 714 Q303 673 352 638 L261 613 L281 535 L430 576 Q440 567 449 558 Q486 523 508 489 Q519 473 527 458 Q512 472 496 482 Q462 504 423 513 Q384 522 342 522 Q284 522 235 510 Q186 497 148 474 Q109 450 82 417 Q54 384 40 343 Q39 341 38 338 L268 338 Q276 347 287 355 Q304 366 327 373 Q350 380 379 380 Q427 380 459 362 Q477 352 489 338 M379 -15 Q448 -15 504 -2 Q560 11 602 36 Q645 62 674 99 Q703 136 718 184 Q732 232 732 290 Q732 299 732 308 L509 308 Q520 283 520 254 Q520 233 515 214 Q510 196 498 180 Q487 164 470 153 Q454 142 431 135 Q408 128 379 128 Q331 128 300 146 Q268 163 252 192 Q237 221 237 254 Q237 275 242 293 Q245 301 248 308 L31 308 Q25 282 25 254 Q25 177 66 116 Q107 55 186 20 Q266 -15 379 -15",\u00F1:"M288 338 Q300 350 315 358 Q346 375 390 375 Q431 375 458 359 Q472 351 482 338 L716 338 Q712 363 704 386 Q689 431 660 463 Q630 495 586 512 Q542 528 483 528 Q422 528 373 512 Q324 497 289 470 Q268 453 252 434 L252 514 L45 514 L45 338 M719 308 L500 308 Q511 280 511 240 L511 0 L720 0 L720 283 Q720 296 719 308 M45 0 L252 0 L252 238 Q252 278 267 308 L45 308 M162 596 L279 596 Q280 611 290 622 Q300 634 316 634 Q337 634 367 622 Q397 609 431 596 Q465 584 496 584 Q531 584 558 602 Q586 620 602 654 Q619 687 619 734 L503 734 Q503 721 494 710 Q485 698 464 698 Q443 698 414 710 Q384 723 351 735 Q318 747 286 747 Q251 747 223 729 Q195 711 179 678 Q163 644 162 596",\u00F2:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M301 597 L468 597 L372 734 L182 734",\u00F3:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M293 597 L458 597 L579 734 L387 734",\u00F4:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734",\u00F5:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M152 596 L269 596 Q270 611 280 622 Q290 634 306 634 Q328 634 358 622 Q387 609 421 596 Q455 584 486 584 Q521 584 548 602 Q576 620 593 654 Q610 687 610 734 L493 734 Q493 721 484 710 Q475 698 455 698 Q433 698 404 710 Q374 723 342 735 Q309 747 276 747 Q242 747 214 729 Q185 711 169 678 Q153 644 152 596",\u00F6:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M167 571 L347 571 L347 714 L167 714 M413 571 L592 571 L592 714 L413 714","\xF7":"M56 233 L665 233 L665 308 L56 308 M665 338 L665 389 L56 389 L56 338 M273 2 L448 2 L448 175 L273 175 M273 447 L448 447 L448 618 L273 618",\u00F8:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L350 308 L243 215 Q237 235 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 67 115 Q79 98 93 83 L21 20 L103 -64 L195 17 Q272 -14 380 -14 M722 338 Q712 370 694 398 Q682 416 667 431 L738 493 L656 578 L565 497 Q488 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q408 385 430 379 L384 338 M380 129 Q352 129 329 135 L517 299 Q523 279 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129",\u00F9:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338 M290 597 L457 597 L362 734 L171 734",\u00FA:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338 M283 597 L448 597 L569 734 L376 734",\u00FB:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M119 597 L302 597 L370 663 L437 597 L621 597 L471 734 L269 734 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338",\u00FC:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338 M156 571 L336 571 L336 714 L156 714 M403 571 L581 571 L581 714 L403 714",\u00FD:"M96 -190 L228 -190 Q319 -190 376 -153 Q434 -116 478 -37 L670 308 L471 308 L415 198 L355 308 L129 308 L303 12 L286 -16 Q271 -39 254 -48 Q236 -58 210 -58 L96 -58 M339 338 L243 514 L8 514 L111 338 M687 338 L785 514 L575 514 L486 338 M315 597 L480 597 L601 734 L409 734",\u00FE:"M44 -190 L251 -190 L251 65 Q265 51 284 37 Q317 14 365 0 Q413 -14 477 -14 Q519 -14 560 -4 Q600 7 635 28 Q670 49 696 81 Q722 113 737 157 Q752 201 752 256 Q752 284 748 308 L530 308 Q540 284 540 257 Q540 237 534 218 Q529 199 517 183 Q505 167 488 155 Q470 143 446 136 Q423 129 395 129 Q347 129 314 147 Q282 165 266 194 Q249 224 249 257 Q249 278 255 296 Q257 302 259 308 L44 308 M742 338 Q733 378 713 409 Q674 469 611 498 Q548 528 477 528 Q413 528 365 514 Q317 500 284 477 Q265 463 251 449 L251 714 L44 714 L44 338 L278 338 Q288 350 301 359 Q319 371 342 378 Q366 385 395 385 Q443 385 475 367 Q496 355 511 338",\u00FF:"M96 -190 L228 -190 Q319 -190 376 -153 Q434 -116 478 -37 L670 308 L471 308 L415 198 L355 308 L129 308 L303 12 L286 -16 Q271 -39 254 -48 Q236 -58 210 -58 L96 -58 M339 338 L243 514 L8 514 L111 338 M687 338 L785 514 L575 514 L486 338 M189 571 L369 571 L369 714 L189 714 M436 571 L614 571 L614 714 L436 714",\u0131:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338",\u0152:"M1413 338 L1413 435 L947 435 L947 551 L1450 551 L1450 714 L731 714 L731 664 Q709 679 685 690 Q644 709 592 718 Q541 728 471 728 Q405 728 346 716 Q286 705 236 683 Q187 661 147 629 Q107 597 79 556 Q51 514 36 464 Q21 415 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 515 700 469 Q731 423 731 358 Q731 348 730 338 M471 -14 Q575 -14 642 8 Q691 23 731 51 L731 0 L1450 0 L1450 163 L947 163 L947 280 L1413 280 L1413 308 L726 308 Q725 302 723 296 Q716 268 700 245 Q685 222 664 204 Q643 187 616 174 Q589 162 557 156 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 237 31 Q338 -14 471 -14",\u0153:"M380 -14 Q472 -14 540 12 Q589 30 624 62 Q663 30 712 11 Q780 -14 872 -14 Q982 -14 1052 10 Q1121 33 1158 72 Q1195 110 1206 155 L991 155 Q974 136 947 128 Q920 119 873 119 Q842 119 818 126 Q793 133 775 146 Q757 158 746 176 Q734 193 728 215 L1211 215 Q1212 266 1203 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q512 199 501 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 300 147 Q268 165 252 194 Q237 224 237 257 Q237 278 242 296 Q244 302 247 308 L30 308 Q25 284 25 257 Q25 176 66 115 Q108 54 188 20 Q267 -14 380 -14 M1196 338 Q1193 347 1190 355 Q1168 413 1125 452 Q1082 491 1018 510 Q954 528 872 528 Q782 528 716 503 Q667 485 630 451 Q610 471 585 484 Q545 507 493 518 Q441 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L265 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q429 385 461 367 Q482 355 496 338 L746 338 Q752 347 759 355 Q776 373 802 384 Q829 395 870 395 Q896 395 918 390 Q939 386 956 376 Q974 365 986 349 Q990 344 994 338",\u02BC:"M91 418 L161 745 L353 745 L228 418","\u02C6":"M103 597 L253 734 L455 734 L605 597 L421 597 L354 663 L286 597","\u02DA":"M248 554 Q207 554 174 570 Q141 587 122 617 Q103 647 103 686 Q103 725 122 754 Q141 783 174 800 Q207 816 248 816 Q290 816 322 800 Q354 783 373 754 Q392 725 392 686 Q392 647 373 617 Q354 587 322 570 Q289 554 248 554 M248 629 Q274 629 292 644 Q309 660 309 686 Q309 711 292 726 Q274 742 248 742 Q222 742 204 726 Q186 711 186 686 Q186 660 204 644 Q222 629 248 629","\u02DC":"M101 596 Q102 644 118 678 Q134 711 162 729 Q190 747 225 747 Q257 747 290 735 Q323 723 352 710 Q382 698 403 698 Q424 698 433 710 Q442 721 442 734 L558 734 Q558 687 542 654 Q525 620 498 602 Q470 584 435 584 Q404 584 370 596 Q336 609 306 622 Q276 634 255 634 Q239 634 229 622 Q219 611 217 596","\u0300":"M220 597 L101 734 L292 734 L387 597","\u0301":"M101 597 L194 734 L387 734 L266 597","\u0302":"M102 597 L252 734 L454 734 L604 597 L420 597 L353 663 L285 597","\u0303":"M100 596 Q101 644 117 678 Q133 711 161 729 Q189 747 224 747 Q256 747 289 735 Q322 723 352 710 Q381 698 402 698 Q423 698 432 710 Q441 721 441 734 L557 734 Q557 687 540 654 Q524 620 496 602 Q469 584 434 584 Q403 584 369 596 Q335 609 305 622 Q275 634 254 634 Q238 634 228 622 Q218 611 216 596","\u0304":"M100 590 L100 713 L562 713 L562 590","\u0308":"M100 571 L100 714 L280 714 L280 571 M347 571 L347 714 L525 714 L525 571","\u0309":"M135 597 L135 673 L217 673 Q228 673 234 678 Q241 682 241 690 Q241 709 217 709 L100 709 L100 799 L229 799 Q288 799 321 773 Q354 747 354 700 Q354 652 321 624 Q288 597 229 597","\u0323":"M102 -204 L102 -57 L309 -57 L309 -204",\u1EA0:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M381 -204 L587 -204 L587 -57 L381 -57",\u1EA1:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M265 -204 L472 -204 L472 -57 L265 -57 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EA4:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M670 914 L835 914 L956 1051 L763 1051",\u1EA5:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M563 714 L729 714 L849 851 L657 851 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EA6:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M710 914 L877 914 L782 1051 L591 1051",\u1EA7:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M604 714 L771 714 L675 851 L485 851 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EA8:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M701 894 L795 894 Q854 894 888 922 Q921 949 921 998 Q921 1044 888 1070 Q854 1097 795 1097 L666 1097 L666 1006 L783 1006 Q807 1006 807 988 Q807 980 800 975 Q794 970 783 970 L701 970",\u1EA9:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M594 694 L688 694 Q748 694 781 722 Q814 749 814 798 Q814 844 781 870 Q748 897 688 897 L560 897 L560 806 L676 806 Q700 806 700 788 Q700 780 694 775 Q688 770 676 770 L594 770 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EAA:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M570 974 Q628 974 660 1012 Q693 1051 695 1120 L584 1120 Q583 1102 574 1092 Q565 1083 549 1083 Q528 1083 503 1095 Q478 1107 450 1118 Q421 1130 386 1130 Q329 1130 296 1090 Q264 1049 262 982 L372 982 Q374 999 385 1008 Q396 1016 412 1016 Q434 1016 457 1006 Q480 995 508 984 Q536 974 570 974 M229 797 L413 797 L480 859 L548 797 L732 797 L585 927 L377 927",\u1EAB:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M463 774 Q522 774 554 812 Q586 851 588 920 L478 920 Q477 902 468 892 Q458 883 443 883 Q422 883 397 895 Q372 907 343 918 Q314 930 279 930 Q223 930 190 890 Q157 849 155 782 L266 782 Q268 799 279 808 Q290 816 306 816 Q328 816 351 806 Q374 795 402 784 Q429 774 463 774 M123 597 L306 597 L374 659 L441 597 L625 597 L478 727 L270 727 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EAC:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M381 -204 L587 -204 L587 -57 L381 -57",\u1EAD:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M265 -204 L472 -204 L472 -57 L265 -57 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EB8:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M314 -204 L521 -204 L521 -57 L314 -57",\u1EB9:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M264 -204 L471 -204 L471 -57 L264 -57",\u1EBE:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M608 914 L773 914 L894 1051 L701 1051",\u1EBF:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M563 714 L728 714 L849 851 L656 851",\u1EC0:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M648 914 L815 914 L720 1051 L529 1051",\u1EC1:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M603 714 L770 714 L675 851 L484 851",\u1EC2:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M639 894 L733 894 Q792 894 825 922 Q858 949 858 998 Q858 1044 825 1070 Q792 1097 733 1097 L604 1097 L604 1006 L721 1006 Q744 1006 744 988 Q744 980 738 975 Q732 970 721 970 L639 970",\u1EC3:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M594 694 L688 694 Q747 694 780 722 Q814 749 814 798 Q814 844 780 870 Q747 897 688 897 L559 897 L559 806 L676 806 Q700 806 700 788 Q700 780 694 775 Q687 770 676 770 L594 770",\u1EC4:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M507 974 Q566 974 598 1012 Q631 1051 633 1120 L522 1120 Q521 1102 512 1092 Q502 1083 487 1083 Q466 1083 441 1095 Q416 1107 387 1118 Q358 1130 323 1130 Q267 1130 234 1090 Q201 1049 199 982 L310 982 Q312 999 323 1008 Q334 1016 350 1016 Q372 1016 395 1006 Q418 995 446 984 Q473 974 507 974 M167 797 L350 797 L418 859 L485 797 L670 797 L522 927 L315 927",\u1EC5:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M463 774 Q521 774 554 812 Q586 851 588 920 L477 920 Q476 902 467 892 Q458 883 442 883 Q421 883 396 895 Q371 907 342 918 Q314 930 279 930 Q222 930 190 890 Q157 849 155 782 L265 782 Q267 799 278 808 Q289 816 305 816 Q327 816 350 806 Q373 795 401 784 Q429 774 463 774 M122 597 L306 597 L373 659 L441 597 L625 597 L478 727 L270 727",\u1EC6:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M314 -204 L521 -204 L521 -57 L314 -57",\u1EC7:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M264 -204 L471 -204 L471 -57 L264 -57",\u1ECC:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M385 -204 L592 -204 L592 -57 L385 -57",\u1ECD:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M277 -204 L483 -204 L483 -57 L277 -57",\u1ED0:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M678 914 L843 914 L964 1051 L772 1051",\u1ED1:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M570 714 L735 714 L856 851 L663 851",\u1ED2:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M719 914 L886 914 L790 1051 L600 1051",\u1ED3:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M610 714 L777 714 L682 851 L491 851",\u1ED4:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M709 894 L803 894 Q862 894 896 922 Q929 949 929 998 Q929 1044 896 1070 Q862 1097 803 1097 L674 1097 L674 1006 L791 1006 Q815 1006 815 988 Q815 980 809 975 Q803 970 791 970 L709 970",\u1ED5:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M601 694 L695 694 Q754 694 787 722 Q820 749 820 798 Q820 844 787 870 Q754 897 695 897 L566 897 L566 806 L683 806 Q707 806 707 788 Q707 780 700 775 Q694 770 683 770 L601 770",\u1ED6:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M578 974 Q636 974 668 1012 Q701 1051 703 1120 L592 1120 Q591 1102 582 1092 Q573 1083 558 1083 Q537 1083 512 1095 Q487 1107 458 1118 Q429 1130 394 1130 Q337 1130 304 1090 Q272 1049 270 982 L380 982 Q383 999 394 1008 Q405 1016 421 1016 Q443 1016 466 1006 Q489 995 516 984 Q544 974 578 974 M238 797 L421 797 L488 859 L556 797 L740 797 L593 927 L385 927",\u1ED7:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M469 774 Q528 774 560 812 Q593 851 595 920 L484 920 Q483 902 474 892 Q464 883 449 883 Q428 883 403 895 Q378 907 349 918 Q320 930 285 930 Q229 930 196 890 Q163 849 161 782 L272 782 Q274 799 285 808 Q296 816 312 816 Q334 816 357 806 Q380 795 408 784 Q435 774 469 774 M129 597 L312 597 L380 659 L448 597 L632 597 L484 727 L277 727",\u1ED8:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M385 -204 L592 -204 L592 -57 L385 -57",\u1ED9:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M277 -204 L483 -204 L483 -57 L277 -57","\u2002":"","\u2009":"","\u200B":"","\u2013":"M71 231 L71 389 L737 389 L737 231","\u2014":"M71 231 L71 389 L1069 389 L1069 231","\u2018":"M59 418 L186 745 L322 745 L252 418","\u2019":"M59 418 L129 745 L321 745 L196 418","\u201A":"M59 -137 L129 189 L320 189 L195 -137","\u201C":"M59 418 L186 745 L322 745 L252 418 M339 418 L465 745 L601 745 L531 418","\u201D":"M59 418 L129 745 L321 745 L196 418 M338 418 L408 745 L601 745 L474 418","\u201E":"M336 -137 L407 189 L598 189 L472 -137 M59 -137 L129 189 L320 189 L195 -137","\u2022":"M399 338 Q398 379 378 413 Q358 447 324 468 Q289 488 248 488 Q207 488 172 468 Q137 447 116 413 Q96 379 96 338 M248 185 Q289 185 324 206 Q358 226 378 261 Q391 283 396 308 L98 308 Q103 283 116 261 Q137 226 172 206 Q207 185 248 185","\u2026":"M345 0 L345 210 L555 210 L555 0 M635 0 L635 210 L846 210 L846 0 M55 0 L55 210 L265 210 L265 0","\u2032":"M58 408 L129 714 L303 714 L184 408","\u2033":"M58 408 L129 714 L303 714 L184 408 M312 408 L383 714 L557 714 L437 408","\u2039":"M232 48 L443 48 L255 263 L295 308 L83 308 L43 263 M322 338 L443 477 L232 477 L109 338","\u203A":"M43 48 L254 48 L443 263 L403 308 L191 308 L230 263 M377 338 L254 477 L43 477 L164 338","\u2044":"M153 338 L407 714 L269 714 L15 338 M-214 0 L-77 0 L132 308 L-6 308","\u20AC":"M351 338 Q351 348 351 357 Q351 369 352 381 L682 381 L682 490 L396 490 Q405 500 416 510 Q437 528 464 540 Q491 553 524 559 Q556 565 592 565 Q655 565 700 552 Q746 539 774 517 Q803 495 814 466 L1044 466 Q1036 527 1002 575 Q968 623 910 658 Q852 692 772 710 Q692 728 592 728 Q521 728 458 716 Q395 705 344 682 Q292 660 252 628 Q212 596 184 554 Q163 524 150 490 L36 490 L36 381 L128 381 Q127 369 127 357 Q127 348 127 338 M592 -14 Q726 -14 823 17 Q920 48 976 106 Q1033 165 1044 248 L814 248 Q803 219 775 197 Q747 175 701 162 Q655 149 592 149 Q519 149 465 174 Q424 193 396 224 L682 224 L682 308 L36 308 L36 224 L150 224 Q163 190 183 160 Q240 76 344 31 Q449 -14 592 -14","\u2122":"M564 338 L686 338 L686 563 L780 338 L894 338 L986 553 L986 338 L1116 338 L1116 714 L949 714 L842 452 L740 714 L564 714 M344 338 L344 602 L519 602 L519 714 L31 714 L31 602 L205 602 L205 338 M205 308 L344 308 L344 308 L205 308 M1116 308 L986 308 L986 308 L1116 308 M564 308 L686 308 L686 308 L564 308 M881 308 L793 308 L793 308 L881 308","\u2191":"M514 338 L514 387 L563 338 L772 338 L787 353 L419 721 L51 353 L66 338 L275 338 L323 387 L323 338 M323 0 L514 0 L514 308 L323 308 M245 308 L95 308 L169 233 M742 308 L593 308 L669 233","\u2193":"M419 -7 L734 308 L103 308 M514 338 L514 714 L323 714 L323 338 M764 338 L787 361 L669 481 L525 338 M311 338 L169 481 L51 361 L73 338","\u2212":"M56 233 L665 233 L665 308 L56 308 M665 338 L665 389 L56 389 L56 338"};var Qe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ze=(i,t,e)=>i+(t-i)*e,He=(i,t,e)=>{let n=Qe((e-i)/(t-i));return n*n*(3-2*n)},fc=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Lu=i=>{let t=new ee(i);return new D(t.r,t.g,t.b)},lr=14.2,ms=7.3,$e=6.1,F1=(lr*lr+ms*ms)/(2*ms),O1=(i,t=lr,e=ms)=>{let n=(t*t+e*e)/(2*e);return Math.abs(i)>=t?0:Math.sqrt(n*n-i*i)-(n-e)},cr=`float h1( vec2 p ){ p = fract( p * vec2( .1031, .1030 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 ); }
float vn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3. - 2. * f ); return mix( mix( h1( i ), h1( i + vec2( 1., 0. ) ), f.x ), mix( h1( i + vec2( 0., 1. ) ), h1( i + 1. ), f.x ), f.y ); }`,Eo="vec3 tone( vec3 c ){ c = max( c, 0. ); c = c / ( 1. + c * .34 ) * 1.18; float l = dot( c, vec3( .25, .6, .15 ) ); c = max( mix( vec3( l ), c, 1.10 ), 0. ); return pow( min( c, 1. ), vec3( 1. / 2.2 ) ); }",B1=`attribute vec3 aC; attribute vec3 aM; uniform float uMir; varying vec3 vN, vW, vC, vM, vL;
#ifdef SEATS
attribute vec4 aAt;
#endif
void main(){ vec3 p = position, n = normal; vL = position;
#ifdef SEATS
  float c = cos( aAt.w ), s = sin( aAt.w ); p.xz = vec2( c * p.x + s * p.z, -s * p.x + c * p.z ); n.xz = vec2( c * n.x + s * n.z, -s * n.x + c * n.z ); p += aAt.xyz;
#endif
  vec4 w = modelMatrix * vec4( p, 1. ); n = normalize( mat3( modelMatrix ) * n ); if ( uMir > .5 ){ w.y = -w.y; n.y = -n.y; } vN = n; vW = w.xyz; vC = aC; vM = aM; gl_Position = projectionMatrix * viewMatrix * w; }`,z1=`uniform vec3 uKey, uKeyB, uRed, uSeat, uAmb; uniform float uMir, uScan, uLit, uHouse, uT, uName; uniform vec4 uScr; varying vec3 vN, vW, vC, vM, vL; ${cr} ${Eo}
void main(){ vec3 N = normalize( vN ), P = vW, V = normalize( cameraPosition - P ); if ( uMir > .5 ){ P.y = -P.y; N.y = -N.y; V.y = -V.y; } if ( dot( N, V ) < 0. && uMir < .5 ) N = -N;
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
  col = tone( col ); col += ( h1( gl_FragCoord.xy + fract( uT ) * 91. ) - .5 ) * .016; float al = 1.; if ( uMir > .5 ) al = .85 * exp( -P.y * .16 ); gl_FragColor = vec4( col, al ); }`.replace("uSeatOn( )","uSeatK").replace("uniform vec3 uKey","uniform float uSeatK, uLx; uniform vec3 uKey"),Se=(i,t,e=.2,n=0)=>{i=i.index?i.toNonIndexed():i;let s=i.attributes.position.count,r=Lu(t),a=new Float32Array(s*3),o=new Float32Array(s*3);for(let l=0;l<s;l++)a.set([r.x,r.y,r.z],l*3),o.set([e,0,n],l*3);i.setAttribute("aC",new Ne(a,3)),i.setAttribute("aM",new Ne(o,3));for(let l of Object.keys(i.attributes))["position","normal","aC","aM"].includes(l)||i.deleteAttribute(l);return i},Bn=(i,t,e,n,s=2)=>new Qo(i,t,e,s,n),k1=i=>{let t=new os,e=i.split(" "),n=0;for(;n<e.length;){let s=e[n][0],r=[+e[n].slice(1)];for(n++;n<e.length&&!/[MLQC]/.test(e[n][0]);)r.push(+e[n++]);s==="M"?t.moveTo(...r):s==="L"?t.lineTo(...r):s==="Q"?t.quadraticCurveTo(...r):t.bezierCurveTo(...r)}return t.toShapes(!1)},G1=i=>{let e=document.createElement("canvas"),n=e.getContext("2d",{willReadFrequently:!0}),s="800 220px Zal, system-ui, sans-serif";n.font=s;let r=Math.ceil(n.measureText(i).width)+40,a=Math.ceil(220*1.8);e.width=r,e.height=a,n.font=s,n.fillStyle="#fff",n.textBaseline="alphabetic",n.fillText(i,20,220*1.25);let o=n.getImageData(0,0,r,a).data,l=3,c=Math.floor(r/l),h=Math.floor(a/l),f=(w,M)=>w<0||M<0||w>=c||M>=h?0:o[(M*l*r+w*l)*4+3]/255,u=new Map,p=w=>`${w[0].toFixed(3)},${w[1].toFixed(3)}`,m=(w,M,T,S)=>{let _=(.5-T)/(S-T||1e-6);return[w[0]+(M[0]-w[0])*_,w[1]+(M[1]-w[1])*_]};for(let w=-1;w<h;w++)for(let M=-1;M<c;M++){let T=[[M,w],[M+1,w],[M+1,w+1],[M,w+1]],S=T.map(R=>f(...R)),_=S.reduce((R,N,O)=>R|(N>.5?1<<O:0),0);if(!_||_===15)continue;let L=R=>m(T[R],T[(R+1)%4],S[R],S[(R+1)%4]),A={1:[[3,0]],2:[[0,1]],3:[[3,1]],4:[[1,2]],5:[[3,0],[1,2]],6:[[0,2]],7:[[3,2]],8:[[2,3]],9:[[2,0]],10:[[0,1],[2,3]],11:[[2,1]],12:[[1,3]],13:[[1,0]],14:[[0,3]]}[_];for(let[R,N]of A){let O=L(R),P=L(N);u.set(p(O),P)}}let v=new os,d=1e3/220*l,g=220*1.25/l;for(;u.size;){let[w]=u.keys(),M=w,T=[];for(;u.has(M);){let S=u.get(M);u.delete(M),T.push(S),M=p(S)}T.length<8||(T=T.filter((S,_)=>_%2===0),T.forEach((S,_)=>{let L=(S[0]-20/l)*d,A=(g-S[1])*d;_?v.lineTo(L,A):v.moveTo(L,A)}),v.currentPath.closePath?.())}let Q=[];try{Q=v.toShapes(!0),Q.length||(Q=v.toShapes(!1))}catch{}return{shapes:Q,w:(r-40)*1e3/220}},wo=i=>[...i].every(t=>t===" "||dc[t]),V1=(i,t)=>{let e=i.split(" "),n=[i],s=0,r=o=>Math.max(...o.map(l=>[...l].length+.5)),a=(o,l)=>{if(o===e.length){if(l.length>t)return;let c=Math.min(1/r(l),.34/l.length);c>s+1e-6&&(s=c,n=l);return}a(o+1,l.length?[...l.slice(0,-1),`${l[l.length-1]} ${e[o]}`]:[e[o]]),l.length&&a(o+1,[...l,e[o]])};return e.length<9&&a(0,[]),n};function H1(i,t,e){let n=document.createElement("canvas").getContext("2d");n.font="800 200px Saija, Zal, sans-serif";let s=d=>n.measureText(d).width*5,r=V1(i,t>9?2:3),a=r.map(d=>{if(!wo(d)){let w=G1(d);return{parts:[{sh:w.shapes,x:0}],w:w.w}}let g=[],Q=0;return[...d].forEach((w,M,T)=>{Q=s(T.slice(0,M+1).join(""))-s(w)-M*26,w!==" "&&g.push({sh:k1(dc[w]),x:Q})}),{parts:g,w:s(d)-([...d].length-1)*26}}),o=d=>/[gjpqy,;ĝşçÇŞ]/.test(d)||!wo(d)?.2:0,l=.98,c=Math.max(...a.map(d=>d.w)),h=(r.length-1)*l*1e3+730+o(r[r.length-1])*1e3,f=Math.min(t/c,e/h),u=[],p=Math.min(1.35,300*f),m=[];if(a.forEach((d,g)=>{m.push([d.w*f,((r.length-1-g)*l*1e3+o(r[r.length-1])*1e3+323)*f]);let Q=(r.length-1-g)*l*1e3+o(r[r.length-1])*1e3;d.parts.forEach(w=>{if(!w.sh.length)return;let M=new rs(w.sh,{depth:p/f,bevelEnabled:!0,bevelThickness:10,bevelSize:7,bevelOffset:-5,bevelSegments:2,curveSegments:7});M.translate(w.x-d.w/2,Q,0),u.push(M.index?M.toNonIndexed():M)})}),!u.length)return null;let v=Se(On(u.map(d=>{for(let g of Object.keys(d.attributes))g!=="position"&&g!=="normal"&&d.deleteAttribute(g);return d})),"#FFF1E0",.5,1);return v.scale(f,f,f),v.translate(0,0,-p/2),wo(r[r.length-1])||(v.computeBoundingBox(),v.translate(0,-v.boundingBox.min.y,0),v.boundingBox=null),{g:v,w:c*f,h:h*f,base:o(r[r.length-1])*1e3*f,dep:p,cuts:m,s:f,plain:wo(i)}}var W1=`uniform float uOpen, uT, uUp, uGust; varying vec3 vW, vN; varying vec2 vP; varying float vF;
const float A = ${lr.toFixed(2)}, B = ${ms.toFixed(2)}, R = ${F1.toFixed(4)};
float lid( float x ){ return sqrt( max( R * R - x * x, 0. ) ) - ( R - B ); }
vec3 cloth( vec2 q ){ float x = q.x, t = q.y, top = max( lid( x ), 0. ) + 1.2, o = uOpen, slit = max( lid( x * 1.01 ) , 0. ) * ( .98 * o ) + .015, y = mix( top, slit, t );
  float sq = 1. - ( top - slit ) / top; // how gathered it is
  float w1 = x * 3.3 + sin( x * .9 ) * 1.2 + sin( x * .37 + 2. ) * 1.7 + t * .3, c1 = cos( w1 ), f = ( 1. - 2. * pow( abs( sin( w1 * .5 ) ), .92 ) ) * .52 + sin( x * 7.9 + 1.7 + sin( x * 1.9 ) * 1.1 ) * .10 + sin( x * .8 + .6 ) * .22 + c1 * .05;
  float sway = sin( uT * .55 + x * .35 + t * 1.8 ) * .10 * ( .25 + t ) + uGust * sin( uT * 5. + x * .8 + t * 3. ) * .22 * t;
  float swag = sin( ( t * 5.5 + .12 * cos( x * 1.45 ) * 5. ) * 6.2832 / 1.0 * .5 ) * .5 * sq * ( .3 + .7 * t );
  float z = f * ( .46 + sq * .30 ) + sway + swag * .9 + .25 * sq * t; y += swag * .12 * sq + sway * .2; return vec3( x, uUp * y, z ); }
void main(){ vec2 q = position.xy, e = vec2( .018, 0. ); vec3 p = cloth( q ), px = cloth( q + e.xy ) - p, py = cloth( q + e.yx * .5 ) - p; vec3 n = normalize( cross( px, py ) ); if ( n.z < 0. ) n = -n; vN = n; vP = q; vF = p.z; p.y += ${$e.toFixed(2)}; vec4 w = modelMatrix * vec4( p, 1. ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,X1=`uniform sampler2D uText; uniform vec4 uBox; uniform float uOpen, uTxt, uT, uFront, uGlow; uniform vec3 uRed, uKey; varying vec3 vW, vN; varying vec2 vP; varying float vF; ${cr} ${Eo}
void main(){ vec3 N = normalize( vN ), V = normalize( cameraPosition - vW ); if ( dot( N, V ) < 0. ) N = -N; float nv = clamp( dot( N, V ), 0., 1. ); vec3 base = vec3( .200, .004, .016 );
  vec3 L1 = normalize( vec3( -.30, .34, .86 ) ), L2 = normalize( vec3( .62, -.10, .74 ) ); float sheen = pow( 1. - nv, 2.2 ); float sp = 1. - smoothstep( .35, 1.25, length( ( vW.xy - vec2( 0., ${$e.toFixed(2)} ) ) / vec2( uBox.z * .78, uBox.w * 1.55 ) ) );
  float ao = pow( smoothstep( -.42, .42, vF ), 1.25 ) * .90 + .10; vec3 col = base * ( .10 + ( 1.45 * max( dot( N, L1 ), 0. ) + .28 * max( dot( N, L2 ), 0. ) ) * ( .10 + 1.05 * sp ) * uFront ) * ao;
  col += vec3( .46, .022, .05 ) * sheen * ( .04 + .55 * sp ) * uFront * ( .3 + .7 * ao );
  // light from the title lamp, thrown onto the folds
  vec2 q = ( vW.xy - uBox.xy ) / uBox.zw * .5 + .5; q.x += vF * .004; if ( q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1. ){ float t = texture2D( uText, q ).r; col += t * uTxt * vec3( 1.95, 1.66, 1.38 ) * ( .42 + .90 * max( dot( N, L1 ), 0. ) ) * ( .62 + .38 * ao ); }
  // the red light behind the slit
  float d = 1. - vP.y; col += uRed * ( exp( -d * 34. ) * 2.2 + exp( -d * 8. ) * .26 ) * uGlow * ( .35 + .65 * ao ); col += uKey * exp( -d * 16. ) * .10 * uOpen;
  col *= .94 + .10 * vn( vW.xy * 60. ); col = tone( col ); col += ( h1( gl_FragCoord.xy + fract( uT ) * 71. ) - .5 ) * .018; gl_FragColor = vec4( col, 1. ); }`,q1=`uniform sampler2D uA, uB; uniform vec4 uFa, uFb; uniform sampler2D uIris; uniform float uMix, uOn, uT, uRedK, uDim, uMir, uEye, uPup, uAsp, uBlink; uniform vec2 uLook; uniform vec3 uRed; varying vec2 vU; varying vec3 vW; ${cr} ${Eo}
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
  c = tone( c * 1.22 ); gl_FragColor = vec4( c, uMir > .5 ? .42 * exp( vW.y * .16 ) : 1. ); }`,To=class{constructor(t,{calm:e=!1,touch:n=!1}={}){this.cv=t,this.calm=e,this.touch=n;let s=this.r=new Lo({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1});s.outputColorSpace=Si,s.toneMapping=un,s.setClearColor(327681,1),this.q=1,this.slow=0,this.scene=new Cs,this.cam=new Xe(40,1,.1,120),this.pos=new D,this.at=new D;let r=a=>({value:a});this.U={uT:r(0),uKey:r(new D),uKeyB:r(new D),uRed:r(Lu("#FF2413")),uSeat:r(new D(0,0,25)),uSeatK:r(0),uLx:r(0),uAmb:r(new D(.05,.018,.024)),uScan:r(-40),uLit:r(1),uName:r(1),uHouse:r(0),uScr:r(new oe(6,$e,7,-6))},this.S={uA:r(null),uB:r(null),uFa:r(new oe(0,0,1,1)),uFb:r(new oe(0,0,1,1)),uMix:r(0),uOn:r(0),uRedK:r(0),uDim:r(1),uIris:r(new De),uEye:r(1),uPup:r(.13),uAsp:r(1.74),uBlink:r(0),uLook:r(new xt),uRed:this.U.uRed,uT:this.U.uT},this.K={uOpen:r(0),uT:this.U.uT,uGust:r(0),uText:r(null),uBox:r(new oe(0,$e,6,2.2)),uTxt:r(0),uFront:r(0),uGlow:r(0),uRed:this.U.uRed,uKey:this.U.uKey},this.world=new vn,this.stage=new vn,this.scene.add(this.world,this.stage),this.mats=[],this.build()}mat(t=0,e=!1){return new Re({vertexShader:B1,fragmentShader:z1,uniforms:{...this.U,uMir:{value:t}},transparent:!!t,side:t?Ge:Nn,defines:e?{SEATS:1}:{}})}build(){let t=(M,T,S,_)=>{let L=new wi,A=new qn,R=40,N=lr*T,O=ms*T,P=N+S*2.1,B=O+S,G=(F,et,W,Y)=>{let dt=Ze(-et,et,F);return[dt,Y*O1(dt,et,W)]};for(let F=0;F<=R;F++){let et=G(F/R,P,B,1);F?L.lineTo(...et):L.moveTo(...et)}for(let F=R;F>=0;F--)L.lineTo(...G(F/R,P,B,-1));for(let F=0;F<=R;F++){let et=G(F/R,N,O,1);F?A.lineTo(...et):A.moveTo(...et)}for(let F=R;F>=0;F--)A.lineTo(...G(F/R,N,O,-1));L.holes.push(A);let j=new rs(L,{depth:_,bevelEnabled:!1});return j.translate(0,$e,M),j},e=[],n=[];for(let M=0;M<13;M++){let T=4.4+M*2.9,S=1+M*.07;e.push(Se(t(T,S,1.3,1.5),M%2?"#4A0A17":"#5E0D1D",.38)),n.push(Se(t(T+1.5,S*1.003,.075,.05),"#FF4326",0,2))}for(let M=0;M<3;M++){let T=-5.2+M*2.6;e.push(Se(t(T,1.03+M*.02,2.2,.5),"#3A0811",.4)),n.push(Se(t(T+.5,1.032+M*.02,.06,.04),"#FF4326",0,2))}let s=t(-6,2.05,8,54);e.push(Se(s,"#2A060E",.1)),this.solid=On(e),this.lamp=On(n),this.world.add(new pe(this.solid,this.mat()));let r=new pe(this.lamp,this.mat());this.world.add(r);let a=On([Se(Bn(44,1.2,.3,.08).translate(0,-.62,7.9),"#3A0812",.5),Se(new Ke(44,.07,.07).translate(0,-.06,8.06),"#FF3218",0,2)]);this.world.add(new pe(a,this.mat()));let o=new pe(new hn(44,15).rotateX(-Math.PI/2).translate(0,0,.55),new Re({transparent:!0,uniforms:this.U,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4( position, 1. ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uKey, uKeyB, uRed; uniform float uT, uName, uLit, uScan; varying vec3 vW; ${cr} ${Eo} void main(){ vec3 V = normalize( cameraPosition - vW ); float fr = pow( 1. - max( V.y, 0. ), 3. ); vec3 c = vec3( .035, .003, .007 ) + ( uKey + uKeyB ) * .05 * exp( -abs( vW.z + 5. ) * .22 ) + uRed * .05 * uName * exp( -abs( vW.z - 1.2 ) * .6 ); c = tone( c ) + ( h1( gl_FragCoord.xy ) - .5 ) * .014; gl_FragColor = vec4( c, mix( .80, .30, fr ) ); }`}));o.renderOrder=-2,this.scene.add(o);let l=[],c=[];this.rows=6,this.rowZ=M=>12.4+M*1.95,this.rowY=M=>-1.2+M*.34;for(let M=-1;M<this.rows+12;M++){let T=this.rowZ(M),S=this.rowY(Math.max(0,M));l.push(Se(new Ke(60,3,1.95).translate(0,S-1.5,T),"#22040B",.06)),M>0&&[-2.15,2.15].forEach(_=>c.push(Se(new Ke(.9,.03,.035).translate(_*0+(_<0?-7.6:7.6),S+.005,T-.97),"#FF3218",0,2)))}this.world.add(new pe(On(l),this.mat()),new pe(On(c),this.mat()));let h=On([Se(Bn(.92,1.02,.24,.115,3).rotateX(.13).translate(0,1.02,.34),"#8E0F22",.16),Se(Bn(.8,.24,.72,.1,3).translate(0,.5,-.06),"#9A1226",.16),Se(Bn(.13,.1,.74,.045).translate(-.53,.8,-.02),"#1B0408",.55),Se(Bn(.13,.1,.74,.045).translate(.53,.8,-.02),"#1B0408",.55),Se(Bn(.09,.8,.5,.03).translate(-.53,.38,.02),"#2A070D",.35),Se(Bn(.09,.8,.5,.03).translate(.53,.38,.02),"#2A070D",.35)]),f=[];for(let M=0;M<this.rows;M++)for(let T=-1;T<=1;T++){let S=T?7:13;for(let _=0;_<S;_++){let L=T?T*(8.55+_*1.12):(_-6)*1.12;if(Math.abs(L)>14.5+M*.4)continue;M===5&&!T&&_===6&&this.U.uSeat.value.set(L,this.rowY(M),this.rowZ(M)),f.push(L,this.rowY(M),this.rowZ(M)+.05,-L*.012)}}let u=new Ys;for(let M in h.attributes)u.setAttribute(M,h.attributes[M]);u.setAttribute("aAt",new es(new Float32Array(f),4)),u.instanceCount=f.length/4;let p=new pe(u,this.mat(0,!0));p.frustumCulled=!1,this.world.add(p),this.seats=p,this.card=new pe(new hn(.8,.368),new ts({transparent:!0,opacity:0}));let m=this.U.uSeat.value;this.card.position.set(m.x,m.y+1.1,m.z+.555),this.card.rotation.x=.13,this.scene.add(this.card),this.cone=new pe(new Os(.18,1.35,9,40,1,!0).translate(0,4.5,0),new Re({transparent:!0,depthWrite:!1,blending:hi,side:Ge,uniforms:{uK:this.U.uSeatK,uT:this.U.uT},vertexShader:"varying vec3 vN, vV; varying float vY; void main(){ vec4 w = modelMatrix * vec4( position, 1. ); vN = normalize( mat3( modelMatrix ) * normal ); vV = normalize( cameraPosition - w.xyz ); vY = position.y / 9.; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float uK, uT; varying vec3 vN, vV; varying float vY; void main(){ float f = pow( abs( dot( normalize( vN ), normalize( vV ) ) ), 2.2 ); gl_FragColor = vec4( vec3( 1., .86, .68 ) * f * uK * .17 * smoothstep( 0., .1, vY ) * ( 1.1 - vY * .75 ), 1. ); }"})),this.cone.position.copy(m),this.scene.add(this.cone);let v=new hn(2,1,this.touch?260:380,this.touch?26:40);{let M=v.attributes.position;for(let T=0;T<M.count;T++)M.setXYZ(T,M.getX(T)*19.5,M.getY(T)+.5,0)}this.velvet=[1,-1].map(M=>{let T=new pe(v,new Re({vertexShader:W1,fragmentShader:X1,uniforms:{...this.K,uUp:{value:M}},side:Ge}));return T.position.z=3.4,T.frustumCulled=!1,this.scene.add(T),T}),this.line=new pe(new hn(2,2),new Re({transparent:!0,depthWrite:!1,depthTest:!1,blending:hi,uniforms:{uK:{value:0},uW:{value:0},uRed:this.U.uRed},vertexShader:"varying vec2 vU; void main(){ vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4( position.x * 20., position.y * 1.6, 0., 1. ); }",fragmentShader:"uniform float uK, uW; uniform vec3 uRed; varying vec2 vU; void main(){ float x = abs( vU.x ), m = smoothstep( uW, uW - .04, x ), y = abs( vU.y ) * 1.6; vec3 c = ( vec3( 1., .55, .42 ) * smoothstep( .030, .012, y ) + uRed * ( exp( -y * 16. ) * .9 + exp( -y * 3.6 ) * .22 ) ) * m * uK; gl_FragColor = vec4( c, 1. ); }"})),this.line.position.set(0,$e,4.6),this.line.renderOrder=9,this.scene.add(this.line);let d=this.touch?260:520,g=new Float32Array(d*3),Q=new Float32Array(d);for(let M=0;M<d;M++)g.set([(Math.random()-.5)*30,Math.random()*13,-4+Math.random()*36],M*3),Q[M]=Math.random();let w=new Ue;w.setAttribute("position",new Ne(g,3)),w.setAttribute("aS",new Ne(Q,1)),this.dust=new Ns(w,new Re({transparent:!0,depthWrite:!1,blending:hi,uniforms:{uT:this.U.uT,uKey:this.U.uKey,uK:{value:0},uPx:{value:1}},vertexShader:"attribute float aS; uniform float uT, uPx; varying float vA; void main(){ vec3 p = position; p.x += sin( uT * .13 + aS * 40. ) * .9; p.y = mod( p.y - uT * ( .05 + aS * .09 ), 13. ); p.z += cos( uT * .1 + aS * 70. ) * .6; vec4 m = viewMatrix * vec4( p, 1. ); vA = ( .3 + .7 * abs( sin( uT * ( .4 + aS ) + aS * 90. ) ) ) * smoothstep( .6, 2.5, -m.z ); gl_PointSize = uPx * ( .5 + aS ) * 26. / max( -m.z, .6 ); gl_Position = projectionMatrix * m; }",fragmentShader:"uniform vec3 uKey; uniform float uK; varying float vA; void main(){ float d = length( gl_PointCoord - .5 ); gl_FragColor = vec4( ( uKey * .7 + vec3( .16, .09, .07 ) ) * smoothstep( .5, .05, d ) * vA * uK, 1. ); }"})),this.dust.frustumCulled=!1,this.scene.add(this.dust),this.beam=new pe(new Ue,new Re({transparent:!0,depthWrite:!1,blending:hi,side:Ge,uniforms:{uK:{value:0},uT:this.U.uT,uKey:this.U.uKey},vertexShader:"attribute vec2 aQ; varying vec2 vQ; varying vec3 vW; void main(){ vQ = aQ; vec4 w = modelMatrix * vec4( position, 1. ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uK, uT; uniform vec3 uKey; varying vec2 vQ; varying vec3 vW; ${cr} void main(){ float n = vn( vec2( vQ.x * 9., vQ.y * 2. - uT * .12 ) ) * .6 + vn( vec2( vQ.x * 23., uT * .3 ) ) * .4; gl_FragColor = vec4( ( uKey * .5 + vec3( .10, .08, .07 ) ) * uK * n * smoothstep( 1., .55, vQ.y ) * smoothstep( 0., .08, vQ.y ) * .34, 1. ); }`})),this.beam.frustumCulled=!1,this.scene.add(this.beam),this.screen=new vn,this.scene.add(this.screen)}shape(t){if(this.portrait===t)return;this.portrait=t;let e=t?12.6:9.3,n=t?7:16.2,s=t?6.9:6.35,r=-6,a=t?0:.9;this.sc={w:n,h:e,y:s,z:r},this.S.uAsp.value=n/e,this.U.uScr.value.set(n/2,s,e,r),this.screen.clear(),this.screen.traverse(d=>d.geometry?.dispose());let o=new hn(n,e,32,1);{let d=o.attributes.position;for(let g=0;g<d.count;g++)d.setZ(g,a*Math.pow(d.getX(g)/(n/2),2))}let l="uniform float uMir; varying vec2 vU; varying vec3 vW; void main(){ vU = uv; vec4 w = modelMatrix * vec4( position, 1. ); if ( uMir > .5 ) w.y = -w.y; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",c=d=>{let g=new pe(o,new Re({vertexShader:l,fragmentShader:q1,uniforms:{...this.S,uMir:{value:d}},side:Ge,transparent:!!d}));g.position.set(0,s,r),d&&(g.renderOrder=-4),this.screen.add(g)};c(0),c(1);let h=On([Se(Bn(n+.5,.16,.5,.06).translate(0,s+e/2+.1,r+.35),"#120206",.6),Se(Bn(n+.5,.16,.5,.06).translate(0,s-e/2-.1,r+.35),"#120206",.6),Se(new hn(60,30).translate(0,8,r-.4),"#1A0309",.05)]);this.screen.add(new pe(h,this.mat()));let f=[0,12.5,40],u=[],p=[],m=[];for(let d=0;d<4;d++){let g=[[-1,-1],[1,-1],[1,1],[-1,1]],Q=g[d],w=g[(d+1)%4],M=u.length/3;u.push(...f,Q[0]*n/2,s+Q[1]*e/2,r,w[0]*n/2,s+w[1]*e/2,r),p.push(d+.5,1,d,0,d+1,0),m.push(M,M+1,M+2)}let v=this.beam.geometry;v.setAttribute("position",new be(u,3)),v.setAttribute("aQ",new be(p,2)),v.setIndex(m)}setName(t){if(this.nameKey===t+this.portrait)return;this.nameKey=t+this.portrait,this.stage.traverse(o=>o.geometry?.dispose()),this.stage.clear();let e=H1(t,this.portrait?7.6:13.4,this.portrait?6.4:4.4);if(this.nm=e,!e)return;let n=.4,s=Se(Bn(Math.max(e.w+1.6,4),.22,e.dep+1.1,.06).translate(0,.11,0),"#260409",.7),r=Se(new Ke(Math.max(e.w+1.5,3.9),.05,.05).translate(0,.15,e.dep/2+.57),"#FF3218",0,2),a=On([e.g.translate(0,.22,0),s,r,...e.plain?e.cuts.map(([o,l])=>Se(new Ke(o-.06,13*e.s,e.dep*.55).translate(0,l+.22,-.05),"#FF2A14",0,2)):[]]);[0,1].forEach(o=>{let l=new pe(a,this.mat(o));l.position.z=n,o&&(l.renderOrder=-3),this.stage.add(l)})}title(t){let e=document.createElement("canvas");e.width=2048,e.height=1024,t(e.getContext("2d"),2048,1024);let n=new ns(e);n.colorSpace=on,n.anisotropy=4,this.K.uText.value?.dispose(),this.K.uText.value=n}tag(t){let e=document.createElement("canvas");e.width=740,e.height=340,t(e.getContext("2d"),740,340);let n=new ns(e);n.colorSpace=on,n.anisotropy=4,this.card.material.map=n,this.card.material.needsUpdate=!0}picture(t,e=.5){let n=new De(t);n.colorSpace=on,n.generateMipmaps=!0,n.minFilter=Zn,n.anisotropy=4,n.needsUpdate=!0;let s=t.naturalWidth||t.width,r=t.naturalHeight||t.height,a=32,o=document.createElement("canvas");o.width=4,o.height=a;let l=o.getContext("2d",{willReadFrequently:!0});l.drawImage(t,0,0,4,a);let c=l.getImageData(0,0,4,a).data,h=[];for(let f=0;f<a;f++){let u=0,p=0,m=0;for(let g=0;g<4;g++){let Q=(f*4+g)*4;u+=(c[Q]/255)**2.2,p+=(c[Q+1]/255)**2.2,m+=(c[Q+2]/255)**2.2}u/=4,p/=4,m/=4;let v=u*.25+p*.6+m*.15,d=1.9;h.push([Math.max(0,v+(u-v)*d),Math.max(0,v+(p-v)*d),Math.max(0,v+(m-v)*d)])}return this.r.initTexture(n),{t:n,a:s/r,col:h,focus:e}}frame(t,e,n,s){let r=this.sc.w/this.sc.h,a=1,o=t.a/r;o>1&&(a=1/o,o=1),a/=n,o/=n;let l=Qe(t.focus-a/2,0,1-a),c=1-o,h=t.a<1.2||c>.3?c*(1-e):c/2;return s.set(l,h,a,o),1-(h+o/2)}glow(t,e,n){let s=r=>{let a=Qe(r,0,.999)*t.col.length,o=Math.floor(a),l=Math.min(t.col.length-1,o+1),c=a-o;return t.col[o].map((h,f)=>Ze(h,t.col[l][f],c))};return[s(e-n),s(e+n)]}size(t,e){this.w=t,this.h=e;let n=Math.min(devicePixelRatio||1,this.touch?1.75:1.5,Math.sqrt(32e5/(t*e)))*this.q;this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.shape(t/e<.82),this.dust.material.uniforms.uPx.value=n}pace(t){this.n=(this.n||0)+1,!(this.n<90||t>.058||window.__hq)&&(t>.026?(this.slow++,this.good=0):(this.slow=Math.max(0,this.slow-.6),this.good=t<.0185?(this.good||0)+1:0),this.slow>50&&this.q>.6?(this.slow=0,this.good=-900,this.q=Math.max(.6,this.q*.86),this.size(this.w,this.h)):this.good>420&&this.q<1&&(this.good=0,this.q=Math.min(1,this.q*1.1),this.size(this.w,this.h)))}draw(){this.r.render(this.scene,this.cam)}end(){this.r.dispose(),this.r.forceContextLoss?.()}};var Ao={wine:{t:"Wholesale wine, ordered online",d:"Every buyer has a negotiated price. I tested that each one sees their own, all the way to the ERP.",u:"/work/wholesale-wine/",f:.5,s:"Wholesale orders and prices"},data:{t:"Many records, one person",d:"Data flows in from every source, then decides who hears from the brand. I led the testing.",u:"/work/customer-data/",f:.36,s:"Customer data"},shopify:{t:"A global store, rebuilt",d:"A Shopify rebuild, tested in five layers, from the first smoke pass to a thumb on a phone.",u:"/work/shopify-rebuild/",f:.645,s:"Shopify store"},countries:{t:"One brand, many countries",d:"International stores for one brand, tested by country, browser and screen.",u:"/work/many-countries/",f:.385,s:"Many countries"},travel:{t:"Tickets that really exist",d:"Availability, booking and confirmation, tested against the supplier\u2019s own answer.",u:"/work/travel-booking/",f:.65,s:"Bookings"}},Su=i=>{let t=[];for(let n of String(i||"").split(/\n+/))for(let s of n.trim().match(/[^.!?।]+[.!?।]*["”’)]*\s*/g)||[]){let r=s.trim();if(r){for(;r.length>96;){let a=r.lastIndexOf(", ",92)+1;a<30&&(a=r.lastIndexOf(" ",92)),a<10&&(a=92),t.push(r.slice(0,a).trim()),r=r.slice(a).trim()}t.push(r)}}let e=[];for(let n of t){let s=e[e.length-1];s&&s.length+n.length<62&&s.length<26?e[e.length-1]=`${s} ${n}`:e.push(n)}return e.slice(0,9)};var pc=i=>new Promise((t,e)=>{let n=new Image;n.decoding="async",n.onload=()=>t(n),n.onerror=e,n.src=i}),Fe=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},bu=(i,t,e,n,s)=>{do i.font=e.replace("$",n),n*=.96;while(i.measureText(t).width>s&&n>14);return n},Qu=(i,t,e)=>{let n=t.split(" "),s=[""];for(let r of n){let a=`${s[s.length-1]} ${r}`.trim();i.measureText(a).width>e&&s[s.length-1]?s.push(r):s[s.length-1]=a}return s};function mc(i,t,{still:e=!1,at:n=0,tease:s=!1}={}){let r=k=>i.querySelector(k),a=matchMedia("(prefers-reduced-motion: reduce)").matches,o=matchMedia("(pointer: coarse)").matches,l=!1,c=0,h=innerWidth,f=innerHeight,u=(t.work||[]).filter(k=>Ao[k]).slice(0,3),p=Su(t.note),m=t.person||t.name,v=(t.site||"").replace(/^https?:\/\/(www\.)?/,"").replace(/\/.*$/,""),d={name:0,pull:1.35,seat:2.35,site:3.55};d.subs=d.site+.75,d.show=d.subs+Math.max(1.1,p.length*.52)+.35,d.end=d.show+(u.length?u.length*.95+.1:0),d.stop=d.end+1.25,i.querySelector(".pm-t").style.height=`${(d.stop+1)*100}vh`,r(".pm-h").textContent=`Umang Saija, for ${t.name}`;let g=r(".pm-c"),Q=[],w=(k,_t,$,at={})=>(g.append($),Q.push({a:k,b:_t,e:$,...at}),$),M=Fe("p","pm-l");M.textContent="One name on the stage tonight.",w(.12,.95,M);let T=Fe("p","pm-l lf");T.append("Every seat is empty.",Fe("br"),"Except one."),w(d.seat-.1,d.seat+(innerWidth<innerHeight?.66:.92),T),v&&w(d.site-.02,d.subs-.08,Fe("p","pm-l sm",`Now playing: ${v}`)),p.forEach((k,_t)=>{let $=Math.max(1.1,p.length*.52)/p.length,at=Fe("p","pm-s");at.append(Fe("span","",k)),w(d.subs+_t*$,d.subs+(_t+1)*$-.03,at,{quick:1})}),u.forEach((k,_t)=>{let $=Ao[k],at=Fe("div","pm-w"),b=Fe("a","bt pm-b","See how I tested it");at.append(Fe("h2","",$.t),Fe("p","",$.d),b),b.href=$.u,b.target="_blank",b.rel="noopener",w(d.show+_t*.95+.12,d.show+(_t+1)*.95-.02,at)});let S=r(".pm-e"),_=S.querySelector("h2");_.textContent="",_.append("Your launch is next,",Fe("br"),t.name),S.querySelector(".bt").href=`/book/?for=${encodeURIComponent(t.name)}`,Q.push({a:d.end+.62,b:99,e:S});let L=r(".pm-k"),A=null;try{if(new URLSearchParams(location.search).has("flat"))throw 0;A=new To(r("canvas"),{calm:a,touch:o})}catch{A=null}if(!A){i.classList.add("flat"),r(".pm-t").style.height="",r("canvas").remove();let k=Fe("div","pm-f0");if(k.append(Fe("b","","Umang Saija"),Fe("i"),Fe("strong","",`for ${t.name}`)),g.prepend(k),M.remove(),T.remove(),t.wide){let _t=Fe("img");_t.src=t.wide,_t.alt=`The front page of ${v}`,_t.className="pm-f1";let $=g.querySelector(".pm-l.sm");$?$.after(_t):g.append(_t)}return g.querySelectorAll(".pm-w").forEach((_t,$)=>{let at=Fe("img");at.src=`/premiere/${u[$]}.webp`,at.alt="",at.loading="lazy",_t.prepend(at)}),i.classList.add("on"),{end(){}}}let R=null,N=null,O=[],P=null,B=0,G=2+u.length,j=null,F=()=>{let k=document.createElement("canvas"),_t=A.portrait;k.width=_t?720:1280,k.height=_t?1280:734;let $=k.getContext("2d"),at=$.createLinearGradient(0,0,0,k.height);return at.addColorStop(0,"#FF3A20"),at.addColorStop(1,"#8E0A12"),$.fillStyle=at,$.fillRect(0,0,k.width,k.height),$.fillStyle="#FFF3E4",$.textAlign="center",bu($,t.name,"800 $px Saija, Zal, sans-serif",_t?130:190,k.width*.82),$.fillText(t.name,k.width/2,k.height*.53),v&&($.font="500 34px 'Saija Text', sans-serif",$.fillText(v,k.width/2,k.height*.53+74)),k},et=async()=>{try{await Promise.race([Promise.all(["800 60px Saija","800 60px Zal","600 18px 'Saija Text'","500 18px 'Saija Text'"].map($=>document.fonts.load($,t.name+"Aa"))),new Promise($=>setTimeout($,4e3))])}catch{}if(l)return;A.size(h,f),dt(),B++;let k=A.portrait?t.tall||t.wide:t.wide||t.tall,_t=[pc("/premiere/iris.webp").then($=>{let at=A.picture($,.5);A.S.uIris.value=at.t}).catch(()=>{}),k?pc(k).then($=>{N=A.picture($,.5)}).catch(()=>{}).then(()=>B++):(B++,null),...u.map(($,at)=>pc(`/premiere/${$}.webp`).then(b=>{O[at]=A.picture(b,Ao[$].f)}).catch(()=>{}).then(()=>B++))];if(await Promise.all(_t),!l){P=A.picture(F(),.5),N||(N=P),u.forEach(($,at)=>{O[at]||(O[at]=P)}),A.S.uA.value=A.S.uB.value=N.t;try{await Promise.race([A.r.compileAsync(A.scene,A.cam),new Promise($=>setTimeout($,2500))])}catch{}Yt(0),A.draw(),Ft=performance.now()}},W=null,Y=!0,dt=()=>{A.setName(t.name),Y=!A.portrait;let k=A.nm||{w:6,h:2},_t=h/f,$=E=>Math.tan(E*Math.PI/360),at=Y?38:52;A.f0=at;let b=(E,H)=>Math.max(E/2/($(at)*_t),H/2/$(at)),x=Y?Math.min(6.4,_t*$(at)*12*.86):_t*$(at)*12*.92,U=Y?x/2:x;A.K.uBox.value.set(0,$e,x,U),A.title((E,H,nt)=>{E.clearRect(0,0,H,nt),E.fillStyle="#000",E.fillRect(0,0,H,nt),E.fillStyle="#fff",E.textAlign="center",E.save(),Y||E.scale(1,.5);let rt=Y?nt:nt*2,ct="800 $px Saija, Zal, sans-serif";bu(E,"Umang Saija",ct,Y?262:330,H*.92),E.textBaseline="alphabetic",E.fillText("Umang Saija",H/2,rt/2-(Y?92:130));let mt=`for ${t.name}`,Ct=Y?262:330,st;E.font=ct.replace("$",Ct);{let Bt=H*.94/E.measureText(mt).width;Bt>.6&&(Ct*=Math.min(1,Bt*.99))}do E.font=ct.replace("$",Ct),st=Qu(E,mt,H*.94),Ct*=.94;while((st.length>2||Math.max(...st.map(Bt=>E.measureText(Bt).width))>H*.95)&&Ct>40);st.forEach((Bt,It)=>E.fillText(Bt,H/2,rt/2+Ct*(.86+It*.98)+(Y?56:90))),E.restore()}),A.tag((E,H,nt)=>{E.clearRect(0,0,H,nt),E.fillStyle="#FFF1DF",E.beginPath(),E.roundRect?E.roundRect(8,8,H-16,nt-16,26):E.rect(8,8,H-16,nt-16),E.fill(),E.fillStyle="#E5190A",E.fillRect(8,nt*.3,H-16,9),E.fillStyle="#2A0508",E.textAlign="center",E.font="600 50px 'Saija Text', sans-serif",E.fillText("Reserved for",H/2,76);let rt=128,ct;do E.font=`800 ${rt}px Saija, Zal, sans-serif`,ct=Qu(E,m,H*.88),rt*=.94;while((ct.length*rt>190||Math.max(...ct.map(mt=>E.measureText(mt).width))>H*.88)&&rt>24);E.textBaseline="middle",ct.forEach((mt,Ct)=>E.fillText(mt,H/2,nt*.66+(Ct-(ct.length-1)/2)*rt))});let Z=A.U.uSeat.value,J=b(k.w+(Y?2.4:1),k.h+3),ht=Math.max(0,k.h-(Y?2.4:2)),ot=(Y?7.4:9.6)+ht*(Y?2.05:1.2),X=A.sc,K=Z.z-.35-X.z,ut=2*Math.atan(Math.max(X.w*(Y?1.22:1.12)/2/K/_t,X.h*(Y?1.6:1.34)/2/K))*180/Math.PI,Tt=k.h*.5+.4;W=[[0,[-k.w*.4-.8,1,ot*.8+.4],[-k.w*.16,Tt*1.25-ht*.52,.4],at],[.62,[k.w*.16,1.3,ot+.2],[k.w*.06,Tt*1.12-ht*.62,.4],at],[1.15,[0,J>10?4.3:Tt*.7+.5,.4+J],[0,Y?3.9:4.4,-1],at],[1.75,[0,4.6,24],[0,5,0],Y?47:66],[d.seat+.1,Y?[-1.35,Z.y+2.35,Z.z+3.7]:[0,Z.y+2.5,Z.z+4.3],Y?[-1.15,Z.y+1.55,Z.z-1.5]:[0,Z.y+1.9,Z.z-2],Y?46:58],[d.seat+.72,Y?[-1.1,Z.y+2.3,Z.z+3.4]:[0,Z.y+2.45,Z.z+4],Y?[-.95,Z.y+1.65,Z.z-1.5]:[0,Z.y+1.95,Z.z-2],Y?46:58],[d.site+.12,[0,Z.y+2.35,Z.z+.5],[0,3.9,X.z],Y?40:46],[d.subs,[0,Z.y+1.62,Z.z-.35],[0,Y?4.55:5.4,X.z],ut],[d.show,[0,Z.y+1.66,Z.z-.8],[0,Y?4.55:5.4,X.z],ut-.6],[d.end,[0,Z.y+1.7,Z.z-.4],[0,Y?4.45:5.3,X.z],ut],[d.end+.7,[0,$e,15.4],[0,$e,0],at],[99,[0,$e,15.4],[0,$e,0],at]]},wt=(k,_t)=>{let $=0;for(;$<W.length-2&&k>W[$+1][0];)$++;let at=W[Math.max(0,$-1)],b=W[$],x=W[$+1],U=W[Math.min(W.length-1,$+2)],Z=Qe((k-b[0])/(x[0]-b[0])),J=(ot,X)=>_t===3?ot[3]:ot[_t][X],ht=ot=>{let X=x[0]-b[0],K=(J(x,ot)-J(b,ot))/X,ut=$?(J(b,ot)-J(at,ot))/(b[0]-at[0]):0,Tt=U!==x?(J(U,ot)-J(x,ot))/(U[0]-x[0]):0,E=(mt,Ct)=>mt*Ct<=0?0:2*mt*Ct/(mt+Ct),H=$?E(ut,K)*X:0,nt=U!==x?E(K,Tt)*X:0,rt=Z*Z,ct=rt*Z;return(2*ct-3*rt+1)*J(b,ot)+(ct-2*rt+Z)*H+(-2*ct+3*rt)*J(x,ot)+(ct-rt)*nt};return _t===3?ht(0):[ht(0),ht(1),ht(2)]},Ft=0,tt=performance.now(),Mt=tt,lt=n,At=n?1:0,yt=!1,Rt=0,he=0,Ot=0,Xt=0,$t=0,it=0,pt=0,ft=0,vt=0,gt=!1,kt=[0,0,0],Pt=[0,0,0],Kt=()=>Qe(scrollY/f,0,d.stop),Yt=k=>{let _t=A.U,$=A.S,at=A.K,b=e||a?1:fc(At),x=He(d.end+.02,d.end+.62,lt),U=b*(1-x);_t.uT.value=vt;let Z=wt(lt,1),J=wt(lt,2),ht=[0,$e,15.4],ot=[0,$e,0],X=He(.25,1,b),K=a?0:1;for(let ue=0;ue<3;ue++)Z[ue]=Ze(ht[ue],Z[ue],X),J[ue]=Ze(ot[ue],J[ue],X);let ut=Qe((Z[2]-5)/18);A.cam.position.set(Z[0]+Xt*(.35+ut*.7)*K,Z[1]-$t*(.18+ut*.35)*K+Math.sin(vt*.5)*.03*K,Z[2]),A.cam.lookAt(J[0]+Xt*.1,J[1],J[2]);let Tt=Ze(A.f0,wt(lt,3),X);A.cam.fov!==Tt&&(A.cam.fov=Tt),A.cam.updateProjectionMatrix(),at.uOpen.value=Math.max(1e-4,U*1.02),at.uGust.value=K*(Math.sin(Math.PI*Qe(b))*.8+Math.sin(Math.PI*Qe(x))*.7);let E=1-U;A.velvet.forEach(ue=>{ue.visible=Z[2]>3.6||U<.98}),at.uFront.value=Qe(Rt*1.4-.35)*(.25+.75*E)*(1+.25*x),at.uGlow.value=Qe(Rt)*E*E,at.uTxt.value=(e?1:He(.55,1,Rt))*(1-He(.02,.35,b))*(lt<d.end?1:0);let H=Qe(1-U*6);A.line.visible=H>0,A.line.material.uniforms.uK.value=H*(.9+.1*Math.sin(vt*2.1)),A.line.material.uniforms.uW.value=(lt>d.end?x*1.1:Rt)*1.1;let nt=A.nm,rt=fc(He(d.pull+.2,d.seat-.05,lt)),ct=nt?nt.w/2+1:5;_t.uScan.value=a||e?60:Ze(-ct-1,ct+2.5,pt)+(pt>=1?60:0),A.stage.position.y=-rt*9,A.stage.visible=rt<.999,_t.uName.value=1-rt,_t.uLx.value=Ze(-4,4,.5+.5*Math.sin(vt*.4))*.5+Z[0]*.5;let mt=e||a?1:Qe((At-.45)/.4),Ct=1-He(d.end+.3,d.end+.62,lt),st=He(d.site-.3,d.site+.3,lt),Bt=mt*Ct;$.uOn.value=Bt,$.uEye.value=st<1?1:0,$.uPup.value=Ze(.128+.018*Math.sin(vt*.9)*K,Y?1.35:1.5,Math.pow(st,1.7));let It=vt*.23%1;$.uBlink.value=K*(It>.965?Math.sin((It-.965)/.035*Math.PI):0)*(st>0?0:1),$.uLook.value.set((o?Math.sin(vt*.5)*.1:Xt*.17)*(1-st),((o?Math.sin(vt*.37)*.03:-$t*.06)-.045*(1-He(d.pull,d.seat,lt)))*(1-st));let bt=He(d.site+.1,d.show-.1,lt),qt=a?bt:Qe(bt+.012*Math.sin(vt*.35)),ye=A.frame(N,qt,1,$.uFa.value),Ee=A.glow(N,ye,$.uFa.value.w*.27),fi=0;if($.uA.value=$.uB.value=N.t,$.uRedK.value=0,u.length&&lt>d.show-.12){let ue=(lt-d.show)/.95,we=Math.floor(ue+.13),Kn=ue-we,ur=Qe((Kn+.13)/.24),Qn=O[Math.min(u.length-1,Math.max(0,we))],Jn=we<=0?N:O[Math.min(u.length-1,we-1)],pi=Pi=>1.02+.07*Qe(Pi);if(we<u.length){fi=He(0,1,ur),$.uA.value=Jn.t,we>0&&A.frame(Jn,0,pi(1),$.uFa.value),$.uB.value=Qn.t;let Pi=A.frame(Qn,0,pi(Kn),$.uFb.value),mi=we>0?A.glow(Jn,.5,.25):Ee,Ro=A.glow(Qn,Pi,.25);Ee=mi.map((dr,fr)=>dr.map((Co,Io)=>Ze(Co,Ro[fr][Io],fi)))}else $.uA.value=$.uB.value=Qn.t,A.frame(Qn,0,pi(1.1),$.uFa.value),A.frame(Qn,0,pi(1.1),$.uFb.value),Ee=A.glow(Qn,.5,.25)}$.uMix.value=fi>=.999?1:fi,st<1&&(Ee=Ee.map(ue=>ue.map((we,Kn)=>Ze([.13,.3,.62][Kn],we,st))));for(let ue=0;ue<3;ue++){let we=k?1-Math.pow(.003,k):1;kt[ue]+=(Ee[0][ue]*1.25-kt[ue])*we,Pt[ue]+=(Ee[1][ue]*1.25-Pt[ue])*we}let bn=Bt*Ze(.62,.95,He(d.pull,d.site,lt));_t.uKey.value.set(kt[0]*bn,kt[1]*bn,kt[2]*bn),_t.uKeyB.value.set(Pt[0]*bn,Pt[1]*bn,Pt[2]*bn);let _s=He(d.pull,d.seat,lt);_t.uHouse.value=U*Ze(.9,.42+.25*(1-Bt),_s);let Ii=Ze(.05,.035,Bt);_t.uAmb.value.set(Ii*1.5,Ii*.5,Ii*.62),_t.uSeatK.value=He(d.seat-.35,d.seat+.05,lt)*(1-.55*He(d.site,d.subs,lt))*U,A.card.material.opacity=Qe(_t.uSeatK.value*1.6),A.card.visible=A.card.material.opacity>.01,A.dust.material.uniforms.uK.value=(.35+.65*_s)*U,A.beam.material.uniforms.uK.value=Bt*_s*(1-.55*He(d.site,d.subs,lt))*U},se=()=>{for(let k of Q){let _t=k.quick?.04:.1,$=k.b>90?Qe((lt-k.a)/_t):Math.min(Qe((lt-k.a)/_t),Qe((k.b-lt)/_t)),at=gt?$:0;at!==k.v&&(k.v=at,k.e.style.opacity=at.toFixed(3),k.e.style.visibility=at>.01?"visible":"hidden",k.e.style.setProperty("--y",`${((1-at)*(lt<(k.a+Math.min(k.b,k.a+2))/2?1:-1)*(k.quick?6:22)).toFixed(1)}px`))}L.classList.toggle("on",gt&&lt<.06&&vt>0)},C=k=>{if(l)return;c=requestAnimationFrame(C);let _t=Math.min(.06,(k-Mt)/1e3||.016);if(Mt=k,document.hidden)return;let $=Ft?1:.08+.55*B/G;if((!Ft||Rt<1)&&(Rt=Math.min($,Rt+_t*(Ft?.95:.5)),!Ft&&(i.style.setProperty("--ld",Rt.toFixed(3)),!A.w||!W))||!Ft)return;ft||(ft=k,i.classList.add("lit")),vt+=_t;let at=Kt();!yt&&(vt>(a?.1:3.9)&&!s||at>.02)&&(yt=!0),yt&&At<1&&(At=Math.min(1,At+_t/(a?.01:3.1)),At>.42&&(gt=!0)),At>.5&&pt<1&&(pt=Math.min(1,pt+_t/2.6)),At>=1&&(gt=!0),lt+=(at-lt)*(a?1:1-Math.pow(.006,_t)),Math.abs(at-lt)<4e-4&&(lt=at);let b=1-Math.pow(.02,_t);Xt+=(he-Xt)*b,$t+=(Ot-$t)*b,Yt(_t),se(),A.draw(),A.pace(_t)},xe=()=>{let k=innerWidth,_t=innerHeight;o&&k===h&&Math.abs(_t-f)<140||(h=k,f=_t,(A.w||Ft)&&(A.size(h,f),dt(),Ft&&(N&&Yt(0),A.draw())))};addEventListener("resize",xe);let Zt=k=>{o||(he=k.clientX/h*2-1,Ot=k.clientY/f*2-1)};addEventListener("pointermove",Zt,{passive:!0}),et(),c=requestAnimationFrame(C);let le={C:A,P:d,name(k){t.name=k||" ",Ft&&(dt(),r(".pm-h").textContent=`Umang Saija, for ${k}`)},get p(){return lt},get ready(){return!!Ft},get open(){return At},async cover(k=1200,_t=630){cancelAnimationFrame(c);let $=[h,f];h=k,f=_t,A.q=1,window.__hq=1,A.size(k,_t),dt();let at=[At,Rt,lt,vt];At=0,Rt=1,lt=0,vt=.4,Yt(0),A.K.uTxt.value=1.1,A.draw();let b=await new Promise(x=>A.cv.toBlob(x,"image/jpeg",.86));return[At,Rt,lt,vt]=at,h=$[0],f=$[1],A.size(h,f),dt(),Mt=performance.now(),c=requestAnimationFrame(C),b},end(){l=!0,cancelAnimationFrame(c),removeEventListener("resize",xe),removeEventListener("pointermove",Zt),A.end()}};return i.api=le,le}var hr=document.querySelector(".pm"),gc=document.getElementById("pd").textContent.trim(),Y1=hr.innerHTML,gs=null;"scrollRestoration"in history&&(history.scrollRestoration="manual");gc&&gc!=="{}"?gs=mc(hr,JSON.parse(gc)):parent===window?location.replace("/"):(document.addEventListener("click",i=>{i.target.closest("a")&&i.preventDefault()},!0),window.film={get api(){return gs},name:i=>gs?.name?.(i),show(i,t=0){return gs?.end?.(),hr.className="pm",hr.innerHTML=Y1,gs=mc(hr,i,{at:t,tease:!t}),scrollTo(0,t*innerHeight),gs}},parent.postMessage("film",location.origin));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
