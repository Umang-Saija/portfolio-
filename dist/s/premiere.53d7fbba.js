(()=>{var nh=0,Ll=1,ih=2;var rr=1,sh=2,gs=3,Yn=0,on=1,tn=2,Di=0,_s=1,yi=2,Sl=3,bl=4,rh=5;var Ui=100,ah=101,oh=102,lh=103,ch=104,hh=200,uh=201,dh=202,fh=203,wl=204,Tl=205,ph=206,mh=207,gh=208,_h=209,xh=210,vh=211,Mh=212,yh=213,Lh=214,jr=0,ta=1,ea=2,ns=3,na=4,ia=5,sa=6,ra=7,Ql=0,Sh=1,bh=2,Qn=0,El=1,Al=2,Rl=3,Cl=4,Il=5,Pl=6,Nl=7;var Dl=300,li=301,Li=302,ar=303,or=304,aa=1e3,Vn=1001,oa=1002,Ae=1003,Ba=1004;var Ul=1005;var Ge=1006,wh=1007;var ci=1008;var yn=1009,Fl=1010,Ol=1011,xs=1012,za=1013,Fn=1014,un=1015,On=1016,ka=1017,Ga=1018,Fi=1020,Bl=35902,zl=35899,kl=1021,Gl=1022,Bn=1023,Wn=1026,Zn=1027,Vl=1028,Va=1029,Si=1030,Ha=1031;var Wa=1033,lr=33776,cr=33777,hr=33778,ur=33779,Xa=35840,qa=35841,Ya=35842,Za=35843,$a=36196,Ka=37492,Ja=37496,ja=37488,to=37489,dr=37490,eo=37491,no=37808,io=37809,so=37810,ro=37811,ao=37812,oo=37813,lo=37814,co=37815,ho=37816,uo=37817,fo=37818,po=37819,mo=37820,go=37821,_o=36492,xo=36494,vo=36495,Mo=36283,yo=36284,fr=36285,Lo=36286;var Ns=2300,la=2301,Kr=2302,ul=2303,dl=2400,fl=2401,pl=2402;var Th=3200;var Hl=0,Qh=1,dn="",_n="srgb",Ri="srgb-linear",Ds="linear",xe="srgb";var Jr=7680;var Eh=519,Ah=512,Rh=513,Ch=514,Wl=515,Ih=516,Ph=517,Xl=518,ql=519,Nh=35044;var Yl="300 es",wn=2e3,Us=2001;function Iu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Pu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Pu.Float16Array=Float16Array);function Nu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dh(){let i=Fs("canvas");return i.style.display="block",i}var Sc={},is=null;function Zl(...i){let t="THREE."+i.shift();is?is("log",t,...i):console.log(t,...i)}function Uh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=Uh(i);let t="THREE."+i.shift();if(is)is("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=Uh(i);let t="THREE."+i.shift();if(is)is("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Hn(...i){let t=i.join(" ");t in Sc||(Sc[t]=!0,Yt(...i))}function Fh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Oh={[jr]:jr,[ea]:sa,[na]:na,[ns]:ia,[ta]:ta,[sa]:ea,[ra]:ra,[ia]:ns},Xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bo=Math.PI/180,ca=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function Du(i,t){return(i%t+t)%t}function zo(i,t,e){return(1-e)*i+e*t}function So(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Fu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var nc=class nc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nc.prototype.isVector2=!0;var vt=nc,qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],M=r[a+3];if(f!==M||l!==u||c!==p||h!==g){let m=l*u+c*p+h*g+f*M;m<0&&(u=-u,p=-p,g=-g,M=-M,m=-m);let d=1-o;if(m<.9995){let b=Math.acos(m),E=Math.sin(b);d=Math.sin(d*b)/E,o=Math.sin(o*b)/E,l=l*d+u*o,c=c*d+p*o,h=h*d+g*o,f=f*d+M*o}else{l=l*d+u*o,c=c*d+p*o,h=h*d+g*o,f=f*d+M*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*p-c*u,t[e+1]=l*g+h*u+c*f-o*p,t[e+2]=c*g+h*p+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ic=class ic{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ic.prototype.isVector3=!0;var U=ic,ko=new U,bc=new qn,sc=class sc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],M=s[0],m=s[3],d=s[6],b=s[1],E=s[4],v=s[7],Q=s[2],w=s[5],_=s[8];return r[0]=a*M+o*b+l*Q,r[3]=a*m+o*E+l*w,r[6]=a*d+o*v+l*_,r[1]=c*M+h*b+f*Q,r[4]=c*m+h*E+f*w,r[7]=c*d+h*v+f*_,r[2]=u*M+p*b+g*Q,r[5]=u*m+p*E+g*w,r[8]=u*d+p*v+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=f*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=p*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Go.makeScale(t,e)),this}rotate(t){return Hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Go.makeRotation(-t)),this}translate(t,e){return Hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Go.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sc.prototype.isMatrix3=!0;var $t=sc,Go=new $t,wc=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ou(){let i={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===dn?Ds:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ri]:{primaries:t,whitePoint:n,transfer:Ds,toXYZ:wc,fromXYZ:Tc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:wc,fromXYZ:Tc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var de=Ou();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gi,ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gi===void 0&&(Gi=Fs("canvas")),Gi.width=t.width,Gi.height=t.height;let s=Gi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bu=0,ss=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vo(s[a].image)):r.push(Vo(s[a]))}else r=Vo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var zu=0,Ho=new U,Ve=class i extends Xn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=Ge,a=ci,o=Bn,l=yn,c=i.DEFAULT_ANISOTROPY,h=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=vs(),this.name="",this.source=new ss(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ho).x}get height(){return this.source.getSize(Ho).y}get depth(){return this.source.getSize(Ho).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case aa:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case aa:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Dl;Ve.DEFAULT_ANISOTROPY=1;var rc=class rc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],M=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,v=(p+1)/2,Q=(d+1)/2,w=(h+u)/4,_=(f+M)/4,S=(g+m)/4;return E>v&&E>Q?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=_/n):v>Q?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=S/s):Q<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(Q),n=_/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-M)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rc.prototype.isVector4=!0;var _e=rc,ua=class extends Xn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ve({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ss(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Os=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var da=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Oa=class Oa{constructor(t,e,n,s,r,a,o,l,c,h,f,u,p,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,p,g,M,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,p,g,M,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=M,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),a=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,g=o*h,M=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,g=c*h,M=c*f;e[0]=u+M*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,g=c*h,M=c*f;e[0]=u-M*o,e[4]=-a*f,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,g=o*h,M=o*f;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+M,e[1]=l*f,e[5]=M*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=M-u*f,e[8]=g*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-M*f}else if(t.order==="XZY"){let u=a*l,p=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+M,e[5]=a*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=o*h,e[10]=M*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ku,t,Gu)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),hi.crossVectors(n,mn),hi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),hi.crossVectors(n,mn)),hi.normalize(),Lr.crossVectors(mn,hi),s[0]=hi.x,s[4]=Lr.x,s[8]=mn.x,s[1]=hi.y,s[5]=Lr.y,s[9]=mn.y,s[2]=hi.z,s[6]=Lr.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],M=n[6],m=n[10],d=n[14],b=n[3],E=n[7],v=n[11],Q=n[15],w=s[0],_=s[4],S=s[8],P=s[12],L=s[1],N=s[5],z=s[9],I=s[13],G=s[2],V=s[6],X=s[10],O=s[14],J=s[3],H=s[7],j=s[11],ut=s[15];return r[0]=a*w+o*L+l*G+c*J,r[4]=a*_+o*N+l*V+c*H,r[8]=a*S+o*z+l*X+c*j,r[12]=a*P+o*I+l*O+c*ut,r[1]=h*w+f*L+u*G+p*J,r[5]=h*_+f*N+u*V+p*H,r[9]=h*S+f*z+u*X+p*j,r[13]=h*P+f*I+u*O+p*ut,r[2]=g*w+M*L+m*G+d*J,r[6]=g*_+M*N+m*V+d*H,r[10]=g*S+M*z+m*X+d*j,r[14]=g*P+M*I+m*O+d*ut,r[3]=b*w+E*L+v*G+Q*J,r[7]=b*_+E*N+v*V+Q*H,r[11]=b*S+E*z+v*X+Q*j,r[15]=b*P+E*I+v*O+Q*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],M=t[7],m=t[11],d=t[15],b=l*p-c*u,E=o*p-c*f,v=o*u-l*f,Q=a*p-c*h,w=a*u-l*h,_=a*f-o*h;return e*(M*b-m*E+d*v)-n*(g*b-m*Q+d*w)+s*(g*E-M*Q+d*_)-r*(g*v-M*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],M=t[13],m=t[14],d=t[15],b=e*o-n*a,E=e*l-s*a,v=e*c-r*a,Q=n*l-s*o,w=n*c-r*o,_=s*c-r*l,S=h*M-f*g,P=h*m-u*g,L=h*d-p*g,N=f*m-u*M,z=f*d-p*M,I=u*d-p*m,G=b*I-E*z+v*N+Q*L-w*P+_*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/G;return t[0]=(o*I-l*z+c*N)*V,t[1]=(s*z-n*I-r*N)*V,t[2]=(M*_-m*w+d*Q)*V,t[3]=(u*w-f*_-p*Q)*V,t[4]=(l*L-a*I-c*P)*V,t[5]=(e*I-s*L+r*P)*V,t[6]=(m*v-g*_-d*E)*V,t[7]=(h*_-u*v+p*E)*V,t[8]=(a*z-o*L+c*S)*V,t[9]=(n*L-e*z-r*S)*V,t[10]=(g*w-M*v+d*b)*V,t[11]=(f*v-h*w-p*b)*V,t[12]=(o*P-a*N-l*S)*V,t[13]=(e*N-n*P+s*S)*V,t[14]=(M*E-g*Q-m*b)*V,t[15]=(h*Q-f*E+u*b)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,g=r*f,M=a*h,m=a*f,d=o*f,b=l*c,E=l*h,v=l*f,Q=n.x,w=n.y,_=n.z;return s[0]=(1-(M+d))*Q,s[1]=(p+v)*Q,s[2]=(g-E)*Q,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(u+d))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+E)*_,s[9]=(m-b)*_,s[10]=(1-(u+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Vi.set(s[0],s[1],s[2]).length(),o=Vi.set(s[4],s[5],s[6]).length(),l=Vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rn.copy(this);let c=1/a,h=1/o,f=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,e.setFromRotationMatrix(Rn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,M;if(l)g=r/(a-r),M=a*r/(a-r);else if(o===wn)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Us)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,M;if(l)g=1/(a-r),M=a/(a-r);else if(o===wn)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===Us)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Oa.prototype.isMatrix4=!0;var we=Oa,Vi=new U,Rn=new we,ku=new U(0,0,0),Gu=new U(1,1,1),hi=new U,Lr=new U,mn=new U,Qc=new we,Ec=new qn,mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vu=0,Ac=new U,Hi=new qn,ti=new we,Sr=new U,Qs=new U,Hu=new U,Wu=new qn,Rc=new U(1,0,0),Cc=new U(0,1,0),Ic=new U(0,0,1),Pc={type:"added"},Xu={type:"removed"},Wi={type:"childadded",child:null},Wo={type:"childremoved",child:null},Xo=!0,qo=!0,Un=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new mi,n=new qn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new $t}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Xo,this.matrixWorldAutoUpdate=qo,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(Rc,t)}rotateY(t){return this.rotateOnAxis(Cc,t)}rotateZ(t){return this.rotateOnAxis(Ic,t)}translateOnAxis(t,e){return Ac.copy(t).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rc,t)}translateY(t){return this.translateOnAxis(Cc,t)}translateZ(t){return this.translateOnAxis(Ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sr.copy(t):Sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Qs,Sr,this.up):ti.lookAt(Sr,Qs,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(ti),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xu),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,Hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Wu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qo=t}};Un.DEFAULT_UP=new U(0,1,0);var Dn=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},qu={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),d=this._getHandJoint(c,M);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},wi={h:0,s:0,l:0};function Yo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Du(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yo(a,r,t+1/3),this.g=Yo(a,r,t),this.b=Yo(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let n=Bh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return de.workingToColorSpace(je.copy(this),t),Math.round(le(je.r*255,0,255))*65536+Math.round(le(je.g*255,0,255))*256+Math.round(le(je.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=_n){de.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(wi),Cn.s===0&&(Cn.h=wi.h),wi.s===0&&(wi.h=Cn.h);let n=zo(Cn.h,wi.h,e),s=zo(Cn.s,wi.s,e),r=zo(Cn.l,wi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new he;he.NAMES=Bh;var zs=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},In=new U,ei=new U,Zo=new U,ni=new U,Xi=new U,qi=new U,Nc=new U,$o=new U,Ko=new U,Jo=new U,jo=new _e,tl=new _e,el=new _e,ks=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ei.subVectors(n,e),Zo.subVectors(t,e);let a=In.dot(In),o=In.dot(ei),l=In.dot(Zo),c=ei.dot(ei),h=ei.dot(Zo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return jo.setScalar(0),tl.setScalar(0),el.setScalar(0),jo.fromBufferAttribute(t,e),tl.fromBufferAttribute(t,n),el.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jo,r.x),a.addScaledVector(tl,r.y),a.addScaledVector(el,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ei.subVectors(t,e),In.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),In.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Xi.subVectors(s,n),qi.subVectors(r,n),$o.subVectors(t,n);let l=Xi.dot($o),c=qi.dot($o);if(l<=0&&c<=0)return e.copy(n);Ko.subVectors(t,s);let h=Xi.dot(Ko),f=qi.dot(Ko);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Xi,a);Jo.subVectors(t,r);let p=Xi.dot(Jo),g=qi.dot(Jo);if(g>=0&&p<=g)return e.copy(r);let M=p*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(qi,o);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Nc.subVectors(r,s),o=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Nc,o);let d=1/(m+M+u);return a=M*d,o=u*d,e.copy(n).addScaledVector(Xi,a).addScaledVector(qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Es),wr.subVectors(this.max,Es),Yi.subVectors(t.a,Es),Zi.subVectors(t.b,Es),$i.subVectors(t.c,Es),!nl(Yu,Yi,Zi,$i,wr)))return!1;ui.subVectors(Zi,Yi),di.subVectors($i,Zi),Ti.subVectors(Yi,$i);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ti.z,Ti.y,ui.z,0,-ui.x,di.z,0,-di.x,Ti.z,0,-Ti.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ti.y,Ti.x,0];return nl(e,Yi,Zi,$i,wr)?(Tr.crossVectors(ui,di),e=[Tr.x,Tr.y,Tr.z],nl(e,Yi,Zi,$i,wr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new U,new U,new U,new U,new U,new U,new U,new U],Pn=new U,br=new gi,Yi=new U,Zi=new U,$i=new U,ui=new U,di=new U,Ti=new U,Es=new U,wr=new U,Tr=new U,Qi=new U,Yu=[1,0,0,0,1,0,0,0,1];function nl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qi.fromArray(i,r);let o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Be=new U,Qr=new vt,Zu=0,Ye=class extends Xn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nh,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=t!==void 0?$l(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qr.fromBufferAttribute(this,e),Qr.applyMatrix3(t),this.setXY(e,Qr.x,Qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fu(t,this.array)}};var as=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var os=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ue=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},$u=new gi,As=new U,il=new U,Ci=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$u.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);let e=As.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(il)),this.expandByPoint(As.copy(t.center).sub(il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ku=0,bn=new we,sl=new Un,Ki=new U,gn=new gi,Rs=new gi,kn=new U,Er=new U,Ar=new U,Ze=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Iu(t)?os:as)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return sl.lookAt(t),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Er.addVectors(this.boundingBox.min,gn.min),Ar.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Er),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Er.addVectors(gn.min,Rs.min),Ar.addVectors(gn.max,Rs.max),gn.expandByPoint(Er),gn.expandByPoint(Ar)):(gn.expandByPoint(Rs.min),gn.expandByPoint(Rs.max))}gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)kn.fromBufferAttribute(o,c),l&&(Ki.fromBufferAttribute(t,c),kn.add(Ki)),s=Math.max(s,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new U,l[P]=new U;let h=new U,f=new U,u=new U,p=new vt,g=new vt,M=new vt,m=new U,d=new U;function b(P,L,N){c[P]=c[L]=c[N]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,L),u.fromBufferAttribute(n,N),p.fromBufferAttribute(r,P),g.fromBufferAttribute(r,L),M.fromBufferAttribute(r,N),f.sub(h),u.sub(h),g.sub(p),M.sub(p);let z=1/(g.x*M.y-M.x*g.y);isFinite(z)&&(m.copy(f).multiplyScalar(M.y).addScaledVector(u,-g.y).multiplyScalar(z),d.copy(u).multiplyScalar(g.x).addScaledVector(f,-M.x).multiplyScalar(z),o[P].add(m),o[L].add(m),o[N].add(m),l[P].add(d),l[L].add(d),l[N].add(d))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,L=E.length;P<L;++P){let N=E[P],z=N.start,I=N.count;for(let G=z,V=Math.min(t.count,z+I);G<V;G+=3)b(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let v=new U,Q=new U,w=new U,_=new U;function S(P){w.fromBufferAttribute(s,P),_.copy(w);let L=o[P];v.copy(L),v.sub(w.multiplyScalar(w.dot(L))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),Q.crossVectors(_,L);let z=Q.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,z)}for(let P=0,L=n.count;P<L;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),M=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)kn.fromBufferAttribute(t,e),kn.normalize(),t.setXYZ(e,kn.x,kn.y,kn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*h;for(let d=0;d<h;d++)u[g++]=c[p++]}return new Ye(u,h,f)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rl=new U,Ju=new U,ju=new $t,Nn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=rl.subVectors(n,e).cross(Ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(rl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ju.getNormalMatrix(t),s=this.coplanarPoint(rl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},td=0,_i=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=_s,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=Tl,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var si=new U,al=new U,Rr=new U,Cr=new U,Gs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){al.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),Cr.copy(this.origin).sub(al);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Rr),o=Cr.dot(this.direction),l=-Cr.dot(Rr),c=Cr.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let M=1/h;f*=M,u*=M,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(al).addScaledVector(Rr,u),p}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,g=e.x-a.x,M=e.y-a.y,m=e.z-a.z,d=n.x-a.x,b=n.y-a.y,E=n.z-a.z,v=Math.abs(l),Q=Math.abs(c),w=Math.abs(h),_,S,P,L,N,z,I,G,V,X,O,J;if(v>=Q&&v>=w?(P=l,z=f,V=g,J=d,l>=0?(_=c,S=h,L=u,N=p,I=M,G=m,X=b,O=E):(_=h,S=c,L=p,N=u,I=m,G=M,X=E,O=b)):Q>=w?(P=c,z=u,V=M,J=b,c>=0?(_=h,S=l,L=p,N=f,I=m,G=g,X=E,O=d):(_=l,S=h,L=f,N=p,I=g,G=m,X=d,O=E)):(P=h,z=p,V=m,J=E,h>=0?(_=l,S=c,L=f,N=u,I=g,G=M,X=d,O=b):(_=c,S=l,L=u,N=f,I=M,G=g,X=b,O=d)),P===0)return null;let H=_/P,j=S/P,ut=1/P,wt=L-H*z,Ht=N-j*z,q=I-H*V,mt=G-j*V,Et=X-H*J,kt=O-j*J,Tt=Et*mt-kt*q,zt=wt*kt-Ht*Et,Me=q*Ht-mt*wt;if(s){if(Tt<0||zt<0||Me<0)return null}else if((Tt<0||zt<0||Me<0)&&(Tt>0||zt>0||Me>0))return null;let Ot=Tt+zt+Me;if(Ot===0)return null;let Zt=ut*(Tt*z+zt*V+Me*J);return(Ot>0?Zt<0:Zt>0)?null:this.at(Zt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ls=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dc=new we,Ei=new Gs,Ir=new Ci,Uc=new U,Pr=new U,Nr=new U,Dr=new U,Fc=new U,Oc=new U,Bc=new U,Ur=new vt,Fr=new vt,Or=new vt,ol=new _e,Br=new _e,zc=new U,zr=new U,ye=class extends Un{constructor(t=new Ze,e=new ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Br.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(ol.fromBufferAttribute(a[c],e),o?Br.addScaledVector(ol,f):Br.addScaledVector(ol.sub(n),f))}n.add(Br)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(Ir.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Ir,Uc)===null||Ei.origin.distanceToSquared(Uc)>(t.far-t.near)**2))&&(Dc.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(Dc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let m=u[g],d=a[m.materialIndex],b=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,Q=E;v<Q;v+=3){let w=o.getX(v),_=o.getX(v+1),S=o.getX(v+2);s=kr(this,d,t,n,c,h,f,w,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=g,d=M;m<d;m+=3){let b=o.getX(m),E=o.getX(m+1),v=o.getX(m+2);s=kr(this,a,t,n,c,h,f,b,E,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let m=u[g],d=a[m.materialIndex],b=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,Q=E;v<Q;v+=3){let w=v,_=v+1,S=v+2;s=kr(this,d,t,n,c,h,f,w,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=g,d=M;m<d;m+=3){let b=m,E=m+1,v=m+2;s=kr(this,a,t,n,c,h,f,b,E,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ed(i,t,e,n,s,r,a,o){let l;if(t.side===on?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Yn,o),l===null)return null;zr.copy(o),zr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(zr);return c<e.near||c>e.far?null:{distance:c,point:zr.clone(),object:i}}function kr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Pr),i.getVertexAttribute("position",l,Nr),i.getVertexAttribute("position",c,Dr);let h=ed(i,t,e,n,Pr,Nr,Dr,zc);if(h){let f=new U;ks.getBarycoord(zc,Pr,Nr,Dr,f),s&&(i.getVertexAttribute("uv",o,Ur),i.getVertexAttribute("uv",l,Fr),i.getVertexAttribute("uv",c,Or),h.uv=new vt().addScaledVector(Ur,f.x).addScaledVector(Fr,f.y).addScaledVector(Or,f.z)),r&&(i.getVertexAttribute("uv1",o,Ur),i.getVertexAttribute("uv1",l,Fr),i.getVertexAttribute("uv1",c,Or),h.uv1=new vt().addScaledVector(Ur,f.x).addScaledVector(Fr,f.y).addScaledVector(Or,f.z)),a&&(i.getVertexAttribute("normal",o,Fc),i.getVertexAttribute("normal",l,Oc),i.getVertexAttribute("normal",c,Bc),h.normal=new U().addScaledVector(Fc,f.x).addScaledVector(Oc,f.y).addScaledVector(Bc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};ks.getNormal(Pr,Nr,Dr,u.normal),h.face=u,h.barycoord=f}return h}var fa=class extends Ve{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ae,h=Ae,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ai=new Ci,nd=new vt(.5,.5),Gr=new U,Ii=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],M=r[9],m=r[10],d=r[11],b=r[12],E=r[13],v=r[14],Q=r[15];if(s[0].setComponents(c-a,p-h,d-g,Q-b).normalize(),s[1].setComponents(c+a,p+h,d+g,Q+b).normalize(),s[2].setComponents(c+o,p+f,d+M,Q+E).normalize(),s[3].setComponents(c-o,p-f,d-M,Q-E).normalize(),n)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,p-u,d-m,Q-v).normalize();else if(s[4].setComponents(c-l,p-u,d-m,Q-v).normalize(),e===wn)s[5].setComponents(c+l,p+u,d+m,Q+v).normalize();else if(e===Us)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);let e=nd.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kc=new we,pa=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];kc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ii),n[s].setFromProjectionMatrix(kc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ii),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ma=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gc=new we,ml=new Gs,Vr=new Ci,Hr=new U,Vs=class extends Un{constructor(t=new Ze,e=new ma){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(s),Vr.radius+=r,t.ray.intersectsSphere(Vr)===!1)return;Gc.copy(s).invert(),ml.copy(t.ray).applyMatrix4(Gc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,M=p;g<M;g++){let m=c.getX(g);Hr.fromBufferAttribute(f,m),Vc(Hr,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,M=p;g<M;g++)Hr.fromBufferAttribute(f,g),Vc(Hr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vc(i,t,e,n,s,r,a){let o=ml.distanceSqToPoint(i);if(o<e){let l=new U;ml.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Hs=class extends Ve{constructor(t,e,n,s,r=Ge,a=Ge,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Ws=class extends Ve{constructor(t=[],e=li,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hs=class extends Ve{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ai=class extends Ve{constructor(t,e,n=Fn,s,r,a,o=Ae,l=Ae,c,h=Wn,f=1){if(h!==Wn&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ss(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xs=class extends ai{constructor(t,e=Fn,n=li,s,r,a=Ae,o=Ae,l,c=Wn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qs=class extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hn=class i extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(f,2));function g(M,m,d,b,E,v,Q,w,_,S,P){let L=v/_,N=Q/S,z=v/2,I=Q/2,G=w/2,V=_+1,X=S+1,O=0,J=0,H=new U;for(let j=0;j<X;j++){let ut=j*N-I;for(let wt=0;wt<V;wt++){let Ht=wt*L-z;H[M]=Ht*b,H[m]=ut*E,H[d]=G,c.push(H.x,H.y,H.z),H[M]=0,H[m]=0,H[d]=w>0?1:-1,h.push(H.x,H.y,H.z),f.push(wt/_),f.push(1-j/S),O+=1}}for(let j=0;j<S;j++)for(let ut=0;ut<_;ut++){let wt=u+ut+V*j,Ht=u+ut+V*(j+1),q=u+(ut+1)+V*(j+1),mt=u+(ut+1)+V*j;l.push(wt,Ht,mt),l.push(Ht,q,mt),J+=6}o.addGroup(p,J,P),p+=J,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ys=class i extends Ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,M=[],m=n/2,d=0;b(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(p,2));function b(){let v=new U,Q=new U,w=0,_=(e-t)/n;for(let S=0;S<=r;S++){let P=[],L=S/r,N=L*(e-t)+t;for(let z=0;z<=s;z++){let I=z/s,G=I*l+o,V=Math.sin(G),X=Math.cos(G);Q.x=N*V,Q.y=-L*n+m,Q.z=N*X,f.push(Q.x,Q.y,Q.z),v.set(V,_,X).normalize(),u.push(v.x,v.y,v.z),p.push(I,1-L),P.push(g++)}M.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let L=M[P][S],N=M[P+1][S],z=M[P+1][S+1],I=M[P][S+1];(t>0||P!==0)&&(h.push(L,N,I),w+=3),(e>0||P!==r-1)&&(h.push(N,z,I),w+=3)}c.addGroup(d,w,0),d+=w}function E(v){let Q=g,w=new vt,_=new U,S=0,P=v===!0?t:e,L=v===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,m*L,0),u.push(0,L,0),p.push(.5,.5),g++;let N=g;for(let z=0;z<=s;z++){let G=z/s*l+o,V=Math.cos(G),X=Math.sin(G);_.x=P*X,_.y=m*L,_.z=P*V,f.push(_.x,_.y,_.z),u.push(0,L,0),w.x=V*.5+.5,w.y=X*.5*L+.5,p.push(w.x,w.y),g++}for(let z=0;z<s;z++){let I=Q+z,G=N+z;v===!0?h.push(G,G+1,I):h.push(G+1,G,I),S+=3}c.addGroup(d,S,v===!0?1:2),d+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new we;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(le(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(le(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},us=class extends vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ga=class extends us{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Hc=new U,Wc=new U,ll=new Kl,cl=new Kl,hl=new Kl,_a=class extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Wc.subVectors(s[0],s[1]).add(s[0]),c=Wc);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Hc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),ll.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,M,m),cl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,M,m),hl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,M,m)}else this.curveType==="catmullrom"&&(ll.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),cl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),hl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(ll.calc(l),cl.calc(l),hl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function id(i,t){let e=1-i;return e*e*t}function sd(i,t){return 2*(1-i)*i*t}function rd(i,t){return i*i*t}function Is(i,t,e,n){return id(i,t)+sd(i,e)+rd(i,n)}function ad(i,t){let e=1-i;return e*e*e*t}function od(i,t){let e=1-i;return 3*e*e*i*t}function ld(i,t){return 3*(1-i)*i*i*t}function cd(i,t){return i*i*i*t}function Ps(i,t,e,n,s){return ad(i,t)+od(i,e)+ld(i,n)+cd(i,s)}var Zs=class extends vn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ps(t,s.x,r.x,a.x,o.x),Ps(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends vn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ps(t,s.x,r.x,a.x,o.x),Ps(t,s.y,r.y,a.y,o.y),Ps(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$s=class extends vn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends vn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ks=class extends vn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Is(t,s.x,r.x,a.x),Is(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends vn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Is(t,s.x,r.x,a.x),Is(t,s.y,r.y,a.y),Is(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Js=class extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Xc(o,l.x,c.x,h.x,f.x),Xc(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:ga,CatmullRomCurve3:_a,CubicBezierCurve:Zs,CubicBezierCurve3:xa,EllipseCurve:us,LineCurve:$s,LineCurve3:va,QuadraticBezierCurve:Ks,QuadraticBezierCurve3:Ma,SplineCurve:Js}),ya=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},oi=class extends ya{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $s(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ks(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Zs(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Js(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new us(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pi=class extends oi{constructor(t){super(t),this.uuid=vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new oi().fromJSON(s))}return this}};function hd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=zh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=md(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let p=i[u],g=i[u+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return js(r,a,e,o,l,c,0),a}function zh(i,t,e,n,s){let r;if(s===Td(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=qc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=qc(a/n|0,i[a],i[a+1],r);return r&&ds(r,r.next)&&(er(r),r=r.next),r}function Ni(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ds(e,e.next)||Ee(e.prev,e,e.next)===0)){if(er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function js(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Md(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?dd(i,n,s,r):ud(i)){t.push(l.i,i.i,c.i),er(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=fd(Ni(i),t),js(i,t,e,n,s,r,2)):a===2&&pd(i,t,e,n,s,r):js(Ni(i),t,e,n,s,r,1);break}}}function ud(i){let t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&Cs(s,o,r,l,a,c,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ee(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(o,l,c),g=Math.min(h,f,u),M=Math.max(o,l,c),m=Math.max(h,f,u),d=_l(p,g,t,e,n),b=_l(M,m,t,e,n),E=i.prevZ,v=i.nextZ;for(;E&&E.z>=d&&v&&v.z<=b;){if(E.x>=p&&E.x<=M&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&Cs(o,h,l,f,c,u,E.x,E.y)&&Ee(E.prev,E,E.next)>=0||(E=E.prevZ,v.x>=p&&v.x<=M&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Cs(o,h,l,f,c,u,v.x,v.y)&&Ee(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;E&&E.z>=d;){if(E.x>=p&&E.x<=M&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&Cs(o,h,l,f,c,u,E.x,E.y)&&Ee(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;v&&v.z<=b;){if(v.x>=p&&v.x<=M&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Cs(o,h,l,f,c,u,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function fd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ds(n,s)&&Gh(n,e,e.next,s)&&tr(n,s)&&tr(s,n)&&(t.push(n.i,e.i,s.i),er(e),er(e.next),e=i=s),e=e.next}while(e!==i);return Ni(e)}function pd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sd(a,o)){let l=Vh(a,o);a=Ni(a,a.next),l=Ni(l,l.next),js(a,t,e,n,s,r,0),js(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function md(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=zh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ld(c))}s.sort(gd);for(let r=0;r<s.length;r++)e=_d(s[r],e);return e}function gd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function _d(i,t){let e=xd(i,t);if(!e)return t;let n=Vh(e,i);return Ni(n,n.next),Ni(e,e.next)}function xd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ds(i,e))return e;do{if(ds(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&kh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);tr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&vd(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function vd(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function Md(i,t,e,n){let s=i;do s.z===0&&(s.z=_l(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yd(s)}function yd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function _l(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ld(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function kh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Cs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&kh(i,t,e,n,s,r,a,o)}function Sd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bd(i,t)&&(tr(i,t)&&tr(t,i)&&wd(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||ds(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ds(i,t){return i.x===t.x&&i.y===t.y}function Gh(i,t,e,n){let s=Xr(Ee(i,t,e)),r=Xr(Ee(i,t,n)),a=Xr(Ee(e,n,i)),o=Xr(Ee(e,n,t));return!!(s!==r&&a!==o||s===0&&Wr(i,e,t)||r===0&&Wr(i,n,t)||a===0&&Wr(e,i,n)||o===0&&Wr(e,t,n))}function Wr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xr(i){return i>0?1:i<0?-1:0}function bd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function tr(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function wd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Vh(i,t){let e=xl(i.i,i.x,i.y),n=xl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qc(i,t,e,n){let s=xl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Td(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var vl=class{static triangulate(t,e,n=2){return hd(t,e,n)}},pi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Yc(t),Zc(n,t);let a=t.length;e.forEach(Yc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Zc(n,e[l]);let o=vl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Yc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var fs=class i extends Ze{constructor(t=new Pi([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ue(s,3)),this.setAttribute("uv",new Ue(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Qd,E,v=!1,Q,w,_,S;if(d){E=d.getSpacedPoints(h),v=!0,u=!1;let tt=d.isCatmullRomCurve3?d.closed:!1;Q=d.computeFrenetFrames(h,tt),w=new U,_=new U,S=new U}u||(m=0,p=0,g=0,M=0);let P=o.extractPoints(c),L=P.shape,N=P.holes;!pi.isClockWise(L)&&(L=L.reverse());for(let tt=0,xt=N.length;tt<xt;tt++){let ft=N[tt];pi.isClockWise(ft)&&(N[tt]=ft.reverse())}function I(tt){let ft=10000000000000001e-36,Rt=tt[0];for(let Mt=1;Mt<=tt.length;Mt++){let Vt=Mt%tt.length,gt=tt[Vt],Jt=gt.x-Rt.x,jt=gt.y-Rt.y,ue=Jt*Jt+jt*jt,R=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Re=ft*R*R;if(ue<=Re){tt.splice(Vt,1),Mt--;continue}Rt=gt}}I(L),N.forEach(I);let G=N.length,V=L;for(let tt=0;tt<G;tt++){let xt=N[tt];L=L.concat(xt)}function X(tt,xt,ft){return xt||qt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(xt,ft)}let O=L.length;function J(tt,xt,ft){let Rt,Mt,Vt,gt=tt.x-xt.x,Jt=tt.y-xt.y,jt=ft.x-tt.x,ue=ft.y-tt.y,R=gt*gt+Jt*Jt,Re=gt*ue-Jt*jt;if(Math.abs(Re)>Number.EPSILON){let te=Math.sqrt(R),Ct=Math.sqrt(jt*jt+ue*ue),rt=xt.x-Jt/te,me=xt.y+gt/te,Nt=ft.x-ue/Ct,Xt=ft.y+jt/Ct,T=((Nt-rt)*ue-(Xt-me)*jt)/(gt*ue-Jt*jt);Rt=rt+gt*T-tt.x,Mt=me+Jt*T-tt.y;let x=Rt*Rt+Mt*Mt;if(x<=2)return new vt(Rt,Mt);Vt=Math.sqrt(x/2)}else{let te=!1;gt>Number.EPSILON?jt>Number.EPSILON&&(te=!0):gt<-Number.EPSILON?jt<-Number.EPSILON&&(te=!0):Math.sign(Jt)===Math.sign(ue)&&(te=!0),te?(Rt=-Jt,Mt=gt,Vt=Math.sqrt(R)):(Rt=gt,Mt=Jt,Vt=Math.sqrt(R/2))}return new vt(Rt/Vt,Mt/Vt)}let H=[];for(let tt=0,xt=V.length,ft=xt-1,Rt=tt+1;tt<xt;tt++,ft++,Rt++)ft===xt&&(ft=0),Rt===xt&&(Rt=0),H[tt]=J(V[tt],V[ft],V[Rt]);let j=[],ut,wt=H.concat();for(let tt=0,xt=G;tt<xt;tt++){let ft=N[tt];ut=[];for(let Rt=0,Mt=ft.length,Vt=Mt-1,gt=Rt+1;Rt<Mt;Rt++,Vt++,gt++)Vt===Mt&&(Vt=0),gt===Mt&&(gt=0),ut[Rt]=J(ft[Rt],ft[Vt],ft[gt]);j.push(ut),wt=wt.concat(ut)}let Ht;if(m===0)Ht=pi.triangulateShape(V,N);else{let tt=[],xt=[];for(let ft=0;ft<m;ft++){let Rt=ft/m,Mt=p*Math.cos(Rt*Math.PI/2),Vt=g*Math.sin(Rt*Math.PI/2)+M;for(let gt=0,Jt=V.length;gt<Jt;gt++){let jt=X(V[gt],H[gt],Vt);zt(jt.x,jt.y,-Mt),Rt===0&&tt.push(jt)}for(let gt=0,Jt=G;gt<Jt;gt++){let jt=N[gt];ut=j[gt];let ue=[];for(let R=0,Re=jt.length;R<Re;R++){let te=X(jt[R],ut[R],Vt);zt(te.x,te.y,-Mt),Rt===0&&ue.push(te)}Rt===0&&xt.push(ue)}}Ht=pi.triangulateShape(tt,xt)}let q=Ht.length,mt=g+M;for(let tt=0;tt<O;tt++){let xt=u?X(L[tt],wt[tt],mt):L[tt];v?(_.copy(Q.normals[0]).multiplyScalar(xt.x),w.copy(Q.binormals[0]).multiplyScalar(xt.y),S.copy(E[0]).add(_).add(w),zt(S.x,S.y,S.z)):zt(xt.x,xt.y,0)}for(let tt=1;tt<=h;tt++)for(let xt=0;xt<O;xt++){let ft=u?X(L[xt],wt[xt],mt):L[xt];v?(_.copy(Q.normals[tt]).multiplyScalar(ft.x),w.copy(Q.binormals[tt]).multiplyScalar(ft.y),S.copy(E[tt]).add(_).add(w),zt(S.x,S.y,S.z)):zt(ft.x,ft.y,f/h*tt)}for(let tt=m-1;tt>=0;tt--){let xt=tt/m,ft=p*Math.cos(xt*Math.PI/2),Rt=g*Math.sin(xt*Math.PI/2)+M;for(let Mt=0,Vt=V.length;Mt<Vt;Mt++){let gt=X(V[Mt],H[Mt],Rt);zt(gt.x,gt.y,f+ft)}for(let Mt=0,Vt=N.length;Mt<Vt;Mt++){let gt=N[Mt];ut=j[Mt];for(let Jt=0,jt=gt.length;Jt<jt;Jt++){let ue=X(gt[Jt],ut[Jt],Rt);v?zt(ue.x,ue.y+E[h-1].y,E[h-1].x+ft):zt(ue.x,ue.y,f+ft)}}}Et(),kt();function Et(){let tt=s.length/3;if(u){let xt=0,ft=O*xt;for(let Rt=0;Rt<q;Rt++){let Mt=Ht[Rt];Me(Mt[2]+ft,Mt[1]+ft,Mt[0]+ft)}xt=h+m*2,ft=O*xt;for(let Rt=0;Rt<q;Rt++){let Mt=Ht[Rt];Me(Mt[0]+ft,Mt[1]+ft,Mt[2]+ft)}}else{for(let xt=0;xt<q;xt++){let ft=Ht[xt];Me(ft[2],ft[1],ft[0])}for(let xt=0;xt<q;xt++){let ft=Ht[xt];Me(ft[0]+O*h,ft[1]+O*h,ft[2]+O*h)}}n.addGroup(tt,s.length/3-tt,0)}function kt(){let tt=s.length/3,xt=0;Tt(V,xt),xt+=V.length;for(let ft=0,Rt=N.length;ft<Rt;ft++){let Mt=N[ft];Tt(Mt,xt),xt+=Mt.length}n.addGroup(tt,s.length/3-tt,1)}function Tt(tt,xt){let ft=tt.length;for(;--ft>=0;){let Rt=ft,Mt=ft-1;Mt<0&&(Mt=tt.length-1);for(let Vt=0,gt=h+m*2;Vt<gt;Vt++){let Jt=O*Vt,jt=O*(Vt+1),ue=xt+Rt+Jt,R=xt+Mt+Jt,Re=xt+Mt+jt,te=xt+Rt+jt;Ot(ue,R,Re,te)}}}function zt(tt,xt,ft){l.push(tt),l.push(xt),l.push(ft)}function Me(tt,xt,ft){Zt(tt),Zt(xt),Zt(ft);let Rt=s.length/3,Mt=b.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);ae(Mt[0]),ae(Mt[1]),ae(Mt[2])}function Ot(tt,xt,ft,Rt){Zt(tt),Zt(xt),Zt(Rt),Zt(xt),Zt(ft),Zt(Rt);let Mt=s.length/3,Vt=b.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);ae(Vt[0]),ae(Vt[1]),ae(Vt[3]),ae(Vt[1]),ae(Vt[2]),ae(Vt[3])}function Zt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function ae(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ed(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gl[s.type]().fromJSON(s)),new i(n,t.options)}},Qd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],M=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-f),new vt(u,1-g),new vt(M,1-d)]:[new vt(o,1-l),new vt(h,1-f),new vt(p,1-g),new vt(m,1-d)]}};function Ed(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Tn=class i extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],g=[],M=[],m=[];for(let d=0;d<h;d++){let b=d*u-a;for(let E=0;E<c;E++){let v=E*f-r;g.push(v,-b,0),M.push(0,0,1),m.push(E/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<o;b++){let E=b+c*d,v=b+c*(d+1),Q=b+1+c*(d+1),w=b+1+c*d;p.push(E,v,w),p.push(v,Q,w)}this.setIndex(p),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(M,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Oi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($c(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($c(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=Oi(i[e]);for(let s in n)t[s]=n[s]}return t}function $c(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ad(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Hh={clone:Oi,merge:en},Rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rd,this.fragmentShader=Cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oi(t.uniforms),this.uniformsGroups=Ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},La=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Sa=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ba=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ji(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wa=class extends xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dl,endingEnd:dl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fl:r=t,o=2*e-n;break;case pl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fl:a=t,l=2*n-e;break;case pl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),M=g*g,m=M*g,d=-u*m+2*u*M-u*g,b=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*g+1,E=(-1-p)*m+(1.5+p)*M+.5*g,v=p*m-p*M;for(let Q=0;Q!==o;++Q)r[Q]=d*a[h+Q]+b*a[c+Q]+E*a[l+Q]+v*a[f+Q];return r}},Ta=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Qa=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ea=class extends xi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),M=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*g;return r}let u=o*2,p=t-1;for(let g=0;g!==o;++g){let M=a[c+g],m=a[l+g],d=p*u+g*2,b=f[d],E=f[d+1],v=t*u+g*2,Q=h[v],w=h[v+1],_=Pd(n,e,b,Q,s);r[g]=Wh(_,M,E,w,m)}return r}};function Wh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Id(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Pd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Wh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Id(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ji(e,this.TimeBufferType),this.values=Ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ji(t.times,Array),values:Ji(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),qr(t.settings)&&(n.settings={inTangents:Ji(t.settings.inTangents,Array),outTangents:Ji(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ea(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ns:e=this.InterpolantFactoryMethodDiscrete;break;case la:e=this.InterpolantFactoryMethodLinear;break;case Kr:e=this.InterpolantFactoryMethodSmooth;break;case ul:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return Kr;case this.InterpolantFactoryMethodBezier:return ul}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;qr(this.settings)&&(Kc(this.settings.inTangents,t),Kc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;qr(this.settings)&&(Jc(this.settings.inTangents,t),Jc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Nu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let M=e[f+g];if(M!==e[u+g]||M!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,qr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Jc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=la;var vi=class extends Mn{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Ns;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Aa.prototype.ValueTypeName="color";var Ra=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="number";var Ca=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},nr=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Ns;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Ia.prototype.ValueTypeName="vector";var Pa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xh=new Pa,Na=class{constructor(t){this.manager=t!==void 0?t:Xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=new U,Zr=new qn,Gn=new U,ir=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yr,Zr,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Zr,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Yr,Zr,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Zr,Gn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fi=new U,jc=new vt,th=new vt,an=class extends ir{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,jc,th),e.subVectors(th,jc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Da=class extends ir{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var sr=class extends Ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ji=-90,ts=1,ps=class extends Un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(ji,ts,t,e);s.layers=this.layers,this.add(s);let r=new an(ji,ts,t,e);r.layers=this.layers,this.add(r);let a=new an(ji,ts,t,e);a.layers=this.layers,this.add(a);let o=new an(ji,ts,t,e);o.layers=this.layers,this.add(o);let l=new an(ji,ts,t,e);l.layers=this.layers,this.add(l);let c=new an(ji,ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ua=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jl="\\[\\]\\.:\\/",Nd=new RegExp("["+jl+"]","g"),tc="[^"+jl+"]",Dd="[^"+jl.replace("\\.","")+"]",Ud=/((?:WC+[\/:])*)/.source.replace("WC",tc),Fd=/(WCOD+)?/.source.replace("WCOD",Dd),Od=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc),Bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc),zd=new RegExp("^"+Ud+Fd+Od+Bd+"$"),kd=["material","materials","bones","map"],$r=["__proto__","constructor","prototype"],Ml=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nd,"")}static parseTrackName(t){let e=zd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if($r.includes(n)||$r.includes(e.objectIndex)||$r.includes(s)||$r.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Ml;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i2=new Float32Array(1);var ac=class ac{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ac.prototype.isMatrix2=!0;var yl=ac,eh=new vt,Fa=class{constructor(t=new vt(1/0,1/0),e=new vt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=eh.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,eh).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var ms=class{constructor(){this.type="ShapePath",this.color=new he,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new oi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,f=c.length;for(let u=0,p=f-1;u<f;p=u++){let g=c[u],M=c[p];g.y>l.y!=M.y>l.y&&l.x<(M.x-g.x)*(l.y-g.y)/(M.y-g.y)+g.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new vt);if(t(h,l))return h;let f=h.y,u=[],p=l.length;for(let g=0;g<p;g++){let M=l[g],m=l[(g+1)%p];if(M.y>f!=m.y>f){let d=M.x+(f-M.y)*(m.x-M.x)/(m.y-M.y);u.push(d)}}return u.length>1&&(u.sort((g,M)=>g-M),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Yt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=pi.area(c);if(h===0)continue;let f=new Fa;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:e(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Pi;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new oi;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function ec(i,t,e,n){let s=Gd(n);switch(e){case kl:return i*t;case Vl:return i*t/s.components*s.byteLength;case Va:return i*t/s.components*s.byteLength;case Si:return i*t*2/s.components*s.byteLength;case Ha:return i*t*2/s.components*s.byteLength;case Gl:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case Wa:return i*t*4/s.components*s.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:case Za:return Math.max(i,16)*Math.max(t,8)/4;case Xa:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case $a:case Ka:case ja:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:case dr:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case lo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ho:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _o:case xo:case vo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mo:case yo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fr:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gd(i){switch(i){case yn:case Fl:return{byteLength:1,components:1};case xs:case Ol:case On:return{byteLength:2,components:1};case ka:case Ga:return{byteLength:2,components:4};case Fn:case za:case un:return{byteLength:4,components:1};case Bl:case zl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $d(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let M=u[p],m=u[g];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++p,u[p]=m)}u.length=p+1;for(let g=0,M=u.length;g<M;g++){let m=u[g];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jd=`#ifdef USE_ALPHAHASH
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
#endif`,jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sf=`#ifdef USE_AOMAP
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
#endif`,rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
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
#endif`,of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uf=`#ifdef USE_IRIDESCENCE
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
#endif`,df=`#ifdef USE_BUMPMAP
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yf=`#define PI 3.141592653589793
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
} // validated`,Lf=`vec3 transformedNormal = objectNormal;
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
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Of=`#ifdef USE_GRADIENTMAP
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
}`,Bf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vf=`#ifdef USE_ANISOTROPY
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
#endif`,Hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yf=`PhysicalMaterial material;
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
#endif`,Zf=`uniform sampler2D dfgLUT;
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
}`,$f=`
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,op=`#if defined( USE_POINTS_UV )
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
#endif`,lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,up=`#if defined( USE_MORPHCOLORS )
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
#endif`,dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`#ifdef USE_MORPHTARGETS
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
#endif`,pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mp=`#ifdef USE_NORMALMAP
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
#endif`,yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Up=`float getShadowMask() {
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
}`,Fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform float backgroundBlurriness;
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`#include <common>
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
}`,s0=`#if DEPTH_PACKING == 3200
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
}`,r0=`#define DISTANCE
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
}`,a0=`#define DISTANCE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`uniform float scale;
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,d0=`uniform vec3 diffuse;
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
}`,f0=`#define LAMBERT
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
}`,p0=`#define LAMBERT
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
}`,m0=`#define MATCAP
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
}`,g0=`#define MATCAP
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
}`,_0=`#define NORMAL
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
}`,x0=`#define NORMAL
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
}`,v0=`#define PHONG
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
}`,M0=`#define PHONG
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
}`,y0=`#define STANDARD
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
}`,L0=`#define STANDARD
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
}`,S0=`#define TOON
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
}`,b0=`#define TOON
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
}`,w0=`uniform float size;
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
}`,T0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,E0=`uniform vec3 color;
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
}`,A0=`uniform float rotation;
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
}`,R0=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Kd,alphahash_pars_fragment:Jd,alphamap_fragment:jd,alphamap_pars_fragment:tf,alphatest_fragment:ef,alphatest_pars_fragment:nf,aomap_fragment:sf,aomap_pars_fragment:rf,batching_pars_vertex:af,batching_vertex:of,begin_vertex:lf,beginnormal_vertex:cf,bsdfs:hf,iridescence_fragment:uf,bumpmap_pars_fragment:df,clipping_planes_fragment:ff,clipping_planes_pars_fragment:pf,clipping_planes_pars_vertex:mf,clipping_planes_vertex:gf,color_fragment:_f,color_pars_fragment:xf,color_pars_vertex:vf,color_vertex:Mf,common:yf,defaultnormal_vertex:Lf,displacementmap_pars_vertex:Sf,displacementmap_vertex:bf,emissivemap_fragment:wf,emissivemap_pars_fragment:Tf,colorspace_fragment:Qf,colorspace_pars_fragment:Ef,envmap_fragment:Af,envmap_common_pars_fragment:Rf,envmap_pars_fragment:Cf,envmap_pars_vertex:If,envmap_physical_pars_fragment:Vf,envmap_vertex:Pf,fog_vertex:Nf,fog_pars_vertex:Df,fog_fragment:Uf,fog_pars_fragment:Ff,gradientmap_pars_fragment:Of,lightmap_pars_fragment:Bf,lights_lambert_fragment:zf,lights_lambert_pars_fragment:kf,lights_pars_begin:Gf,lights_toon_fragment:Hf,lights_toon_pars_fragment:Wf,lights_phong_fragment:Xf,lights_phong_pars_fragment:qf,lights_physical_fragment:Yf,lights_physical_pars_fragment:Zf,lights_fragment_begin:$f,lights_fragment_maps:Kf,lights_fragment_end:Jf,lightprobes_pars_fragment:jf,logdepthbuf_fragment:tp,logdepthbuf_pars_fragment:ep,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:ip,map_fragment:sp,map_pars_fragment:rp,map_particle_fragment:ap,map_particle_pars_fragment:op,metalnessmap_fragment:lp,metalnessmap_pars_fragment:cp,morphinstance_vertex:hp,morphcolor_vertex:up,morphnormal_vertex:dp,morphtarget_pars_vertex:fp,morphtarget_vertex:pp,normal_fragment_begin:mp,normal_fragment_maps:gp,normal_pars_fragment:_p,normal_pars_vertex:xp,normal_vertex:vp,normalmap_pars_fragment:Mp,clearcoat_normal_fragment_begin:yp,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Sp,iridescence_pars_fragment:bp,opaque_fragment:wp,packing:Tp,premultiplied_alpha_fragment:Qp,project_vertex:Ep,dithering_fragment:Ap,dithering_pars_fragment:Rp,roughnessmap_fragment:Cp,roughnessmap_pars_fragment:Ip,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Np,shadowmap_vertex:Dp,shadowmask_pars_fragment:Up,skinbase_vertex:Fp,skinning_pars_vertex:Op,skinning_vertex:Bp,skinnormal_vertex:zp,specularmap_fragment:kp,specularmap_pars_fragment:Gp,tonemapping_fragment:Vp,tonemapping_pars_fragment:Hp,transmission_fragment:Wp,transmission_pars_fragment:Xp,uv_pars_fragment:qp,uv_pars_vertex:Yp,uv_vertex:Zp,worldpos_vertex:$p,background_vert:Kp,background_frag:Jp,backgroundCube_vert:jp,backgroundCube_frag:t0,cube_vert:e0,cube_frag:n0,depth_vert:i0,depth_frag:s0,distance_vert:r0,distance_frag:a0,equirect_vert:o0,equirect_frag:l0,linedashed_vert:c0,linedashed_frag:h0,meshbasic_vert:u0,meshbasic_frag:d0,meshlambert_vert:f0,meshlambert_frag:p0,meshmatcap_vert:m0,meshmatcap_frag:g0,meshnormal_vert:_0,meshnormal_frag:x0,meshphong_vert:v0,meshphong_frag:M0,meshphysical_vert:y0,meshphysical_frag:L0,meshtoon_vert:S0,meshtoon_frag:b0,points_vert:w0,points_frag:T0,shadow_vert:Q0,shadow_frag:E0,sprite_vert:A0,sprite_frag:R0},gr=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ws(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Di});r.uniforms.tEquirect.value=e;let a=new ye(s,r),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=Ge),new ps(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},To=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ps(1,10,null),this._boxMesh=new ye(new hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===li||t.mapping===Li?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Qo(i,t,e){return new gr(i,{minFilter:ci,generateMipmaps:t,type:On,colorSpace:Ri,depthBuffer:e})}function ys(i,t,e){return new He({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:on,blending:Di,depthTest:!1,depthWrite:!1})}function qh(i){return ys(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yh(i){return ys(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var C0=256,Zh=256,I0=512,cc=class{constructor(t){this._cubeMapGenerator=new To(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(So(6/r),16),C0),o=Math.min(2*a,Zh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Qo(a,!1,!1),n.texture.minFilter=Ge);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=P0());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===li||t.mapping===Li?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(So(s),Zh),I0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function P0(){return ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Kn={basic:{uniforms:en([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:en([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:en([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:en([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:en([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new he(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:en([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:en([At.points,At.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:en([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:en([At.common,At.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:en([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:en([At.sprite,At.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:en([At.common,At.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:en([At.lights,At.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Kn.physical={uniforms:en([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var bo={r:0,b:0,g:0},N0=new we,mu=new $t;mu.set(-1,0,0,0,1,0,0,0,1);function D0(i,t,e,n,s,r){let a=new he(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,g=null;function M(Q){let w=Q.isScene===!0?Q.background:null;if(w&&w.isTexture){let _=w.mapping;(_===li||_===Li||_===ar||_===or)&&Q.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(Q):w=t.get(w)}return w}function m(Q){let w=Q.background,_=p.get(Q);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(Q,_));let S=Q.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==S){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new cc(i)),_.renderTarget=g.fromTexture(w,S,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function d(Q){let w=!1,_=M(Q);_===null?E(a,o):_&&_.isColor&&(E(_,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(Q,w){let _=M(w);_&&_.isCubeTexture?(c===void 0&&(c=new ye(new hn(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Oi(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N0.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mu),c.material.toneMapped=de.getTransfer(_.colorSpace)!==xe,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),Q.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ye(new Tn(2,2),new He({name:"BackgroundMaterial",uniforms:Oi(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=de.getTransfer(_.colorSpace)!==xe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),Q.unshift(l,l.geometry,l.material,0,0,null))}function E(Q,w){Q.getRGB(bo,Jl(i)),e.buffers.color.setClear(bo.r,bo.g,bo.b,w,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(Q,w=1){a.set(Q),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(Q){o=Q,E(a,o)},render:d,addToRenderList:b,dispose:v}}function U0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,z,I,G,V){let X=!1,O=f(N,G,I,z);r!==O&&(r=O,c(r.object)),X=p(N,G,I,V),X&&g(N,G,I,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(N,z,I,G),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,z,I,G){let V=G.wireframe===!0,X=n[z.id];X===void 0&&(X={},n[z.id]=X);let O=N.isInstancedMesh===!0?N.id:0,J=X[O];J===void 0&&(J={},X[O]=J);let H=J[I.id];H===void 0&&(H={},J[I.id]=H);let j=H[V];return j===void 0&&(j=u(l()),H[V]=j),j}function u(N){let z=[],I=[],G=[];for(let V=0;V<e;V++)z[V]=0,I[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:I,attributeDivisors:G,object:N,attributes:{},index:null}}function p(N,z,I,G){let V=r.attributes,X=z.attributes,O=0,J=I.getAttributes();for(let H in J)if(J[H].location>=0){let ut=V[H],wt=X[H];if(wt===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(wt=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(wt=N.instanceColor)),ut===void 0||ut.attribute!==wt||wt&&ut.data!==wt.data)return!0;O++}return r.attributesNum!==O||r.index!==G}function g(N,z,I,G){let V={},X=z.attributes,O=0,J=I.getAttributes();for(let H in J)if(J[H].location>=0){let ut=X[H];ut===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(ut=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(ut=N.instanceColor));let wt={};wt.attribute=ut,ut&&ut.data&&(wt.data=ut.data),V[H]=wt,O++}r.attributes=V,r.attributesNum=O,r.index=G}function M(){let N=r.newAttributes;for(let z=0,I=N.length;z<I;z++)N[z]=0}function m(N){d(N,0)}function d(N,z){let I=r.newAttributes,G=r.enabledAttributes,V=r.attributeDivisors;I[N]=1,G[N]===0&&(i.enableVertexAttribArray(N),G[N]=1),V[N]!==z&&(i.vertexAttribDivisor(N,z),V[N]=z)}function b(){let N=r.newAttributes,z=r.enabledAttributes;for(let I=0,G=z.length;I<G;I++)z[I]!==N[I]&&(i.disableVertexAttribArray(I),z[I]=0)}function E(N,z,I,G,V,X,O){O===!0?i.vertexAttribIPointer(N,z,I,V,X):i.vertexAttribPointer(N,z,I,G,V,X)}function v(N,z,I,G){M();let V=G.attributes,X=I.getAttributes(),O=z.defaultAttributeValues;for(let J in X){let H=X[J];if(H.location>=0){let j=V[J];if(j===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let ut=j.normalized,wt=j.itemSize,Ht=t.get(j);if(Ht===void 0)continue;let q=Ht.buffer,mt=Ht.type,Et=Ht.bytesPerElement,kt=mt===i.INT||mt===i.UNSIGNED_INT||j.gpuType===za;if(j.isInterleavedBufferAttribute){let Tt=j.data,zt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,Me=j.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Ot=0;Ot<H.locationSize;Ot++)d(H.location+Ot,Tt.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Ot=0;Ot<H.locationSize;Ot++)m(H.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ot=0;Ot<H.locationSize;Ot++)E(H.location+Ot,wt/H.locationSize,mt,ut,zt*Et,(Me+wt/H.locationSize*Ot)*Et,kt)}else{if(j.isInstancedBufferAttribute){for(let Tt=0;Tt<H.locationSize;Tt++)d(H.location+Tt,j.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Tt=0;Tt<H.locationSize;Tt++)m(H.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Tt=0;Tt<H.locationSize;Tt++)E(H.location+Tt,wt/H.locationSize,mt,ut,wt*Et,wt/H.locationSize*Tt*Et,kt)}}else if(O!==void 0){let ut=O[J];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(H.location,ut);break;case 3:i.vertexAttrib3fv(H.location,ut);break;case 4:i.vertexAttrib4fv(H.location,ut);break;default:i.vertexAttrib1fv(H.location,ut)}}}}b()}function Q(){P();for(let N in n){let z=n[N];for(let I in z){let G=z[I];for(let V in G){let X=G[V];for(let O in X)h(X[O].object),delete X[O];delete G[V]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let z=n[N.id];for(let I in z){let G=z[I];for(let V in G){let X=G[V];for(let O in X)h(X[O].object),delete X[O];delete G[V]}}delete n[N.id]}function _(N){for(let z in n){let I=n[z];for(let G in I){let V=I[G];if(V[N.id]===void 0)continue;let X=V[N.id];for(let O in X)h(X[O].object),delete X[O];delete V[N.id]}}}function S(N){for(let z in n){let I=n[z],G=N.isInstancedMesh===!0?N.id:0,V=I[G];if(V!==void 0){for(let X in V){let O=V[X];for(let J in O)h(O[J].object),delete O[J];delete V[X]}delete I[G],Object.keys(I).length===0&&delete n[z]}}}function P(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:L,dispose:Q,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:m,disableUnusedAttributes:b}}function F0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function O0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Bn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==yn&&_!==un&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),Q=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:v,maxSamples:Q,samples:w}}function B0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Nn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,E=b*4,v=d.clippingState||null;l.value=v,v=h(g,u,E,p);for(let Q=0;Q!==E;++Q)v[Q]=e[Q];d.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=l.value,g!==!0||m===null){let d=p+M*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let E=0,v=p;E!==M;++E,v+=4)a.copy(f[E]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var $h=256,z0=3,k0=20,gu=256,_u=16,G0=3,V0=new U,H0=new he,Eo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new To(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=V0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(H0));let m=new ps(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($h,So(t))}_fromTexture(t,e){t.mapping===li||t.mapping===Li?this._setSize(t.image.length===0?$h:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Qo(t,!1,!1),n=Math.log2(t)-z0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=W0(),this._integrationMaterial=X0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_u);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-G0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(gu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=q0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function W0(){return ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gu}u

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
	`)}function X0(){return ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_u}},`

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
	`)}function q0(){return ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${k0}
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
	`)}function Y0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===ar||p===or)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let M=new gr(g.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===ar||p===or,M=p===li||p===Li;if(g||M){let m=e.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new Eo(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return g&&b&&b.height>0||M&&b&&l(b)?(n===null&&(n=new Eo(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===ar?u.mapping=li:p===or&&(u.mapping=Li),u}function l(u){let p=0,g=6;for(let M=0;M<g;M++)u[M]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Z0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hn("WebGLRenderer: "+n+" extension not supported."),s}}}function $0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(t.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(g){let M=g.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function f(g){let M=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let b=M!==null?M.count:m.count-1,E=m.count>=65535?os:as,v=new E(Math.ceil(b/3)*6,1),Q=v.array;if(M!==null){let _=M.array;d=M.version;for(let S=0,P=0;S<b;S+=3){let L=_[S+0],N=_[S+1],z=_[S+2];Q[P++]=L,Q[P++]=N,Q[P++]=N,Q[P++]=z,Q[P++]=z,Q[P++]=L}}else{d=m.version;for(let _=0,S=0;_<b;_+=3){let P=_+0,L=_+1,N=_+2;Q[S++]=P,Q[S++]=L,Q[S++]=L,Q[S++]=N,Q[S++]=N,Q[S++]=P}}v.version=d;let w=r.get(g);w&&t.remove(w),r.set(g,v)}function u(g){let M=r.get(g);if(M){let m=g.index;m!==null&&M.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let M=s[g].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function K0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let M=0;for(let m=0;m<p;m++)M+=u[m];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function J0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function j0(i,t,e){let n=new WeakMap,s=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),M===!0&&(E=3);let v=o.attributes.position.count*E,Q=1;v>t.maxTextureSize&&(Q=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*Q*4*f),_=new Os(w,v,Q,f);_.type=un,_.needsUpdate=!0;let S=E*4;for(let L=0;L<f;L++){let N=m[L],z=d[L],I=b[L],G=v*Q*4*L;for(let V=0;V<N.count;V++){let X=V*S;p===!0&&(s.fromBufferAttribute(N,V),w[G+X+0]=s.x,w[G+X+1]=s.y,w[G+X+2]=s.z,w[G+X+3]=0),g===!0&&(s.fromBufferAttribute(z,V),w[G+X+4]=s.x,w[G+X+5]=s.y,w[G+X+6]=s.z,w[G+X+7]=0),M===!0&&(s.fromBufferAttribute(I,V),w[G+X+8]=s.x,w[G+X+9]=s.y,w[G+X+10]=s.z,w[G+X+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new vt(v,Q)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function t3(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var e3={[El]:"LINEAR_TONE_MAPPING",[Al]:"REINHARD_TONE_MAPPING",[Rl]:"CINEON_TONE_MAPPING",[Cl]:"ACES_FILMIC_TONE_MAPPING",[Pl]:"AGX_TONE_MAPPING",[Nl]:"NEUTRAL_TONE_MAPPING",[Il]:"CUSTOM_TONE_MAPPING"};function n3(i,t,e,n,s,r){let a=new xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ze;h.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let f=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ye(h,f),p=new Da(-1,1,1,-1,0,1),g=null,M=null,m=!1,d,b=null,E=[],v=!1,Q=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),l!==null&&l.setSize(w,_);for(let S=0;S<E.length;S++){let P=E[S];P.setSize&&P.setSize(w,_)}},this.setEffects=function(w){E=w,v=E.length>0&&E[0].isRenderPass===!0;let _=a.width,S=a.height;E.length>0&&o===null&&(o=new xn(_,S,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new xn(_,S,{type:On,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(L=>L.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new ai(_,S),r===!0&&(c.format=Zn,c.type=Fi)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let L=0;L<E.length;L++){let N=E[L];N.setSize&&N.setSize(_,S),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,_){if(m||w.toneMapping===Qn&&E.length===0)return!1;if(b=_,_!==null){let S=_.width,P=_.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return v===!1&&w.setRenderTarget(a),d=w.toneMapping,w.toneMapping=Qn,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=d,m=!0;let _=performance.now(),S=(_-Q)/1e3;Q=_;let P=a,L=o;for(let N=0;N<E.length;N++){let z=E[N];z.enabled!==!1&&(z.render(w,L,P,S),z.needsSwap!==!1&&(P=L,L=L===o?l:o))}if(g!==w.outputColorSpace||M!==w.toneMapping){g=w.outputColorSpace,M=w.toneMapping,f.defines={},de.getTransfer(g)===xe&&(f.defines.SRGB_TRANSFER="");let N=e3[M];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(b),w.render(u,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var xu=new Ve,vu=new ai(1,1),Mu=new Xs(1),yu=new Os,Lu=new da,Su=new Ws,Kh=[],Jh=[],jh=new Float32Array(16),tu=new Float32Array(9),eu=new Float32Array(4);function Ls(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kh[s];if(r===void 0&&(r=new Float32Array(s),Kh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ro(i,t){let e=Jh[t];e===void 0&&(e=new Int32Array(t),Jh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function i3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function s3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function r3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function a3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function o3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;eu.set(n),i.uniformMatrix2fv(this.addr,!1,eu),Xe(e,n)}}function l3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;tu.set(n),i.uniformMatrix3fv(this.addr,!1,tu),Xe(e,n)}}function c3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;jh.set(n),i.uniformMatrix4fv(this.addr,!1,jh),Xe(e,n)}}function h3(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function u3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function d3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function f3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function p3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function m3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function g3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function _3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function Co(i){return i.version===0&&(i.compareFunction=ql,i.needsUpdate=!0),i}function x3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Co(vu):r=xu,e.setTexture2D(t||r,s)}function v3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lu,s)}function M3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Co(Mu):r=Su,e.setTextureCube(t||r,s)}function y3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yu,s)}function L3(i){switch(i){case 5126:return i3;case 35664:return s3;case 35665:return r3;case 35666:return a3;case 35674:return o3;case 35675:return l3;case 35676:return c3;case 5124:case 35670:return h3;case 35667:case 35671:return u3;case 35668:case 35672:return d3;case 35669:case 35673:return f3;case 5125:return p3;case 36294:return m3;case 36295:return g3;case 36296:return _3;case 35678:case 36198:case 36298:case 36306:case 35682:return x3;case 35679:case 36299:case 36307:return v3;case 35680:case 36300:case 36308:case 36293:return M3;case 36289:case 36303:case 36311:case 36292:return y3}}function S3(i,t){i.uniform1fv(this.addr,t)}function b3(i,t){let e=Ls(t,this.size,2);i.uniform2fv(this.addr,e)}function w3(i,t){let e=Ls(t,this.size,3);i.uniform3fv(this.addr,e)}function T3(i,t){let e=Ls(t,this.size,4);i.uniform4fv(this.addr,e)}function Q3(i,t){let e=Ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function E3(i,t){let e=Ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function A3(i,t){let e=Ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function R3(i,t){i.uniform1iv(this.addr,t)}function C3(i,t){i.uniform2iv(this.addr,t)}function I3(i,t){i.uniform3iv(this.addr,t)}function P3(i,t){i.uniform4iv(this.addr,t)}function N3(i,t){i.uniform1uiv(this.addr,t)}function D3(i,t){i.uniform2uiv(this.addr,t)}function U3(i,t){i.uniform3uiv(this.addr,t)}function F3(i,t){i.uniform4uiv(this.addr,t)}function O3(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Co(vu):a=xu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function B3(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lu,r[a])}function z3(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Co(Mu):a=Su;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function k3(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||yu,r[a])}function G3(i){switch(i){case 5126:return S3;case 35664:return b3;case 35665:return w3;case 35666:return T3;case 35674:return Q3;case 35675:return E3;case 35676:return A3;case 5124:case 35670:return R3;case 35667:case 35671:return C3;case 35668:case 35672:return I3;case 35669:case 35673:return P3;case 5125:return N3;case 36294:return D3;case 36295:return U3;case 36296:return F3;case 35678:case 36198:case 36298:case 36306:case 35682:return O3;case 35679:case 36299:case 36307:return B3;case 35680:case 36300:case 36308:case 36293:return z3;case 36289:case 36303:case 36311:case 36292:return k3}}var hc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L3(e.type)}},uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G3(e.type)}},dc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},oc=/(\w+)(\])?(\[|\.)?/g;function nu(i,t){i.seq.push(t),i.map[t.id]=t}function V3(i,t,e){let n=i.name,s=n.length;for(oc.lastIndex=0;;){let r=oc.exec(n),a=oc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nu(e,c===void 0?new hc(o,i,t):new uc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new dc(o),nu(e,f)),e=f}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);V3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function iu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var H3=37297,W3=0;function X3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var su=new $t;function q3(i){de._getMatrix(su,de.workingColorSpace,i);let t=`mat3( ${su.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Ds:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ru(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+X3(i.getShaderSource(t),o)}else return r}function Y3(i,t){let e=q3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z3={[El]:"Linear",[Al]:"Reinhard",[Rl]:"Cineon",[Cl]:"ACESFilmic",[Pl]:"AgX",[Nl]:"Neutral",[Il]:"Custom"};function $3(i,t){let e=Z3[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wo=new U;function K3(){de.getLuminanceCoefficients(wo);let i=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function j3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function mr(i){return i!==""}function au(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ou(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(i){return i.replace(e1,n1)}function n1(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fc(e)}var i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lu(i){return i.replace(i1,s1)}function s1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var r1={[rr]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function a1(i){return r1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o1={[Li]:"ENVMAP_MODE_REFRACTION"};function l1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":o1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c1={[Ql]:"ENVMAP_BLENDING_MULTIPLY",[Sh]:"ENVMAP_BLENDING_MIX",[bh]:"ENVMAP_BLENDING_ADD"};function h1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c1[i.combine]||"ENVMAP_BLENDING_NONE"}function u1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=a1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=l1(e),f=h1(e),u=J3(e),p=j3(r),g=s.createProgram(),M,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(mr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(mr).join(`
`),m.length>0&&(m+=`
`)):(M=[cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),m=[cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?re.tonemapping_pars_fragment:"",e.toneMapping!==Qn?$3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Y3("linearToOutputTexel",e.outputColorSpace),K3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),a=fc(a),a=au(a,e),a=ou(a,e),o=fc(o),o=au(o,e),o=ou(o,e),a=lu(a),o=lu(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===Yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=d+M+a,E=d+m+o,v=iu(s,s.VERTEX_SHADER,b),Q=iu(s,s.FRAGMENT_SHADER,E);s.attachShader(g,v),s.attachShader(g,Q),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(L){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(v)||"",I=s.getShaderInfoLog(Q)||"",G=N.trim(),V=z.trim(),X=I.trim(),O=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,Q);else{let H=ru(s,v,"vertex"),j=ru(s,Q,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+H+`
`+j)}else G!==""?Yt("WebGLProgram: Program Info Log:",G):(V===""||X==="")&&(J=!1);J&&(L.diagnostics={runnable:O,programLog:G,vertexShader:{log:V,prefix:M},fragmentShader:{log:X,prefix:m}})}s.deleteShader(v),s.deleteShader(Q),_=new Ms(s,g),S=t1(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,H3)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W3++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=Q,this}var d1=0,pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mc(t),e.set(t,n)),n}},mc=class{constructor(t){this.id=d1++,this.code=t,this.usedTimes=0}};function f1(i){return i===Si||i===dr||i===fr}function p1(i,t,e,n,s,r){let a=new Bs,o=new pc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,P,L,N,z){let I=L.fog,G=N.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||V,X),J=u[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&Yt("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let j=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ut=j!==void 0?j.length:0,wt=0;G.morphAttributes.position!==void 0&&(wt=1),G.morphAttributes.normal!==void 0&&(wt=2),G.morphAttributes.color!==void 0&&(wt=3);let Ht,q,mt,Et;if(J){let St=Kn[J];Ht=St.vertexShader,q=St.fragmentShader}else{Ht=_.vertexShader,q=_.fragmentShader;let St=o.getVertexShaderStage(_),ee=o.getFragmentShaderStage(_);o.update(_,St,ee),mt=St.id,Et=ee.id}let kt=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),zt=N.isInstancedMesh===!0,Me=N.isBatchedMesh===!0,Ot=!!_.map,Zt=!!_.matcap,ae=!!O,tt=ae&&O.isPMREMTexture===!0,xt=!!_.aoMap,ft=!!_.lightMap,Rt=!!_.bumpMap&&_.wireframe===!1,Mt=!!_.normalMap,Vt=!!_.displacementMap,gt=!!_.emissiveMap,Jt=!!_.metalnessMap,jt=!!_.roughnessMap,ue=_.anisotropy>0,R=_.clearcoat>0,Re=_.diffuseRoughness>0,te=_.dispersion>0,Ct=_.retroreflectivity>0,rt=_.iridescence>0,me=_.sheen>0,Nt=_.transmission>0,Xt=ue&&!!_.anisotropyMap,T=R&&!!_.clearcoatMap,x=R&&!!_.clearcoatNormalMap,k=R&&!!_.clearcoatRoughnessMap,st=Re&&!!_.diffuseRoughnessMap,K=rt&&!!_.iridescenceMap,_t=rt&&!!_.iridescenceThicknessMap,ot=me&&!!_.sheenColorMap,Y=me&&!!_.sheenRoughnessMap,$=!!_.specularMap,dt=!!_.specularColorMap,Qt=!!_.specularIntensityMap,A=Nt&&!!_.transmissionMap,Z=Nt&&!!_.thicknessMap,it=!!_.gradientMap,ht=!!_.alphaMap,yt=_.alphaTest>0,Lt=!!_.alphaHash,Wt=!!_.extensions,nt=Qn;_.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Kt=tt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ft={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:Ht,fragmentShader:q,defines:_.defines,customVertexShaderID:mt,customFragmentShaderID:Et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Me,batchingColor:Me&&N._colorsTexture!==null,instancing:zt,instancingColor:zt&&N.instanceColor!==null,instancingMorph:zt&&N.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ot,matcap:Zt,envMap:ae,envMapMode:ae&&O.mapping,envMapPMREM:tt,envMapMaxLod:tt?Kt.length-1:null,envMapSize:tt?Kt[0].width:null,aoMap:xt,lightMap:ft,bumpMap:Rt,normalMap:Mt,displacementMap:Vt,emissiveMap:gt,normalMapObjectSpace:Mt&&_.normalMapType===Qh,normalMapTangentSpace:Mt&&_.normalMapType===Hl,packedNormalMap:Mt&&_.normalMapType===Hl&&f1(_.normalMap.format),metalnessMap:Jt,roughnessMap:jt,anisotropy:ue,anisotropyMap:Xt,clearcoat:R,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:k,diffuseRoughness:Re,diffuseRoughnessMap:st,dispersion:te,retroreflection:Ct,iridescence:rt,iridescenceMap:K,iridescenceThicknessMap:_t,sheen:me,sheenColorMap:ot,sheenRoughnessMap:Y,specularMap:$,specularColorMap:dt,specularIntensityMap:Qt,transmission:Nt,transmissionMap:A,thicknessMap:Z,gradientMap:it,opaque:_.transparent===!1&&_.blending===_s&&_.alphaToCoverage===!1,alphaMap:ht,alphaTest:yt,alphaHash:Lt,combine:_.combine,mapUv:Ot&&p(_.map.channel),aoMapUv:xt&&p(_.aoMap.channel),lightMapUv:ft&&p(_.lightMap.channel),bumpMapUv:Rt&&p(_.bumpMap.channel),normalMapUv:Mt&&p(_.normalMap.channel),displacementMapUv:Vt&&p(_.displacementMap.channel),emissiveMapUv:gt&&p(_.emissiveMap.channel),metalnessMapUv:Jt&&p(_.metalnessMap.channel),roughnessMapUv:jt&&p(_.roughnessMap.channel),anisotropyMapUv:Xt&&p(_.anisotropyMap.channel),clearcoatMapUv:T&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(_.sheenRoughnessMap.channel),specularMapUv:$&&p(_.specularMap.channel),specularColorMapUv:dt&&p(_.specularColorMap.channel),specularIntensityMapUv:Qt&&p(_.specularIntensityMap.channel),transmissionMapUv:A&&p(_.transmissionMap.channel),thicknessMapUv:Z&&p(_.thicknessMap.channel),alphaMapUv:ht&&p(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Mt||ue),vertexNormals:!!G.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(Ot||ht),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||G.attributes.normal===void 0&&Mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Tt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:wt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ot&&_.map.isVideoTexture===!0&&de.getTransfer(_.map.colorSpace)===xe,decodeVideoTextureEmissive:gt&&_.emissiveMap.isVideoTexture===!0&&de.getTransfer(_.emissiveMap.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===tn,flipSided:_.side===on,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Wt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&_.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function M(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(S,_),d(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function d(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let S=u[_.type],P;if(S){let L=Kn[S];P=Hh.clone(L.uniforms)}else P=_.uniforms;return P}function E(_,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new u1(i,S,_,s),c.push(P),h.set(S,P)),P}function v(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function Q(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:b,acquireProgram:E,releaseProgram:v,releaseShaderCache:Q,programs:c,dispose:w}}function m1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function hu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function uu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,M,m,d){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:d},i[t]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=g,b.materialVariant=a(u),b.groupOrder=M,b.renderOrder=u.renderOrder,b.z=m,b.group=d),t++,b}function l(u,p,g,M,m,d,b){b.reversedDepth===!0&&(m=-m);let E=o(u,p,g,M,m,d);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(u,p,g,M,m,d){let b=o(u,p,g,M,m,d);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,p){e.length>1&&e.sort(u||g1),n.length>1&&n.sort(p||hu),s.length>1&&s.sort(p||hu)}function f(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function _1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new uu,i.set(n,[a])):s>=r.length?(a=new uu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function x1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new he};break;case"SpotLight":e={position:new U,direction:new U,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function v1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var M1=0;function y1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L1(i){let t=new x1,e=v1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new we,a=new we;function o(c){let h=0,f=0,u=0,p=0,g=0,M=0,m=0,d=0,b=0,E=0,v=0,Q=0,w=0,_=0,S=0,P=0;c.sort(y1);for(let N=0,z=c.length;N<z;N++){let I=c[N],G=I.color,V=I.intensity,X=I.distance,O=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Si?O=I.shadow.map.texture:O=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=G.r*V,f+=G.g*V,u+=G.b*V;else if(I.isSunLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,j=e.get(I);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=j,n.sunShadowMap[g]=O;let ut=H.getViewportCount();for(let wt=0;wt<ut;wt++)n.sunShadowMatrix[M+wt]=H.getMatrix(wt),n.sunShadowCascade[M+wt]=H._cascadeData[wt];M+=ut,g++}n.sun[p]=J,p++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,j=e.get(I);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=I.shadow.matrix,Q++}n.directional[m]=J,m++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(G).multiplyScalar(V),J.distance=X,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[b]=J;let H=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,H.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[b]=H.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.spotShadow[b]=j,n.spotShadowMap[b]=O,_++}b++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(G).multiplyScalar(V),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=J,E++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let H=I.shadow,j=e.get(I);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,n.pointShadow[d]=j,n.pointShadowMap[d]=O,n.pointShadowMatrix[d]=I.shadow.matrix,w++}n.point[d]=J,d++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(V),J.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[v]=J,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let L=n.hash;(L.sunLength!==p||L.directionalLength!==m||L.pointLength!==d||L.spotLength!==b||L.rectAreaLength!==E||L.hemiLength!==v||L.numSunShadows!==g||L.numDirectionalShadows!==Q||L.numPointShadows!==w||L.numSpotShadows!==_||L.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=m,n.spot.length=b,n.rectArea.length=E,n.point.length=d,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=Q,n.directionalShadowMap.length=Q,n.directionalShadowMatrix.length=Q,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,L.sunLength=p,L.directionalLength=m,L.pointLength=d,L.spotLength=b,L.rectAreaLength=E,L.hemiLength=v,L.numSunShadows=g,L.numDirectionalShadows=Q,L.numPointShadows=w,L.numSpotShadows=_,L.numSpotMaps=S,n.version=M1++)}function l(c,h){let f=0,u=0,p=0,g=0,M=0,m=0,d=h.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let v=c[b];if(v.isSunLight){let Q=n.sun[f];Q.direction.setFromMatrixPosition(v.matrixWorld),Q.direction.transformDirection(d),f++}else if(v.isDirectionalLight){let Q=n.directional[u];Q.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),Q.direction.sub(s),Q.direction.transformDirection(d),u++}else if(v.isSpotLight){let Q=n.spot[g];Q.position.setFromMatrixPosition(v.matrixWorld),Q.position.applyMatrix4(d),Q.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),Q.direction.sub(s),Q.direction.transformDirection(d),g++}else if(v.isRectAreaLight){let Q=n.rectArea[M];Q.position.setFromMatrixPosition(v.matrixWorld),Q.position.applyMatrix4(d),a.identity(),r.copy(v.matrixWorld),r.premultiply(d),a.extractRotation(r),Q.halfWidth.set(v.width*.5,0,0),Q.halfHeight.set(0,v.height*.5,0),Q.halfWidth.applyMatrix4(a),Q.halfHeight.applyMatrix4(a),M++}else if(v.isPointLight){let Q=n.point[p];Q.position.setFromMatrixPosition(v.matrixWorld),Q.position.applyMatrix4(d),p++}else if(v.isHemisphereLight){let Q=n.hemi[m];Q.direction.setFromMatrixPosition(v.matrixWorld),Q.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:n}}function du(i){let t=new L1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function S1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new du(i),t.set(s,[o])):r>=a.length?(o=new du(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var b1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w1=`uniform sampler2D shadow_pass;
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
}`,T1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Q1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],fu=new we,pr=new U,lc=new U;function E1(i,t,e){let n=new Ii,s=new vt,r=new vt,a=new _e,o=new Sa,l=new ba,c={},h=e.maxTextureSize,f={[Yn]:on,[on]:Yn,[tn]:tn},u=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:b1,fragmentShader:w1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ze;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ye(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let d=this.type;this.render=function(w,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===sh&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let P=i.getRenderTarget(),L=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Di),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let I=d!==this.type;I&&_.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=w.length;G<V;G++){let X=w[G],O=X.shadow;if(O===void 0){Yt("WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let J=O.getFrameExtents();s.multiply(J),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,O.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===gs){if(X.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new xn(s.x,s.y,{format:Si,type:On,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),O.map.texture.name=X.name+".shadowMap",O.map.depthTexture=new ai(s.x,s.y,un),O.map.depthTexture.name=X.name+".shadowMapDepth",O.map.depthTexture.format=Wn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ae,O.map.depthTexture.magFilter=Ae}else X.isPointLight?(O.map=new gr(s.x),O.map.depthTexture=new Xs(s.x,Fn)):(O.map=new xn(s.x,s.y),O.map.depthTexture=new ai(s.x,s.y,Fn)),O.map.depthTexture.name=X.name+".shadowMap",O.map.depthTexture.format=Wn,this.type===rr?(O.map.depthTexture.compareFunction=H?Xl:Wl,O.map.depthTexture.minFilter=Ge,O.map.depthTexture.magFilter=Ge):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ae,O.map.depthTexture.magFilter=Ae);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let j=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();X.isPointLight!==!0&&O.updateMatrices(X,S);let ut=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let wt=0;wt<j;wt++){let Ht=O.getCamera(wt);if(X.isPointLight){let q=O.camera,mt=O.matrix,Et=X.distance||q.far;Et!==q.far&&(q.far=Et,q.updateProjectionMatrix()),pr.setFromMatrixPosition(X.matrixWorld),q.position.copy(pr),lc.copy(q.position),lc.add(T1[wt]),q.up.copy(Q1[wt]),q.lookAt(lc),q.updateMatrixWorld(),mt.makeTranslation(-pr.x,-pr.y,-pr.z),fu.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(fu,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(O.map),i.clear());let q=O.getViewport(wt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),z.viewport(a)}n=O.getFrustum(wt),v(_,S,Ht,X,ut,this.type)}O.isPointLightShadow!==!0&&this.type===gs&&b(O,S),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(P,L,N)};function b(w,_){let S=t.update(M);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new xn(s.x,s.y,{format:Si,type:On}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,M,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,S,p,M,null)}function E(w,_,S,P){let L=null,N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)L=N;else if(L=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=L.uuid,I=_.uuid,G=c[z];G===void 0&&(G={},c[z]=G);let V=G[I];V===void 0&&(V=L.clone(),G[I]=V,_.addEventListener("dispose",Q)),L=V}if(L.visible=_.visible,L.wireframe=_.wireframe,P===gs?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:f[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let z=i.properties.get(L);z.light=S}return L}function v(w,_,S,P,L,N){if(w.visible===!1)return;if(w.layers.test(L)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===gs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let G=t.update(w),V=w.material;if(Array.isArray(V)){let X=G.groups;for(let O=0,J=X.length;O<J;O++){let H=X[O],j=V[H.materialIndex];if(j&&j.visible){let ut=E(w,j,P,N);w.onBeforeShadow(i,w,_,S,G,ut,H),i.renderBufferDirect(S,null,G,ut,w,H),w.onAfterShadow(i,w,_,S,G,ut,H)}}}else if(V.visible){let X=E(w,V,P,N);w.onBeforeShadow(i,w,_,S,G,X,null),i.renderBufferDirect(S,null,G,X,w,null),w.onAfterShadow(i,w,_,S,G,X,null)}}let I=w.children;for(let G=0,V=I.length;G<V;G++)v(I[G],_,S,P,L,N)}function Q(w){w.target.removeEventListener("dispose",Q);for(let S in c){let P=c[S],L=w.target.uuid;L in P&&(P[L].dispose(),delete P[L])}}}function A1(i,t){function e(){let A=!1,Z=new _e,it=null,ht=new _e(0,0,0,0);return{setMask:function(yt){it!==yt&&!A&&(i.colorMask(yt,yt,yt,yt),it=yt)},setLocked:function(yt){A=yt},setClear:function(yt,Lt,Wt,nt,Kt){Kt===!0&&(yt*=nt,Lt*=nt,Wt*=nt),Z.set(yt,Lt,Wt,nt),ht.equals(Z)===!1&&(i.clearColor(yt,Lt,Wt,nt),ht.copy(Z))},reset:function(){A=!1,it=null,ht.set(-1,0,0,0)}}}function n(){let A=!1,Z=!1,it=null,ht=null,yt=null;return{setReversed:function(Lt){if(Z!==Lt){let Wt=t.get("EXT_clip_control");Lt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),Z=Lt;let nt=yt;yt=null,this.setClear(nt)}},getReversed:function(){return Z},setTest:function(Lt){Lt?Tt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(Lt){it!==Lt&&!A&&(i.depthMask(Lt),it=Lt)},setFunc:function(Lt){if(Z&&(Lt=Oh[Lt]),ht!==Lt){switch(Lt){case jr:i.depthFunc(i.NEVER);break;case ta:i.depthFunc(i.ALWAYS);break;case ea:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case na:i.depthFunc(i.EQUAL);break;case ia:i.depthFunc(i.GEQUAL);break;case sa:i.depthFunc(i.GREATER);break;case ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Lt}},setLocked:function(Lt){A=Lt},setClear:function(Lt){yt!==Lt&&(yt=Lt,Z&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){A=!1,it=null,ht=null,yt=null,Z=!1}}}function s(){let A=!1,Z=null,it=null,ht=null,yt=null,Lt=null,Wt=null,nt=null,Kt=null;return{setTest:function(Ft){A||(Ft?Tt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Ft){Z!==Ft&&!A&&(i.stencilMask(Ft),Z=Ft)},setFunc:function(Ft,St,ee){(it!==Ft||ht!==St||yt!==ee)&&(i.stencilFunc(Ft,St,ee),it=Ft,ht=St,yt=ee)},setOp:function(Ft,St,ee){(Lt!==Ft||Wt!==St||nt!==ee)&&(i.stencilOp(Ft,St,ee),Lt=Ft,Wt=St,nt=ee)},setLocked:function(Ft){A=Ft},setClear:function(Ft){Kt!==Ft&&(i.clearStencil(Ft),Kt=Ft)},reset:function(){A=!1,Z=null,it=null,ht=null,yt=null,Lt=null,Wt=null,nt=null,Kt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],M=null,m=!1,d=null,b=null,E=null,v=null,Q=null,w=null,_=null,S=new he(0,0,0),P=0,L=!1,N=null,z=null,I=null,G=null,V=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,J=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=J>=2);let j=null,ut={},wt=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),q=new _e().fromArray(wt),mt=new _e().fromArray(Ht);function Et(A,Z,it,ht){let yt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(A,Lt),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<it;Wt++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(Z+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Lt}let kt={};kt[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Tt(i.DEPTH_TEST),a.setFunc(ns),Mt(!1),Vt(Ll),Tt(i.CULL_FACE),ft(Di);function Tt(A){h[A]!==!0&&(i.enable(A),h[A]=!0)}function zt(A){h[A]!==!1&&(i.disable(A),h[A]=!1)}function Me(A,Z){return A===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[A]===Z?!1:(i.bindFramebuffer(A,Z),u[A]=Z,!0)}function Ot(A){return A===i.FRAMEBUFFER&&(A=i.DRAW_FRAMEBUFFER),u[A]||null}function Zt(A,Z){let it=g,ht=!1;if(A){it=p.get(Z),it===void 0&&(it=[],p.set(Z,it));let yt=A.textures;if(it.length!==yt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Wt=yt.length;Lt<Wt;Lt++)it[Lt]=i.COLOR_ATTACHMENT0+Lt;it.length=yt.length,ht=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ht=!0);ht&&i.drawBuffers(it)}function ae(A){return M!==A?(i.useProgram(A),M=A,!0):!1}let tt={[Ui]:i.FUNC_ADD,[ah]:i.FUNC_SUBTRACT,[oh]:i.FUNC_REVERSE_SUBTRACT};tt[lh]=i.MIN,tt[ch]=i.MAX;let xt={[hh]:i.ZERO,[uh]:i.ONE,[dh]:i.SRC_COLOR,[wl]:i.SRC_ALPHA,[xh]:i.SRC_ALPHA_SATURATE,[gh]:i.DST_COLOR,[ph]:i.DST_ALPHA,[fh]:i.ONE_MINUS_SRC_COLOR,[Tl]:i.ONE_MINUS_SRC_ALPHA,[_h]:i.ONE_MINUS_DST_COLOR,[mh]:i.ONE_MINUS_DST_ALPHA,[vh]:i.CONSTANT_COLOR,[Mh]:i.ONE_MINUS_CONSTANT_COLOR,[yh]:i.CONSTANT_ALPHA,[Lh]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(A,Z,it,ht,yt,Lt,Wt,nt,Kt,Ft){if(A===Di){m===!0&&(zt(i.BLEND),m=!1);return}if(m===!1&&(Tt(i.BLEND),m=!0),A!==rh){if(A!==d||Ft!==L){if((b!==Ui||Q!==Ui)&&(i.blendEquation(i.FUNC_ADD),b=Ui,Q=Ui),Ft)switch(A){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFunc(i.ONE,i.ONE);break;case Sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",A);break}else switch(A){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sl:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bl:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",A);break}E=null,v=null,w=null,_=null,S.set(0,0,0),P=0,d=A,L=Ft}return}yt=yt||Z,Lt=Lt||it,Wt=Wt||ht,(Z!==b||yt!==Q)&&(i.blendEquationSeparate(tt[Z],tt[yt]),b=Z,Q=yt),(it!==E||ht!==v||Lt!==w||Wt!==_)&&(i.blendFuncSeparate(xt[it],xt[ht],xt[Lt],xt[Wt]),E=it,v=ht,w=Lt,_=Wt),(nt.equals(S)===!1||Kt!==P)&&(i.blendColor(nt.r,nt.g,nt.b,Kt),S.copy(nt),P=Kt),d=A,L=!1}function Rt(A,Z){A.side===tn?zt(i.CULL_FACE):Tt(i.CULL_FACE);let it=A.side===on;Z&&(it=!it),Mt(it),A.blending===_s&&A.transparent===!1?ft(Di):ft(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let ht=A.stencilWrite;o.setTest(ht),ht&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Jt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(A){N!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),N=A)}function Vt(A){A!==nh?(Tt(i.CULL_FACE),A!==z&&(A===Ll?i.cullFace(i.BACK):A===ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),z=A}function gt(A){A!==I&&(O&&i.lineWidth(A),I=A)}function Jt(A,Z,it){A?(Tt(i.POLYGON_OFFSET_FILL),(G!==Z||V!==it)&&(G=Z,V=it,a.getReversed()&&(Z=-Z,it=-it),i.polygonOffset(Z,it))):zt(i.POLYGON_OFFSET_FILL)}function jt(A){A?Tt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function ue(A){A===void 0&&(A=i.TEXTURE0+X-1),j!==A&&(i.activeTexture(A),j=A)}function R(A,Z,it){it===void 0&&(j===null?it=i.TEXTURE0+X-1:it=j);let ht=ut[it];ht===void 0&&(ht={type:void 0,texture:void 0},ut[it]=ht),(ht.type!==A||ht.texture!==Z)&&(j!==it&&(i.activeTexture(it),j=it),i.bindTexture(A,Z||kt[A]),ht.type=A,ht.texture=Z)}function Re(){let A=ut[j];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(A){qt("WebGLState:",A)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(A){qt("WebGLState:",A)}}function rt(){try{i.texSubImage2D(...arguments)}catch(A){qt("WebGLState:",A)}}function me(){try{i.texSubImage3D(...arguments)}catch(A){qt("WebGLState:",A)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(A){qt("WebGLState:",A)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(A){qt("WebGLState:",A)}}function T(){try{i.texStorage2D(...arguments)}catch(A){qt("WebGLState:",A)}}function x(){try{i.texStorage3D(...arguments)}catch(A){qt("WebGLState:",A)}}function k(){try{i.texImage2D(...arguments)}catch(A){qt("WebGLState:",A)}}function st(){try{i.texImage3D(...arguments)}catch(A){qt("WebGLState:",A)}}function K(A){return f[A]!==void 0?f[A]:i.getParameter(A)}function _t(A,Z){f[A]!==Z&&(i.pixelStorei(A,Z),f[A]=Z)}function ot(A){q.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),q.copy(A))}function Y(A){mt.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),mt.copy(A))}function $(A,Z){let it=c.get(Z);it===void 0&&(it=new WeakMap,c.set(Z,it));let ht=it.get(A);ht===void 0&&(ht=i.getUniformBlockIndex(Z,A.name),i.uniformBlockBinding(Z,ht,ht),it.set(A,ht))}function dt(A,Z,it){let yt=c.get(Z).get(A);l[yt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,it),l[yt]=it)}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,ut={},u={},l={},p=new WeakMap,g=[],M=null,m=!1,d=null,b=null,E=null,v=null,Q=null,w=null,_=null,S=new he(0,0,0),P=0,L=!1,N=null,z=null,I=null,G=null,V=null,q.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Tt,disable:zt,bindFramebuffer:Me,getBoundFramebuffer:Ot,drawBuffers:Zt,useProgram:ae,setBlending:ft,setMaterial:Rt,setFlipSided:Mt,setCullFace:Vt,setLineWidth:gt,setPolygonOffset:Jt,setScissorTest:jt,activeTexture:ue,bindTexture:R,unbindTexture:Re,compressedTexImage2D:te,compressedTexImage3D:Ct,texImage2D:k,texImage3D:st,pixelStorei:_t,getParameter:K,updateUBOMapping:$,uniformBlockBinding:dt,texStorage2D:T,texStorage3D:x,texSubImage2D:rt,texSubImage3D:me,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Xt,scissor:ot,viewport:Y,reset:Qt}}function R1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,M=new FinalizationRegistry(T=>g.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(T,x){return m?new OffscreenCanvas(T,x):Fs("canvas")}function b(T,x,k){let st=1,K=Xt(T);if((K.width>k||K.height>k)&&(st=k/Math.max(K.width,K.height)),st<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let _t=Math.floor(st*K.width),ot=Math.floor(st*K.height);u===void 0&&(u=d(_t,ot));let Y=x?d(_t,ot):u;return Y.width=_t,Y.height=ot,Y.getContext("2d").drawImage(T,0,0,_t,ot),Yt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+_t+"x"+ot+")."),Y}else return"data"in T&&Yt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function E(T){return T.type===un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function v(T){i.generateMipmap(T)}function Q(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,x,k,st,K,_t=!1){if(T!==null){if(i[T]!==void 0)return i[T];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ot;st&&(ot=t.get("EXT_texture_norm16"),ot||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8),k===i.UNSIGNED_SHORT&&ot&&(Y=ot.R16_EXT),k===i.SHORT&&ot&&(Y=ot.R16_SNORM_EXT)),x===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),x===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8),k===i.UNSIGNED_SHORT&&ot&&(Y=ot.RG16_EXT),k===i.SHORT&&ot&&(Y=ot.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(k===i.UNSIGNED_SHORT&&ot&&(Y=ot.RGB16_EXT),k===i.SHORT&&ot&&(Y=ot.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let $=_t?Ds:de.getTransfer(K);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=$===xe?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ot&&(Y=ot.RGBA16_EXT),k===i.SHORT&&ot&&(Y=ot.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(T,x){let k;return T?x===null||x===Fn||x===Fi?k=i.DEPTH24_STENCIL8:x===un?k=i.DEPTH32F_STENCIL8:x===xs&&(k=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Fn||x===Fi?k=i.DEPTH_COMPONENT24:x===un?k=i.DEPTH_COMPONENT32F:x===xs&&(k=i.DEPTH_COMPONENT16),k}function S(T,x){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ae&&T.minFilter!==Ge?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function P(T){let x=new WeakRef(T);n.get(T).__ref=x,g.add(x),M.register(T,x,x)}function L(T){let x=n.get(T).__ref;x!==void 0&&(g.delete(x),M.unregister(x))}function N(T){I(T.target)}function z(T){G(T.target)}function I(T){T.removeEventListener("dispose",N),L(T),X(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function G(T){T.removeEventListener("dispose",z),L(T),J(T)}function V(){for(let T of g){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?G(x):I(x))}g.clear(),f.clear()}function X(T){let x=n.get(T);if(x.__webglInit===void 0)return;let k=T.source,st=p.get(k);if(st){let K=st[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&O(T),Object.keys(st).length===0&&p.delete(k)}n.remove(T)}function O(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let k=T.source,st=p.get(k);delete st[x.__cacheKey],a.memory.textures--}function J(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let k=T.depthTexture;if(k&&k.renderTarget===T&&I(k),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let _t=0;_t<x.__webglFramebuffer[K].length;_t++)i.deleteFramebuffer(x.__webglFramebuffer[K][_t]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let st=T.textures;for(let K=0,_t=st.length;K<_t;K++){let ot=n.get(st[K]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(st[K])}n.remove(T)}let H=0;function j(){H=0}function ut(){return H}function wt(T){H=T}function Ht(){let T=H;return T>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,T}function q(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function mt(T,x){let k=n.get(T);if(T.isVideoTexture&&me(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){let st=T.image;if(st===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(k,T,x);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+x)}function Et(T,x){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){ft(k,T,x);return}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+x)}function kt(T,x){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){ft(k,T,x);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+x)}function Tt(T,x){let k=n.get(T);if(T.version>0&&k.__version!==T.version){Rt(k,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+x)}let zt={[aa]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},Me={[Ae]:i.NEAREST,[Ba]:i.NEAREST_MIPMAP_NEAREST,[Ul]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[wh]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},Ot={[Ah]:i.NEVER,[ql]:i.ALWAYS,[Rh]:i.LESS,[Wl]:i.LEQUAL,[Ch]:i.EQUAL,[Xl]:i.GEQUAL,[Ih]:i.GREATER,[Ph]:i.NOTEQUAL};function Zt(T,x){let k=x.magFilter,st=x.minFilter;if(x.type===un&&x.format!==Wn&&x.format!==Zn&&t.has("OES_texture_float_linear")===!1&&((k!==Ae||st!==Ae&&st!==Ba)&&Hn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Ae,st=st!==Ae&&st!==Ge&&x.mipmaps.length>0?Ba:Ae),i.texParameteri(T,i.TEXTURE_WRAP_S,zt[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,zt[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,zt[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Me[k]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Me[st]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ot[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ae||x.minFilter!==Ul&&x.minFilter!==ci||x.type===un&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ae(T,x){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",N),P(x));let st=x.source,K=p.get(st);K===void 0&&(K={},p.set(st,K));let _t=q(x);if(_t!==T.__cacheKey){K[_t]===void 0&&(K[_t]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),K[_t].usedTimes++;let ot=K[T.__cacheKey];ot!==void 0&&(K[T.__cacheKey].usedTimes--,ot.usedTimes===0&&O(x)),T.__cacheKey=_t,T.__webglTexture=K[_t].texture}return k}function tt(T,x,k){return Math.floor(Math.floor(T/k)/x)}function xt(T,x,k,st){let _t=T.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,k,st,x.data);else{_t.sort((Qt,A)=>Qt.start-A.start);let ot=0;for(let Qt=1;Qt<_t.length;Qt++){let A=_t[ot],Z=_t[Qt],it=A.start+A.count,ht=tt(Z.start,x.width,4),yt=tt(A.start,x.width,4);Z.start<=it+1&&ht===yt&&tt(Z.start+Z.count-1,x.width,4)===ht?A.count=Math.max(A.count,Z.start+Z.count-A.start):(++ot,_t[ot]=Z)}_t.length=ot+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Qt=0,A=_t.length;Qt<A;Qt++){let Z=_t[Qt],it=Math.floor(Z.start/4),ht=Math.ceil(Z.count/4),yt=it%x.width,Lt=Math.floor(it/x.width),Wt=ht,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,yt,Lt,Wt,nt,k,st,x.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function ft(T,x,k){let st=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(st=i.TEXTURE_3D);let K=ae(T,x),_t=x.source;e.bindTexture(st,T.__webglTexture,i.TEXTURE0+k);let ot=n.get(_t);if(_t.version!==ot.__version||K===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let nt=de.getPrimaries(de.workingColorSpace),Kt=x.colorSpace===dn?null:de.getPrimaries(x.colorSpace),Ft=x.colorSpace===dn||nt===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let $=b(x.image,!1,s.maxTextureSize);$=Nt(x,$);let dt=r.convert(x.format,x.colorSpace),Qt=r.convert(x.type),A=w(x.internalFormat,dt,Qt,x.normalized,x.colorSpace,x.isVideoTexture);Zt(st,x);let Z,it=x.mipmaps,ht=x.isVideoTexture!==!0,yt=ot.__version===void 0||K===!0,Lt=_t.dataReady,Wt=S(x,$);if(x.isDepthTexture)A=_(x.format===Zn,x.type),yt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,A,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,A,$.width,$.height,0,dt,Qt,null));else if(x.isDataTexture)if(it.length>0){ht&&yt&&e.texStorage2D(i.TEXTURE_2D,Wt,A,it[0].width,it[0].height);for(let nt=0,Kt=it.length;nt<Kt;nt++)Z=it[nt],ht?Lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,dt,Qt,Z.data):e.texImage2D(i.TEXTURE_2D,nt,A,Z.width,Z.height,0,dt,Qt,Z.data);x.generateMipmaps=!1}else ht?(yt&&e.texStorage2D(i.TEXTURE_2D,Wt,A,$.width,$.height),Lt&&xt(x,$,dt,Qt)):e.texImage2D(i.TEXTURE_2D,0,A,$.width,$.height,0,dt,Qt,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ht&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,A,it[0].width,it[0].height,$.depth);for(let nt=0,Kt=it.length;nt<Kt;nt++)if(Z=it[nt],x.format!==Bn)if(dt!==null)if(ht){if(Lt)if(x.layerUpdates.size>0){let Ft=ec(Z.width,Z.height,x.format,x.type);for(let St of x.layerUpdates){let ee=Z.data.subarray(St*Ft/Z.data.BYTES_PER_ELEMENT,(St+1)*Ft/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,St,Z.width,Z.height,1,dt,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,$.depth,dt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,A,Z.width,Z.height,$.depth,0,Z.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,$.depth,dt,Qt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,A,Z.width,Z.height,$.depth,0,dt,Qt,Z.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ht&&yt&&e.texStorage2D(i.TEXTURE_2D,Wt,A,it[0].width,it[0].height);for(let nt=0,Kt=it.length;nt<Kt;nt++)Z=it[nt],x.format!==Bn?dt!==null?ht?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,dt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,A,Z.width,Z.height,0,Z.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,dt,Qt,Z.data):e.texImage2D(i.TEXTURE_2D,nt,A,Z.width,Z.height,0,dt,Qt,Z.data)}else if(x.isDataArrayTexture)if(ht){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,A,$.width,$.height,$.depth),Lt)if(x.layerUpdates.size>0){let nt=ec($.width,$.height,x.format,x.type);for(let Kt of x.layerUpdates){let Ft=$.data.subarray(Kt*nt/$.data.BYTES_PER_ELEMENT,(Kt+1)*nt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,$.width,$.height,1,dt,Qt,Ft)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,dt,Qt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,A,$.width,$.height,$.depth,0,dt,Qt,$.data);else if(x.isData3DTexture)ht?(yt&&e.texStorage3D(i.TEXTURE_3D,Wt,A,$.width,$.height,$.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,dt,Qt,$.data)):e.texImage3D(i.TEXTURE_3D,0,A,$.width,$.height,$.depth,0,dt,Qt,$.data);else if(x.isFramebufferTexture){if(yt)if(ht)e.texStorage2D(i.TEXTURE_2D,Wt,A,$.width,$.height);else{let nt=$.width,Kt=$.height;for(let Ft=0;Ft<Wt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,A,nt,Kt,0,dt,Qt,null),nt>>=1,Kt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==nt){nt.appendChild($),f.add(x),nt.onpaint=ee=>{let Se=ee.changedElements;for(let cn of f)Se.includes(cn.image)&&(cn.needsUpdate=!0)},nt.requestPaint();return}let Kt;try{Kt=nt.getElementImageDefaultSize($)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;nt.requestPaint();return}let Ft=Math.ceil(Kt.width),St=Math.ceil(Kt.height);if(Ft===0||St===0)return;(yt||T.__width!==Ft||T.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,St,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Ft,T.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Ft,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(ht&&yt){let nt=Xt(it[0]);e.texStorage2D(i.TEXTURE_2D,Wt,A,nt.width,nt.height)}for(let nt=0,Kt=it.length;nt<Kt;nt++)Z=it[nt],ht?Lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt,Qt,Z):e.texImage2D(i.TEXTURE_2D,nt,A,dt,Qt,Z);x.generateMipmaps=!1}else if(ht){if(yt){let nt=Xt($);e.texStorage2D(i.TEXTURE_2D,Wt,A,nt.width,nt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Qt,$)}else e.texImage2D(i.TEXTURE_2D,0,A,dt,Qt,$);E(x)&&x.mipmapsAutoUpdate===!0&&v(st),ot.__version=_t.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Rt(T,x,k){if(x.image.length!==6)return;let st=ae(T,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+k);let _t=n.get(K);if(K.version!==_t.__version||st===!0){e.activeTexture(i.TEXTURE0+k);let ot=de.getPrimaries(de.workingColorSpace),Y=x.colorSpace===dn?null:de.getPrimaries(x.colorSpace),$=x.colorSpace===dn||ot===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let dt=x.isCompressedTexture||x.image[0].isCompressedTexture,Qt=x.image[0]&&x.image[0].isDataTexture,A=[];for(let St=0;St<6;St++)!dt&&!Qt?A[St]=b(x.image[St],!0,s.maxCubemapSize):A[St]=Qt?x.image[St].image:x.image[St],A[St]=Nt(x,A[St]);let Z=A[0],it=r.convert(x.format,x.colorSpace),ht=r.convert(x.type),yt=w(x.internalFormat,it,ht,x.normalized,x.colorSpace),Lt=x.isVideoTexture!==!0,Wt=_t.__version===void 0||st===!0,nt=K.dataReady,Kt=S(x,Z);Zt(i.TEXTURE_CUBE_MAP,x);let Ft;if(x.isDepthTexture){if(yt=_(x.format===Zn,x.type),Wt)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,Z.width,Z.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,Z.width,Z.height,0,it,ht,null)}else if(dt){Lt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,yt,Z.width,Z.height);for(let St=0;St<6;St++){Ft=A[St].mipmaps;for(let ee=0;ee<Ft.length;ee++){let Se=Ft[ee];x.format!==Bn?it!==null?Lt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,0,0,Se.width,Se.height,it,Se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,yt,Se.width,Se.height,0,Se.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,0,0,Se.width,Se.height,it,ht,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,yt,Se.width,Se.height,0,it,ht,Se.data)}}}else{if(Ft=x.mipmaps,Lt&&Wt){Ft.length>0&&Kt++;let St=Xt(A[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,yt,St.width,St.height)}for(let St=0;St<6;St++)if(Qt){Lt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,A[St].width,A[St].height,it,ht,A[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,A[St].width,A[St].height,0,it,ht,A[St].data);for(let ee=0;ee<Ft.length;ee++){let cn=Ft[ee].image[St].image;Lt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,0,0,cn.width,cn.height,it,ht,cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,yt,cn.width,cn.height,0,it,ht,cn.data)}}else{Lt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,it,ht,A[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,it,ht,A[St]);for(let ee=0;ee<Ft.length;ee++){let Se=Ft[ee];Lt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,0,0,it,ht,Se.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,yt,it,ht,Se.image[St])}}}E(x)&&x.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),_t.__version=K.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Mt(T,x,k,st,K,_t){let ot=r.convert(k.format,k.colorSpace),Y=r.convert(k.type),$=w(k.internalFormat,ot,Y,k.normalized,k.colorSpace),dt=n.get(x),Qt=n.get(k);if(Qt.__renderTarget=x,!dt.__hasExternalTextures){let A=Math.max(1,x.width>>_t),Z=Math.max(1,x.height>>_t);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,_t,$,A,Z,x.depth,0,ot,Y,null):e.texImage2D(K,_t,$,A,Z,0,ot,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,K,Qt.__webglTexture,0,Ct(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,K,Qt.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(T,x,k){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let st=x.depthTexture,K=st&&st.isDepthTexture?st.type:null,_t=_(x.stencilBuffer,K),ot=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(x),_t,x.width,x.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(x),_t,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,_t,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,T)}else{let st=x.textures;for(let K=0;K<st.length;K++){let _t=st[K],ot=r.convert(_t.format,_t.colorSpace),Y=r.convert(_t.type),$=w(_t.internalFormat,ot,Y,_t.normalized,_t.colorSpace);rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(x),$,x.width,x.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(x),$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(T,x,k){let st=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(x.depthTexture);K.__renderTarget=x;let _t=st?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||_t.width!==x.width||_t.height!==x.height)&&(_t.width=x.width,_t.height=x.height,x.depthTexture.needsUpdate=!0),st?Tt(x.depthTexture,0):mt(x.depthTexture,0);let ot=K.__webglTexture,Y=Ct(x),$=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,dt=x.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Wn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,$,ot,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,dt,$,ot,0);else if(x.depthTexture.format===Zn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,$,ot,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,dt,$,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(T){let x=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let st=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),st){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,st.removeEventListener("dispose",K)};st.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=st}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(k)for(let st=0;st<6;st++)gt(x.__webglFramebuffer[st],T,st);else T.texture.mipmaps.length>0?gt(x.__webglFramebuffer[0],T,0):gt(x.__webglFramebuffer,T,0);else if(k){x.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[st]),x.__webglDepthbuffer[st]===void 0)x.__webglDepthbuffer[st]=i.createRenderbuffer(),Vt(x.__webglDepthbuffer[st],T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=x.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,_t)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Vt(x.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(T,x,k){let st=n.get(T);x!==void 0&&Mt(st.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Jt(T)}function ue(T){let x=T.texture,k=n.get(T),st=n.get(x);T.addEventListener("dispose",z),P(T);let K=T.textures,_t=T.isWebGLCubeRenderTarget===!0,ot=K.length>1;if(ot||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=x.version,a.memory.textures++),_t){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let $=0;$<x.mipmaps.length;$++)k.__webglFramebuffer[Y][$]=i.createFramebuffer()}else k.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(x.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)k.__webglFramebuffer[Y]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ot)for(let Y=0,$=K.length;Y<$;Y++){let dt=n.get(K[Y]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&rt(T)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<K.length;Y++){let $=K[Y];k.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);let dt=r.convert($.format,$.colorSpace),Qt=r.convert($.type),A=w($.internalFormat,dt,Qt,$.normalized,$.colorSpace,T.isXRRenderTarget===!0),Z=Ct(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,A,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt(k.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)Mt(k.__webglFramebuffer[Y][$],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$);else Mt(k.__webglFramebuffer[Y],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);E(x)?v(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let Y=0,$=K.length;Y<$;Y++){let dt=K[Y],Qt=n.get(dt),A=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(A=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(A,Qt.__webglTexture),Zt(A,dt),Mt(k.__webglFramebuffer,T,dt,i.COLOR_ATTACHMENT0+Y,A,0),E(dt)&&v(A)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,st.__webglTexture),Zt(Y,x),x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)Mt(k.__webglFramebuffer[$],T,x,i.COLOR_ATTACHMENT0,Y,$);else Mt(k.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,Y,0);E(x)?v(Y):x.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Jt(T)}function R(T){let x=T.textures;for(let k=0,st=x.length;k<st;k++){let K=x[k];if(E(K)&&K.mipmapsAutoUpdate===!0){let _t=Q(T),ot=n.get(K).__webglTexture;e.bindTexture(_t,ot),v(_t),e.unbindTexture()}}}let Re=[];function te(T){if(T.samples>0){if(rt(T)===!1){let x=T.textures,k=T.width,st=T.height,K=i.COLOR_BUFFER_BIT,_t=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(T),Y=x.length>1;if(Y)for(let dt=0;dt<x.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let dt=0;dt<x.length;dt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[dt]);let Qt=n.get(x[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,k,st,0,0,k,st,K,i.NEAREST),l===!0&&(Re.length=0,Re.push(i.COLOR_ATTACHMENT0+dt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Re.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let dt=0;dt<x.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[dt]);let Qt=n.get(x[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ct(T){return Math.min(s.maxSamples,T.samples)}function rt(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function me(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Nt(T,x){let k=T.colorSpace,st=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Ri&&k!==dn&&(de.getTransfer(k)===xe?(st!==Bn||K!==yn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",k)),x}function Xt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=j,this.getTextureUnits=ut,this.setTextureUnits=wt,this.setTexture2D=mt,this.setTexture2DArray=Et,this.setTexture3D=kt,this.setTextureCube=Tt,this.rebindTextures=jt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=rt,this.dispose=V}function C1(i,t){function e(n,s=dn){let r,a=de.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fl)return i.BYTE;if(n===Ol)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===kl)return i.ALPHA;if(n===Gl)return i.RGB;if(n===Bn)return i.RGBA;if(n===Wn)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===Vl)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===Si)return i.RG;if(n===Ha)return i.RG_INTEGER;if(n===Wa)return i.RGBA_INTEGER;if(n===lr||n===cr||n===hr||n===ur)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===qa||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ka||n===Ja||n===ja||n===to||n===dr||n===eo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ka)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ja)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ja)return r.COMPRESSED_R11_EAC;if(n===to)return r.COMPRESSED_SIGNED_R11_EAC;if(n===dr)return r.COMPRESSED_RG11_EAC;if(n===eo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===no)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ro)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ao)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===co)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ho)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===po)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===go)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_o||n===xo||n===vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_o)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mo||n===yo||n===fr||n===Lo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var I1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P1=`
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

}`,gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:I1,fragmentShader:P1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends Xn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null,M=typeof XRWebGLBinding<"u",m=new gc,d={},b=e.getContextAttributes(),E=null,v=null,Q=[],w=[],_=new vt,S=null,P=null,L=new an;L.viewport=new _e;let N=new an;N.viewport=new _e;let z=[L,N],I=new Ua,G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let mt=Q[q];return mt===void 0&&(mt=new rs,Q[q]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(q){let mt=Q[q];return mt===void 0&&(mt=new rs,Q[q]=mt),mt.getGripSpace()},this.getHand=function(q){let mt=Q[q];return mt===void 0&&(mt=new rs,Q[q]=mt),mt.getHandSpace()};function X(q){let mt=w.indexOf(q.inputSource);if(mt===-1)return;let Et=Q[mt];Et!==void 0&&(Et.update(q.inputSource,q.frame,c||a),Et.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",J);for(let q=0;q<Q.length;q++){let mt=w[q];mt!==null&&(w[q]=null,Q[q].disconnect(mt))}G=null,V=null,m.reset();for(let q in d)delete d[q];if(t.setRenderTarget(E),p=null,u=null,f=null,s=null,v=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),P!==null){let q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",O),s.addEventListener("inputsourceschange",J),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,kt=null,Tt=null;b.depth&&(Tt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=b.stencil?Zn:Wn,kt=b.stencil?Fi:Fn);let zt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new xn(u.textureWidth,u.textureHeight,{format:Bn,type:yn,depthTexture:new ai(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new xn(p.framebufferWidth,p.framebufferHeight,{format:Bn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(q){for(let mt=0;mt<q.removed.length;mt++){let Et=q.removed[mt],kt=w.indexOf(Et);kt>=0&&(w[kt]=null,Q[kt].disconnect(Et))}for(let mt=0;mt<q.added.length;mt++){let Et=q.added[mt],kt=w.indexOf(Et);if(kt===-1){for(let zt=0;zt<Q.length;zt++)if(zt>=w.length){w.push(Et),kt=zt;break}else if(w[zt]===null){w[zt]=Et,kt=zt;break}if(kt===-1)break}let Tt=Q[kt];Tt&&Tt.connect(Et)}}function H(q,mt){mt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(mt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let mt=q.near,Et=q.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),I.near=N.near=L.near=mt,I.far=N.far=L.far=Et,(G!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),G=I.near,V=I.far),I.layers.mask=q.layers.mask|6,L.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let kt=q.parent,Tt=I.cameras;H(I,kt);for(let zt=0;zt<Tt.length;zt++)H(Tt[zt],kt);I.projectionMatrix.copy(L.projectionMatrix),I.projectionMatrixInverse.copy(L.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),j(q,I,kt)};function j(q,mt,Et){Et===null?q.matrix.copy(mt.matrixWorld):(q.matrix.copy(Et.matrixWorld),q.matrix.invert(),q.matrix.multiply(mt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(mt.projectionMatrix),q.projectionMatrixInverse.copy(mt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ca*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(q){return d[q]};let ut=null;function wt(q,mt){if(h=mt.getViewerPose(c||a),g=mt,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let kt=!1;Et.length!==I.cameras.length&&(I.cameras.length=0,kt=!0);for(let Ot=0;Ot<Et.length;Ot++){let Zt=Et[Ot],ae=null;if(p!==null)ae=p.getViewport(Zt);else{let xt=f.getViewSubImage(u,Zt);ae=xt.viewport,Ot===0&&(t.setRenderTargetTextures(v,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(v))}let tt=z[Ot];tt===void 0&&(tt=new an,tt.layers.enable(Ot),tt.viewport=new _e,z[Ot]=tt),tt.matrix.fromArray(Zt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Zt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ae.x,ae.y,ae.width,ae.height),Ot===0&&(I.matrix.copy(tt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),kt===!0&&I.cameras.push(tt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Ot=f.getDepthInformation(Et[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(Tt&&Tt.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let Ot=0;Ot<Et.length;Ot++){let Zt=Et[Ot].camera;if(Zt){let ae=d[Zt];ae||(ae=new qs,d[Zt]=ae);let tt=f.getCameraImage(Zt);ae.sourceTexture=tt}}}}for(let Et=0;Et<Q.length;Et++){let kt=w[Et],Tt=Q[Et];kt!==null&&Tt!==void 0&&Tt.update(kt,mt,c||a)}ut&&ut(q,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),g=null}let Ht=new pu;Ht.setAnimationLoop(wt),this.setAnimationLoop=function(q){ut=q},this.dispose=function(){}}},N1=new we,bu=new $t;bu.set(-1,0,0,0,1,0,0,0,1);function D1(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Jl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,E,v){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),M(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,b,E):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===on&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===on&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=t.get(d),E=b.envMap,v=b.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(N1.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bu),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,b,E){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=E*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===on&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function M(m,d){let b=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U1(i,t,e,n){let s={},r={};function a(b,E){let v=E.program;n.uniformBlockBinding(b,v,s[b.id])}function o(b,E){let v=s[b.id];v===void 0&&(g(b),v=l(b),s[b.id]=v,b.addEventListener("dispose",m));let Q=E.program;n.updateUBOMapping(b,Q);let w=t.render.frame;r[b.id]!==w&&(c(b),r[b.id]=w)}function l(b){let E=i.createBuffer(),v=b.__size,Q=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,Q),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(b){let E=s[b.id],v=b.uniforms,Q=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,_=v.length;w<_;w++){let S=v[w];if(Array.isArray(S))for(let P=0,L=S.length;P<L;P++)h(S[P],w,P,Q);else h(S,w,0,Q)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,E,v,Q){if(u(b,E,v,Q)===!0){let w=b.__offset,_=b.value;if(Array.isArray(_)){let S=0;for(let P=0;P<_.length;P++){let L=_[P],N=M(L,!0);f(L,b.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,b.__data)}}function f(b,E,v){typeof b=="number"||typeof b=="boolean"?E[v]=b:b.isMatrix3?(E[v]=b.elements[0],E[v+1]=b.elements[1],E[v+2]=b.elements[2],E[v+3]=0,E[v+4]=b.elements[3],E[v+5]=b.elements[4],E[v+6]=b.elements[5],E[v+7]=0,E[v+8]=b.elements[6],E[v+9]=b.elements[7],E[v+10]=b.elements[8],E[v+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-v),v):b.toArray(E,v)}function u(b,E,v,Q){let w=b.value,_=E+"_"+v;if(Array.isArray(w)){Q[_]===void 0&&(Q[_]=[]);let S=Q[_],P=!1;for(let L=0;L<w.length;L++)p(w[L],S,L)===!0&&(P=!0);return P}return p(w,Q,_)}function p(b,E,v){if(E[v]===void 0)return typeof b=="number"||typeof b=="boolean"?E[v]=b:ArrayBuffer.isView(b)?E[v]=b.slice():E[v]=b.clone(),!0;{let Q=E[v];if(typeof b=="number"||typeof b=="boolean"){if(Q!==b)return E[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(Q.equals(b)===!1)return Q.copy(b),!0}}return!1}function g(b){let E=b.uniforms,v=0,Q=16;for(let _=0,S=E.length;_<S;_++){let P=Array.isArray(E[_])?E[_]:[E[_]];for(let L=0,N=P.length;L<N;L++){let z=P[L],I=Array.isArray(z.value)?z.value:[z.value],G=Array.isArray(E[_])||Array.isArray(z.value),V=v;for(let O=0,J=I.length;O<J;O++){let H=I[O],j=M(H,G),ut=v%Q,wt=ut%j.boundary,Ht=ut+wt;v+=wt,Ht!==0&&Q-Ht<j.storage&&(v+=Q-Ht),O===0&&(V=v),v+=j.storage}let X=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new X((v-V)/Float32Array.BYTES_PER_ELEMENT),z.__offset=V}}let w=v%Q;return w>0&&(v+=Q-w),b.__size=v,b.__cache={},this}function M(b,E){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(b){let E=b.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:d}}var F1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function O1(){return $n===null&&($n=new fa(F1,16,16,Si,On),$n.name="DFG_LUT",$n.minFilter=Ge,$n.magFilter=Ge,$n.wrapS=Vn,$n.wrapT=Vn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var Ao=class{constructor(t={}){let{canvas:e=Dh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=yn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=p,m=new Set([Wa,Ha,Va]),d=new Set([yn,Fn,xs,Fi,ka,Ga]),b=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},Q=null,w=null,_=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,N=!1,z=null,I=null,G=null,V=null;this._outputColorSpace=_n;let X=0,O=0,J=null,H=-1,j=null,ut=new _e,wt=new _e,Ht=null,q=new he(0),mt=0,Et=e.width,kt=e.height,Tt=1,zt=null,Me=null,Ot=new _e(0,0,Et,kt),Zt=new _e(0,0,Et,kt),ae=!1,tt=new Ii,xt=new pa,ft=!1,Rt=!1,Mt=new we,Vt=new U,gt=new _e,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function ue(){return J===null?Tt:1}let R=n;function Re(y,C){return e.getContext(y,C)}let te,Ct,rt,me,Nt,Xt,T,x,k,st,K,_t,ot,Y,$,dt,Qt,A,Z,it,ht,yt,Lt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",St,!1),R===null){let C="webgl2";if(R=Re(C,y),R===null)throw Re(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(y){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",St,!1),qt("WebGLRenderer: "+y.message),y}function Wt(){te=new Z0(R),te.init(),ht=new C1(R,te),Ct=new O0(R,te,t,ht),rt=new A1(R,te),Ct.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),I=R.createFramebuffer(),G=R.createFramebuffer(),V=R.createFramebuffer(),me=new J0(R),Nt=new m1,Xt=new R1(R,te,rt,Nt,Ct,ht,me),T=new Y0(L),x=new $d(R),yt=new U0(R,x),k=new $0(R,x,me,yt),st=new t3(R,k,x,yt,me),A=new j0(R,Ct,Xt),$=new B0(Nt),K=new p1(L,T,te,Ct,yt,$),_t=new D1(L,Nt),ot=new _1,Y=new S1(te),Qt=new D0(L,T,rt,st,g,l),dt=new E1(L,st,Ct),Lt=new U1(R,me,Ct,rt),Z=new F0(R,te,me),it=new K0(R,te,me),me.programs=K.programs,L.capabilities=Ct,L.extensions=te,L.properties=Nt,L.renderLists=ot,L.shadowMap=dt,L.state=rt,L.info=me}M!==yn&&(P=new n3(M,e.width,e.height,o,s,r));let nt=new _c(L,R);this.xr=nt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let y=te.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=te.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(y){y===void 0||y===Tt||(Tt=y,this.setSize(Et,kt,!1))},this.getSize=function(y){return y.set(Et,kt)},this.setSize=function(y,C,D=!0){if(nt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=y,kt=C,e.width=Math.floor(y*Tt),e.height=Math.floor(C*Tt),D===!0&&(e.style.width=y+"px",e.style.height=C+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,C)},this.getDrawingBufferSize=function(y){return y.set(Et*Tt,kt*Tt).floor()},this.setDrawingBufferSize=function(y,C,D){Et=y,kt=C,Tt=D,e.width=Math.floor(y*D),e.height=Math.floor(C*D),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,C)},this.setEffects=function(y){if(M===yn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let C=0;C<y.length;C++)if(y[C].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ut)},this.getViewport=function(y){return y.copy(Ot)},this.setViewport=function(y,C,D,F){y.isVector4?Ot.set(y.x,y.y,y.z,y.w):Ot.set(y,C,D,F),rt.viewport(ut.copy(Ot).multiplyScalar(ue()).round())},this.getScissor=function(y){return y.copy(Zt)},this.setScissor=function(y,C,D,F){y.isVector4?Zt.set(y.x,y.y,y.z,y.w):Zt.set(y,C,D,F),rt.scissor(wt.copy(Zt).multiplyScalar(ue()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(y){rt.setScissorTest(ae=y)},this.setOpaqueSort=function(y){zt=y},this.setTransparentSort=function(y){Me=y},this.getClearColor=function(y){return y.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(y=!0,C=!0,D=!0){let F=0;if(y){let B=!1;if(J!==null){let at=J.texture.format;B=m.has(at)}if(B){let at=J.texture.type,bt=d.has(at),ct=Qt.getClearColor(),pt=Qt.getClearAlpha(),It=ct.r,Bt=ct.g,ie=ct.b;bt?(b[0]=It,b[1]=Bt,b[2]=ie,b[3]=pt,R.clearBufferuiv(R.COLOR,0,b)):(E[0]=It,E[1]=Bt,E[2]=ie,E[3]=pt,R.clearBufferiv(R.COLOR,0,E))}else F|=R.COLOR_BUFFER_BIT}C&&(F|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),D&&(F|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&R.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),z=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",St,!1),P!==null&&P.dispose(),Qt.dispose(),ot.dispose(),Y.dispose(),Xt.dispose(),Nt.dispose(),T.dispose(),st.dispose(),k.dispose(),yt.dispose(),Lt.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Bi),nt.removeEventListener("sessionend",Ts),zn.stop()};function Kt(y){y.preventDefault(),Zl("WebGLRenderer: Context Lost."),N=!0}function Ft(){Zl("WebGLRenderer: Context Restored."),N=!1;let y=me.autoReset,C=dt.enabled,D=dt.autoUpdate,F=dt.needsUpdate,B=dt.type;Wt(),me.autoReset=y,dt.enabled=C,dt.autoUpdate=D,dt.needsUpdate=F,dt.type=B}function St(y){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ee(y){let C=y.target;C.removeEventListener("dispose",ee),Se(C)}function Se(y){cn(y),Nt.remove(y)}function cn(y){let C=Nt.get(y).programs;C!==void 0&&(C.forEach(function(D){K.releaseProgram(D)}),(y.isShaderMaterial||y.isNodeMaterial)&&K.releaseShaderCache(y))}this.renderBufferDirect=function(y,C,D,F,B,at){C===null&&(C=Jt);let bt=B.isMesh&&B.matrixWorld.determinantAffine()<0,ct=Ln(y,C,D,F,B);rt.setMaterial(F,bt);let pt=D.index,It=1;if(F.wireframe===!0){if(pt=k.getWireframeAttribute(D),pt===void 0)return;It=2}let Bt=D.drawRange,ie=D.attributes.position,Ut=Bt.start*It,se=(Bt.start+Bt.count)*It;at!==null&&(Ut=Math.max(Ut,at.start*It),se=Math.min(se,(at.start+at.count)*It)),pt!==null?(Ut=Math.max(Ut,0),se=Math.min(se,pt.count)):ie!=null&&(Ut=Math.max(Ut,0),se=Math.min(se,ie.count));let be=se-Ut;if(be<0||be===1/0)return;yt.setup(B,F,ct,D,pt);let fe,pe=Z;if(pt!==null&&(fe=x.get(pt),pe=it,pe.setIndex(fe)),B.isMesh)F.wireframe===!0?(rt.setLineWidth(F.wireframeLinewidth*ue()),pe.setMode(R.LINES)):pe.setMode(R.TRIANGLES);else if(B.isLine){let Te=F.linewidth;Te===void 0&&(Te=1),rt.setLineWidth(Te*ue()),B.isLineSegments?pe.setMode(R.LINES):B.isLineLoop?pe.setMode(R.LINE_LOOP):pe.setMode(R.LINE_STRIP)}else B.isPoints?pe.setMode(R.POINTS):B.isSprite&&pe.setMode(R.TRIANGLES);if(B.isBatchedMesh)if(te.get("WEBGL_multi_draw"))pe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Te=B._multiDrawStarts,Pt=B._multiDrawCounts,ke=B._multiDrawCount,Gt=pt?x.get(pt).bytesPerElement:1,Oe=Nt.get(F).currentProgram.getUniforms();for(let Ne=0;Ne<ke;Ne++)Oe.setValue(R,"_gl_DrawID",Ne),pe.render(Te[Ne]/Gt,Pt[Ne])}else if(B.isInstancedMesh)pe.renderInstances(Ut,be,B.count);else if(D.isInstancedBufferGeometry){let Te=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,Pt=Math.min(D.instanceCount,Te);pe.renderInstances(Ut,be,Pt)}else pe.render(Ut,be)};function ws(y,C,D,F){z!==null&&y.isNodeMaterial&&z.setObject(F,y),ft===!0&&$.setState(y,D,!1),y.transparent===!0&&y.side===tn&&y.forceSinglePass===!1?(y.side=on,y.needsUpdate=!0,ge(y,C,F),y.side=Yn,y.needsUpdate=!0,ge(y,C,F),y.side=tn):ge(y,C,F)}this.compile=function(y,C,D=null){D===null&&(D=y),z!==null&&z.renderStart(y,C,D),w=Y.get(D),w.init(C),S.push(w),D.traverseVisible(function(B){B.isLight&&B.layers.test(C.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),y!==D&&y.traverseVisible(function(B){B.isLight&&B.layers.test(C.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),Rt=this.localClippingEnabled,ft=$.init(this.clippingPlanes,Rt),ft===!0&&$.setGlobalState(this.clippingPlanes,C),z!==null&&dt.render(w.state.shadowsArray,D,C);let F=new Set;return y.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let at=B.material;if(at)if(Array.isArray(at))for(let bt=0;bt<at.length;bt++){let ct=at[bt];ws(ct,D,C,B),F.add(ct)}else ws(at,D,C,B),F.add(at)}),w=S.pop(),z!==null&&z.renderEnd(),F},this.compileAsync=function(y,C,D=null){let F=this.compile(y,C,D);return new Promise(B=>{function at(){if(F.forEach(function(bt){let pt=Nt.get(bt).currentProgram;(pt===void 0||pt.isReady())&&F.delete(bt)}),F.size===0){B(y);return}setTimeout(at,10)}te.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let pn=null;function bi(y){pn&&pn(y)}function Bi(){zn.stop()}function Ts(){zn.start()}let zn=new pu;zn.setAnimationLoop(bi),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(y){pn=y,nt.setAnimationLoop(y),y===null?zn.stop():zn.start()},nt.addEventListener("sessionstart",Bi),nt.addEventListener("sessionend",Ts),this.render=function(y,C){if(C!==void 0&&C.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(y,C);let D=nt.enabled===!0&&nt.isPresenting===!0,F=P!==null&&(J===null||D)&&P.begin(L,J);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(C),C=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(L,y,C,J),w=Y.get(y,S.length),w.init(C),w.state.textureUnits=Xt.getTextureUnits(),S.push(w),Mt.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?xt.setFromArrayCamera(C):tt.setFromProjectionMatrix(Mt,wn,C.reversedDepth),Rt=this.localClippingEnabled,ft=$.init(this.clippingPlanes,Rt),Q=ot.get(y,_.length),Q.init(),_.push(Q),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let bt=L.xr.getDepthSensingMesh();bt!==null&&zi(bt,C,-1/0,L.sortObjects)}zi(y,C,0,L.sortObjects),Q.finish(),z!==null&&z.updateLights(w.state.lightsArray),L.sortObjects===!0&&Q.sort(zt,Me),jt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,jt&&Qt.addToRenderList(Q,y),this.info.autoReset===!0&&this.info.reset(),ft===!0&&$.beginShadows();let B=w.state.shadowsArray;if(dt.render(B,y,C),ft===!0&&$.endShadows(),(F&&P.hasRenderPass())===!1){let bt=Q.opaque,ct=Q.transmissive;if(w.setupLights(),C.isArrayCamera){let pt=C.cameras;if(ct.length>0)for(let It=0,Bt=pt.length;It<Bt;It++){let ie=pt[It];lt(bt,ct,y,ie)}jt&&Qt.render(y);for(let It=0,Bt=pt.length;It<Bt;It++){let ie=pt[It];W(Q,y,ie,ie.viewport)}}else ct.length>0&&lt(bt,ct,y,C),jt&&Qt.render(y),W(Q,y,C)}J!==null&&O===0&&(Xt.updateMultisampleRenderTarget(J),Xt.updateRenderTargetMipmap(J)),F&&P.end(L),y.isScene===!0&&y.onAfterRender(L,y,C),yt.resetDefaultState(),H=-1,j=null,S.pop(),S.length>0?(w=S[S.length-1],Xt.setTextureUnits(w.state.textureUnits),ft===!0&&$.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?Q=_[_.length-1]:Q=null,z!==null&&z.renderEnd()};function zi(y,C,D,F){if(y.visible===!1)return;if(y.layers.test(C.layers)){if(y.isGroup)D=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(C);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let bt=C.isArrayCamera?xt:tt;if(!y.frustumCulled||y.intersectsFrustum(bt)){F&&gt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Mt);let ct=st.update(y),pt=y.material;pt.visible&&Q.push(y,ct,pt,D,gt.z,null,C)}}else if(y.isMesh||y.isLine||y.isPoints){let bt=C.isArrayCamera?xt:tt;if(!y.frustumCulled||y.intersectsFrustum(bt)){let ct=st.update(y),pt=y.material;if(F&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),gt.copy(y.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),gt.copy(ct.boundingSphere.center)),gt.applyMatrix4(y.matrixWorld).applyMatrix4(Mt)),Array.isArray(pt)){let It=ct.groups;for(let Bt=0,ie=It.length;Bt<ie;Bt++){let Ut=It[Bt],se=pt[Ut.materialIndex];se&&se.visible&&Q.push(y,ct,se,D,gt.z,Ut,C)}}else pt.visible&&Q.push(y,ct,pt,D,gt.z,null,C)}}}let at=y.children;for(let bt=0,ct=at.length;bt<ct;bt++)zi(at[bt],C,D,F)}function W(y,C,D,F){let{opaque:B,transmissive:at,transparent:bt}=y;w.setupLightsView(D),ft===!0&&$.setGlobalState(L.clippingPlanes,D),F&&rt.viewport(ut.copy(F)),B.length>0&&et(B,C,D),at.length>0&&et(at,C,D),bt.length>0&&et(bt,C,D),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function lt(y,C,D,F){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[F.id]===void 0){let Ut=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[F.id]=new xn(1,1,{generateMipmaps:!0,type:Ut?On:yn,minFilter:ci,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let at=w.state.transmissionRenderTarget[F.id],bt=F.viewport||ut;at.setSize(bt.z*L.transmissionResolutionScale,bt.w*L.transmissionResolutionScale);let ct=L.getRenderTarget(),pt=L.getActiveCubeFace(),It=L.getActiveMipmapLevel();L.setRenderTarget(at),L.getClearColor(q),mt=L.getClearAlpha(),mt<1&&L.setClearColor(16777215,.5),L.clear(),jt&&Qt.render(D);let Bt=L.toneMapping;L.toneMapping=Qn;let ie=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),w.setupLightsView(F),ft===!0&&$.setGlobalState(L.clippingPlanes,F),et(y,D,F),Xt.updateMultisampleRenderTarget(at),Xt.updateRenderTargetMipmap(at),te.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let se=0,be=C.length;se<be;se++){let fe=C[se],{object:pe,geometry:Te,material:Pt,group:ke}=fe;if(Pt.side===tn&&pe.layers.test(F.layers)){let Gt=Pt.side;Pt.side=on,Pt.needsUpdate=!0,Dt(pe,D,F,Te,Pt,ke),Pt.side=Gt,Pt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Xt.updateMultisampleRenderTarget(at),Xt.updateRenderTargetMipmap(at))}L.setRenderTarget(ct,pt,It),L.setClearColor(q,mt),ie!==void 0&&(F.viewport=ie),L.toneMapping=Bt}function et(y,C,D){let F=C.isScene===!0?C.overrideMaterial:null;for(let B=0,at=y.length;B<at;B++){let bt=y[B],{object:ct,geometry:pt,group:It}=bt,Bt=bt.material;Bt.allowOverride===!0&&F!==null&&(Bt=F),ct.layers.test(D.layers)&&Dt(ct,C,D,pt,Bt,It)}}function Dt(y,C,D,F,B,at){z!==null&&B.isNodeMaterial&&z.setObject(y,B),y.onBeforeRender(L,C,D,F,B,at),y.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),B.onBeforeRender(L,C,D,F,y,at),B.transparent===!0&&B.side===tn&&B.forceSinglePass===!1?(B.side=on,B.needsUpdate=!0,L.renderBufferDirect(D,C,F,B,y,at),B.side=Yn,B.needsUpdate=!0,L.renderBufferDirect(D,C,F,B,y,at),B.side=tn):L.renderBufferDirect(D,C,F,B,y,at),y.onAfterRender(L,C,D,F,B,at)}function oe(y){let C=0;for(let D of y)D.texture!==null&&C++;return C}function ge(y,C,D){C.isScene!==!0&&(C=Jt);let F=Nt.get(y),B=w.state.lights,at=w.state.shadowsArray,bt=B.state.version,ct=K.getParameters(y,B.state,at,C,D,w.state.lightProbeGridArray),pt=K.getProgramCacheKey(ct),It=F.programs;F.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,F.fog=C.fog;let Bt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;F.envMap=T.get(y.envMap||F.environment,Bt),F.envMapRotation=F.environment!==null&&y.envMap===null?C.environmentRotation:y.envMapRotation,It===void 0&&(y.addEventListener("dispose",ee),It=new Map,F.programs=It,F.programVariants=new Map);let ie=It.get(pt);if(ie!==void 0){if(F.currentProgram===ie&&F.lightsStateVersion===bt)return Fe(y,ct),ie}else ct.uniforms=K.getUniforms(y),z!==null&&y.isNodeMaterial&&z.build(y,D,ct),y.onBeforeCompile(ct,L),ie=K.acquireProgram(ct,pt),It.set(pt,ie),F.uniforms=ct.uniforms;let Ut=F.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ut.clippingPlanes=$.uniform),Fe(y,ct),F.needsLights=ze(y),F.lightsStateVersion=bt,F.needsLights&&(Ut.ambientLightColor.value=B.state.ambient,Ut.sunLights.value=B.state.sun,Ut.sunLightShadows.value=B.state.sunShadow,Ut.directionalLights.value=B.state.directional,Ut.directionalLightShadows.value=B.state.directionalShadow,Ut.spotLights.value=B.state.spot,Ut.spotLightShadows.value=B.state.spotShadow,Ut.rectAreaLights.value=B.state.rectArea,Ut.ltc_1.value=B.state.rectAreaLTC1,Ut.ltc_2.value=B.state.rectAreaLTC2,Ut.pointLights.value=B.state.point,Ut.pointLightShadows.value=B.state.pointShadow,Ut.hemisphereLights.value=B.state.hemi,Ut.sunShadowMatrix.value=B.state.sunShadowMatrix,Ut.sunShadowCascade.value=B.state.sunShadowCascade,Ut.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ut.spotLightMatrix.value=B.state.spotLightMatrix,Ut.spotLightMap.value=B.state.spotLightMap,Ut.pointShadowMatrix.value=B.state.pointShadowMatrix),F.numLightProbeGrids=oe(w.state.lightProbeGridArray),F.currentProgram=ie,F.uniformsList=null,ie}function Pe(y,C,D,F,B){let at=Nt.get(y),bt=at.currentProgram.id+","+F+","+B,ct=at.programVariants.get(bt);return ct===void 0?(ct=ge(y,C,D),at.programVariants.set(bt,ct)):(at.currentProgram=ct,at.uniformsList=null,at.outputColorSpace=F,at.toneMapping=B),ct}function ne(y){if(y.uniformsList===null){let C=y.currentProgram.getUniforms();y.uniformsList=Ms.seqWithValue(C.seq,y.uniforms)}return y.uniformsList}function Fe(y,C){let D=Nt.get(y);D.outputColorSpace=C.outputColorSpace,D.batching=C.batching,D.batchingColor=C.batchingColor,D.instancing=C.instancing,D.instancingColor=C.instancingColor,D.instancingMorph=C.instancingMorph,D.skinning=C.skinning,D.morphTargets=C.morphTargets,D.morphNormals=C.morphNormals,D.morphColors=C.morphColors,D.morphTargetsCount=C.morphTargetsCount,D.numClippingPlanes=C.numClippingPlanes,D.numIntersection=C.numClipIntersection,D.vertexAlphas=C.vertexAlphas,D.vertexTangents=C.vertexTangents,D.toneMapping=C.toneMapping}function Ln(y,C,D,F,B){C.isScene!==!0&&(C=Jt),Xt.resetTextureUnits();let at=C.fog,bt=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?C.environment:null,ct=J===null?L.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:de.workingColorSpace,pt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,It=T.get(F.envMap||bt,pt),Bt=F.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,ie=!!D.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ut=!!D.morphAttributes.position,se=!!D.morphAttributes.normal,be=!!D.morphAttributes.color,fe=Qn;F.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(fe=L.toneMapping);let pe=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Te=pe!==void 0?pe.length:0,Pt=Nt.get(F),ke=w.state.lights;if(ft===!0&&(Rt===!0||y!==j)){let ve=y===j&&F.id===H;$.setState(F,y,ve)}let Gt=!1,Oe=!1;F.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==ke.state.version||B.isBatchedMesh&&Pt.batching===!1||!B.isBatchedMesh&&Pt.batching===!0||B.isBatchedMesh&&Pt.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Pt.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Pt.instancing===!1||!B.isInstancedMesh&&Pt.instancing===!0||B.isSkinnedMesh&&Pt.skinning===!1||!B.isSkinnedMesh&&Pt.skinning===!0||B.isInstancedMesh&&Pt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Pt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Pt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Pt.instancingMorph===!1&&B.morphTexture!==null||Pt.envMap!==It||F.fog===!0&&Pt.fog!==at||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==$.numPlanes||Pt.numIntersection!==$.numIntersection)||Pt.vertexAlphas!==Bt||Pt.vertexTangents!==ie||Pt.morphTargets!==Ut||Pt.morphNormals!==se||Pt.morphColors!==be||Pt.morphTargetsCount!==Te||Pt.numLightProbeGrids!==oe(w.state.lightProbeGridArray)?Gt=!0:(Pt.outputColorSpace!==ct||Pt.toneMapping!==fe)&&(Oe=!0):(Gt=!0,Pt.__version=F.version);let Ne=Pt.currentProgram;(Gt===!0||Oe===!0)&&(Ne=Oe===!0?Pe(F,C,B,ct,fe):ge(F,C,B),z&&F.isNodeMaterial&&z.onUpdateProgram(F,Ne,Pt));let ki=!1,An=!1,Ke=!1,ce=Ne.getUniforms(),Qe=Pt.uniforms;if(rt.useProgram(Ne.program)&&(ki=!0,An=!0,Ke=!0),F.id!==H&&(H=F.id,An=!0),ki||j!==y){rt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ce.setValue(R,"projectionMatrix",y.projectionMatrix),ce.setValue(R,"viewMatrix",y.matrixWorldInverse);let De=ce.map.cameraPosition;De!==void 0&&De.setValue(R,Vt.setFromMatrixPosition(y.matrixWorld)),Ct.logarithmicDepthBuffer&&ce.setValue(R,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ce.setValue(R,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,An=!0,Ke=!0)}if(Pt.needsLights&&(ke.state.sunShadowMap.length>0&&ce.setValue(R,"sunShadowMap",ke.state.sunShadowMap,Xt),ke.state.directionalShadowMap.length>0&&ce.setValue(R,"directionalShadowMap",ke.state.directionalShadowMap,Xt),ke.state.spotShadowMap.length>0&&ce.setValue(R,"spotShadowMap",ke.state.spotShadowMap,Xt),ke.state.pointShadowMap.length>0&&ce.setValue(R,"pointShadowMap",ke.state.pointShadowMap,Xt)),B.isSkinnedMesh){ce.setOptional(R,B,"bindMatrix"),ce.setOptional(R,B,"bindMatrixInverse");let ve=B.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),ce.setValue(R,"boneTexture",ve.boneTexture,Xt))}B.isBatchedMesh&&(ce.setOptional(R,B,"batchingTexture"),ce.setValue(R,"batchingTexture",B._matricesTexture,Xt),ce.setOptional(R,B,"batchingIdTexture"),ce.setValue(R,"batchingIdTexture",B._indirectTexture,Xt),ce.setOptional(R,B,"batchingColorTexture"),B._colorsTexture!==null&&ce.setValue(R,"batchingColorTexture",B._colorsTexture,Xt));let rn=D.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&A.update(B,D,Ne),(An||Pt.receiveShadow!==B.receiveShadow)&&(Pt.receiveShadow=B.receiveShadow,ce.setValue(R,"receiveShadow",B.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&C.environment!==null&&(Qe.envMapIntensity.value=C.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=O1()),An){if(ce.setValue(R,"toneMappingExposure",L.toneMappingExposure),Pt.needsLights&&qe(Qe,Ke),at&&F.fog===!0&&_t.refreshFogUniforms(Qe,at),_t.refreshMaterialUniforms(Qe,F,Tt,kt,w.state.transmissionRenderTarget[y.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let ve=v,De=0;for(let Sn of w.state.lightProbeGridArray)Sn.texture!==null&&(ve.textures[De]=Sn.texture,ve.min[De]=Sn.boundingBox.min,ve.max[De]=Sn.boundingBox.max,ve.resolution[De]=Sn.resolution,ve.intensity[De]=Sn.intensity,De++);for(let Sn in ve)ve[Sn].length=De;Qe.probesSH.value=ve.textures,Qe.probesMin.value=ve.min,Qe.probesMax.value=ve.max,Qe.probesResolution.value=ve.resolution,Qe.probesIntensity.value=ve.intensity}Ms.upload(R,ne(Pt),Qe,Xt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ms.upload(R,ne(Pt),Qe,Xt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ce.setValue(R,"center",B.center),ce.setValue(R,"modelViewMatrix",B.modelViewMatrix),ce.setValue(R,"normalMatrix",B.normalMatrix),ce.setValue(R,"modelMatrix",B.matrixWorld),F.uniformsGroups!==void 0){let ve=F.uniformsGroups;for(let De=0,Sn=ve.length;De<Sn;De++){let yr=ve[De];Lt.update(yr,Ne),Lt.bind(yr,Ne)}}return Ne}function qe(y,C){y.ambientLightColor.needsUpdate=C,y.sunLights.needsUpdate=C,y.sunLightShadows.needsUpdate=C,y.directionalLights.needsUpdate=C,y.directionalLightShadows.needsUpdate=C,y.pointLights.needsUpdate=C,y.pointLightShadows.needsUpdate=C,y.spotLights.needsUpdate=C,y.spotLightShadows.needsUpdate=C,y.rectAreaLights.needsUpdate=C,y.hemisphereLights.needsUpdate=C}function ze(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(y,C,D){let F=Nt.get(y);F.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Nt.get(y.texture).__webglTexture=C,Nt.get(y.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:D,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,C){let D=Nt.get(y);D.__webglFramebuffer=C,D.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(y,C=0,D=0){J=y,X=C,O=D;let F=null,B=!1,at=!1;if(y){let ct=Nt.get(y);if(ct.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(R.FRAMEBUFFER,ct.__webglFramebuffer),ut.copy(y.viewport),wt.copy(y.scissor),Ht=y.scissorTest,rt.viewport(ut),rt.scissor(wt),rt.setScissorTest(Ht),H=-1;return}else if(ct.__webglFramebuffer===void 0)Xt.setupRenderTarget(y);else if(ct.__hasExternalTextures)Xt.rebindTextures(y,Nt.get(y.texture).__webglTexture,Nt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Bt=y.depthTexture;if(ct.__boundDepthTexture!==Bt){if(Bt!==null&&Nt.has(Bt)&&(y.width!==Bt.image.width||y.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(y)}}let pt=y.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(at=!0);let It=Nt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(It[C])?F=It[C][D]:F=It[C],B=!0):y.samples>0&&Xt.useMultisampledRTT(y)===!1?F=Nt.get(y).__webglMultisampledFramebuffer:Array.isArray(It)?F=It[D]:F=It,ut.copy(y.viewport),wt.copy(y.scissor),Ht=y.scissorTest}else ut.copy(Ot).multiplyScalar(Tt).round(),wt.copy(Zt).multiplyScalar(Tt).round(),Ht=ae;if(D!==0&&(F=I),rt.bindFramebuffer(R.FRAMEBUFFER,F)&&rt.drawBuffers(y,F),rt.viewport(ut),rt.scissor(wt),rt.setScissorTest(Ht),B){let ct=Nt.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+C,ct.__webglTexture,D)}else if(at){let ct=C;for(let pt=0;pt<y.textures.length;pt++){let It=Nt.get(y.textures[pt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+pt,It.__webglTexture,D,ct)}}else if(y!==null&&D!==0){let ct=Nt.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ct.__webglTexture,D)}H=-1};function sn(y){let C=Nt.get(y);return(C.__readFormat!==y.format||C.__readType!==y.type)&&(C.__readFormat=y.format,C.__readType=y.type,C.__formatReadable=Ct.textureFormatReadable(y.format),C.__typeReadable=Ct.textureTypeReadable(y.type)),C}this.readRenderTargetPixels=function(y,C,D,F,B,at,bt,ct=0){if(!(y&&y.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Nt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&bt!==void 0&&(pt=pt[bt]),Array.isArray(pt)&&(pt=pt[0]),pt){let It=rt.getBoundFramebuffer(R.READ_FRAMEBUFFER);rt.bindFramebuffer(R.READ_FRAMEBUFFER,pt);try{let Bt=y.textures[ct],ie=Bt.format,Ut=Bt.type;y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+ct);let se=sn(Bt);if(se.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=y.width-F&&D>=0&&D<=y.height-B&&R.readPixels(C,D,F,B,ht.convert(ie),ht.convert(Ut),at)}finally{rt.bindFramebuffer(R.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(y,C,D,F,B,at,bt,ct=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Nt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&bt!==void 0&&(pt=pt[bt]),Array.isArray(pt)&&(pt=pt[0]),pt)if(C>=0&&C<=y.width-F&&D>=0&&D<=y.height-B){let It=rt.getBoundFramebuffer(R.READ_FRAMEBUFFER);rt.bindFramebuffer(R.READ_FRAMEBUFFER,pt);let Bt=y.textures[ct],ie=Bt.format,Ut=Bt.type;y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+ct);let se=sn(Bt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,be),R.bufferData(R.PIXEL_PACK_BUFFER,at.byteLength,R.STREAM_READ),R.readPixels(C,D,F,B,ht.convert(ie),ht.convert(Ut),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(R.READ_FRAMEBUFFER,It);let fe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Fh(R,fe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,be),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,at),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(be),R.deleteSync(fe),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,C=null,D=0){let F=Math.pow(2,-D),B=Math.floor(y.image.width*F),at=Math.floor(y.image.height*F),bt=C!==null?C.x:0,ct=C!==null?C.y:0;Xt.setTexture2D(y,0),rt.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,D,0,0,bt,ct,B,at),rt.unbindTexture()},this.copyTextureToTexture=function(y,C,D=null,F=null,B=0,at=0){let bt,ct,pt,It,Bt,ie,Ut,se,be,fe=y.isCompressedTexture?y.mipmaps[at]:y.image;if(D!==null)bt=D.max.x-D.min.x,ct=D.max.y-D.min.y,pt=D.isBox3?D.max.z-D.min.z:1,It=D.min.x,Bt=D.min.y,ie=D.isBox3?D.min.z:0;else{let ce=Math.pow(2,-B);bt=Math.floor(y.width*ce),ct=Math.floor(y.height*ce),y.isDataArrayTexture?pt=fe.depth:y.isData3DTexture?pt=Math.floor(fe.depth*ce):pt=1,It=0,Bt=0,ie=0}F!==null?(Ut=F.x,se=F.y,be=F.z):(Ut=0,se=0,be=0);let pe=ht.convert(C.format),Te=ht.convert(C.type),Pt;C.isData3DTexture?(Xt.setTexture3D(C,0),Pt=R.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(Xt.setTexture2DArray(C,0),Pt=R.TEXTURE_2D_ARRAY):(Xt.setTexture2D(C,0),Pt=R.TEXTURE_2D),rt.activeTexture(R.TEXTURE0),rt.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,C.flipY),rt.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),rt.pixelStorei(R.UNPACK_ALIGNMENT,C.unpackAlignment);let ke=rt.getParameter(R.UNPACK_ROW_LENGTH),Gt=rt.getParameter(R.UNPACK_IMAGE_HEIGHT),Oe=rt.getParameter(R.UNPACK_SKIP_PIXELS),Ne=rt.getParameter(R.UNPACK_SKIP_ROWS),ki=rt.getParameter(R.UNPACK_SKIP_IMAGES);rt.pixelStorei(R.UNPACK_ROW_LENGTH,fe.width),rt.pixelStorei(R.UNPACK_IMAGE_HEIGHT,fe.height),rt.pixelStorei(R.UNPACK_SKIP_PIXELS,It),rt.pixelStorei(R.UNPACK_SKIP_ROWS,Bt),rt.pixelStorei(R.UNPACK_SKIP_IMAGES,ie);let An=y.isDataArrayTexture||y.isData3DTexture,Ke=C.isDataArrayTexture||C.isData3DTexture;if(y.isDepthTexture){let ce=Nt.get(y),Qe=Nt.get(C),rn=Nt.get(ce.__renderTarget),ve=Nt.get(Qe.__renderTarget);rt.bindFramebuffer(R.READ_FRAMEBUFFER,rn.__webglFramebuffer),rt.bindFramebuffer(R.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let De=0;De<pt;De++)An&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Nt.get(y).__webglTexture,B,ie+De),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Nt.get(C).__webglTexture,at,be+De)),R.blitFramebuffer(It,Bt,It+bt,Bt+ct,Ut,se,Ut+bt,se+ct,R.DEPTH_BUFFER_BIT,R.NEAREST);rt.bindFramebuffer(R.READ_FRAMEBUFFER,null),rt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(B!==0||y.isRenderTargetTexture||Nt.has(y)){let ce=Nt.get(y),Qe=Nt.get(C);rt.bindFramebuffer(R.READ_FRAMEBUFFER,G),rt.bindFramebuffer(R.DRAW_FRAMEBUFFER,V);for(let rn=0;rn<pt;rn++)An?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ce.__webglTexture,B,ie+rn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ce.__webglTexture,B),Ke?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Qe.__webglTexture,at,be+rn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Qe.__webglTexture,at),B!==0?R.blitFramebuffer(It,Bt,It+bt,Bt+ct,Ut,se,Ut+bt,se+ct,R.COLOR_BUFFER_BIT,R.NEAREST):Ke?R.copyTexSubImage3D(Pt,at,Ut,se,be+rn,It,Bt,bt,ct):R.copyTexSubImage2D(Pt,at,Ut,se,It,Bt,bt,ct);rt.bindFramebuffer(R.READ_FRAMEBUFFER,null),rt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Ke?y.isDataTexture||y.isData3DTexture?R.texSubImage3D(Pt,at,Ut,se,be,bt,ct,pt,pe,Te,fe.data):C.isCompressedArrayTexture?R.compressedTexSubImage3D(Pt,at,Ut,se,be,fe.width,fe.height,pt,pe,fe.data):R.texSubImage3D(Pt,at,Ut,se,be,bt,ct,pt,pe,Te,fe):y.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,at,Ut,se,bt,ct,pe,Te,fe.data):y.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,at,Ut,se,fe.width,fe.height,pe,fe.data):R.texSubImage2D(R.TEXTURE_2D,at,Ut,se,bt,ct,pe,Te,fe);rt.pixelStorei(R.UNPACK_ROW_LENGTH,ke),rt.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Gt),rt.pixelStorei(R.UNPACK_SKIP_PIXELS,Oe),rt.pixelStorei(R.UNPACK_SKIP_ROWS,Ne),rt.pixelStorei(R.UNPACK_SKIP_IMAGES,ki),at===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&R.generateMipmap(Pt),rt.unbindTexture()},this.initRenderTarget=function(y){Nt.get(y).__webglFramebuffer===void 0&&Xt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Xt.setTextureCube(y,0):y.isData3DTexture?Xt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Xt.setTexture2DArray(y,0):Xt.setTexture2D(y,0),rt.unbindTexture()},this.resetState=function(){X=0,O=0,J=null,rt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};function Jn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ze;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=wu(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let M=0;M<a[h].length;++M)p.push(a[h][M][u]);let g=wu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function wu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?un:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ye(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<e;g++){let M=h.getComponent(u,g);o.setComponent(u+f,g,M)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var z1=new Float64Array(1),_5=new Int32Array(z1.buffer);var _r=new U;function En(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;_r.copy(t),_r[n]=0,_r.normalize();let c=.5*a/(a+o),h=1-_r.angleTo(i)/l;return Math.sign(_r[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Io=class i extends hn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,M=new U,m=.5/a;for(let d=0,b=0;d<f.length;d+=3,b+=2)switch(l.fromArray(f,d),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[d+0]=h.x*Math.sign(l.x)+c.x*r,f[d+1]=h.y*Math.sign(l.y)+c.y*r,f[d+2]=h.z*Math.sign(l.z)+c.z*r,u[d+0]=c.x,u[d+1]=c.y,u[d+2]=c.z,Math.floor(d/g)){case 0:M.set(1,0,0),p[b+0]=En(M,c,"z","y",r,n),p[b+1]=1-En(M,c,"y","z",r,e);break;case 1:M.set(-1,0,0),p[b+0]=1-En(M,c,"z","y",r,n),p[b+1]=1-En(M,c,"y","z",r,e);break;case 2:M.set(0,1,0),p[b+0]=1-En(M,c,"x","z",r,t),p[b+1]=En(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),p[b+0]=1-En(M,c,"x","z",r,t),p[b+1]=1-En(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),p[b+0]=1-En(M,c,"x","y",r,t),p[b+1]=1-En(M,c,"y","x",r,e);break;case 5:M.set(0,0,-1),p[b+0]=En(M,c,"x","y",r,t),p[b+1]=1-En(M,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var xc={"!":"M254 338 L286 502 L286 714 L65 714 L65 502 L97 338 M70 0 L280 0 L280 210 L70 210 M111 267 L239 267 L248 308 L103 308",'"':"M56 389 L56 714 L236 714 L236 389 M323 389 L323 714 L503 714 L503 389","#":"M774 338 L787 409 L951 409 L974 549 L811 549 L840 714 L675 714 L646 549 L435 549 L464 714 L300 714 L271 549 L98 549 L76 409 L246 409 L233 338 L398 338 L410 409 L622 409 L609 338 M550 0 L715 0 L744 165 L916 165 L939 305 L769 305 L769 308 L604 308 L603 305 L392 305 L393 308 L228 308 L227 305 L63 305 L40 165 L203 165 L174 0 L339 0 L368 165 L579 165",$:"M810 338 Q782 371 734 393 Q677 420 591 430 L493 442 L493 575 Q503 574 512 572 Q548 565 568 552 Q589 538 593 518 L817 518 Q813 568 786 607 Q759 646 710 673 Q660 700 590 714 Q545 723 493 726 L493 814 L365 814 L365 726 Q313 722 268 713 Q195 697 144 668 Q93 638 66 596 Q39 555 39 502 Q39 456 56 420 Q74 383 108 357 Q121 347 137 338 M365 -102 L493 -102 L493 -13 Q564 -10 621 1 Q697 16 748 46 Q799 76 825 119 Q851 162 851 219 Q851 270 830 308 L213 308 Q259 296 316 288 L365 283 L365 142 Q338 148 316 157 Q292 167 276 182 Q259 197 252 216 L29 216 Q33 161 62 118 Q91 76 145 46 Q199 16 275 1 Q316 -7 365 -11 M493 136 L493 267 L570 258 Q589 255 602 249 Q614 243 620 234 Q626 225 626 211 Q626 188 604 171 Q581 154 541 144 Q519 139 493 136 M365 458 L328 462 Q308 464 294 472 Q279 479 271 490 Q263 501 263 514 Q263 535 282 550 Q301 564 338 572 Q350 574 365 576","%":"M253 338 L299 338 Q338 341 371 351 Q413 365 444 390 Q474 416 490 452 Q506 488 506 531 Q506 591 478 634 Q449 678 398 702 Q347 725 276 725 Q223 725 180 712 Q138 698 108 672 Q78 647 62 612 Q46 576 46 531 Q46 473 74 430 Q102 386 154 362 Q198 342 253 338 M916 -11 Q969 -11 1011 2 Q1053 16 1083 42 Q1113 67 1129 103 Q1145 139 1145 184 Q1145 242 1117 286 Q1110 298 1100 308 L730 308 Q711 288 699 263 Q683 227 683 184 Q683 124 712 80 Q741 37 793 13 Q845 -11 916 -11 M484 338 L676 338 L975 714 L783 714 M215 0 L407 0 L652 308 L461 308 M916 107 Q893 107 876 116 Q860 125 852 142 Q843 160 843 184 Q843 202 848 216 Q852 230 862 240 Q872 249 886 254 Q899 258 916 258 Q939 258 954 250 Q970 241 978 224 Q987 208 987 184 Q987 165 982 151 Q978 137 969 128 Q960 118 947 112 Q934 107 916 107 M276 456 Q253 456 236 465 Q220 474 212 491 Q204 508 204 531 Q204 549 208 563 Q213 577 222 586 Q231 596 244 602 Q258 607 276 607 Q299 607 315 598 Q331 589 340 572 Q348 555 348 531 Q348 513 344 499 Q339 485 330 476 Q320 466 307 461 Q294 456 276 456 M1064 338 Q1052 346 1038 353 Q987 376 916 376 Q863 376 820 363 Q791 353 767 338","&":"M664 0 L928 0 L732 175 Q752 199 769 222 Q794 256 811 293 Q815 301 818 308 L623 308 Q616 297 608 287 L583 308 L326 308 L483 166 Q464 156 443 149 Q409 137 366 137 Q334 137 308 148 Q282 158 268 176 Q253 195 253 220 Q253 238 264 260 Q274 281 302 301 Q307 305 312 308 L84 308 Q67 287 57 264 Q42 227 42 191 Q42 144 64 106 Q85 69 126 43 Q166 17 222 3 Q277 -11 344 -11 Q446 -11 515 12 Q565 29 604 55 M550 338 L500 383 Q538 402 568 428 Q601 456 620 489 Q639 522 639 558 Q639 610 610 646 Q581 683 528 704 Q475 724 400 724 Q318 724 261 700 Q204 677 175 638 Q146 598 146 551 Q146 505 170 466 Q189 437 220 406 Q211 402 202 397 Q146 370 112 338 M397 475 Q397 476 397 476 Q373 496 359 516 Q345 536 345 557 Q345 573 351 584 Q357 594 369 600 Q381 605 395 605 Q417 605 432 593 Q446 581 446 560 Q446 541 438 522 Q429 502 411 486 Q405 480 397 475 M829 338 Q834 355 839 373 L656 373 Q649 355 641 338","'":"M56 389 L56 714 L236 714 L236 389","(":"M476 -169 L476 6 Q425 17 387 44 Q349 71 324 112 Q300 154 287 207 Q275 254 274 308 L71 308 Q72 200 101 116 Q131 27 186 -34 Q241 -94 315 -128 Q389 -162 476 -169 M274 338 Q275 380 282 417 Q290 461 306 498 Q323 536 347 565 Q371 594 403 614 Q435 633 476 641 L476 816 Q406 811 344 788 Q283 764 232 724 Q182 683 146 625 Q110 567 90 491 Q72 422 71 338",")":"M35 -169 Q105 -164 166 -141 Q228 -118 278 -78 Q329 -38 366 20 Q402 77 422 153 Q440 223 441 308 L237 308 Q236 266 229 228 Q221 184 204 148 Q188 111 164 82 Q140 54 108 34 Q76 15 35 6 M441 338 Q439 445 411 528 Q381 617 326 678 Q271 740 197 774 Q123 809 35 816 L35 641 Q86 631 124 604 Q162 576 186 534 Q211 492 224 439 Q235 392 237 338","*":"M212 354 L86 420 L164 515 L51 529 L72 659 L203 623 L186 754 L324 754 L308 623 L443 659 L458 527 L345 518 L424 420 L303 355 L254 454","+":"M282 6 L438 6 L438 233 L665 233 L665 308 L56 308 L56 233 L282 233 M665 338 L665 389 L438 389 L438 615 L282 615 L282 389 L56 389 L56 338",",":"M35 -153 L113 210 L326 210 L187 -153","-":"M71 229 L71 391 L491 391 L491 229",".":"M55 0 L55 210 L265 210 L265 0","/":"M30 0 L474 714 L716 714 L271 0","0":"M875 338 Q875 348 875 357 Q875 466 824 550 Q772 633 678 680 Q585 728 456 728 Q391 728 335 716 Q279 703 232 680 Q185 657 148 624 Q112 591 87 550 Q62 509 49 460 Q36 412 36 357 Q36 348 36 338 L255 338 Q255 348 255 357 Q255 385 260 412 Q266 438 278 461 Q289 484 305 504 Q321 523 344 536 Q366 550 394 558 Q422 565 456 565 Q522 565 566 536 Q611 508 634 461 Q656 414 656 357 Q656 348 655 338 M456 -14 Q520 -14 576 -2 Q632 11 678 34 Q725 57 762 90 Q798 123 824 164 Q849 206 862 254 Q869 280 872 308 L651 308 Q651 306 650 303 Q644 277 633 254 Q622 230 605 211 Q588 192 566 178 Q544 164 516 156 Q489 149 456 149 Q389 149 344 178 Q300 206 277 254 Q265 280 259 308 L38 308 Q47 229 87 165 Q138 81 232 34 Q327 -14 456 -14","1":"M461 338 L461 714 L245 714 L245 571 L34 571 L34 410 L245 410 L245 338 M245 0 L461 0 L461 308 L245 308","2":"M41 0 L798 0 L798 161 L350 161 Q374 173 397 184 Q420 196 447 208 Q474 220 508 234 L593 271 Q636 289 670 308 L227 308 Q210 299 194 290 Q139 258 105 222 Q71 187 56 146 Q41 104 41 53 M715 338 Q761 373 782 413 Q804 453 804 502 Q804 574 762 624 Q719 675 638 702 Q557 729 444 729 Q324 729 238 702 Q151 674 102 621 Q54 568 45 491 L267 491 Q275 529 318 548 Q360 566 436 566 Q503 566 541 548 Q579 531 579 498 Q579 482 566 467 Q554 452 525 436 Q496 421 446 400 L327 353 Q309 346 292 338","3":"M760 338 Q748 346 733 352 Q702 366 659 370 Q698 378 727 391 Q777 414 800 450 Q823 485 823 529 Q823 573 800 610 Q777 646 730 673 Q682 700 610 714 Q538 729 439 729 Q336 729 264 708 Q192 688 146 654 Q101 621 78 582 Q56 544 52 507 L271 507 Q276 521 289 532 Q302 544 323 552 Q344 560 374 564 Q403 568 440 568 Q497 568 532 559 Q567 550 584 534 Q602 519 602 497 Q602 478 592 464 Q582 451 564 445 Q545 439 520 439 L348 439 L348 338 M443 -15 Q546 -15 620 2 Q693 18 740 48 Q787 77 810 117 Q832 157 832 204 Q832 250 809 290 Q803 300 795 308 L348 308 L348 290 L531 290 Q556 290 573 283 Q590 276 599 264 Q608 251 608 233 Q608 215 598 200 Q588 184 568 172 Q548 161 517 154 Q486 148 443 148 Q400 148 368 152 Q337 157 316 166 Q295 174 282 186 Q268 197 262 212 L41 212 Q44 174 64 134 Q85 94 132 60 Q178 27 254 6 Q330 -15 443 -15","4":"M527 0 L738 0 L738 148 L867 148 L867 308 L21 308 L21 148 L527 148 M738 338 L738 714 L524 714 L42 338 L299 338 L527 516 L527 338","5":"M811 338 Q801 357 787 374 Q742 425 665 451 Q588 477 494 477 Q436 477 387 468 Q338 458 303 439 Q283 429 267 416 L287 553 L779 553 L779 714 L105 714 L49 338 L349 338 Q387 347 436 347 Q483 347 518 338 M440 -15 Q542 -15 616 4 Q689 23 737 58 Q785 92 808 140 Q832 187 832 244 Q832 279 823 308 L582 308 Q585 306 588 302 Q608 280 608 246 Q608 222 596 203 Q584 184 561 172 Q538 159 506 154 Q475 148 435 148 Q397 148 368 151 Q339 154 318 161 Q297 168 283 178 Q269 189 262 205 L41 205 Q46 164 70 124 Q93 85 140 54 Q186 22 260 4 Q334 -15 440 -15 M45 308 L43 295 L260 295 Q268 302 276 308","6":"M819 338 Q813 349 807 359 Q772 411 702 440 Q631 470 526 470 Q455 470 396 456 Q337 442 297 417 Q272 402 256 382 Q257 433 270 468 Q284 508 310 532 Q337 555 374 565 Q411 575 458 575 Q495 575 524 570 Q554 565 574 556 Q593 546 599 530 L821 530 Q814 587 776 632 Q737 677 659 703 Q581 729 455 729 Q386 729 329 717 Q272 705 226 682 Q179 660 144 628 Q110 595 87 554 Q64 512 52 462 Q41 412 41 354 Q41 346 41 338 M444 -15 Q553 -15 628 4 Q704 23 752 58 Q799 92 820 138 Q842 185 842 239 Q842 276 831 308 L539 308 Q542 308 544 307 Q582 298 600 279 Q618 260 618 233 Q618 213 608 197 Q598 181 577 170 Q556 160 523 154 Q490 148 444 148 Q383 148 344 158 Q305 168 287 187 Q269 206 269 233 Q269 253 278 268 Q288 284 309 295 Q325 303 348 308 L42 308 Q48 215 81 149 Q121 67 210 26 Q298 -15 444 -15","7":"M656 338 L796 538 L796 714 L20 714 L20 551 L561 551 L408 338 M165 0 L420 0 L635 308 L387 308","8":"M749 338 Q732 349 713 357 Q678 371 638 376 Q674 381 703 396 Q749 418 775 454 Q801 491 801 535 Q801 596 757 640 Q713 683 632 706 Q550 729 439 729 Q355 729 289 716 Q223 703 176 678 Q128 653 104 617 Q79 581 79 535 Q79 491 106 454 Q132 418 179 396 Q209 381 245 376 Q221 373 198 366 Q161 356 132 338 M439 -15 Q536 -15 610 0 Q683 15 732 42 Q781 70 806 110 Q832 150 832 199 Q832 255 800 295 Q794 302 787 308 L93 308 Q77 293 65 274 Q46 241 46 199 Q46 133 90 85 Q135 37 223 11 Q311 -15 439 -15 M439 147 Q379 147 342 156 Q304 166 286 183 Q269 200 269 224 Q269 242 278 256 Q288 271 309 282 Q330 292 362 297 Q395 302 439 302 Q498 302 536 292 Q573 283 590 266 Q608 248 608 224 Q608 206 598 192 Q589 177 568 167 Q548 157 516 152 Q484 147 439 147 M439 448 Q388 448 354 456 Q319 463 302 477 Q285 491 285 511 Q285 526 294 538 Q304 550 324 558 Q343 566 372 570 Q400 574 439 574 Q491 574 526 566 Q560 559 577 545 Q594 531 594 511 Q594 491 577 477 Q560 463 526 456 Q491 448 439 448","9":"M841 338 Q842 349 842 360 Q842 484 802 566 Q762 647 674 688 Q585 729 439 729 Q330 729 254 710 Q178 691 131 656 Q84 622 62 576 Q41 529 41 475 Q41 408 76 356 Q82 347 89 338 M427 -15 Q496 -15 553 -3 Q610 9 656 32 Q703 54 738 86 Q772 119 796 160 Q819 202 830 252 Q836 279 839 308 L625 308 Q622 272 613 246 Q598 206 572 182 Q546 159 508 149 Q471 139 425 139 Q388 139 358 144 Q328 149 308 158 Q289 168 283 184 L61 184 Q68 127 107 82 Q146 38 224 12 Q303 -15 427 -15 M438 397 Q377 397 338 406 Q300 416 282 435 Q264 454 264 481 Q264 502 274 518 Q284 533 305 544 Q326 554 359 560 Q392 566 438 566 Q501 566 540 556 Q578 546 596 527 Q613 508 613 481 Q613 461 604 446 Q594 430 573 419 Q552 408 518 402 Q485 397 438 397 M120 308 Q146 288 181 273 Q251 244 357 244 Q428 244 486 258 Q545 272 586 298 Q594 303 602 308",":":"M75 0 L75 210 L286 210 L286 0 M75 322 L75 533 L286 533 L286 322",";":"M125 306 L125 517 L336 517 L336 306 M45 -153 L124 210 L337 210 L198 -153","<":"M665 23 L665 204 L286 308 L56 308 L56 225 M376 338 L665 417 L665 599 L56 396 L56 338","=":"M56 106 L665 106 L665 260 L56 260 M56 360 L665 360 L665 514 L56 514",">":"M56 23 L665 225 L665 308 L434 308 L56 204 M665 338 L665 396 L56 599 L56 417 L344 338","?":"M580 338 Q585 340 589 342 Q630 358 662 375 Q694 392 716 414 Q738 436 750 464 Q762 493 762 532 Q762 591 724 636 Q686 680 610 704 Q533 729 415 729 Q298 729 218 705 Q139 681 95 634 Q51 586 40 511 L254 511 Q259 533 276 549 Q293 565 325 572 Q357 580 405 580 Q449 580 478 575 Q507 570 522 557 Q537 544 537 523 Q537 507 528 496 Q519 485 502 475 Q484 465 460 454 Q435 444 405 431 Q344 405 317 377 Q298 358 288 338 M272 0 L483 0 L483 189 L272 189 M274 240 L481 240 L481 250 Q481 273 496 289 Q505 299 519 308 L279 308 Q274 287 274 267","@":"M846 308 L334 308 Q329 306 325 304 Q297 288 281 262 Q265 236 265 198 Q265 138 315 100 Q365 61 461 61 Q533 61 584 82 Q636 103 670 146 L670 142 Q670 114 683 98 Q696 83 718 78 Q739 72 763 72 L873 72 Q911 72 942 86 Q972 100 996 125 Q1019 150 1035 184 Q1051 219 1060 261 Q1065 284 1067 308 L957 308 Q956 300 955 292 Q952 267 946 248 Q940 230 930 218 Q920 206 908 200 Q896 195 881 195 L846 195 M165 338 Q170 390 191 435 Q218 494 271 538 Q324 583 402 608 Q479 632 579 632 Q678 632 750 610 Q821 587 868 547 Q914 507 936 457 Q959 407 959 350 Q959 344 958 338 L1068 338 Q1068 343 1068 349 Q1068 430 1039 500 Q1010 569 950 620 Q891 672 798 700 Q706 729 580 729 Q453 729 355 698 Q257 666 190 609 Q122 552 87 475 Q59 411 54 338 M480 -130 L733 -130 L733 -31 L493 -31 Q419 -31 358 -8 Q298 16 254 60 Q211 105 188 168 Q164 230 164 307 Q164 308 164 308 L53 308 Q53 307 53 305 Q53 206 85 126 Q117 46 174 -11 Q232 -68 310 -99 Q388 -130 480 -130 M846 338 L846 361 Q846 423 818 463 Q789 503 730 524 Q670 544 579 544 Q495 544 436 530 Q376 516 342 484 Q307 453 296 400 L480 400 Q488 420 511 429 Q534 438 572 438 Q612 438 636 428 Q661 418 661 392 L661 388 Q661 374 652 368 Q643 362 625 359 L467 344 Q449 341 431 338 M520 183 Q491 183 473 192 Q455 202 455 221 Q455 235 466 244 Q476 253 499 256 L599 267 Q616 270 632 272 Q648 275 661 281 L661 272 Q661 255 646 234 Q630 213 599 198 Q568 183 520 183",A:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338",B:"M784 338 Q774 344 763 348 Q724 364 674 368 Q711 374 740 386 Q789 407 814 446 Q840 484 840 538 Q840 621 781 668 Q722 714 616 714 L58 714 L58 338 M58 0 L615 0 Q695 0 752 23 Q809 46 839 90 Q869 133 869 194 Q869 248 841 288 Q834 299 824 308 L58 308 M274 161 L274 290 L583 290 Q601 290 615 282 Q629 274 637 259 Q645 244 645 224 Q645 205 638 191 Q630 177 616 169 Q602 161 583 161 M274 436 L274 553 L564 553 Q591 553 606 537 Q622 521 622 495 Q622 477 615 464 Q608 450 594 443 Q581 436 563 436",C:"M246 338 Q246 348 246 357 Q246 390 254 418 Q261 445 276 468 Q290 492 311 510 Q332 527 359 540 Q386 552 418 558 Q451 565 488 565 Q547 565 593 552 Q639 539 668 514 Q698 490 709 455 L939 455 Q928 542 871 602 Q814 663 717 696 Q620 728 488 728 Q416 728 354 716 Q291 705 240 682 Q188 660 147 628 Q106 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 M488 -14 Q621 -14 718 18 Q815 50 872 111 Q928 172 939 259 L709 259 Q698 224 668 200 Q639 175 594 162 Q548 149 488 149 Q413 149 359 174 Q305 200 275 246 Q258 274 251 308 L24 308 Q33 225 78 160 Q135 76 240 31 Q344 -14 488 -14",D:"M937 338 Q937 348 937 357 Q937 444 907 510 Q877 577 824 622 Q770 668 700 691 Q629 714 548 714 L58 714 L58 338 L274 338 L274 551 L519 551 Q552 551 586 540 Q621 530 650 508 Q679 485 696 448 Q714 411 714 357 Q714 347 714 338 M58 0 L548 0 Q613 0 671 15 Q729 30 778 59 Q827 88 862 131 Q898 174 918 231 Q930 267 935 308 L710 308 Q707 294 703 282 Q691 249 672 226 Q652 204 626 190 Q601 176 574 170 Q546 163 519 163 L274 163 L274 308 L58 308",E:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308",F:"M734 338 L734 423 L274 423 L274 551 L774 551 L774 714 L58 714 L58 338 M58 0 L274 0 L274 269 L734 269 L734 308 L58 308",G:"M431 -14 Q502 -14 563 2 Q624 19 671 53 Q703 76 727 107 L727 0 L932 0 L932 308 L509 308 L509 247 L703 247 Q683 214 652 192 Q620 170 578 160 Q536 149 488 149 Q415 149 360 174 Q306 199 276 245 Q258 273 251 308 L24 308 Q31 252 54 203 Q87 134 144 86 Q202 38 276 12 Q349 -14 431 -14 M246 338 Q246 348 246 357 Q246 390 254 418 Q261 446 276 469 Q291 492 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q550 565 593 552 Q636 540 662 520 Q689 501 700 480 L930 480 Q922 536 888 581 Q853 626 796 659 Q739 692 662 710 Q585 728 489 728 Q418 728 356 716 Q293 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 M932 338 L932 387 L509 387 L509 338",H:"M870 338 L870 714 L655 714 L655 437 L274 437 L274 714 L58 714 L58 338 M58 0 L274 0 L274 274 L655 274 L655 0 L870 0 L870 308 L58 308",I:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308",J:"M7 0 L247 0 Q323 0 382 28 Q442 56 476 110 Q510 164 510 240 L510 308 L294 308 L294 271 Q294 218 264 190 Q233 163 181 163 L7 163 M510 338 L510 714 L294 714 L294 338",K:"M664 338 Q655 349 646 357 Q626 378 604 392 Q581 407 552 417 L879 714 L609 714 L274 396 L274 714 L58 714 L58 338 M58 0 L274 0 L274 165 L379 258 Q405 282 430 279 Q454 276 474 248 L654 0 L914 0 L689 307 Q688 308 688 308 L58 308",L:"M58 0 L737 0 L737 163 L274 163 L274 308 L58 308 M274 338 L274 714 L58 714 L58 338",M:"M253 338 L253 473 L308 338 L511 338 L365 714 L58 714 L58 338 M584 338 L761 338 L815 471 L815 338 L1024 338 L1024 714 L732 714 M523 308 L320 308 L446 0 L622 0 L748 308 L573 308 L548 245 M815 308 L815 0 L1024 0 L1024 308 M58 0 L253 0 L253 308 L58 308",N:"M253 338 L253 456 L352 338 L616 338 L300 714 L58 714 L58 338 M641 308 L377 308 L637 0 L878 0 L878 308 L684 308 L684 258 M684 338 L878 338 L878 714 L684 714 M58 0 L253 0 L253 308 L58 308",O:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14",P:"M804 338 Q811 351 817 364 Q836 410 836 468 Q836 525 816 571 Q797 617 760 648 Q724 680 672 697 Q619 714 551 714 L58 714 L58 338 M58 0 L274 0 L274 220 L551 220 Q619 220 672 237 Q724 254 760 286 Q772 297 782 308 L58 308 M274 385 L274 551 L532 551 Q567 551 590 529 Q612 507 612 468 Q612 442 602 424 Q591 405 573 395 Q555 385 532 385",Q:"M914 0 L1016 0 L1016 148 L959 148 Q928 148 897 158 Q897 159 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q722 294 722 292 L703 308 L517 308 L494 283 L617 174 Q616 174 616 173 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 Q560 -14 622 -2 Q684 9 736 32 Q751 38 765 45 Q795 23 824 14 Q864 0 914 0 M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M545 338 L669 338 L601 398",R:"M709 338 Q730 345 747 355 Q798 383 820 426 Q843 468 843 518 Q843 583 812 626 Q781 670 723 692 Q665 714 583 714 L58 714 L58 338 M58 0 L274 0 L274 246 L492 246 Q545 246 572 224 Q598 201 610 160 L658 0 L883 0 L825 193 Q810 242 786 272 Q768 295 743 308 L58 308 M274 408 L274 551 L548 551 Q573 551 596 536 Q620 520 620 480 Q620 454 609 438 Q598 422 582 415 Q565 408 548 408",S:"M810 338 Q782 371 734 393 Q677 420 591 430 L328 462 Q308 464 294 472 Q279 479 271 490 Q263 501 263 514 Q263 535 282 550 Q301 564 338 572 Q375 579 426 579 Q476 579 512 572 Q548 565 568 552 Q589 538 593 518 L817 518 Q813 568 786 607 Q759 646 710 673 Q660 700 590 714 Q520 728 432 728 Q341 728 268 712 Q195 697 144 668 Q93 638 66 596 Q39 555 39 502 Q39 456 56 420 Q74 383 108 357 Q121 347 137 338 M448 -14 Q546 -14 622 1 Q697 16 748 46 Q799 76 825 119 Q851 162 851 219 Q851 270 830 308 L213 308 Q259 296 316 288 L570 258 Q589 255 602 249 Q614 243 620 234 Q626 225 626 211 Q626 188 604 171 Q581 154 541 144 Q501 135 448 135 Q408 135 374 140 Q341 146 316 156 Q292 167 276 182 Q259 197 252 216 L29 216 Q33 161 62 118 Q91 76 145 46 Q199 16 275 1 Q351 -14 448 -14",T:"M532 338 L532 553 L827 553 L827 714 L22 714 L22 553 L317 553 L317 338 M317 0 L532 0 L532 308 L317 308",U:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338",V:"M361 0 L616 0 L766 308 L560 308 L501 179 L442 308 L211 308 M428 338 L255 714 L14 714 L197 338 M780 338 L963 714 L747 714 L574 338",W:"M590 338 L640 494 L691 338 L897 338 L776 714 L532 714 L415 338 M907 308 L701 308 L802 0 L1051 0 L1142 308 L962 308 L937 213 M233 0 L482 0 L580 308 L406 308 L376 214 L351 308 L141 308 M343 338 L243 714 L20 714 L132 338 M970 338 L1151 338 L1262 714 L1067 714",X:"M630 338 L600 372 L916 714 L673 714 L483 501 L304 714 L32 714 L344 360 L324 338 M16 0 L259 0 L463 232 L657 0 L929 0 L656 308 L297 308",Y:"M613 338 L890 714 L662 714 L461 428 L259 714 L10 714 L289 338 M343 0 L559 0 L559 264 L591 308 L311 308 L343 264",Z:"M540 338 L783 541 L783 714 L64 714 L64 551 L498 551 L242 338 M43 0 L800 0 L800 163 L330 163 L504 308 L206 308 L43 173","[":"M271 338 L271 661 L450 661 L450 816 L82 816 L82 338 M82 -169 L450 -169 L450 -14 L271 -14 L271 308 L82 308","\\":"M475 0 L30 714 L272 714 L716 0","]":"M403 338 L403 816 L34 816 L34 661 L213 661 L213 338 M34 -169 L403 -169 L403 308 L213 308 L213 -14 L34 -14","^":"M38 435 L196 714 L438 714 L596 435 L402 435 L298 634 L337 634 L231 435",_:"M51 -159 L51 0 L717 0 L717 -159","`":"M221 597 L102 734 L293 734 L388 597",a:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",b:"M477 -14 Q519 -14 560 -4 Q600 7 635 28 Q670 50 696 82 Q722 115 737 159 Q752 203 752 258 Q752 285 748 308 L530 308 Q540 284 540 257 Q540 237 534 218 Q529 199 517 183 Q505 167 488 155 Q470 143 446 136 Q423 129 395 129 Q347 129 314 147 Q282 165 266 194 Q249 224 249 257 Q249 278 255 296 Q257 303 259 308 L44 308 L44 0 L251 0 L251 65 Q265 51 284 37 Q317 14 365 0 Q413 -14 477 -14 M743 338 Q733 379 713 410 Q674 470 611 499 Q548 528 477 528 Q413 528 365 514 Q317 500 284 477 Q265 463 251 449 L251 714 L44 714 L44 338 L278 338 Q288 350 301 359 Q319 371 342 378 Q366 385 395 385 Q443 385 475 367 Q496 355 511 338",c:"M381 -14 Q484 -14 556 11 Q629 36 670 80 Q712 125 720 186 L506 186 Q489 163 458 146 Q426 129 380 129 Q331 129 300 146 Q268 163 252 192 Q237 221 237 257 Q237 279 242 298 Q244 303 246 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q108 55 188 20 Q267 -14 381 -14 M499 338 L718 338 Q706 397 669 438 Q628 482 556 505 Q484 528 381 528 Q312 528 256 515 Q200 502 157 478 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L262 338 Q272 351 287 361 Q304 372 327 378 Q350 385 380 385 Q411 385 436 378 Q461 372 479 359 Q491 350 499 338",d:"M299 -14 Q355 -14 402 -2 Q449 9 485 32 Q508 46 525 64 L525 0 L732 0 L732 308 L517 308 Q527 284 527 257 Q527 237 521 218 Q515 199 504 183 Q492 167 474 155 Q457 143 434 136 Q411 129 382 129 Q335 129 302 147 Q269 165 253 194 Q237 224 237 257 Q237 278 243 296 Q244 303 247 308 L29 308 Q25 284 25 258 Q25 166 64 106 Q104 45 166 16 Q229 -14 299 -14 M732 338 L732 714 L525 714 L525 450 Q511 464 493 477 Q460 500 412 514 Q364 528 299 528 Q257 528 217 518 Q177 507 142 486 Q108 465 81 433 Q54 401 40 357 Q37 348 35 338 L266 338 Q276 350 289 359 Q307 371 330 378 Q354 385 382 385 Q430 385 462 367 Q484 355 498 338",e:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338",f:"M332 338 L332 383 L488 383 L488 514 L332 514 L332 520 Q332 547 348 564 Q365 580 397 580 L488 580 L488 714 L316 714 Q256 714 214 692 Q171 669 148 627 Q124 585 124 525 L124 514 L12 514 L12 383 L124 383 L124 338 M124 0 L332 0 L332 308 L124 308",g:"M392 -204 Q455 -204 515 -192 Q575 -180 624 -152 Q674 -124 703 -78 Q732 -32 732 35 L732 308 L521 308 Q527 292 527 272 Q527 252 520 234 Q514 217 502 203 Q491 189 474 179 Q456 169 433 164 Q410 158 382 158 Q336 158 304 172 Q272 187 254 213 Q237 239 237 272 Q237 292 242 308 L27 308 Q25 291 25 273 Q25 187 64 130 Q103 73 167 44 Q231 16 303 16 Q366 16 413 30 Q460 45 493 68 Q511 81 525 95 L525 18 Q525 -15 508 -36 Q491 -57 462 -67 Q432 -77 394 -77 Q344 -77 310 -66 Q275 -55 266 -33 L60 -33 Q69 -91 114 -129 Q160 -167 232 -186 Q304 -204 392 -204 M732 338 L732 514 L525 514 L525 449 Q511 463 493 477 Q460 500 413 514 Q366 528 303 528 Q260 528 219 518 Q178 508 143 488 Q108 468 81 438 Q54 408 40 366 Q35 353 32 338 L259 338 Q260 340 261 342 Q274 356 292 366 Q309 376 332 381 Q355 386 382 386 Q430 386 462 372 Q489 360 506 338",h:"M287 338 Q298 350 312 358 Q341 375 381 375 Q443 375 469 339 Q469 339 470 338 L699 338 Q693 381 677 415 Q650 469 600 498 Q549 528 475 528 Q413 528 366 512 Q320 497 287 469 Q267 453 251 434 L251 714 L44 714 L44 338 M44 0 L251 0 L251 238 Q251 278 266 308 L44 308 M702 308 L485 308 Q496 280 496 240 L496 0 L703 0 L703 283 Q703 296 702 308",i:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M45 567 L251 567 L251 714 L45 714",j:"M-25 -190 L96 -190 Q149 -190 188 -168 Q228 -147 250 -109 Q272 -71 272 -21 L272 308 L64 308 L64 -3 Q64 -26 50 -41 Q37 -56 12 -56 L-25 -56 M272 338 L272 514 L64 514 L64 338 M65 567 L272 567 L272 714 L65 714",k:"M44 0 L251 0 L251 105 L308 158 Q333 181 356 178 Q379 176 396 152 L506 0 L746 0 L588 216 Q559 254 535 274 Q511 294 476 307 L477 308 L44 308 M251 338 L251 714 L44 714 L44 338 M510 338 L705 514 L466 514 L280 338",l:"M251 338 L251 714 L44 714 L44 338 M44 0 L251 0 L251 308 L44 308",m:"M276 338 Q286 352 301 361 Q323 375 352 375 Q389 375 412 349 Q416 344 419 338 L666 338 Q677 352 692 361 Q714 375 743 375 Q769 375 787 363 Q801 355 810 338 L1030 338 Q1024 382 1009 417 Q985 469 938 498 Q892 528 824 528 Q780 528 734 514 Q688 499 653 469 Q634 452 622 430 Q613 451 599 467 Q572 499 532 514 Q492 528 445 528 Q405 528 362 514 Q319 500 284 470 Q266 453 252 431 L252 514 L45 514 L45 338 M650 308 L430 308 Q435 288 435 261 L435 0 L642 0 L642 254 Q642 285 650 308 M45 0 L252 0 L252 254 Q252 285 260 308 L45 308 M1032 308 L821 308 Q825 288 825 261 L825 0 L1032 0 L1032 291 Q1032 300 1032 308",n:"M288 338 Q300 350 315 358 Q346 375 390 375 Q431 375 458 359 Q472 351 482 338 L716 338 Q712 363 704 386 Q689 431 660 463 Q630 495 586 512 Q542 528 483 528 Q422 528 373 512 Q324 497 289 470 Q268 453 252 434 L252 514 L45 514 L45 338 M719 308 L500 308 Q511 280 511 240 L511 0 L720 0 L720 283 Q720 296 719 308 M45 0 L252 0 L252 238 Q252 278 267 308 L45 308",o:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338",p:"M45 -190 L252 -190 L252 64 Q266 50 284 37 Q317 14 365 0 Q413 -14 478 -14 Q520 -14 560 -4 Q600 7 634 28 Q669 49 696 81 Q722 113 737 157 Q752 201 752 256 Q752 284 748 308 L530 308 Q540 284 540 257 Q540 237 534 218 Q529 199 517 183 Q505 167 488 155 Q470 143 446 136 Q423 129 395 129 Q347 129 314 147 Q282 165 266 194 Q249 224 249 257 Q249 278 255 296 Q257 302 259 308 L45 308 M742 338 Q733 378 712 409 Q673 469 611 498 Q549 528 478 528 Q413 528 365 514 Q317 500 284 477 Q266 464 252 450 L252 514 L45 514 L45 338 L279 338 Q289 350 302 359 Q320 371 343 378 Q366 385 395 385 Q442 385 475 367 Q496 355 511 338",q:"M525 -190 L732 -190 L732 308 L517 308 Q527 284 527 257 Q527 237 521 218 Q515 199 504 183 Q492 167 474 155 Q457 143 434 136 Q411 129 382 129 Q335 129 302 147 Q269 165 253 194 Q237 224 237 257 Q237 278 243 296 Q244 302 247 308 L29 308 Q25 284 25 256 Q25 164 64 104 Q104 44 166 15 Q229 -14 299 -14 Q364 -14 412 0 Q460 14 493 37 Q511 50 525 64 M732 338 L732 514 L525 514 L525 450 Q511 464 493 477 Q460 500 412 514 Q364 528 299 528 Q257 528 217 518 Q177 507 142 486 Q108 464 81 432 Q54 399 40 355 Q37 347 35 338 L266 338 Q276 350 289 359 Q307 371 330 378 Q354 385 382 385 Q430 385 462 367 Q484 355 498 338",r:"M409 338 Q415 339 421 339 L495 339 L495 514 L452 514 Q389 514 346 495 Q304 476 278 434 Q264 410 252 376 L252 514 L45 514 L45 338 M45 0 L252 0 L252 159 Q252 213 273 254 Q291 287 320 308 L45 308",s:"M350 -14 Q425 -14 484 -3 Q542 8 583 30 Q624 53 645 86 Q666 118 666 162 Q666 213 640 245 Q615 277 572 294 Q551 303 527 308 L48 308 Q61 274 94 250 Q147 212 261 198 L422 179 Q438 176 446 171 Q454 166 454 154 Q454 142 442 133 Q431 124 408 119 Q384 114 350 114 Q314 114 288 118 Q263 122 250 130 Q237 139 233 151 L26 151 Q30 116 50 86 Q69 56 108 34 Q146 11 206 -2 Q266 -14 350 -14 M309 338 L284 342 Q267 344 258 350 Q248 355 248 366 Q248 376 257 384 Q266 391 285 396 Q304 400 333 400 Q365 400 386 396 Q407 393 418 386 Q429 380 432 369 L637 369 Q631 418 600 454 Q569 489 506 508 Q442 528 337 528 Q264 528 208 516 Q153 503 116 480 Q78 458 59 426 Q40 395 40 356 Q40 347 41 338",t:"M338 338 L338 383 L515 383 L515 514 L338 514 L338 653 L130 653 L130 514 L12 514 L12 383 L130 383 L130 338 M313 0 L515 0 L515 134 L412 134 Q373 134 356 154 Q338 174 338 209 L338 308 L130 308 L130 174 Q130 92 180 46 Q229 0 313 0",u:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338",v:"M279 0 L512 0 L675 308 L477 308 L407 165 L338 308 L117 308 M324 338 L239 514 L8 514 L101 338 M691 338 L784 514 L577 514 L492 338",w:"M205 0 L408 0 L513 308 L360 308 L324 204 L293 308 L90 308 M724 308 L550 308 L656 0 L849 0 L959 308 L791 308 L759 205 M523 338 L531 364 L540 338 L714 338 L653 514 L430 514 L370 338 M284 338 L231 514 L14 514 L79 338 M800 338 L970 338 L1033 514 L853 514",x:"M5 0 L235 0 L367 148 L496 0 L761 0 L505 268 L543 308 L207 308 L252 260 M572 338 L740 514 L510 514 L391 381 L279 514 L13 514 L179 338",y:"M96 -190 L228 -190 Q319 -190 376 -153 Q434 -116 478 -37 L670 308 L471 308 L415 198 L355 308 L129 308 L303 12 L286 -16 Q271 -39 254 -48 Q236 -58 210 -58 L96 -58 M339 338 L243 514 L8 514 L111 338 M687 338 L785 514 L575 514 L486 338",z:"M23 0 L651 0 L651 129 L305 129 L556 308 L252 308 L23 144 M598 338 L642 370 L642 514 L34 514 L34 385 L358 385 L293 338","{":"M525 -169 L525 -11 Q487 -7 459 6 Q431 18 413 38 Q395 58 386 86 Q378 114 378 149 L378 167 Q378 213 363 246 Q348 278 322 297 Q314 303 304 308 L66 308 L66 237 Q125 233 150 205 Q176 177 176 122 L176 67 Q176 9 202 -36 Q227 -82 274 -113 Q321 -144 385 -158 Q449 -173 525 -169 M307 338 Q315 343 322 349 Q348 368 363 400 Q378 433 378 478 L378 497 Q378 532 387 560 Q396 587 414 608 Q432 628 460 640 Q488 653 525 657 L525 816 Q449 820 385 805 Q321 790 274 758 Q227 727 202 682 Q176 636 176 577 L176 523 Q176 469 150 441 Q125 413 66 409 L66 338","|":"M92 -190 L92 816 L283 816 L283 -190","}":"M35 -169 Q112 -173 176 -158 Q240 -144 288 -113 Q335 -82 360 -36 Q385 9 385 67 L385 122 Q385 177 411 205 Q437 233 496 237 L496 308 L258 308 Q248 303 239 297 Q213 278 198 246 Q184 213 184 167 L184 149 Q184 114 175 86 Q166 58 148 38 Q129 18 101 6 Q73 -7 35 -11 M496 338 L496 409 Q437 413 411 441 Q385 469 385 523 L385 577 Q385 636 360 682 Q335 727 288 758 Q240 790 176 805 Q112 820 35 816 L35 657 Q72 653 100 640 Q128 628 146 608 Q165 587 174 560 Q184 532 184 497 L184 478 Q184 433 198 400 Q213 368 239 349 Q246 343 255 338","~":"M504 208 Q469 208 434 216 Q398 225 365 236 Q332 247 304 256 Q277 265 257 265 Q241 265 230 260 Q220 254 214 242 Q207 230 206 214 L56 214 Q56 291 80 334 Q104 378 140 396 Q177 415 216 415 Q250 415 286 406 Q321 397 354 386 Q387 375 415 366 Q443 357 462 357 Q478 357 489 362 Q500 368 506 380 Q511 391 512 407 L665 407 Q665 332 641 288 Q617 245 580 226 Q543 208 504 208","\xA0":"","\xA1":"M65 0 L286 0 L286 212 L267 308 L84 308 L65 212 M70 504 L280 504 L280 714 L70 714 M261 338 L239 447 L111 447 L90 338","\xA2":"M327 -102 L422 -102 L422 -13 Q499 -9 556 11 Q629 36 670 80 Q712 125 720 186 L506 186 Q489 163 458 146 Q442 138 422 134 L422 308 L327 308 L327 136 Q312 140 299 146 Q268 163 252 192 Q237 221 237 257 Q237 279 242 298 Q244 303 246 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q108 55 188 20 Q247 -6 327 -12 M499 338 L718 338 Q706 397 669 438 Q628 482 556 505 Q499 523 422 527 L422 615 L327 615 L327 526 Q290 523 256 515 Q200 502 157 478 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L262 338 Q272 351 287 361 Q304 372 327 378 Q327 378 327 378 L327 338 L422 338 L422 381 Q429 380 436 378 Q461 372 479 359 Q491 350 499 338","\xA3":"M611 338 L611 398 L327 398 Q321 423 317 447 Q312 471 312 489 Q312 510 322 527 Q331 544 349 556 Q367 568 393 574 Q419 580 453 580 Q497 580 527 574 Q557 568 574 556 Q590 543 596 521 L818 521 Q815 569 792 608 Q769 646 725 673 Q681 700 614 714 Q546 729 453 729 Q364 729 296 713 Q228 697 182 668 Q137 638 114 598 Q91 557 91 507 Q91 477 98 452 Q105 428 115 405 Q116 401 118 398 L51 398 L51 338 M71 0 L808 0 L808 163 L284 163 Q309 188 325 221 Q333 240 338 262 L611 262 L611 308 L51 308 L51 262 L136 262 Q135 256 134 251 Q129 227 114 203 Q100 179 71 154","\xA4":"M139 46 L219 127 Q248 114 282 106 Q317 97 358 97 Q397 97 432 106 Q467 114 496 127 L576 46 L659 128 L583 204 Q598 227 605 252 Q612 276 612 303 Q612 306 612 308 L463 308 Q463 305 463 302 Q463 267 433 242 Q403 218 358 218 Q312 218 282 242 Q252 267 252 302 Q252 305 252 308 L103 308 Q103 306 103 303 Q103 276 110 252 Q118 227 133 204 L56 129 M608 338 Q607 346 605 353 Q598 377 583 400 L659 476 L576 558 L496 477 Q467 491 432 498 Q397 506 358 506 Q317 506 283 498 Q249 491 220 477 L139 558 L56 476 L132 400 Q118 377 110 353 Q108 346 107 338 L262 338 Q269 351 282 361 Q312 386 358 386 Q404 386 434 361 Q446 351 453 338","\xA5":"M819 338 L819 371 L651 371 L904 714 L676 714 L475 428 L273 714 L24 714 L278 371 L102 371 L102 338 M102 267 L355 267 L357 264 L357 213 L102 213 L102 109 L357 109 L357 0 L572 0 L572 109 L819 109 L819 213 L572 213 L572 264 L574 267 L819 267 L819 308 L102 308","\xA6":"M87 -190 L278 -190 L278 211 L87 211 M87 415 L278 415 L278 816 L87 816","\xA7":"M779 338 Q779 343 779 347 Q779 380 760 404 Q742 429 704 446 Q667 464 608 475 L318 531 Q292 537 282 546 Q272 555 271 566 Q271 579 282 590 Q294 600 322 606 Q349 612 397 612 Q445 612 476 606 Q508 600 526 589 Q543 578 549 563 L749 563 Q737 610 702 646 Q668 682 598 702 Q529 723 410 723 Q285 723 212 701 Q139 679 108 643 Q77 607 77 563 Q77 527 96 495 Q116 463 164 443 Q130 433 107 416 Q84 398 72 375 Q64 358 61 338 L261 338 Q257 347 257 357 Q257 373 267 384 Q277 395 294 399 Q310 403 329 400 L529 363 Q548 360 559 354 Q570 347 576 338 M442 -51 Q556 -51 627 -30 Q698 -9 732 28 Q765 65 765 110 Q765 135 757 156 Q749 178 730 197 Q710 216 677 231 Q709 239 732 255 Q754 271 766 295 Q770 301 772 308 L581 308 Q580 297 572 288 Q563 277 547 272 Q531 268 511 271 L310 308 Q310 308 310 308 L62 308 Q65 286 78 268 Q96 243 134 225 Q173 207 233 195 L530 138 Q554 134 562 126 Q570 118 570 109 Q570 95 556 84 Q541 73 512 68 Q483 62 441 62 Q389 62 358 70 Q326 79 310 92 Q294 105 289 117 L88 117 Q94 81 115 50 Q136 20 176 -2 Q217 -25 282 -38 Q347 -51 442 -51","\xA8":"M102 571 L102 714 L282 714 L282 571 M349 571 L349 714 L527 714 L527 571","\xA9":"M1044 338 Q1044 340 1044 342 Q1044 419 1012 488 Q979 556 916 610 Q853 663 760 694 Q668 724 547 724 Q426 724 334 694 Q241 663 178 610 Q115 556 83 488 Q51 419 51 342 Q51 340 51 338 L168 338 Q168 341 168 343 Q168 401 192 452 Q217 503 265 542 Q313 580 384 602 Q455 623 547 623 Q641 623 712 602 Q782 580 830 542 Q877 503 901 452 Q925 401 925 343 Q925 341 925 338 M547 -41 Q668 -41 760 -10 Q853 21 916 74 Q979 127 1012 196 Q1037 250 1042 308 L923 308 Q918 269 901 233 Q877 182 830 143 Q782 104 712 82 Q641 60 547 60 Q455 60 384 82 Q313 104 265 143 Q217 182 193 233 Q176 269 170 308 L52 308 Q58 250 83 196 Q115 127 178 74 Q241 21 334 -10 Q426 -41 547 -41 M279 338 L420 338 Q420 342 420 345 Q420 366 426 384 Q432 402 444 416 Q456 429 472 438 Q488 447 508 452 Q527 456 549 456 Q587 456 610 447 Q634 438 646 425 Q658 412 662 400 L808 400 Q803 443 774 480 Q744 516 688 539 Q633 562 548 562 Q497 562 455 551 Q413 540 380 520 Q348 501 325 474 Q302 447 290 414 Q278 382 278 345 Q278 342 279 338 M548 123 Q633 123 690 146 Q747 170 778 208 Q808 245 813 290 L666 290 Q662 277 648 262 Q635 248 611 238 Q587 229 549 229 Q512 229 483 242 Q454 256 437 282 Q429 294 425 308 L282 308 Q288 268 311 233 Q344 183 404 153 Q464 123 548 123",\u00AA:"M225 377 Q286 377 328 396 Q371 416 398 451 L398 387 L551 387 L551 612 Q551 659 528 692 Q505 725 452 742 Q400 758 311 758 Q247 758 200 745 Q152 732 122 706 Q92 680 82 639 L236 639 Q239 651 256 658 Q274 665 312 665 Q348 665 370 657 Q393 649 393 633 L393 632 Q393 621 384 617 Q374 613 362 611 L228 599 Q179 595 140 584 Q102 572 79 550 Q56 527 56 488 Q56 457 73 432 Q90 406 128 392 Q165 377 225 377 M56 278 L551 278 L551 308 L56 308 M268 473 Q245 473 230 481 Q215 489 215 506 Q215 517 222 524 Q230 532 250 534 L337 546 Q349 547 364 549 Q379 551 393 555 L393 551 Q393 536 384 522 Q375 508 358 497 Q342 486 319 480 Q296 473 268 473 M551 338 L551 349 L56 349 L56 338","\xAB":"M232 48 L443 48 L255 263 L295 308 L83 308 L43 263 M553 48 L764 48 L577 263 L616 308 L404 308 L364 263 M322 338 L443 477 L232 477 L109 338 M431 338 L643 338 L764 477 L553 477","\xAC":"M510 54 L665 54 L665 308 L56 308 L56 234 L510 234 M665 338 L665 389 L56 389 L56 338","\xAE":"M480 338 Q534 367 564 412 Q596 461 596 517 Q596 574 564 622 Q532 670 470 700 Q409 729 320 729 Q230 729 168 700 Q107 670 76 622 Q45 574 45 517 Q45 461 76 412 Q105 367 160 338 M320 360 Q251 360 204 382 Q158 403 134 439 Q111 475 111 518 Q111 561 134 596 Q158 631 204 652 Q251 673 320 673 Q389 673 436 652 Q482 631 506 596 Q530 561 530 518 Q530 475 506 439 Q482 403 436 382 Q389 360 320 360 M191 400 L270 400 L270 479 L322 479 Q339 479 348 473 Q356 467 362 452 L377 400 L461 400 L440 463 Q432 485 422 495 Q411 505 394 506 Q420 514 434 532 Q448 549 448 571 Q448 601 424 618 Q401 635 360 635 L191 635 M270 535 L270 579 L340 579 Q349 579 357 574 Q365 570 365 557 Q365 545 357 540 Q349 535 340 535 M320 304 Q353 304 382 308 L258 308 Q287 304 320 304","\xAF":"M101 590 L101 713 L563 713 L563 590","\xB0":"M252 336 Q196 336 150 362 Q103 388 76 432 Q50 476 50 531 Q50 587 76 631 Q103 675 150 701 Q196 727 252 727 Q308 727 354 701 Q399 675 426 631 Q453 587 453 531 Q453 476 426 432 Q399 388 354 362 Q308 336 252 336 M252 461 Q281 461 300 482 Q319 502 319 531 Q319 560 300 581 Q281 602 252 602 Q222 602 203 581 Q184 560 184 531 Q184 502 203 482 Q222 461 252 461","\xB1":"M437 338 L437 346 L665 346 L665 500 L437 500 L437 635 L283 635 L283 500 L56 500 L56 346 L283 346 L283 338 M56 11 L665 11 L665 165 L56 165 M283 211 L437 211 L437 308 L283 308","\xB2":"M36 372 L36 414 Q36 453 52 481 Q68 509 102 532 Q135 554 185 574 Q215 587 248 598 Q280 609 302 622 Q325 636 325 654 Q325 667 308 678 Q291 690 252 690 Q209 690 190 678 Q172 665 169 654 L36 654 Q43 708 95 747 Q147 786 259 786 Q359 786 411 752 Q463 718 463 654 Q463 631 454 612 Q446 594 430 579 Q414 564 390 551 Q366 538 334 526 Q320 520 306 514 Q291 509 276 502 Q260 496 244 488 Q227 481 212 474 L461 474 L461 372","\xB3":"M259 365 Q173 365 124 386 Q75 406 56 437 Q36 468 36 500 L170 500 Q173 490 182 482 Q190 475 208 471 Q227 467 259 467 Q291 467 309 473 Q327 479 334 489 Q341 499 341 509 Q341 521 331 530 Q321 538 298 538 L215 538 L215 622 L294 622 Q308 622 318 626 Q328 629 332 636 Q337 642 337 651 Q337 665 322 678 Q306 691 258 691 Q232 691 214 686 Q197 681 187 674 Q177 667 172 657 L41 657 Q42 683 64 712 Q85 742 132 764 Q180 786 259 786 Q343 786 389 768 Q435 751 454 725 Q472 699 472 672 Q472 641 453 618 Q434 594 388 583 Q440 573 458 548 Q477 523 477 494 Q477 466 464 442 Q451 419 424 402 Q398 384 357 374 Q316 365 259 365","\xB4":"M102 597 L195 734 L388 734 L267 597",\u00B5:"M45 -190 L252 -190 L252 -5 Q265 -8 280 -11 Q294 -14 314 -14 Q377 -14 430 17 Q483 48 512 95 L512 0 L709 0 L709 308 L502 308 L502 272 Q502 232 486 202 Q471 172 441 156 Q411 139 368 139 Q329 139 304 155 Q278 171 265 202 Q252 232 252 274 L252 308 L45 308 M252 338 L252 514 L45 514 L45 338 M709 338 L709 514 L502 514 L502 338","\xB6":"M473 338 L473 714 L299 714 Q246 714 198 694 Q151 673 115 636 Q79 600 58 552 Q38 503 38 447 Q38 391 58 343 Q59 340 60 338 M353 -190 L473 -190 L473 308 L76 308 Q92 281 114 257 Q150 221 198 200 Q246 180 299 180 L353 180 M539 -190 L659 -190 L659 308 L539 308 M539 338 L659 338 L659 714 L539 714","\xB7":"M95 229 L95 440 L306 440 L306 229","\xB8":"M225 -234 Q184 -234 158 -222 Q131 -210 118 -189 Q105 -168 102 -145 L189 -145 Q194 -157 205 -162 Q216 -166 228 -166 Q247 -166 257 -157 Q267 -148 267 -133 Q267 -120 258 -111 Q249 -102 232 -102 Q222 -102 214 -106 Q207 -110 202 -115 L133 -74 L192 10 L277 10 L239 -44 Q259 -43 286 -50 Q312 -58 332 -78 Q353 -98 353 -135 Q353 -184 317 -209 Q281 -234 225 -234","\xB9":"M137 372 L137 594 L20 594 L20 698 L137 698 L137 779 L275 779 L275 372",\u00BA:"M308 376 Q368 376 414 390 Q459 404 491 430 Q523 455 540 490 Q556 525 556 567 Q556 624 527 667 Q498 710 442 734 Q387 758 308 758 Q249 758 203 744 Q157 730 125 704 Q93 679 77 644 Q61 609 61 567 Q61 511 90 468 Q118 425 174 400 Q229 376 308 376 M308 474 Q279 474 256 486 Q234 497 222 518 Q211 539 211 567 Q211 588 218 605 Q224 622 237 635 Q250 648 268 654 Q286 661 308 661 Q338 661 360 649 Q381 637 394 616 Q406 595 406 567 Q406 546 398 529 Q391 512 378 500 Q366 487 348 480 Q330 474 308 474 M61 278 L556 278 L556 308 L61 308 M556 338 L556 349 L61 349 L61 338","\xBB":"M43 48 L254 48 L443 263 L403 308 L191 308 L230 263 M364 48 L576 48 L764 263 L724 308 L512 308 L552 263 M377 338 L254 477 L43 477 L164 338 M486 338 L697 338 L576 477 L364 477","\xBC":"M794 0 L923 0 L923 71 L992 71 L992 171 L923 171 L923 308 L678 308 L530 182 L530 71 L794 71 M137 338 L275 338 L275 714 L137 714 L137 633 L20 633 L20 529 L137 529 M524 338 L778 714 L640 714 L386 338 M157 0 L294 0 L503 308 L365 308 M714 338 L923 338 L923 407 L794 407 M655 171 L794 288 L794 171 M137 307 L275 307 L275 308 L137 308","\xBD":"M584 0 L1009 0 L1009 102 L760 102 Q775 109 792 116 Q808 124 824 130 Q839 136 854 142 Q869 148 882 153 Q914 165 938 178 Q963 191 979 206 Q995 221 1003 240 Q1011 259 1011 282 Q1011 296 1008 308 L853 308 Q855 307 856 306 Q873 295 873 282 Q873 263 850 250 Q828 237 796 226 Q763 214 733 202 Q683 182 650 160 Q616 137 600 108 Q584 80 584 41 M137 338 L275 338 L275 714 L137 714 L137 633 L20 633 L20 529 L137 529 M524 338 L778 714 L640 714 L386 338 M157 0 L294 0 L503 308 L365 308 M606 338 L998 338 Q985 363 959 380 Q907 414 807 414 Q695 414 643 375 Q620 358 606 338 M744 308 L590 308 Q586 295 584 281 L718 281 Q721 293 739 305 Q741 307 744 308 M137 307 L275 307 L275 308 L137 308","\xBE":"M90 338 L427 338 Q452 355 464 378 Q477 401 477 429 Q477 458 458 483 Q440 508 388 518 Q434 529 453 552 Q472 576 472 607 Q472 634 454 660 Q435 686 389 704 Q343 721 259 721 Q180 721 132 699 Q85 677 64 648 Q42 618 41 592 L172 592 Q177 602 187 609 Q197 616 214 621 Q232 626 258 626 Q306 626 322 613 Q337 600 337 586 Q337 577 332 570 Q328 564 318 560 Q308 557 294 557 L215 557 L215 473 L298 473 Q321 473 331 464 Q341 456 341 444 Q341 434 334 424 Q327 414 309 408 Q291 402 259 402 Q227 402 208 406 Q190 410 182 418 Q173 425 170 435 L36 435 Q36 403 56 372 Q68 353 90 338 M935 0 L1064 0 L1064 71 L1133 71 L1133 171 L1064 171 L1064 308 L820 308 L671 182 L671 71 L935 71 M665 338 L920 714 L781 714 L527 338 M298 0 L436 0 L645 308 L506 308 M855 338 L1064 338 L1064 407 L935 407 M796 171 L935 288 L935 171 M259 300 Q311 300 350 308 L166 308 Q205 300 259 300","\xBF":"M386 -15 Q503 -15 582 9 Q662 33 706 81 Q751 129 761 203 L548 203 Q544 181 526 166 Q508 150 476 142 Q444 134 397 134 Q354 134 324 139 Q294 144 279 158 Q264 171 264 191 Q264 207 274 218 Q283 229 300 239 Q317 249 342 260 Q367 270 397 283 Q425 296 446 308 L94 308 Q90 304 85 300 Q63 278 52 250 Q40 221 40 182 Q40 123 78 78 Q115 34 192 10 Q269 -15 386 -15 M319 525 L529 525 L529 714 L319 714 M486 338 Q512 365 520 393 Q528 421 528 447 L528 474 L320 474 L320 464 Q320 442 306 426 Q291 409 266 396 Q242 384 212 372 Q172 356 140 339 Q139 339 138 338",\u00C0:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M401 797 L568 797 L473 934 L282 934",\u00C1:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M393 797 L558 797 L679 934 L487 934",\u00C2:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934",\u00C3:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M252 796 L369 796 Q370 811 380 822 Q390 834 407 834 Q428 834 458 822 Q488 809 522 796 Q555 784 586 784 Q621 784 648 802 Q676 820 693 854 Q710 887 710 934 L593 934 Q593 921 584 910 Q575 898 555 898 Q534 898 504 910 Q475 923 442 935 Q409 947 377 947 Q342 947 314 929 Q285 911 269 878 Q253 844 252 796",\u00C4:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M268 792 L447 792 L447 935 L268 935 M514 792 L693 792 L693 935 L514 935",\u00C5:"M783 338 L594 713 Q602 722 608 733 Q625 762 625 799 Q625 837 606 866 Q587 896 554 912 Q522 929 480 929 Q439 929 406 912 Q373 896 354 866 Q335 837 335 799 Q335 762 352 733 Q358 722 367 713 L178 338 L383 338 L472 529 L561 338 M8 0 L225 0 L291 140 L653 140 L719 0 L954 0 L798 308 L575 308 L581 296 L364 296 L369 308 L163 308 M480 742 Q454 742 436 757 Q418 772 418 799 Q418 824 436 840 Q454 855 480 855 Q506 855 524 840 Q541 824 541 799 Q541 772 524 757 Q506 742 480 742",\u00C6:"M1342 338 L1342 435 L877 435 L877 551 L1381 551 L1381 714 L549 714 L259 338 L499 338 L661 553 L661 338 M-2 0 L243 0 L345 134 L661 134 L661 0 L1382 0 L1381 163 L877 163 L877 280 L1342 280 L1342 308 L661 308 L661 298 L468 298 L476 308 L236 308",\u00C7:"M485 -234 Q541 -234 577 -209 Q613 -184 613 -135 Q613 -98 593 -78 Q573 -58 546 -50 Q519 -43 500 -44 L521 -13 Q634 -10 718 18 Q815 50 872 111 Q928 172 939 259 L709 259 Q698 224 668 200 Q639 175 594 162 Q548 149 488 149 Q413 149 359 174 Q305 200 275 246 Q258 274 251 308 L24 308 Q33 225 78 160 Q135 76 239 31 Q325 -6 436 -12 L393 -74 L462 -115 Q467 -110 474 -106 Q482 -102 492 -102 Q509 -102 518 -111 Q527 -120 527 -133 Q527 -148 517 -157 Q507 -166 488 -166 Q476 -166 465 -162 Q454 -157 449 -145 L362 -145 Q365 -168 378 -189 Q391 -210 418 -222 Q444 -234 485 -234 M246 338 Q246 348 246 357 Q246 390 254 418 Q261 445 276 468 Q290 492 311 510 Q332 527 359 540 Q386 552 418 558 Q451 565 488 565 Q547 565 593 552 Q639 539 668 514 Q698 490 709 455 L939 455 Q928 542 871 602 Q814 663 717 696 Q620 728 488 728 Q416 728 354 716 Q291 705 240 682 Q188 660 147 628 Q106 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338",\u00C8:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M339 797 L506 797 L410 934 L220 934",\u00C9:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M331 797 L496 797 L617 934 L425 934",\u00CA:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934",\u00CB:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M205 792 L384 792 L384 935 L205 935 M452 792 L631 792 L631 935 L452 935",\u00CC:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M87 797 L254 797 L158 934 L-32 934",\u00CD:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M79 797 L244 797 L365 934 L172 934",\u00CE:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M-85 797 L98 797 L166 863 L233 797 L418 797 L267 934 L65 934",\u00CF:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M-47 792 L132 792 L132 935 L-47 935 M200 792 L379 792 L379 935 L200 935",\u00D0:"M1003 338 Q1004 348 1004 357 Q1004 444 974 510 Q943 577 890 622 Q837 668 766 691 Q695 714 614 714 L124 714 L124 411 L11 411 L11 338 L546 338 L546 411 L340 411 L340 551 L585 551 Q619 551 654 540 Q688 530 716 508 Q745 485 763 448 Q781 411 781 357 Q781 347 780 338 M124 0 L614 0 Q679 0 738 15 Q796 30 844 59 Q893 88 929 131 Q965 174 984 231 Q997 267 1001 308 L776 308 Q774 294 769 282 Q758 249 738 226 Q718 204 693 190 Q668 176 640 170 Q612 163 585 163 L340 163 L340 301 L546 301 L546 308 L11 308 L11 301 L124 301",\u00D1:"M253 338 L253 456 L352 338 L616 338 L300 714 L58 714 L58 338 M641 308 L377 308 L637 0 L878 0 L878 308 L684 308 L684 258 M684 338 L878 338 L878 714 L684 714 M58 0 L253 0 L253 308 L58 308 M241 796 L357 796 Q358 811 368 822 Q379 834 395 834 Q416 834 446 822 Q476 809 510 796 Q544 784 575 784 Q610 784 637 802 Q664 820 681 854 Q698 887 698 934 L582 934 Q582 921 572 910 Q563 898 543 898 Q522 898 492 910 Q463 923 430 935 Q397 947 365 947 Q330 947 302 929 Q274 911 258 878 Q242 844 241 796",\u00D2:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M409 797 L576 797 L481 934 L290 934",\u00D3:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M402 797 L567 797 L688 934 L495 934",\u00D4:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934",\u00D5:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M261 796 L377 796 Q378 811 388 822 Q398 834 415 834 Q436 834 466 822 Q496 809 530 796 Q563 784 595 784 Q630 784 657 802 Q684 820 701 854 Q718 887 718 934 L602 934 Q601 921 592 910 Q583 898 563 898 Q542 898 512 910 Q483 923 450 935 Q417 947 385 947 Q350 947 322 929 Q293 911 278 878 Q262 844 261 796",\u00D6:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M276 792 L455 792 L455 935 L276 935 M522 792 L701 792 L701 935 L522 935","\xD7":"M192 -7 L363 165 L534 -7 L645 104 L473 275 L507 308 L219 308 L253 275 L81 104 M537 338 L645 446 L534 557 L363 385 L192 557 L81 446 L189 338",\u00D8:"M955 338 Q955 348 955 357 Q955 471 898 554 Q885 572 871 588 L956 662 L849 779 L737 682 Q736 682 736 683 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q544 565 589 551 L347 338 L588 338 L712 448 Q730 408 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q433 149 388 163 L553 308 L313 308 L264 266 Q255 286 250 308 L24 308 Q34 225 78 160 Q91 142 105 126 L21 52 L128 -65 L239 32 Q240 31 241 31 Q346 -14 488 -14",\u00D9:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M381 797 L548 797 L453 934 L262 934",\u00DA:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M373 797 L538 797 L659 934 L467 934",\u00DB:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M209 797 L393 797 L460 863 L528 797 L712 797 L562 934 L360 934",\u00DC:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M247 792 L427 792 L427 935 L247 935 M494 792 L673 792 L673 935 L494 935",\u00DD:"M613 338 L890 714 L662 714 L461 428 L259 714 L10 714 L289 338 M343 0 L559 0 L559 264 L591 308 L311 308 L343 264 M364 797 L529 797 L650 934 L457 934",\u00DE:"M274 442 L532 442 Q567 442 590 420 Q612 397 612 358 Q612 348 610 338 L835 338 Q836 348 836 358 Q836 416 816 462 Q797 507 760 539 Q724 571 672 588 Q619 604 551 604 L274 604 L274 714 L58 714 L58 338 L274 338 M58 0 L274 0 L274 112 L551 112 Q619 112 672 128 Q724 145 760 177 Q797 209 817 255 Q827 280 832 308 L599 308 Q589 293 573 284 Q555 275 532 275 L274 275 L274 308 L58 308",\u00DF:"M243 338 L243 461 Q243 503 260 530 Q277 557 309 571 Q341 585 385 585 Q441 585 474 563 Q506 541 506 502 Q506 480 496 466 Q486 451 466 444 Q446 437 419 437 L347 437 L347 338 L688 338 Q673 351 654 361 Q626 376 589 383 Q612 391 630 401 Q667 422 685 454 Q703 486 703 531 Q703 566 686 600 Q669 635 632 664 Q595 693 534 710 Q473 728 385 728 Q278 728 200 694 Q121 661 78 601 Q36 541 36 460 L36 338 M716 308 L451 308 Q475 306 492 298 Q513 286 524 266 Q535 246 535 222 Q535 196 524 176 Q512 157 488 146 Q465 134 430 134 L322 134 L322 0 L447 0 Q546 0 612 26 Q679 53 712 100 Q746 146 746 206 Q746 256 724 296 Q720 302 716 308 M36 0 L243 0 L243 308 L36 308",\u00E0:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M294 597 L461 597 L366 734 L175 734 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E1:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M287 597 L452 597 L573 734 L380 734 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E2:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E3:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M146 596 L262 596 Q263 611 274 622 Q284 634 300 634 Q321 634 351 622 Q381 609 415 596 Q449 584 480 584 Q515 584 542 602 Q570 620 586 654 Q603 687 603 734 L487 734 Q487 721 478 710 Q468 698 448 698 Q427 698 398 710 Q368 723 335 735 Q302 747 270 747 Q235 747 207 729 Q179 711 163 678 Q147 644 146 596 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E4:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M160 571 L340 571 L340 714 L160 714 M407 571 L585 571 L585 714 L407 714 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E5:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M374 554 Q415 554 448 570 Q480 587 499 617 Q518 647 518 686 Q518 725 499 754 Q480 783 448 800 Q415 816 374 816 Q332 816 300 800 Q267 783 248 754 Q229 725 229 686 Q229 647 248 617 Q267 587 300 570 Q332 554 374 554 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119 M374 629 Q347 629 330 644 Q312 660 312 686 Q312 711 330 726 Q347 742 374 742 Q400 742 418 726 Q435 711 435 686 Q435 660 418 644 Q400 629 374 629",\u00E6:"M238 -14 Q281 -14 327 -8 Q373 -2 418 14 Q464 31 504 63 Q528 82 549 107 Q569 82 593 60 Q630 26 688 6 Q745 -14 834 -14 Q943 -14 1013 10 Q1083 33 1120 71 Q1156 109 1167 154 L953 154 Q935 136 909 128 Q883 119 835 119 Q803 119 778 126 Q753 134 736 147 Q718 160 706 177 Q695 194 689 215 L1173 215 Q1173 266 1164 308 L292 308 L249 304 Q204 300 164 290 Q123 279 91 260 Q59 242 42 213 Q24 184 24 141 Q24 71 80 28 Q135 -14 238 -14 M1157 338 Q1154 347 1151 355 Q1129 413 1086 452 Q1042 491 978 510 Q915 528 833 528 Q771 528 722 518 Q673 507 636 485 Q614 472 595 455 Q580 471 561 484 Q529 505 482 516 Q435 528 369 528 Q280 528 212 510 Q144 493 102 456 Q59 419 48 361 L253 361 Q260 383 290 392 Q321 401 363 401 Q386 401 406 398 Q425 394 439 389 Q453 384 461 376 Q469 367 469 355 L469 354 Q469 345 464 338 L708 338 Q714 347 722 355 Q739 373 766 384 Q793 395 831 395 Q858 395 880 390 Q901 385 918 375 Q936 365 948 349 Q953 344 956 338 M313 119 Q276 119 256 131 Q236 143 236 164 Q236 181 248 191 Q259 201 286 204 L396 218 Q415 220 434 224 Q453 227 469 233 L469 223 Q469 203 458 184 Q448 166 428 151 Q409 136 380 128 Q350 119 313 119",\u00E7:"M379 -234 Q434 -234 470 -209 Q507 -184 507 -135 Q507 -98 486 -78 Q466 -58 439 -50 Q412 -43 393 -44 L415 -13 Q496 -10 556 11 Q629 36 670 80 Q712 125 720 186 L506 186 Q489 163 458 146 Q426 129 380 129 Q331 129 300 146 Q268 163 252 192 Q237 221 237 257 Q237 279 242 298 Q244 303 246 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q108 55 188 20 Q248 -6 330 -12 L287 -74 L355 -115 Q360 -110 368 -106 Q375 -102 386 -102 Q403 -102 412 -111 Q421 -120 421 -133 Q421 -148 411 -157 Q401 -166 382 -166 Q369 -166 358 -162 Q347 -157 342 -145 L256 -145 Q259 -168 272 -189 Q285 -210 311 -222 Q337 -234 379 -234 M499 338 L718 338 Q706 397 669 438 Q628 482 556 505 Q484 528 381 528 Q312 528 256 515 Q200 502 157 478 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L262 338 Q272 351 287 361 Q304 372 327 378 Q350 385 380 385 Q411 385 436 378 Q461 372 479 359 Q491 350 499 338",\u00E8:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M294 597 L461 597 L366 734 L175 734",\u00E9:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M286 597 L452 597 L572 734 L380 734",\u00EA:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734",\u00EB:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M160 571 L340 571 L340 714 L160 714 M407 571 L585 571 L585 714 L407 714",\u00EC:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M69 597 L236 597 L140 734 L-50 734",\u00ED:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M61 597 L226 597 L347 734 L155 734",\u00EE:"M44 0 L251 0 L251 308 L44 308 M-103 597 L80 597 L148 663 L216 597 L400 597 L249 734 L47 734 M251 338 L251 514 L44 514 L44 338",\u00EF:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M-66 571 L115 571 L115 714 L-66 714 M181 571 L360 571 L360 714 L181 714",\u00F0:"M730 338 Q726 375 717 410 Q702 468 672 521 Q641 574 595 622 L646 636 L624 714 L523 686 Q504 700 484 714 L240 714 Q303 673 352 638 L261 613 L281 535 L430 576 Q440 567 449 558 Q486 523 508 489 Q519 473 527 458 Q512 472 496 482 Q462 504 423 513 Q384 522 342 522 Q284 522 235 510 Q186 497 148 474 Q109 450 82 417 Q54 384 40 343 Q39 341 38 338 L268 338 Q276 347 287 355 Q304 366 327 373 Q350 380 379 380 Q427 380 459 362 Q477 352 489 338 M379 -15 Q448 -15 504 -2 Q560 11 602 36 Q645 62 674 99 Q703 136 718 184 Q732 232 732 290 Q732 299 732 308 L509 308 Q520 283 520 254 Q520 233 515 214 Q510 196 498 180 Q487 164 470 153 Q454 142 431 135 Q408 128 379 128 Q331 128 300 146 Q268 163 252 192 Q237 221 237 254 Q237 275 242 293 Q245 301 248 308 L31 308 Q25 282 25 254 Q25 177 66 116 Q107 55 186 20 Q266 -15 379 -15",\u00F1:"M288 338 Q300 350 315 358 Q346 375 390 375 Q431 375 458 359 Q472 351 482 338 L716 338 Q712 363 704 386 Q689 431 660 463 Q630 495 586 512 Q542 528 483 528 Q422 528 373 512 Q324 497 289 470 Q268 453 252 434 L252 514 L45 514 L45 338 M719 308 L500 308 Q511 280 511 240 L511 0 L720 0 L720 283 Q720 296 719 308 M45 0 L252 0 L252 238 Q252 278 267 308 L45 308 M162 596 L279 596 Q280 611 290 622 Q300 634 316 634 Q337 634 367 622 Q397 609 431 596 Q465 584 496 584 Q531 584 558 602 Q586 620 602 654 Q619 687 619 734 L503 734 Q503 721 494 710 Q485 698 464 698 Q443 698 414 710 Q384 723 351 735 Q318 747 286 747 Q251 747 223 729 Q195 711 179 678 Q163 644 162 596",\u00F2:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M301 597 L468 597 L372 734 L182 734",\u00F3:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M293 597 L458 597 L579 734 L387 734",\u00F4:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734",\u00F5:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M152 596 L269 596 Q270 611 280 622 Q290 634 306 634 Q328 634 358 622 Q387 609 421 596 Q455 584 486 584 Q521 584 548 602 Q576 620 593 654 Q610 687 610 734 L493 734 Q493 721 484 710 Q475 698 455 698 Q433 698 404 710 Q374 723 342 735 Q309 747 276 747 Q242 747 214 729 Q185 711 169 678 Q153 644 152 596",\u00F6:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M167 571 L347 571 L347 714 L167 714 M413 571 L592 571 L592 714 L413 714","\xF7":"M56 233 L665 233 L665 308 L56 308 M665 338 L665 389 L56 389 L56 338 M273 2 L448 2 L448 175 L273 175 M273 447 L448 447 L448 618 L273 618",\u00F8:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L350 308 L243 215 Q237 235 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 67 115 Q79 98 93 83 L21 20 L103 -64 L195 17 Q272 -14 380 -14 M722 338 Q712 370 694 398 Q682 416 667 431 L738 493 L656 578 L565 497 Q488 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q408 385 430 379 L384 338 M380 129 Q352 129 329 135 L517 299 Q523 279 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129",\u00F9:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338 M290 597 L457 597 L362 734 L171 734",\u00FA:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338 M283 597 L448 597 L569 734 L376 734",\u00FB:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M119 597 L302 597 L370 663 L437 597 L621 597 L471 734 L269 734 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338",\u00FC:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338 M156 571 L336 571 L336 714 L156 714 M403 571 L581 571 L581 714 L403 714",\u00FD:"M96 -190 L228 -190 Q319 -190 376 -153 Q434 -116 478 -37 L670 308 L471 308 L415 198 L355 308 L129 308 L303 12 L286 -16 Q271 -39 254 -48 Q236 -58 210 -58 L96 -58 M339 338 L243 514 L8 514 L111 338 M687 338 L785 514 L575 514 L486 338 M315 597 L480 597 L601 734 L409 734",\u00FE:"M44 -190 L251 -190 L251 65 Q265 51 284 37 Q317 14 365 0 Q413 -14 477 -14 Q519 -14 560 -4 Q600 7 635 28 Q670 49 696 81 Q722 113 737 157 Q752 201 752 256 Q752 284 748 308 L530 308 Q540 284 540 257 Q540 237 534 218 Q529 199 517 183 Q505 167 488 155 Q470 143 446 136 Q423 129 395 129 Q347 129 314 147 Q282 165 266 194 Q249 224 249 257 Q249 278 255 296 Q257 302 259 308 L44 308 M742 338 Q733 378 713 409 Q674 469 611 498 Q548 528 477 528 Q413 528 365 514 Q317 500 284 477 Q265 463 251 449 L251 714 L44 714 L44 338 L278 338 Q288 350 301 359 Q319 371 342 378 Q366 385 395 385 Q443 385 475 367 Q496 355 511 338",\u00FF:"M96 -190 L228 -190 Q319 -190 376 -153 Q434 -116 478 -37 L670 308 L471 308 L415 198 L355 308 L129 308 L303 12 L286 -16 Q271 -39 254 -48 Q236 -58 210 -58 L96 -58 M339 338 L243 514 L8 514 L111 338 M687 338 L785 514 L575 514 L486 338 M189 571 L369 571 L369 714 L189 714 M436 571 L614 571 L614 714 L436 714",\u0131:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338",\u0152:"M1413 338 L1413 435 L947 435 L947 551 L1450 551 L1450 714 L731 714 L731 664 Q709 679 685 690 Q644 709 592 718 Q541 728 471 728 Q405 728 346 716 Q286 705 236 683 Q187 661 147 629 Q107 597 79 556 Q51 514 36 464 Q21 415 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 515 700 469 Q731 423 731 358 Q731 348 730 338 M471 -14 Q575 -14 642 8 Q691 23 731 51 L731 0 L1450 0 L1450 163 L947 163 L947 280 L1413 280 L1413 308 L726 308 Q725 302 723 296 Q716 268 700 245 Q685 222 664 204 Q643 187 616 174 Q589 162 557 156 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 237 31 Q338 -14 471 -14",\u0153:"M380 -14 Q472 -14 540 12 Q589 30 624 62 Q663 30 712 11 Q780 -14 872 -14 Q982 -14 1052 10 Q1121 33 1158 72 Q1195 110 1206 155 L991 155 Q974 136 947 128 Q920 119 873 119 Q842 119 818 126 Q793 133 775 146 Q757 158 746 176 Q734 193 728 215 L1211 215 Q1212 266 1203 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q512 199 501 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 300 147 Q268 165 252 194 Q237 224 237 257 Q237 278 242 296 Q244 302 247 308 L30 308 Q25 284 25 257 Q25 176 66 115 Q108 54 188 20 Q267 -14 380 -14 M1196 338 Q1193 347 1190 355 Q1168 413 1125 452 Q1082 491 1018 510 Q954 528 872 528 Q782 528 716 503 Q667 485 630 451 Q610 471 585 484 Q545 507 493 518 Q441 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L265 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q429 385 461 367 Q482 355 496 338 L746 338 Q752 347 759 355 Q776 373 802 384 Q829 395 870 395 Q896 395 918 390 Q939 386 956 376 Q974 365 986 349 Q990 344 994 338",\u02BC:"M91 418 L161 745 L353 745 L228 418","\u02C6":"M103 597 L253 734 L455 734 L605 597 L421 597 L354 663 L286 597","\u02DA":"M248 554 Q207 554 174 570 Q141 587 122 617 Q103 647 103 686 Q103 725 122 754 Q141 783 174 800 Q207 816 248 816 Q290 816 322 800 Q354 783 373 754 Q392 725 392 686 Q392 647 373 617 Q354 587 322 570 Q289 554 248 554 M248 629 Q274 629 292 644 Q309 660 309 686 Q309 711 292 726 Q274 742 248 742 Q222 742 204 726 Q186 711 186 686 Q186 660 204 644 Q222 629 248 629","\u02DC":"M101 596 Q102 644 118 678 Q134 711 162 729 Q190 747 225 747 Q257 747 290 735 Q323 723 352 710 Q382 698 403 698 Q424 698 433 710 Q442 721 442 734 L558 734 Q558 687 542 654 Q525 620 498 602 Q470 584 435 584 Q404 584 370 596 Q336 609 306 622 Q276 634 255 634 Q239 634 229 622 Q219 611 217 596","\u0300":"M220 597 L101 734 L292 734 L387 597","\u0301":"M101 597 L194 734 L387 734 L266 597","\u0302":"M102 597 L252 734 L454 734 L604 597 L420 597 L353 663 L285 597","\u0303":"M100 596 Q101 644 117 678 Q133 711 161 729 Q189 747 224 747 Q256 747 289 735 Q322 723 352 710 Q381 698 402 698 Q423 698 432 710 Q441 721 441 734 L557 734 Q557 687 540 654 Q524 620 496 602 Q469 584 434 584 Q403 584 369 596 Q335 609 305 622 Q275 634 254 634 Q238 634 228 622 Q218 611 216 596","\u0304":"M100 590 L100 713 L562 713 L562 590","\u0308":"M100 571 L100 714 L280 714 L280 571 M347 571 L347 714 L525 714 L525 571","\u0309":"M135 597 L135 673 L217 673 Q228 673 234 678 Q241 682 241 690 Q241 709 217 709 L100 709 L100 799 L229 799 Q288 799 321 773 Q354 747 354 700 Q354 652 321 624 Q288 597 229 597","\u0323":"M102 -204 L102 -57 L309 -57 L309 -204",\u1EA0:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M381 -204 L587 -204 L587 -57 L381 -57",\u1EA1:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M265 -204 L472 -204 L472 -57 L265 -57 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EA4:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M670 914 L835 914 L956 1051 L763 1051",\u1EA5:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M563 714 L729 714 L849 851 L657 851 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EA6:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M710 914 L877 914 L782 1051 L591 1051",\u1EA7:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M604 714 L771 714 L675 851 L485 851 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EA8:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M701 894 L795 894 Q854 894 888 922 Q921 949 921 998 Q921 1044 888 1070 Q854 1097 795 1097 L666 1097 L666 1006 L783 1006 Q807 1006 807 988 Q807 980 800 975 Q794 970 783 970 L701 970",\u1EA9:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M594 694 L688 694 Q748 694 781 722 Q814 749 814 798 Q814 844 781 870 Q748 897 688 897 L560 897 L560 806 L676 806 Q700 806 700 788 Q700 780 694 775 Q688 770 676 770 L594 770 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EAA:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M570 974 Q628 974 660 1012 Q693 1051 695 1120 L584 1120 Q583 1102 574 1092 Q565 1083 549 1083 Q528 1083 503 1095 Q478 1107 450 1118 Q421 1130 386 1130 Q329 1130 296 1090 Q264 1049 262 982 L372 982 Q374 999 385 1008 Q396 1016 412 1016 Q434 1016 457 1006 Q480 995 508 984 Q536 974 570 974 M229 797 L413 797 L480 859 L548 797 L732 797 L585 927 L377 927",\u1EAB:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M463 774 Q522 774 554 812 Q586 851 588 920 L478 920 Q477 902 468 892 Q458 883 443 883 Q422 883 397 895 Q372 907 343 918 Q314 930 279 930 Q223 930 190 890 Q157 849 155 782 L266 782 Q268 799 279 808 Q290 816 306 816 Q328 816 351 806 Q374 795 402 784 Q429 774 463 774 M123 597 L306 597 L374 659 L441 597 L625 597 L478 727 L270 727 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EAC:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M381 -204 L587 -204 L587 -57 L381 -57",\u1EAD:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M265 -204 L472 -204 L472 -57 L265 -57 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EB8:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M314 -204 L521 -204 L521 -57 L314 -57",\u1EB9:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M264 -204 L471 -204 L471 -57 L264 -57",\u1EBE:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M608 914 L773 914 L894 1051 L701 1051",\u1EBF:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M563 714 L728 714 L849 851 L656 851",\u1EC0:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M648 914 L815 914 L720 1051 L529 1051",\u1EC1:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M603 714 L770 714 L675 851 L484 851",\u1EC2:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M639 894 L733 894 Q792 894 825 922 Q858 949 858 998 Q858 1044 825 1070 Q792 1097 733 1097 L604 1097 L604 1006 L721 1006 Q744 1006 744 988 Q744 980 738 975 Q732 970 721 970 L639 970",\u1EC3:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M594 694 L688 694 Q747 694 780 722 Q814 749 814 798 Q814 844 780 870 Q747 897 688 897 L559 897 L559 806 L676 806 Q700 806 700 788 Q700 780 694 775 Q687 770 676 770 L594 770",\u1EC4:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M507 974 Q566 974 598 1012 Q631 1051 633 1120 L522 1120 Q521 1102 512 1092 Q502 1083 487 1083 Q466 1083 441 1095 Q416 1107 387 1118 Q358 1130 323 1130 Q267 1130 234 1090 Q201 1049 199 982 L310 982 Q312 999 323 1008 Q334 1016 350 1016 Q372 1016 395 1006 Q418 995 446 984 Q473 974 507 974 M167 797 L350 797 L418 859 L485 797 L670 797 L522 927 L315 927",\u1EC5:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M463 774 Q521 774 554 812 Q586 851 588 920 L477 920 Q476 902 467 892 Q458 883 442 883 Q421 883 396 895 Q371 907 342 918 Q314 930 279 930 Q222 930 190 890 Q157 849 155 782 L265 782 Q267 799 278 808 Q289 816 305 816 Q327 816 350 806 Q373 795 401 784 Q429 774 463 774 M122 597 L306 597 L373 659 L441 597 L625 597 L478 727 L270 727",\u1EC6:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M314 -204 L521 -204 L521 -57 L314 -57",\u1EC7:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M264 -204 L471 -204 L471 -57 L264 -57",\u1ECC:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M385 -204 L592 -204 L592 -57 L385 -57",\u1ECD:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M277 -204 L483 -204 L483 -57 L277 -57",\u1ED0:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M678 914 L843 914 L964 1051 L772 1051",\u1ED1:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M570 714 L735 714 L856 851 L663 851",\u1ED2:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M719 914 L886 914 L790 1051 L600 1051",\u1ED3:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M610 714 L777 714 L682 851 L491 851",\u1ED4:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M709 894 L803 894 Q862 894 896 922 Q929 949 929 998 Q929 1044 896 1070 Q862 1097 803 1097 L674 1097 L674 1006 L791 1006 Q815 1006 815 988 Q815 980 809 975 Q803 970 791 970 L709 970",\u1ED5:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M601 694 L695 694 Q754 694 787 722 Q820 749 820 798 Q820 844 787 870 Q754 897 695 897 L566 897 L566 806 L683 806 Q707 806 707 788 Q707 780 700 775 Q694 770 683 770 L601 770",\u1ED6:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M578 974 Q636 974 668 1012 Q701 1051 703 1120 L592 1120 Q591 1102 582 1092 Q573 1083 558 1083 Q537 1083 512 1095 Q487 1107 458 1118 Q429 1130 394 1130 Q337 1130 304 1090 Q272 1049 270 982 L380 982 Q383 999 394 1008 Q405 1016 421 1016 Q443 1016 466 1006 Q489 995 516 984 Q544 974 578 974 M238 797 L421 797 L488 859 L556 797 L740 797 L593 927 L385 927",\u1ED7:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M469 774 Q528 774 560 812 Q593 851 595 920 L484 920 Q483 902 474 892 Q464 883 449 883 Q428 883 403 895 Q378 907 349 918 Q320 930 285 930 Q229 930 196 890 Q163 849 161 782 L272 782 Q274 799 285 808 Q296 816 312 816 Q334 816 357 806 Q380 795 408 784 Q435 774 469 774 M129 597 L312 597 L380 659 L448 597 L632 597 L484 727 L277 727",\u1ED8:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M385 -204 L592 -204 L592 -57 L385 -57",\u1ED9:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M277 -204 L483 -204 L483 -57 L277 -57","\u2002":"","\u2009":"","\u200B":"","\u2013":"M71 231 L71 389 L737 389 L737 231","\u2014":"M71 231 L71 389 L1069 389 L1069 231","\u2018":"M59 418 L186 745 L322 745 L252 418","\u2019":"M59 418 L129 745 L321 745 L196 418","\u201A":"M59 -137 L129 189 L320 189 L195 -137","\u201C":"M59 418 L186 745 L322 745 L252 418 M339 418 L465 745 L601 745 L531 418","\u201D":"M59 418 L129 745 L321 745 L196 418 M338 418 L408 745 L601 745 L474 418","\u201E":"M336 -137 L407 189 L598 189 L472 -137 M59 -137 L129 189 L320 189 L195 -137","\u2022":"M399 338 Q398 379 378 413 Q358 447 324 468 Q289 488 248 488 Q207 488 172 468 Q137 447 116 413 Q96 379 96 338 M248 185 Q289 185 324 206 Q358 226 378 261 Q391 283 396 308 L98 308 Q103 283 116 261 Q137 226 172 206 Q207 185 248 185","\u2026":"M345 0 L345 210 L555 210 L555 0 M635 0 L635 210 L846 210 L846 0 M55 0 L55 210 L265 210 L265 0","\u2032":"M58 408 L129 714 L303 714 L184 408","\u2033":"M58 408 L129 714 L303 714 L184 408 M312 408 L383 714 L557 714 L437 408","\u2039":"M232 48 L443 48 L255 263 L295 308 L83 308 L43 263 M322 338 L443 477 L232 477 L109 338","\u203A":"M43 48 L254 48 L443 263 L403 308 L191 308 L230 263 M377 338 L254 477 L43 477 L164 338","\u2044":"M153 338 L407 714 L269 714 L15 338 M-214 0 L-77 0 L132 308 L-6 308","\u20AC":"M351 338 Q351 348 351 357 Q351 369 352 381 L682 381 L682 490 L396 490 Q405 500 416 510 Q437 528 464 540 Q491 553 524 559 Q556 565 592 565 Q655 565 700 552 Q746 539 774 517 Q803 495 814 466 L1044 466 Q1036 527 1002 575 Q968 623 910 658 Q852 692 772 710 Q692 728 592 728 Q521 728 458 716 Q395 705 344 682 Q292 660 252 628 Q212 596 184 554 Q163 524 150 490 L36 490 L36 381 L128 381 Q127 369 127 357 Q127 348 127 338 M592 -14 Q726 -14 823 17 Q920 48 976 106 Q1033 165 1044 248 L814 248 Q803 219 775 197 Q747 175 701 162 Q655 149 592 149 Q519 149 465 174 Q424 193 396 224 L682 224 L682 308 L36 308 L36 224 L150 224 Q163 190 183 160 Q240 76 344 31 Q449 -14 592 -14","\u2122":"M564 338 L686 338 L686 563 L780 338 L894 338 L986 553 L986 338 L1116 338 L1116 714 L949 714 L842 452 L740 714 L564 714 M344 338 L344 602 L519 602 L519 714 L31 714 L31 602 L205 602 L205 338 M205 308 L344 308 L344 308 L205 308 M1116 308 L986 308 L986 308 L1116 308 M564 308 L686 308 L686 308 L564 308 M881 308 L793 308 L793 308 L881 308","\u2191":"M514 338 L514 387 L563 338 L772 338 L787 353 L419 721 L51 353 L66 338 L275 338 L323 387 L323 338 M323 0 L514 0 L514 308 L323 308 M245 308 L95 308 L169 233 M742 308 L593 308 L669 233","\u2193":"M419 -7 L734 308 L103 308 M514 338 L514 714 L323 714 L323 338 M764 338 L787 361 L669 481 L525 338 M311 338 L169 481 L51 361 L73 338","\u2212":"M56 233 L665 233 L665 308 L56 308 M665 338 L665 389 L56 389 L56 338"};var Ce=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ln=(i,t,e)=>i+(t-i)*e,nn=(i,t,e)=>{let n=Ce((e-i)/(t-i));return n*n*(3-2*n)},vc=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Tu=i=>{let t=new he(i);return new U(t.r,t.g,t.b)},xr=14.2,Ss=7.3,fn=6.1,G1=(xr*xr+Ss*Ss)/(2*Ss),V1=(i,t=xr,e=Ss)=>{let n=(t*t+e*e)/(2*e);return Math.abs(i)>=t?0:Math.sqrt(n*n-i*i)-(n-e)},vr=`float h1( vec2 p ){ p = fract( p * vec2( .1031, .1030 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 ); }
float vn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3. - 2. * f ); return mix( mix( h1( i ), h1( i + vec2( 1., 0. ) ), f.x ), mix( h1( i + vec2( 0., 1. ) ), h1( i + 1. ), f.x ), f.y ); }`,Do="vec3 tone( vec3 c ){ c = max( c, 0. ); c = c / ( 1. + c * .34 ) * 1.18; float l = dot( c, vec3( .25, .6, .15 ) ); c = max( mix( vec3( l ), c, 1.10 ), 0. ); return pow( min( c, 1. ), vec3( 1. / 2.2 ) ); }",H1=`attribute vec3 aC; attribute vec3 aM; uniform float uMir; varying vec3 vN, vW, vC, vM, vL;
#ifdef SEATS
attribute vec4 aAt;
#endif
void main(){ vec3 p = position, n = normal; vL = position;
#ifdef SEATS
  float c = cos( aAt.w ), s = sin( aAt.w ); p.xz = vec2( c * p.x + s * p.z, -s * p.x + c * p.z ); n.xz = vec2( c * n.x + s * n.z, -s * n.x + c * n.z ); p += aAt.xyz;
#endif
  vec4 w = modelMatrix * vec4( p, 1. ); n = normalize( mat3( modelMatrix ) * n ); if ( uMir > .5 ){ w.y = -w.y; n.y = -n.y; } vN = n; vW = w.xyz; vC = aC; vM = aM; gl_Position = projectionMatrix * viewMatrix * w; }`,W1=`uniform vec3 uKey, uKeyB, uRed, uSeat, uAmb; uniform float uMir, uScan, uLit, uHouse, uT, uName; uniform vec4 uScr; varying vec3 vN, vW, vC, vM, vL; ${vr} ${Do}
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
  col = tone( col ); col += ( h1( gl_FragCoord.xy + fract( uT ) * 91. ) - .5 ) * .016; float al = 1.; if ( uMir > .5 ) al = .85 * exp( -P.y * .16 ); gl_FragColor = vec4( col, al ); }`.replace("uSeatOn( )","uSeatK").replace("uniform vec3 uKey","uniform float uSeatK, uLx; uniform vec3 uKey"),Ie=(i,t,e=.2,n=0)=>{i=i.index?i.toNonIndexed():i;let s=i.attributes.position.count,r=Tu(t),a=new Float32Array(s*3),o=new Float32Array(s*3);for(let l=0;l<s;l++)a.set([r.x,r.y,r.z],l*3),o.set([e,0,n],l*3);i.setAttribute("aC",new Ye(a,3)),i.setAttribute("aM",new Ye(o,3));for(let l of Object.keys(i.attributes))["position","normal","aC","aM"].includes(l)||i.deleteAttribute(l);return i},jn=(i,t,e,n,s=2)=>new Io(i,t,e,s,n),X1=i=>{let t=new ms,e=i.split(" "),n=0;for(;n<e.length;){let s=e[n][0],r=[+e[n].slice(1)];for(n++;n<e.length&&!/[MLQC]/.test(e[n][0]);)r.push(+e[n++]);s==="M"?t.moveTo(...r):s==="L"?t.lineTo(...r):s==="Q"?t.quadraticCurveTo(...r):t.bezierCurveTo(...r)}return t.toShapes(!1)},q1=i=>{let e=document.createElement("canvas"),n=e.getContext("2d",{willReadFrequently:!0}),s="800 220px Zal, system-ui, sans-serif";n.font=s;let r=Math.ceil(n.measureText(i).width)+40,a=Math.ceil(220*1.8);e.width=r,e.height=a,n.font=s,n.fillStyle="#fff",n.textBaseline="alphabetic",n.fillText(i,20,220*1.25);let o=n.getImageData(0,0,r,a).data,l=3,c=Math.floor(r/l),h=Math.floor(a/l),f=(E,v)=>E<0||v<0||E>=c||v>=h?0:o[(v*l*r+E*l)*4+3]/255,u=new Map,p=E=>`${E[0].toFixed(3)},${E[1].toFixed(3)}`,g=(E,v,Q,w)=>{let _=(.5-Q)/(w-Q||1e-6);return[E[0]+(v[0]-E[0])*_,E[1]+(v[1]-E[1])*_]};for(let E=-1;E<h;E++)for(let v=-1;v<c;v++){let Q=[[v,E],[v+1,E],[v+1,E+1],[v,E+1]],w=Q.map(L=>f(...L)),_=w.reduce((L,N,z)=>L|(N>.5?1<<z:0),0);if(!_||_===15)continue;let S=L=>g(Q[L],Q[(L+1)%4],w[L],w[(L+1)%4]),P={1:[[3,0]],2:[[0,1]],3:[[3,1]],4:[[1,2]],5:[[3,0],[1,2]],6:[[0,2]],7:[[3,2]],8:[[2,3]],9:[[2,0]],10:[[0,1],[2,3]],11:[[2,1]],12:[[1,3]],13:[[1,0]],14:[[0,3]]}[_];for(let[L,N]of P){let z=S(L),I=S(N);u.set(p(z),I)}}let M=new ms,m=1e3/220*l,d=220*1.25/l;for(;u.size;){let[E]=u.keys(),v=E,Q=[];for(;u.has(v);){let w=u.get(v);u.delete(v),Q.push(w),v=p(w)}Q.length<8||(Q=Q.filter((w,_)=>_%2===0),Q.forEach((w,_)=>{let S=(w[0]-20/l)*m,P=(d-w[1])*m;_?M.lineTo(S,P):M.moveTo(S,P)}),M.currentPath.closePath?.())}let b=[];try{b=M.toShapes(!0),b.length||(b=M.toShapes(!1))}catch{}return{shapes:b,w:(r-40)*1e3/220}},Po=i=>[...i].every(t=>t===" "||xc[t]),Y1=(i,t)=>{let e=i.split(" "),n=[i],s=0,r=o=>Math.max(...o.map(l=>[...l].length+.5)),a=(o,l)=>{if(o===e.length){if(l.length>t)return;let c=Math.min(1/r(l),.34/l.length);c>s+1e-6&&(s=c,n=l);return}a(o+1,l.length?[...l.slice(0,-1),`${l[l.length-1]} ${e[o]}`]:[e[o]]),l.length&&a(o+1,[...l,e[o]])};return e.length<9&&a(0,[]),n};function Z1(i,t,e,n=t>9?2:3){let s=document.createElement("canvas").getContext("2d");s.font="800 200px Saija, Zal, sans-serif";let r=d=>s.measureText(d).width*5,a=Y1(i,n),o=a.map(d=>{if(!Po(d)){let v=q1(d);return{parts:[{sh:v.shapes,x:0}],w:v.w}}let b=[],E=0;return[...d].forEach((v,Q,w)=>{E=r(w.slice(0,Q+1).join(""))-r(v)-Q*26,v!==" "&&b.push({sh:X1(xc[v]),x:E})}),{parts:b,w:r(d)-([...d].length-1)*26}}),l=d=>/[gjpqy,;ĝşçÇŞ]/.test(d)||!Po(d)?.2:0,c=.98,h=Math.max(...o.map(d=>d.w)),f=(a.length-1)*c*1e3+730+l(a[a.length-1])*1e3,u=Math.min(t/h,e/f),p=[],g=Math.min(1.35,300*u),M=[];if(o.forEach((d,b)=>{M.push([d.w*u,((a.length-1-b)*c*1e3+l(a[a.length-1])*1e3+323)*u]);let E=(a.length-1-b)*c*1e3+l(a[a.length-1])*1e3;d.parts.forEach(v=>{if(!v.sh.length)return;let Q=new fs(v.sh,{depth:g/u,bevelEnabled:!0,bevelThickness:10,bevelSize:7,bevelOffset:-5,bevelSegments:2,curveSegments:7});Q.translate(v.x-d.w/2,E,0),p.push(Q.index?Q.toNonIndexed():Q)})}),!p.length)return null;let m=Ie(Jn(p.map(d=>{for(let b of Object.keys(d.attributes))b!=="position"&&b!=="normal"&&d.deleteAttribute(b);return d})),"#FFF1E0",.5,1);return m.scale(u,u,u),m.translate(0,0,-g/2),Po(a[a.length-1])||(m.computeBoundingBox(),m.translate(0,-m.boundingBox.min.y,0),m.boundingBox=null),{g:m,w:h*u,h:f*u,base:l(a[a.length-1])*1e3*u,dep:g,cuts:M,s:u,plain:Po(i)}}var $1=`uniform float uOpen, uT, uUp, uGust; varying vec3 vW, vN; varying vec2 vP; varying float vF;
const float A = ${xr.toFixed(2)}, B = ${Ss.toFixed(2)}, R = ${G1.toFixed(4)};
float lid( float x ){ return sqrt( max( R * R - x * x, 0. ) ) - ( R - B ); }
vec3 cloth( vec2 q ){ float x = q.x, t = q.y, top = max( lid( x ), 0. ) + 1.2, o = uOpen, slit = max( lid( x * 1.01 ) , 0. ) * ( .98 * o ) + .015, y = mix( top, slit, t );
  float sq = 1. - ( top - slit ) / top; // how gathered it is
  float w1 = x * 3.3 + sin( x * .9 ) * 1.2 + sin( x * .37 + 2. ) * 1.7 + t * .3, c1 = cos( w1 ), f = ( 1. - 2. * pow( abs( sin( w1 * .5 ) ), .92 ) ) * .52 + sin( x * 7.9 + 1.7 + sin( x * 1.9 ) * 1.1 ) * .10 + sin( x * .8 + .6 ) * .22 + c1 * .05;
  float sway = sin( uT * .55 + x * .35 + t * 1.8 ) * .10 * ( .25 + t ) + uGust * sin( uT * 5. + x * .8 + t * 3. ) * .22 * t;
  float swag = sin( ( t * 5.5 + .12 * cos( x * 1.45 ) * 5. ) * 6.2832 / 1.0 * .5 ) * .5 * sq * ( .3 + .7 * t );
  float z = f * ( .46 + sq * .30 ) + sway + swag * .9 + .25 * sq * t; y += swag * .12 * sq + sway * .2; return vec3( x, uUp * y, z ); }
void main(){ vec2 q = position.xy, e = vec2( .018, 0. ); vec3 p = cloth( q ), px = cloth( q + e.xy ) - p, py = cloth( q + e.yx * .5 ) - p; vec3 n = normalize( cross( px, py ) ); if ( n.z < 0. ) n = -n; vN = n; vP = q; vF = p.z; p.y += ${fn.toFixed(2)}; vec4 w = modelMatrix * vec4( p, 1. ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,K1=`uniform sampler2D uText; uniform vec4 uBox; uniform float uOpen, uTxt, uT, uFront, uGlow; uniform vec3 uRed, uKey; varying vec3 vW, vN; varying vec2 vP; varying float vF; ${vr} ${Do}
void main(){ vec3 N = normalize( vN ), V = normalize( cameraPosition - vW ); if ( dot( N, V ) < 0. ) N = -N; float nv = clamp( dot( N, V ), 0., 1. ); vec3 base = vec3( .200, .004, .016 );
  vec3 L1 = normalize( vec3( -.30, .34, .86 ) ), L2 = normalize( vec3( .62, -.10, .74 ) ); float sheen = pow( 1. - nv, 2.2 ); float sp = 1. - smoothstep( .35, 1.25, length( ( vW.xy - vec2( 0., ${fn.toFixed(2)} ) ) / vec2( uBox.z * .78, uBox.w * 1.55 ) ) );
  float ao = pow( smoothstep( -.42, .42, vF ), 1.25 ) * .90 + .10; vec3 col = base * ( .10 + ( 1.45 * max( dot( N, L1 ), 0. ) + .28 * max( dot( N, L2 ), 0. ) ) * ( .10 + 1.05 * sp ) * uFront ) * ao;
  col += vec3( .46, .022, .05 ) * sheen * ( .04 + .55 * sp ) * uFront * ( .3 + .7 * ao );
  // light from the title lamp, thrown onto the folds
  vec2 q = ( vW.xy - uBox.xy ) / uBox.zw * .5 + .5; q.x += vF * .004; if ( q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1. ){ float t = texture2D( uText, q ).r; col += t * uTxt * vec3( 1.95, 1.66, 1.38 ) * ( .42 + .90 * max( dot( N, L1 ), 0. ) ) * ( .62 + .38 * ao ); }
  // the red light behind the slit
  float d = 1. - vP.y; col += uRed * ( exp( -d * 34. ) * 2.2 + exp( -d * 8. ) * .26 ) * uGlow * ( .35 + .65 * ao ); col += uKey * exp( -d * 16. ) * .10 * uOpen;
  col *= .94 + .10 * vn( vW.xy * 60. ); col = tone( col ); col += ( h1( gl_FragCoord.xy + fract( uT ) * 71. ) - .5 ) * .018; gl_FragColor = vec4( col, 1. ); }`,J1=`uniform sampler2D uA, uB; uniform vec4 uFa, uFb; uniform sampler2D uIris; uniform float uMix, uOn, uT, uRedK, uDim, uMir, uEye, uPup, uAsp, uBlink; uniform vec2 uLook; uniform vec3 uRed; varying vec2 vU; varying vec3 vW; ${vr} ${Do}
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
  c = tone( c * 1.22 ); gl_FragColor = vec4( c, uMir > .5 ? .42 * exp( vW.y * .16 ) : 1. ); }`,No=class{constructor(t,{calm:e=!1,touch:n=!1}={}){this.cv=t,this.calm=e,this.touch=n;let s=this.r=new Ao({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1});s.outputColorSpace=Ri,s.toneMapping=Qn,s.setClearColor(327681,1),this.q=1,this.slow=0,this.scene=new zs,this.cam=new an(40,1,.1,120),this.pos=new U,this.at=new U;let r=a=>({value:a});this.U={uT:r(0),uKey:r(new U),uKeyB:r(new U),uRed:r(Tu("#FF2413")),uSeat:r(new U(0,0,25)),uSeatK:r(0),uLx:r(0),uAmb:r(new U(.05,.018,.024)),uScan:r(-40),uLit:r(1),uName:r(1),uHouse:r(0),uScr:r(new _e(6,fn,7,-6))},this.S={uA:r(null),uB:r(null),uFa:r(new _e(0,0,1,1)),uFb:r(new _e(0,0,1,1)),uMix:r(0),uOn:r(0),uRedK:r(0),uDim:r(1),uIris:r(new Ve),uEye:r(1),uPup:r(.13),uAsp:r(1.74),uBlink:r(0),uLook:r(new vt),uRed:this.U.uRed,uT:this.U.uT},this.K={uOpen:r(0),uT:this.U.uT,uGust:r(0),uText:r(null),uBox:r(new _e(0,fn,6,2.2)),uTxt:r(0),uFront:r(0),uGlow:r(0),uRed:this.U.uRed,uKey:this.U.uKey},this.world=new Dn,this.stage=new Dn,this.scene.add(this.world,this.stage),this.mats=[],this.build()}mat(t=0,e=!1){return new He({vertexShader:H1,fragmentShader:W1,uniforms:{...this.U,uMir:{value:t}},transparent:!!t,side:t?tn:Yn,defines:e?{SEATS:1}:{}})}build(){let t=(v,Q,w,_)=>{let S=new Pi,P=new oi,L=40,N=xr*Q,z=Ss*Q,I=N+w*2.1,G=z+w,V=(O,J,H,j)=>{let ut=ln(-J,J,O);return[ut,j*V1(ut,J,H)]};for(let O=0;O<=L;O++){let J=V(O/L,I,G,1);O?S.lineTo(...J):S.moveTo(...J)}for(let O=L;O>=0;O--)S.lineTo(...V(O/L,I,G,-1));for(let O=0;O<=L;O++){let J=V(O/L,N,z,1);O?P.lineTo(...J):P.moveTo(...J)}for(let O=L;O>=0;O--)P.lineTo(...V(O/L,N,z,-1));S.holes.push(P);let X=new fs(S,{depth:_,bevelEnabled:!1});return X.translate(0,fn,v),X},e=[],n=[];for(let v=0;v<13;v++){let Q=4.4+v*2.9,w=1+v*.07;e.push(Ie(t(Q,w,1.3,1.5),v%2?"#4A0A17":"#5E0D1D",.38)),n.push(Ie(t(Q+1.5,w*1.003,.075,.05),"#FF4326",0,2))}for(let v=0;v<3;v++){let Q=-5.2+v*2.6;e.push(Ie(t(Q,1.03+v*.02,2.2,.5),"#3A0811",.4)),n.push(Ie(t(Q+.5,1.032+v*.02,.06,.04),"#FF4326",0,2))}let s=t(-6,2.05,8,54);e.push(Ie(s,"#2A060E",.1)),this.solid=Jn(e),this.lamp=Jn(n),this.world.add(new ye(this.solid,this.mat()));let r=new ye(this.lamp,this.mat());this.world.add(r);let a=Jn([Ie(jn(44,1.2,.3,.08).translate(0,-.62,7.9),"#3A0812",.5),Ie(new hn(44,.07,.07).translate(0,-.06,8.06),"#FF3218",0,2)]);this.world.add(new ye(a,this.mat()));let o=new ye(new Tn(44,15).rotateX(-Math.PI/2).translate(0,0,.55),new He({transparent:!0,uniforms:this.U,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4( position, 1. ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uKey, uKeyB, uRed; uniform float uT, uName, uLit, uScan; varying vec3 vW; ${vr} ${Do} void main(){ vec3 V = normalize( cameraPosition - vW ); float fr = pow( 1. - max( V.y, 0. ), 3. ); vec3 c = vec3( .035, .003, .007 ) + ( uKey + uKeyB ) * .05 * exp( -abs( vW.z + 5. ) * .22 ) + uRed * .05 * uName * exp( -abs( vW.z - 1.2 ) * .6 ); c = tone( c ) + ( h1( gl_FragCoord.xy ) - .5 ) * .014; gl_FragColor = vec4( c, mix( .80, .30, fr ) ); }`}));o.renderOrder=-2,this.scene.add(o);let l=[],c=[];this.rows=6,this.rowZ=v=>12.4+v*1.95,this.rowY=v=>-1.2+v*.34;for(let v=-1;v<this.rows+12;v++){let Q=this.rowZ(v),w=this.rowY(Math.max(0,v));l.push(Ie(new hn(60,3,1.95).translate(0,w-1.5,Q),"#22040B",.06)),v>0&&[-2.15,2.15].forEach(_=>c.push(Ie(new hn(.9,.03,.035).translate(_*0+(_<0?-7.6:7.6),w+.005,Q-.97),"#FF3218",0,2)))}this.world.add(new ye(Jn(l),this.mat()),new ye(Jn(c),this.mat()));let h=Jn([Ie(jn(.92,1.02,.24,.115,3).rotateX(.13).translate(0,1.02,.34),"#8E0F22",.16),Ie(jn(.8,.24,.72,.1,3).translate(0,.5,-.06),"#9A1226",.16),Ie(jn(.13,.1,.74,.045).translate(-.53,.8,-.02),"#1B0408",.55),Ie(jn(.13,.1,.74,.045).translate(.53,.8,-.02),"#1B0408",.55),Ie(jn(.09,.8,.5,.03).translate(-.53,.38,.02),"#2A070D",.35),Ie(jn(.09,.8,.5,.03).translate(.53,.38,.02),"#2A070D",.35)]),f=[];for(let v=0;v<this.rows;v++)for(let Q=-1;Q<=1;Q++){let w=Q?7:13;for(let _=0;_<w;_++){let S=Q?Q*(8.55+_*1.12):(_-6)*1.12;if(Math.abs(S)>14.5+v*.4)continue;v===5&&!Q&&_===6&&this.U.uSeat.value.set(S,this.rowY(v),this.rowZ(v)),f.push(S,this.rowY(v),this.rowZ(v)+.05,-S*.012)}}let u=new sr;for(let v in h.attributes)u.setAttribute(v,h.attributes[v]);u.setAttribute("aAt",new cs(new Float32Array(f),4)),u.instanceCount=f.length/4;let p=new ye(u,this.mat(0,!0));p.frustumCulled=!1,this.world.add(p),this.seats=p,this.card=new ye(new Tn(.8,.368),new ls({transparent:!0,opacity:0}));let g=this.U.uSeat.value;this.card.position.set(g.x,g.y+1.1,g.z+.555),this.card.rotation.x=.13,this.scene.add(this.card),this.cone=new ye(new Ys(.18,1.35,9,40,1,!0).translate(0,4.5,0),new He({transparent:!0,depthWrite:!1,blending:yi,side:tn,uniforms:{uK:this.U.uSeatK,uT:this.U.uT},vertexShader:"varying vec3 vN, vV; varying float vY; void main(){ vec4 w = modelMatrix * vec4( position, 1. ); vN = normalize( mat3( modelMatrix ) * normal ); vV = normalize( cameraPosition - w.xyz ); vY = position.y / 9.; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float uK, uT; varying vec3 vN, vV; varying float vY; void main(){ float f = pow( abs( dot( normalize( vN ), normalize( vV ) ) ), 2.2 ); gl_FragColor = vec4( vec3( 1., .86, .68 ) * f * uK * .17 * smoothstep( 0., .1, vY ) * ( 1.1 - vY * .75 ), 1. ); }"})),this.cone.position.copy(g),this.scene.add(this.cone);let M=new Tn(2,1,this.touch?260:380,this.touch?26:40);{let v=M.attributes.position;for(let Q=0;Q<v.count;Q++)v.setXYZ(Q,v.getX(Q)*19.5,v.getY(Q)+.5,0)}this.velvet=[1,-1].map(v=>{let Q=new ye(M,new He({vertexShader:$1,fragmentShader:K1,uniforms:{...this.K,uUp:{value:v}},side:tn}));return Q.position.z=3.4,Q.frustumCulled=!1,this.scene.add(Q),Q}),this.line=new ye(new Tn(2,2),new He({transparent:!0,depthWrite:!1,depthTest:!1,blending:yi,uniforms:{uK:{value:0},uW:{value:0},uRed:this.U.uRed},vertexShader:"varying vec2 vU; void main(){ vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4( position.x * 20., position.y * 1.6, 0., 1. ); }",fragmentShader:"uniform float uK, uW; uniform vec3 uRed; varying vec2 vU; void main(){ float x = abs( vU.x ), m = smoothstep( uW, uW - .04, x ), y = abs( vU.y ) * 1.6; vec3 c = ( vec3( 1., .55, .42 ) * smoothstep( .030, .012, y ) + uRed * ( exp( -y * 16. ) * .9 + exp( -y * 3.6 ) * .22 ) ) * m * uK; gl_FragColor = vec4( c, 1. ); }"})),this.line.position.set(0,fn,4.6),this.line.renderOrder=9,this.scene.add(this.line);let m=this.touch?260:520,d=new Float32Array(m*3),b=new Float32Array(m);for(let v=0;v<m;v++)d.set([(Math.random()-.5)*30,Math.random()*13,-4+Math.random()*36],v*3),b[v]=Math.random();let E=new Ze;E.setAttribute("position",new Ye(d,3)),E.setAttribute("aS",new Ye(b,1)),this.dust=new Vs(E,new He({transparent:!0,depthWrite:!1,blending:yi,uniforms:{uT:this.U.uT,uKey:this.U.uKey,uK:{value:0},uPx:{value:1}},vertexShader:"attribute float aS; uniform float uT, uPx; varying float vA; void main(){ vec3 p = position; p.x += sin( uT * .13 + aS * 40. ) * .9; p.y = mod( p.y - uT * ( .05 + aS * .09 ), 13. ); p.z += cos( uT * .1 + aS * 70. ) * .6; vec4 m = viewMatrix * vec4( p, 1. ); vA = ( .3 + .7 * abs( sin( uT * ( .4 + aS ) + aS * 90. ) ) ) * smoothstep( .6, 2.5, -m.z ); gl_PointSize = uPx * ( .5 + aS ) * 26. / max( -m.z, .6 ); gl_Position = projectionMatrix * m; }",fragmentShader:"uniform vec3 uKey; uniform float uK; varying float vA; void main(){ float d = length( gl_PointCoord - .5 ); gl_FragColor = vec4( ( uKey * .7 + vec3( .16, .09, .07 ) ) * smoothstep( .5, .05, d ) * vA * uK, 1. ); }"})),this.dust.frustumCulled=!1,this.scene.add(this.dust),this.beam=new ye(new Ze,new He({transparent:!0,depthWrite:!1,blending:yi,side:tn,uniforms:{uK:{value:0},uT:this.U.uT,uKey:this.U.uKey},vertexShader:"attribute vec2 aQ; varying vec2 vQ; varying vec3 vW; void main(){ vQ = aQ; vec4 w = modelMatrix * vec4( position, 1. ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uK, uT; uniform vec3 uKey; varying vec2 vQ; varying vec3 vW; ${vr} void main(){ float n = vn( vec2( vQ.x * 9., vQ.y * 2. - uT * .12 ) ) * .6 + vn( vec2( vQ.x * 23., uT * .3 ) ) * .4; gl_FragColor = vec4( ( uKey * .5 + vec3( .10, .08, .07 ) ) * uK * n * smoothstep( 1., .55, vQ.y ) * smoothstep( 0., .08, vQ.y ) * .34, 1. ); }`})),this.beam.frustumCulled=!1,this.scene.add(this.beam),this.screen=new Dn,this.scene.add(this.screen)}shape(t){if(this.portrait===t)return;this.portrait=t;let e=t?12.6:9.3,n=t?7:16.2,s=t?6.9:6.35,r=-6,a=t?0:.9;this.sc={w:n,h:e,y:s,z:r},this.S.uAsp.value=n/e,this.U.uScr.value.set(n/2,s,e,r),this.screen.clear(),this.screen.traverse(m=>m.geometry?.dispose());let o=new Tn(n,e,32,1);{let m=o.attributes.position;for(let d=0;d<m.count;d++)m.setZ(d,a*Math.pow(m.getX(d)/(n/2),2))}let l="uniform float uMir; varying vec2 vU; varying vec3 vW; void main(){ vU = uv; vec4 w = modelMatrix * vec4( position, 1. ); if ( uMir > .5 ) w.y = -w.y; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",c=m=>{let d=new ye(o,new He({vertexShader:l,fragmentShader:J1,uniforms:{...this.S,uMir:{value:m}},side:tn,transparent:!!m}));d.position.set(0,s,r),m&&(d.renderOrder=-4),this.screen.add(d)};c(0),c(1);let h=Jn([Ie(jn(n+.5,.16,.5,.06).translate(0,s+e/2+.1,r+.35),"#120206",.6),Ie(jn(n+.5,.16,.5,.06).translate(0,s-e/2-.1,r+.35),"#120206",.6),Ie(new Tn(60,30).translate(0,8,r-.4),"#1A0309",.05)]);this.screen.add(new ye(h,this.mat()));let f=[0,12.5,40],u=[],p=[],g=[];for(let m=0;m<4;m++){let d=[[-1,-1],[1,-1],[1,1],[-1,1]],b=d[m],E=d[(m+1)%4],v=u.length/3;u.push(...f,b[0]*n/2,s+b[1]*e/2,r,E[0]*n/2,s+E[1]*e/2,r),p.push(m+.5,1,m,0,m+1,0),g.push(v,v+1,v+2)}let M=this.beam.geometry;M.setAttribute("position",new Ue(u,3)),M.setAttribute("aQ",new Ue(p,2)),M.setIndex(g)}setName(t){if(this.nameKey===t+this.portrait)return;this.nameKey=t+this.portrait,this.stage.traverse(o=>o.geometry?.dispose()),this.stage.clear();let e=Z1(t,this.portrait?7.6:13.4,this.portrait?6.4:4.4);if(this.nm=e,!e)return;let n=.4,s=Ie(jn(Math.max(e.w+1.6,4),.22,e.dep+1.1,.06).translate(0,.11,0),"#260409",.7),r=Ie(new hn(Math.max(e.w+1.5,3.9),.05,.05).translate(0,.15,e.dep/2+.57),"#FF3218",0,2),a=Jn([e.g.translate(0,.22,0),s,r,...e.plain?e.cuts.map(([o,l])=>Ie(new hn(o-.06,13*e.s,e.dep*.55).translate(0,l+.22,-.05),"#FF2A14",0,2)):[]]);[0,1].forEach(o=>{let l=new ye(a,this.mat(o));l.position.z=n,o&&(l.renderOrder=-3),this.stage.add(l)})}title(t){let e=document.createElement("canvas");e.width=2048,e.height=1024,t(e.getContext("2d"),2048,1024);let n=new hs(e);n.colorSpace=dn,n.anisotropy=4,this.K.uText.value?.dispose(),this.K.uText.value=n}tag(t){let e=document.createElement("canvas");e.width=740,e.height=340,t(e.getContext("2d"),740,340);let n=new hs(e);n.colorSpace=dn,n.anisotropy=4,this.card.material.map=n,this.card.material.needsUpdate=!0}picture(t,e=.5){let n=new Ve(t);n.colorSpace=dn,n.generateMipmaps=!0,n.minFilter=ci,n.anisotropy=4,n.needsUpdate=!0;let s=t.naturalWidth||t.width,r=t.naturalHeight||t.height,a=32,o=document.createElement("canvas");o.width=4,o.height=a;let l=o.getContext("2d",{willReadFrequently:!0});l.drawImage(t,0,0,4,a);let c=l.getImageData(0,0,4,a).data,h=[];for(let f=0;f<a;f++){let u=0,p=0,g=0;for(let d=0;d<4;d++){let b=(f*4+d)*4;u+=(c[b]/255)**2.2,p+=(c[b+1]/255)**2.2,g+=(c[b+2]/255)**2.2}u/=4,p/=4,g/=4;let M=u*.25+p*.6+g*.15,m=1.9;h.push([Math.max(0,M+(u-M)*m),Math.max(0,M+(p-M)*m),Math.max(0,M+(g-M)*m)])}return this.r.initTexture(n),{t:n,a:s/r,col:h,focus:e}}film(t,e){let n=document.createElement("video");n.muted=!0,n.playsInline=!0,n.loop=!0,n.preload="auto",n.crossOrigin="anonymous",n.setAttribute("muted",""),n.setAttribute("playsinline",""),n.src=t;let s=new Hs(n);s.colorSpace=dn,s.generateMipmaps=!1,s.minFilter=Ge;let r={v:n,t:s,focus:.5,col:e.col,a:e.a,still:e,get now(){return n.readyState>=2&&n.videoWidth?(r.a=n.videoWidth/n.videoHeight,r):e},run(a){a&&n.paused?n.play().catch(()=>{}):!a&&!n.paused&&n.pause()},top(){try{n.currentTime>.08&&(n.currentTime=0)}catch{}},end(){n.pause(),n.removeAttribute("src"),n.load(),s.dispose()}};return r}frame(t,e,n,s){let r=this.sc.w/this.sc.h,a=1,o=t.a/r;o>1&&(a=1/o,o=1),a/=n,o/=n;let l=Ce(t.focus-a/2,0,1-a),c=1-o,h=t.a<1.2||c>.3?c*(1-e):c/2;return s.set(l,h,a,o),1-(h+o/2)}glow(t,e,n){let s=r=>{let a=Ce(r,0,.999)*t.col.length,o=Math.floor(a),l=Math.min(t.col.length-1,o+1),c=a-o;return t.col[o].map((h,f)=>ln(h,t.col[l][f],c))};return[s(e-n),s(e+n)]}size(t,e){this.w=t,this.h=e;let n=Math.min(devicePixelRatio||1,this.touch?1.75:1.5,Math.sqrt(32e5/(t*e)))*this.q,[s,r]=this.ext||[0,0];this.r.setPixelRatio(n),this.r.setSize(t,e+s+r,!1),this.cam.aspect=t/e,s+r?this.cam.setViewOffset(t,e,0,-s,t,e+s+r):this.cam.view&&this.cam.clearViewOffset(),this.shape(t/e<.82),this.dust.material.uniforms.uPx.value=n}pace(t){this.n=(this.n||0)+1,!(this.n<90||t>.058||window.__hq)&&(t>.026?(this.slow++,this.good=0):(this.slow=Math.max(0,this.slow-.6),this.good=t<.0185?(this.good||0)+1:0),this.slow>50&&this.q>.6?(this.slow=0,this.good=-900,this.q=Math.max(.6,this.q*.86),this.size(this.w,this.h)):this.good>420&&this.q<1&&(this.good=0,this.q=Math.min(1,this.q*1.1),this.size(this.w,this.h)))}draw(){this.r.render(this.scene,this.cam)}end(){this.r.dispose(),this.r.forceContextLoss?.()}};var Uo={wine:{t:"Wholesale wine, ordered online",d:"Every buyer has a negotiated price. I tested that each one sees their own, all the way to the ERP.",u:"/work/wholesale-wine/",f:.5,s:"Wholesale orders and prices"},data:{t:"Many records, one person",d:"Data flows in from every source, then decides who hears from the brand. I led the testing.",u:"/work/customer-data/",f:.36,s:"Customer data"},shopify:{t:"A global store, rebuilt",d:"A Shopify rebuild, tested in five layers, from the first smoke pass to a thumb on a phone.",u:"/work/shopify-rebuild/",f:.645,s:"Shopify store"},countries:{t:"One brand, many countries",d:"International stores for one brand, tested by country, browser and screen.",u:"/work/many-countries/",f:.385,s:"Many countries"},travel:{t:"Tickets that really exist",d:"Availability, booking and confirmation, tested against the supplier\u2019s own answer.",u:"/work/travel-booking/",f:.65,s:"Bookings"}},Qu=i=>{let t=[];for(let n of String(i||"").split(/\n+/))for(let s of n.trim().match(/[^.!?।]+[.!?।]*["”’)]*\s*/g)||[]){let r=s.trim();if(r){for(;r.length>96;){let a=r.lastIndexOf(", ",92)+1;a<30&&(a=r.lastIndexOf(" ",92)),a<10&&(a=92),t.push(r.slice(0,a).trim()),r=r.slice(a).trim()}t.push(r)}}let e=[];for(let n of t){let s=e[e.length-1];s&&s.length+n.length<62&&s.length<26?e[e.length-1]=`${s} ${n}`:e.push(n)}return e.slice(0,9)};var j1=22.857142857,t2=["pad","pulse","piano","drums"],e2=["open","name","bloom","hit0","hit1","hit2","shut","final"],Fo=(i,t,e)=>Math.min(1,Math.max(0,(e-i)/(t-i))),Oo=class{constructor({dir:t="/premiere/sound/",layers:e=t2,ones:n=e2,loops:s={projector:4},loop:r=j1}={}){Object.assign(this,{dir:t,layers:e,ones:n,loops:s,loop:r}),this.on=!1,this.raw={},this.buf={},this.lay={},this.done={},this.live=new Set,this.rate=1}fetch(){if(this.got)return this.got;let t=async e=>{for(let n=0;n<2;n++)try{let s=await fetch(`${this.dir}${e}.mp3`);if(s.ok){this.raw[e]=await s.arrayBuffer();return}}catch{}};return this.all=[...this.ones.slice(0,2),...this.layers,...Object.keys(this.loops),...this.ones.slice(2)],this.got=Promise.all(this.all.map(t)),this.got}toggle(){this.on=!this.on,this.on?this.start():this.x&&(this.out.gain.setTargetAtTime(0,this.x.currentTime,.12),clearTimeout(this.off),this.off=setTimeout(()=>{this.on||this.x.suspend()},700))}async start(){clearTimeout(this.off);let t=window.AudioContext||window.webkitAudioContext;if(!t){this.on=!1;return}if(!this.x){try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let r=this.x=new t,a=r.createDynamicsCompressor();a.threshold.value=-10,a.ratio.value=5,a.attack.value=.004,a.release.value=.22,this.out=r.createGain(),this.out.gain.value=0,this.room=r.createBiquadFilter(),this.room.type="lowpass",this.room.frequency.value=19e3,this.room.connect(a),a.connect(this.out),this.out.connect(r.destination),this.hid=()=>{document.hidden?r.suspend():this.on&&r.resume()},document.addEventListener("visibilitychange",this.hid)}let e=this.x;e.resume(),this.out.gain.cancelScheduledValues(e.currentTime),this.out.gain.setTargetAtTime(.95,e.currentTime,.25),await this.fetch();let n=r=>this.buf[r]||!this.raw[r]?null:new Promise(a=>{e.decodeAudioData(this.raw[r],o=>{this.buf[r]=o,delete this.raw[r],a()},()=>a())});if(await Promise.all(this.all.map(n)),this.lay[this.layers[0]]||this.dead)return;let s=e.currentTime+.06;for(let r of[...this.layers,...Object.keys(this.loops)]){let a=this.buf[r];if(!a)continue;let o=e.createBufferSource(),l=e.createGain();o.buffer=a,o.loop=!0,o.loopStart=.12,o.loopEnd=.12+(this.loops[r]||this.loop),l.gain.value=0,o.connect(l),l.connect(this.room),o.start(s,.2),this.lay[r]={s:o,g:l,v:0}}this.rate=1}hit(t,e=1,n=0){let s=this.buf[t];if(!s||!this.on||!this.lay[this.layers[0]])return;let r=this.x,a=r.createBufferSource(),o=r.createGain();a.buffer=s,o.gain.value=e,a.connect(o),o.connect(this.room),a.start(r.currentTime+n),this.live.add(a),a.onended=()=>this.live.delete(a)}again(){this.done={}}mix(t,e,n=.5){let s=this.lay[t];s&&Math.abs(s.v-e)>.004&&(s.v=e,s.g.gain.setTargetAtTime(e,this.x.currentTime,n))}motor(t){let e=this.x,n=e.currentTime;if(t!==this.ran){this.ran=t;for(let s in this.lay){let r=this.lay[s].s.playbackRate;r.cancelScheduledValues(n),r.setValueAtTime(r.value,n),r.linearRampToValueAtTime(t?1:.32,n+(t?.45:.8))}this.live.forEach(s=>{try{s.playbackRate.linearRampToValueAtTime(t?1:.32,n+.7)}catch{}}),this.room.frequency.cancelScheduledValues(n),this.room.frequency.setTargetAtTime(t?19e3:240,n,t?.16:.22),this.out.gain.cancelScheduledValues(n),this.out.gain.setTargetAtTime(t?.95:0,n+(t?0:.35),t?.18:.25)}}follow({p:t,P:e,open:n,opening:s,run:r,works:a}){let o=(m,d,b)=>{d&&!this.done[m]?(this.done[m]=1,b&&b()):!d&&this.done[m]&&(this.done[m]=0)},l=this.p0??t,c=Math.abs(t-l)<.12;this.p0=t,o("open",s,()=>this.hit("open",.8)),o("name",n>.42,()=>t<.4&&this.hit("name",.85)),o("bloom",t>e.site-.39,()=>c&&this.hit("bloom",.8));for(let m=0;m<a;m++)o(`h${m}`,t>e.show+m*.95-.06,()=>c&&this.hit(`hit${m}`,.7));if(o("shut",t>e.end+.03,()=>c&&this.hit("shut",.8)),o("final",t>e.end+.42,()=>c&&this.hit("final",.9)),!this.on||!this.lay.pad)return;this.motor(r);let h=Fo(e.show-.16,e.show-.02,t),f=Fo(e.end+.3,e.end+.42,t),u=Fo(e.site-.1,e.site+.35,t),p=Fo(e.pull-.1,e.seat-.1,t),g=s?1:0,M=1-f;this.mix("pad",(.34+.26*g*Math.min(1,n*2)-.22*h)*M,f?.12:.7),this.mix("pulse",.52*p*(1-u)*M,.6),this.mix("piano",.78*u*(1-h)*M,.5),this.mix("drums",a?.74*h*M:0,f||h<1?.14:.3),this.mix("projector",(.3*p-.16*u)*M,.4)}end(){this.dead=!0,this.x&&(document.removeEventListener("visibilitychange",this.hid),this.x.close().catch(()=>{}))}};var Mc=i=>new Promise((t,e)=>{let n=new Image;n.decoding="async",n.onload=()=>t(n),n.onerror=e,n.src=i}),$e=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},Eu=(i,t,e,n,s)=>{do i.font=e.replace("$",n),n*=.96;while(i.measureText(t).width>s&&n>14);return n},Au=(i,t,e)=>{let n=t.split(" "),s=[""];for(let r of n){let a=`${s[s.length-1]} ${r}`.trim();i.measureText(a).width>e&&s[s.length-1]?s.push(r):s[s.length-1]=a}return s};function yc(i,t,{still:e=!1,at:n=0,tease:s=!1,auto:r=!n&&!s}={}){let a=W=>i.querySelector(W),o=matchMedia("(prefers-reduced-motion: reduce)").matches,l=matchMedia("(pointer: coarse)").matches,c=!1,h=0,f=innerWidth,u=innerHeight,p=(t.work||[]).filter(W=>Uo[W]).slice(0,3),g=Qu(t.note),M=t.person||t.name,m=(t.site||"").replace(/^https?:\/\/(www\.)?/,"").replace(/\/.*$/,""),d={name:0,pull:1.35,seat:2.35,site:3.55};d.subs=d.site+.75,d.show=d.subs+Math.max(1.1,g.length*.52)+.35,d.end=d.show+(p.length?p.length*.95+.1:0),d.stop=d.end+1.25,i.querySelector(".pm-t").style.height=`${(d.stop+1)*100}vh`,a(".pm-h").textContent=`Umang Saija, for ${t.name}`;let b=a(".pm-c"),E=[],v=(W,lt,et,Dt={})=>(b.append(et),E.push({a:W,b:lt,e:et,...Dt}),et),Q=$e("p","pm-l");Q.textContent="One name on the stage tonight.",v(.12,.95,Q);let w=$e("p","pm-l lf");w.append("Every seat is empty.",$e("br"),"Except one."),v(d.seat-.1,d.seat+(innerWidth<innerHeight?.66:.92),w),m&&v(d.site-.02,d.subs-.08,$e("p","pm-l sm",`Now playing: ${m}`)),g.forEach((W,lt)=>{let et=Math.max(1.1,g.length*.52)/g.length,Dt=$e("p","pm-s");Dt.append($e("span","",W)),v(d.subs+lt*et,d.subs+(lt+1)*et-.03,Dt,{quick:1})}),p.forEach((W,lt)=>{let et=Uo[W],Dt=$e("div","pm-w"),oe=$e("a","bt pm-b","See how I tested it");Dt.append($e("h2","",et.t),$e("p","",et.d),oe),oe.href=et.u,oe.target="_blank",oe.rel="noopener",v(d.show+lt*.95+.12,d.show+(lt+1)*.95-.02,Dt)});let _=a(".pm-e"),S=_.querySelector("h2");S.textContent="",S.append("Your launch is next,",$e("br"),t.name),_.querySelector(".bt").href=`/book/?for=${encodeURIComponent(t.name)}`,E.push({a:d.end+.62,b:99,e:_});let P=a(".pm-k"),L=null;try{if(new URLSearchParams(location.search).has("flat"))throw 0;L=new No(a("canvas"),{calm:o,touch:l})}catch{L=null}if(!L){i.classList.add("flat"),a(".pm-t").style.height="",a("canvas").remove(),a(".pm-p").remove(),a(".pm-q").remove(),a(".pm-qq").remove();let W=$e("div","pm-f0");if(W.append($e("b","","Umang Saija"),$e("i"),$e("strong","",`for ${t.name}`)),b.prepend(W),Q.remove(),w.remove(),t.wide){let lt=$e("img");lt.src=t.wide,lt.alt=`The front page of ${m}`,lt.className="pm-f1";let et=b.querySelector(".pm-l.sm");et?et.after(lt):b.append(lt)}return b.querySelectorAll(".pm-w").forEach((lt,et)=>{let Dt=$e("img");Dt.src=`/premiere/${p[et]}.webp`,Dt.alt="",Dt.loading="lazy",lt.prepend(Dt)}),i.classList.add("on"),{end(){}}}let N=W=>Math.max(1.9,W.split(/\s+/).length*.34+.8),z=Math.max(1.1,g.length*.52),I=[[0,0],[1.05,5.2],[d.pull+.3,1.6],[d.seat,3.4],[d.seat+.62,3.4],[d.site+.1,2.6],[d.subs,3],...g.map((W,lt)=>[d.subs+(lt+1)*z/g.length,N(W)]),[d.show,1.4],...p.flatMap((W,lt)=>[[d.show+lt*.95+.22,1.1],[d.show+(lt+1)*.95-.1,4.6]]),[d.end,1],[d.stop-.3,3.2],[d.stop,.8]].filter((W,lt,et)=>!lt||W[0]>et[lt-1][0]),G=W=>{let lt=1;for(;lt<I.length-1&&W>=I[lt][0];)lt++;return(I[lt][0]-I[lt-1][0])/I[lt][1]},V=I.reduce((W,lt)=>W+lt[1],0),X=a(".pm-p"),O=X.querySelector(".r"),J=X.querySelector("b"),H=r&&!o,j=0,ut=0,wt=0,Ht=0,q=!1,mt=-1,Et=!1,kt=!1,Tt="",zt=()=>{let W=Et?"again":H?"stop":"play";W!==Tt&&(Tt=W,X.dataset.m=W,J.textContent={again:"Again",stop:"Stop",play:"Play"}[W],X.setAttribute("aria-label",{again:"Play the film again",stop:"Stop the film",play:"Play the film"}[W]))};zt();let Me=null,Ot=null,Zt=[],ae=null,tt=0,xt=2+p.length,ft=null,Rt=()=>{let W=document.createElement("canvas"),lt=L.portrait;W.width=lt?720:1280,W.height=lt?1280:734;let et=W.getContext("2d"),Dt=et.createLinearGradient(0,0,0,W.height);return Dt.addColorStop(0,"#FF3A20"),Dt.addColorStop(1,"#8E0A12"),et.fillStyle=Dt,et.fillRect(0,0,W.width,W.height),et.fillStyle="#FFF3E4",et.textAlign="center",Eu(et,t.name,"800 $px Saija, Zal, sans-serif",lt?130:190,W.width*.82),et.fillText(t.name,W.width/2,W.height*.53),m&&(et.font="500 34px 'Saija Text', sans-serif",et.fillText(m,W.width/2,W.height*.53+74)),W},Mt=async()=>{try{await Promise.race([Promise.all(["800 60px Saija","800 60px Zal","600 18px 'Saija Text'","500 18px 'Saija Text'"].map(et=>document.fonts.load(et,t.name+"Aa"))),new Promise(et=>setTimeout(et,4e3))])}catch{}if(c)return;Jt(),L.size(f,u),jt(),tt++;let W=L.portrait?t.tall||t.wide:t.wide||t.tall,lt=[Mc("/premiere/iris.webp").then(et=>{let Dt=L.picture(et,.5);L.S.uIris.value=Dt.t}).catch(()=>{}),W?Mc(W).then(et=>{Ot=L.picture(et,.5)}).catch(()=>{}).then(()=>tt++):(tt++,null),...p.map((et,Dt)=>Mc(`/premiere/${et}${L.portrait?"-t":""}.webp`).then(oe=>{Zt[Dt]=L.picture(oe,L.portrait?.5:Uo[et].f)}).catch(()=>{}).then(()=>tt++))];if(await Promise.all(lt),!c){ae=L.picture(Rt(),.5),Ot||(Ot=ae),p.forEach((et,Dt)=>{Zt[Dt]||(Zt[Dt]=ae)}),L.S.uA.value=L.S.uB.value=Ot.t;try{await Promise.race([L.r.compileAsync(L.scene,L.cam),new Promise(et=>setTimeout(et,2500))])}catch{}St(0),L.draw(),R=performance.now(),pn.fetch()}},Vt=null,gt=!0,Jt=()=>{if(!l)return;let W=a(".pm-v"),lt=64,et=Math.max(0,W.clientHeight-u)+72;L.ext=[lt,et],Object.assign(L.cv.style,{inset:"auto",left:0,top:`${-lt}px`,height:`${u+lt+et}px`})},jt=()=>{L.setName(t.name),gt=!L.portrait;let W=L.nm||{w:6,h:2},lt=f/u,et=D=>Math.tan(D*Math.PI/360),Dt=gt?38:52;L.f0=Dt;let oe=(D,F)=>Math.max(D/2/(et(Dt)*lt),F/2/et(Dt)),ge=gt?Math.min(6.4,lt*et(Dt)*12*.86):lt*et(Dt)*12*.92,Pe=gt?ge/2:ge;L.K.uBox.value.set(0,fn,ge,Pe),L.title((D,F,B)=>{D.clearRect(0,0,F,B),D.fillStyle="#000",D.fillRect(0,0,F,B),D.fillStyle="#fff",D.textAlign="center",D.save(),gt||D.scale(1,.5);let at=gt?B:B*2,bt="800 $px Saija, Zal, sans-serif";Eu(D,"Umang Saija",bt,gt?262:330,F*.92),D.textBaseline="alphabetic",D.fillText("Umang Saija",F/2,at/2-(gt?92:130));let ct=`for ${t.name}`,pt=gt?262:330,It;D.font=bt.replace("$",pt);{let Bt=F*.94/D.measureText(ct).width;Bt>.6&&(pt*=Math.min(1,Bt*.99))}do D.font=bt.replace("$",pt),It=Au(D,ct,F*.94),pt*=.94;while((It.length>2||Math.max(...It.map(Bt=>D.measureText(Bt).width))>F*.95)&&pt>40);It.forEach((Bt,ie)=>D.fillText(Bt,F/2,at/2+pt*(.86+ie*.98)+(gt?56:90))),D.restore()}),L.tag((D,F,B)=>{D.clearRect(0,0,F,B),D.fillStyle="#FFF1DF",D.beginPath(),D.roundRect?D.roundRect(8,8,F-16,B-16,26):D.rect(8,8,F-16,B-16),D.fill(),D.fillStyle="#E5190A",D.fillRect(8,B*.3,F-16,9),D.fillStyle="#2A0508",D.textAlign="center",D.font="600 50px 'Saija Text', sans-serif",D.fillText("Reserved for",F/2,76);let at=128,bt;do D.font=`800 ${at}px Saija, Zal, sans-serif`,bt=Au(D,M,F*.88),at*=.94;while((bt.length*at>190||Math.max(...bt.map(ct=>D.measureText(ct).width))>F*.88)&&at>24);D.textBaseline="middle",bt.forEach((ct,pt)=>D.fillText(ct,F/2,B*.66+(pt-(bt.length-1)/2)*at))});let ne=L.U.uSeat.value,Fe=oe(W.w+(gt?2.4:1),W.h+3),Ln=Math.max(0,W.h-(gt?2.4:2)),qe=(gt?7.4:9.6)+Ln*(gt?2.05:1.2),ze=L.sc,sn=ne.z-.35-ze.z,y=2*Math.atan(Math.max(ze.w*(gt?1.22:1.12)/2/sn/lt,ze.h*(gt?1.6:1.34)/2/sn))*180/Math.PI,C=W.h*.5+.4;Vt=[[0,[-W.w*.4-.8,1,qe*.8+.4],[-W.w*.16,C*1.25-Ln*.52,.4],Dt],[.62,[W.w*.16,1.3,qe+.2],[W.w*.06,C*1.12-Ln*.62,.4],Dt],[1.15,[0,Fe>10?4.3:C*.7+.5,.4+Fe],[0,gt?3.9:4.4,-1],Dt],[1.75,[0,4.6,24],[0,5,0],gt?47:66],[d.seat+.1,gt?[-1.35,ne.y+2.35,ne.z+3.7]:[0,ne.y+2.5,ne.z+4.3],gt?[-1.15,ne.y+1.55,ne.z-1.5]:[0,ne.y+1.9,ne.z-2],gt?46:58],[d.seat+.72,gt?[-1.1,ne.y+2.3,ne.z+3.4]:[0,ne.y+2.45,ne.z+4],gt?[-.95,ne.y+1.65,ne.z-1.5]:[0,ne.y+1.95,ne.z-2],gt?46:58],[d.site+.12,[0,ne.y+2.35,ne.z+.5],[0,3.9,ze.z],gt?40:46],[d.subs,[0,ne.y+1.62,ne.z-.35],[0,gt?4.55:5.4,ze.z],y],[d.show,[0,ne.y+1.66,ne.z-.8],[0,gt?4.55:5.4,ze.z],y-.6],[d.end,[0,ne.y+1.7,ne.z-.4],[0,gt?4.45:5.3,ze.z],y],[d.end+.7,[0,fn,15.4],[0,fn,0],Dt],[99,[0,fn,15.4],[0,fn,0],Dt]]},ue=(W,lt)=>{let et=0;for(;et<Vt.length-2&&W>Vt[et+1][0];)et++;let Dt=Vt[Math.max(0,et-1)],oe=Vt[et],ge=Vt[et+1],Pe=Vt[Math.min(Vt.length-1,et+2)],ne=Ce((W-oe[0])/(ge[0]-oe[0])),Fe=(qe,ze)=>lt===3?qe[3]:qe[lt][ze],Ln=qe=>{let ze=ge[0]-oe[0],sn=(Fe(ge,qe)-Fe(oe,qe))/ze,y=et?(Fe(oe,qe)-Fe(Dt,qe))/(oe[0]-Dt[0]):0,C=Pe!==ge?(Fe(Pe,qe)-Fe(ge,qe))/(Pe[0]-ge[0]):0,D=(ct,pt)=>ct*pt<=0?0:2*ct*pt/(ct+pt),F=et?D(y,sn)*ze:0,B=Pe!==ge?D(sn,C)*ze:0,at=ne*ne,bt=at*ne;return(2*bt-3*at+1)*Fe(oe,qe)+(bt-2*at+ne)*F+(-2*bt+3*at)*Fe(ge,qe)+(bt-at)*B};return lt===3?Ln(0):[Ln(0),Ln(1),Ln(2)]},R=0,Re=performance.now(),te=Re,Ct=n,rt=n?1:0,me=!1,Nt=0,Xt=0,T=0,x=0,k=0,st=0,K=0,_t=0,ot=0,Y=!1,$=[0,0,0],dt=[0,0,0],Qt=[],A=()=>H&&!Et&&!q&&!Ht&&performance.now()>wt,Z=()=>Ce(mt>=0&&A()?j:scrollY/u,0,d.stop),it=(W,lt)=>{let et=scrollY;mt>=0&&Math.abs(et-mt)>6&&(wt=Math.max(wt,W+1500),mt=-1),A()?(mt<0&&(j=et/u),ut+=(G(j)-ut)*(1-Math.pow(.05,lt)),j=Math.min(d.stop,j+ut*lt),scrollTo(0,j*u),mt=scrollY):(j=et/u,mt=-1,ut=0);let Dt=Ct>d.stop-.12;Dt!==Et&&(Et=Dt,Dt?(kt=H,H=!1):H=kt),zt(),O.style.strokeDashoffset=(1-Ce(Ct/(d.stop-.12))).toFixed(4)},ht=()=>{Ct=0,j=0,mt=-1,rt=0,me=!1,Nt=1,K=0,pn.again(),ot=o?1:1.6,Y=!1,Et=!1,H=!0,wt=0,Ht=0,scrollTo(0,0),zt()},yt=()=>{if(Et)return ht();H=!H,wt=0,zt()};X.addEventListener("click",yt);let Lt=W=>{wt=Math.max(wt,performance.now()+W)},Wt=W=>W.target.closest&&W.target.closest("button"),nt=[[window,"wheel",()=>Lt(1400)],[window,"touchstart",W=>{Wt(W)||(q=!0)}],[window,"touchend",()=>{q&&(q=!1,Lt(1700))}],[window,"touchcancel",()=>{q&&(q=!1,Lt(1700))}],[window,"scroll",()=>{!q&&mt<0&&performance.now()<wt&&Lt(900)}],[window,"keydown",W=>{/^(Arrow|Page|Home|End)/.test(W.key)?Lt(1600):W.key===" "&&!W.target.closest("a,button,input,textarea")&&(W.preventDefault(),yt())}],[b,"pointerover",W=>{W.pointerType==="mouse"&&W.target.closest(".bt")&&(Ht|=1)}],[b,"pointerout",()=>{Ht&=-2}],[b,"focusin",W=>{W.target.matches(":focus-visible")&&(Ht|=2)}],[b,"focusout",()=>{Ht&=-3}]];nt.forEach(([W,lt,et])=>W.addEventListener(lt,et,{passive:lt!=="keydown"}));let Kt=W=>{if(!p.length||!Zt.length||o)return;let lt=(Ct-d.show)/.95,et=Ct>d.show-.12&&lt<p.length?Math.floor(lt+.13):-1;Ct>d.site-.4&&!Qt.length&&Qt.push(null),p.forEach((Dt,oe)=>{Qt.length&&!Qt[oe]&&(oe===0||oe<=et+1||Ct>d.subs+(d.show-d.subs)*.5)&&Zt[oe]!==ae&&(Qt[oe]=L.film(`/premiere/${Dt}-${L.portrait?"t":"w"}.mp4`,Zt[oe]));let ge=Qt[oe];if(!ge)return;let Pe=oe===et||oe===et-1&&lt+.13-et<.3;Pe&&!ge.on&&W&&ge.top(),ge.on=Pe,ge.run(Pe&&(H||Et||!r||performance.now()<wt||q))})},Ft=W=>Qt[W]?Qt[W].now:Zt[W],St=W=>{Kt(W);let lt=L.U,et=L.S,Dt=L.K,oe=e||o?1:vc(rt),ge=nn(d.end+.02,d.end+.62,Ct),Pe=oe*(1-ge);lt.uT.value=ot;let ne=ue(Ct,1),Fe=ue(Ct,2),Ln=[0,fn,15.4],qe=[0,fn,0],ze=nn(.25,1,oe),sn=o?0:1;for(let Gt=0;Gt<3;Gt++)ne[Gt]=ln(Ln[Gt],ne[Gt],ze),Fe[Gt]=ln(qe[Gt],Fe[Gt],ze);let y=Ce((ne[2]-5)/18);L.cam.position.set(ne[0]+x*(.35+y*.7)*sn,ne[1]-k*(.18+y*.35)*sn+Math.sin(ot*.5)*.03*sn,ne[2]),L.cam.lookAt(Fe[0]+x*.1,Fe[1],Fe[2]);let C=ln(L.f0,ue(Ct,3),ze);L.cam.fov!==C&&(L.cam.fov=C),L.cam.updateProjectionMatrix(),Dt.uOpen.value=Math.max(1e-4,Pe*1.02),Dt.uGust.value=sn*(Math.sin(Math.PI*Ce(oe))*.8+Math.sin(Math.PI*Ce(ge))*.7);let D=1-Pe;L.velvet.forEach(Gt=>{Gt.visible=ne[2]>3.6||Pe<.98}),Dt.uFront.value=Ce(Nt*1.4-.35)*(.25+.75*D)*(1+.25*ge),Dt.uGlow.value=Ce(Nt)*D*D,Dt.uTxt.value=(e?1:nn(.55,1,Nt))*(1-nn(.02,.35,oe))*(Ct<d.end?1:0);let F=Ce(1-Pe*6);L.line.visible=F>0,L.line.material.uniforms.uK.value=F*(.9+.1*Math.sin(ot*2.1)),L.line.material.uniforms.uW.value=(Ct>d.end?ge*1.1:Nt)*1.1;let B=L.nm,at=vc(nn(d.pull+.2,d.seat-.05,Ct)),bt=B?B.w/2+1:5;lt.uScan.value=o||e?60:ln(-bt-1,bt+2.5,K)+(K>=1?60:0),L.stage.position.y=-at*9,L.stage.visible=at<.999,lt.uName.value=1-at,lt.uLx.value=ln(-4,4,.5+.5*Math.sin(ot*.4))*.5+ne[0]*.5;let ct=e||o?1:Ce((rt-.45)/.4),pt=1-nn(d.end+.3,d.end+.62,Ct),It=nn(d.site-.3,d.site+.3,Ct),Bt=ct*pt;et.uOn.value=Bt,et.uEye.value=It<1?1:0,et.uPup.value=ln(.128+.018*Math.sin(ot*.9)*sn,gt?1.35:1.5,Math.pow(It,1.7));let ie=ot*.23%1;et.uBlink.value=sn*(ie>.965?Math.sin((ie-.965)/.035*Math.PI):0)*(It>0?0:1),et.uLook.value.set((l?Math.sin(ot*.5)*.1:x*.17)*(1-It),((l?Math.sin(ot*.37)*.03:-k*.06)-.045*(1-nn(d.pull,d.seat,Ct)))*(1-It));let Ut=nn(d.site+.1,d.show-.1,Ct),se=o?Ut:Ce(Ut+.012*Math.sin(ot*.35)),be=L.frame(Ot,se,1,et.uFa.value),fe=L.glow(Ot,be,et.uFa.value.w*.27),pe=0;if(et.uA.value=et.uB.value=Ot.t,et.uRedK.value=0,p.length&&Ct>d.show-.12){let Gt=(Ct-d.show)/.95,Oe=Math.floor(Gt+.13),Ne=Gt-Oe,ki=Ce((Ne+.13)/.24),An=Math.min(p.length-1,Math.max(0,Oe)),Ke=Ft(An),ce=Oe<=0?Ot:Ft(Math.min(p.length-1,Oe-1)),Qe=rn=>Qt.length&&Ke!==Zt[An]?1.01:1.02+.07*Ce(rn);if(Oe<p.length){pe=nn(0,1,ki),et.uA.value=ce.t,Oe>0&&L.frame(ce,0,Qe(1),et.uFa.value),et.uB.value=Ke.t;let rn=L.frame(Ke,0,Qe(Ne),et.uFb.value),ve=Oe>0?L.glow(ce,.5,.25):fe,De=L.glow(Ke,rn,.25);fe=ve.map((Sn,yr)=>Sn.map((Ru,Cu)=>ln(Ru,De[yr][Cu],pe)))}else et.uA.value=et.uB.value=Ke.t,L.frame(Ke,0,Qe(1.1),et.uFa.value),L.frame(Ke,0,Qe(1.1),et.uFb.value),fe=L.glow(Ke,.5,.25)}et.uMix.value=pe>=.999?1:pe,It<1&&(fe=fe.map(Gt=>Gt.map((Oe,Ne)=>ln([.13,.3,.62][Ne],Oe,It))));for(let Gt=0;Gt<3;Gt++){let Oe=W?1-Math.pow(.003,W):1;$[Gt]+=(fe[0][Gt]*1.25-$[Gt])*Oe,dt[Gt]+=(fe[1][Gt]*1.25-dt[Gt])*Oe}let Te=Bt*ln(.62,.95,nn(d.pull,d.site,Ct));lt.uKey.value.set($[0]*Te,$[1]*Te,$[2]*Te),lt.uKeyB.value.set(dt[0]*Te,dt[1]*Te,dt[2]*Te);let Pt=nn(d.pull,d.seat,Ct);lt.uHouse.value=Pe*ln(.9,.42+.25*(1-Bt),Pt);let ke=ln(.05,.035,Bt);lt.uAmb.value.set(ke*1.5,ke*.5,ke*.62),lt.uSeatK.value=nn(d.seat-.35,d.seat+.05,Ct)*(1-.55*nn(d.site,d.subs,Ct))*Pe,L.card.material.opacity=Ce(lt.uSeatK.value*1.6),L.card.visible=L.card.material.opacity>.01,L.dust.material.uniforms.uK.value=(.35+.65*Pt)*Pe,L.beam.material.uniforms.uK.value=Bt*Pt*(1-.55*nn(d.site,d.subs,Ct))*Pe},ee=()=>{for(let W of E){let lt=W.quick?.04:.1,et=W.b>90?Ce((Ct-W.a)/lt):Math.min(Ce((Ct-W.a)/lt),Ce((W.b-Ct)/lt)),Dt=Y?et:0;Dt!==W.v&&(W.v=Dt,W.e.style.opacity=Dt.toFixed(3),W.e.style.visibility=Dt>.01?"visible":"hidden",W.e.style.setProperty("--y",`${((1-Dt)*(Ct<(W.a+Math.min(W.b,W.a+2))/2?1:-1)*(W.quick?6:22)).toFixed(1)}px`))}P.classList.toggle("on",Y&&Ct<.06&&ot>0&&!H),X.classList.toggle("on",Y||Et)},Se=W=>{if(c)return;h=requestAnimationFrame(Se);let lt=Math.min(.06,(W-te)/1e3||.016);if(te=W,document.hidden)return;let et=R?1:.08+.55*tt/xt;if((!R||Nt<1)&&(Nt=Math.min(et,Nt+lt*(R?.95:.5)),!R&&(i.style.setProperty("--ld",Nt.toFixed(3)),!L.w||!Vt))||!R)return;_t||(_t=W,i.classList.add("lit")),ot+=lt,rt>.62&&it(W,lt);let Dt=Z();!me&&(ot>(o?.1:r?6.2:3.9)&&!s||Dt>.02)&&(me=!0),me&&rt<1&&(rt=Math.min(1,rt+lt/(o?.01:3.1)),rt>.42&&(Y=!0)),rt>.5&&K<1&&(K=Math.min(1,K+lt/2.6)),rt>=1&&(Y=!0),Ct+=(Dt-Ct)*(o?1:1-Math.pow(.006,lt)),Math.abs(Dt-Ct)<4e-4&&(Ct=Dt);let oe=1-Math.pow(.02,lt);x+=(Xt-x)*oe,k+=(T-k)*oe,St(lt),ee(),pn.follow({p:Ct,P:d,open:rt,opening:me,line:Nt,run:H||Et||!r||q||performance.now()<wt,works:p.length}),bi.classList.toggle("on",Y||Et),Bi.classList.toggle("on",!me&&Nt>.6&&!pn.on&&ot>.5),L.draw(),L.pace(lt)},cn=()=>{let W=innerWidth,lt=innerHeight;l&&W===f&&Math.abs(lt-u)<140||(f=W,u=lt,(L.w||R)&&(Jt(),L.size(f,u),jt(),R&&(Ot&&St(0),L.draw())))};addEventListener("resize",cn);let ws=W=>{l||(Xt=W.clientX/f*2-1,T=W.clientY/u*2-1)};addEventListener("pointermove",ws,{passive:!0});let pn=new Oo,bi=a(".pm-q"),Bi=a(".pm-qq"),Ts=()=>{let W=pn.on;bi.dataset.on=W?1:0,bi.setAttribute("aria-label",W?"Turn off the sound":"Turn on the sound"),bi.setAttribute("aria-pressed",W),Bi.classList.toggle("go",W)},zn=()=>{pn.toggle(),Ts(),Qt.forEach(W=>W&&W.on&&W.run(!0)),pn.on&&!me&&R&&setTimeout(()=>{me=!0},500)};bi.addEventListener("click",zn),Bi.addEventListener("click",zn),Ts(),Mt(),h=requestAnimationFrame(Se);let zi={C:L,P:d,snd:pn,clips:Qt,name(W){t.name=W||" ",R&&(jt(),a(".pm-h").textContent=`Umang Saija, for ${W}`)},get p(){return Ct},get ready(){return!!R},get open(){return rt},get playing(){return A()},long:V,stop(){H=!1,zt()},async cover(W=1200,lt=630){cancelAnimationFrame(h);let et=[f,u];f=W,u=lt,L.q=1,window.__hq=1,L.ext=null,L.size(W,lt),jt();let Dt=[rt,Nt,Ct,ot];rt=0,Nt=1,Ct=0,ot=.4,St(0),L.K.uTxt.value=1.1,L.draw();let oe=await new Promise(ge=>L.cv.toBlob(ge,"image/jpeg",.86));return[rt,Nt,Ct,ot]=Dt,f=et[0],u=et[1],Jt(),L.size(f,u),jt(),te=performance.now(),h=requestAnimationFrame(Se),oe},end(){c=!0,cancelAnimationFrame(h),removeEventListener("resize",cn),removeEventListener("pointermove",ws),nt.forEach(([W,lt,et])=>W.removeEventListener(lt,et)),Qt.forEach(W=>W&&W.end()),pn.end(),L.end()}};return i.api=zi,zi}var Mr=document.querySelector(".pm"),Lc=document.getElementById("pd").textContent.trim(),n2=Mr.innerHTML,bs=null;"scrollRestoration"in history&&(history.scrollRestoration="manual");Lc&&Lc!=="{}"?bs=yc(Mr,JSON.parse(Lc)):parent===window?location.replace("/"):(document.addEventListener("click",i=>{i.target.closest("a")&&i.preventDefault()},!0),window.film={get api(){return bs},name:i=>bs?.name?.(i),show(i,t=0,e=!1){return bs?.end?.(),Mr.className="pm",Mr.innerHTML=n2,bs=yc(Mr,i,{at:t,auto:e,tease:!t&&!e}),scrollTo(0,t*innerHeight),bs}},parent.postMessage("film",location.origin));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
