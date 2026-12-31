(()=>{var jc=0,xl=1,th=2;var sr=1,eh=2,xs=3,Jn=0,hn=1,nn=2,Bi=0,vs=1,Qi=2,vl=3,Ml=4,nh=5;var zi=100,ih=101,sh=102,rh=103,ah=104,oh=200,lh=201,ch=202,hh=203,yl=204,Ll=205,uh=206,dh=207,fh=208,ph=209,mh=210,gh=211,_h=212,xh=213,vh=214,Jr=0,$r=1,jr=2,ss=3,ta=4,ea=5,na=6,ia=7,Sl=0,Mh=1,yh=2,En=0,bl=1,wl=2,Ql=3,Tl=4,El=5,Al=6,Rl=7;var Cl=300,fi=301,Ti=302,rr=303,ar=304,sa=1e3,Xn=1001,ra=1002,Ae=1003,Fa=1004;var Il=1005;var cn=1006,Lh=1007;var pi=1008;var Sn=1009,Pl=1010,Nl=1011,Ms=1012,Oa=1013,On=1014,pn=1015,Bn=1016,Ba=1017,za=1018,ki=1020,Dl=35902,Ul=35899,Fl=1021,Ol=1022,zn=1023,Yn=1026,$n=1027,Bl=1028,ka=1029,Ei=1030,Ga=1031;var Va=1033,or=33776,lr=33777,cr=33778,hr=33779,Ha=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,Za=37492,Ka=37496,Ja=37488,$a=37489,ur=37490,ja=37491,to=37808,eo=37809,no=37810,io=37811,so=37812,ro=37813,ao=37814,oo=37815,lo=37816,co=37817,ho=37818,uo=37819,fo=37820,po=37821,mo=36492,go=36494,_o=36495,xo=36283,vo=36284,dr=36285,Mo=36286;var Ns=2300,aa=2301,Zr=2302,ol=2303,ll=2400,cl=2401,hl=2402;var Sh=3200;var zl=0,bh=1,bn="",vn="srgb",Ni="srgb-linear",Ds="linear",me="srgb";var Kr=7680;var wh=519,Qh=512,Th=513,Eh=514,kl=515,Ah=516,Rh=517,Gl=518,Vl=519,Ch=35044;var Hl="300 es",Qn=2e3,Us=2001;function Tu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Eu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Eu.Float16Array=Float16Array);function Au(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ih(){let i=Fs("canvas");return i.style.display="block",i}var Mc={},rs=null;function Wl(...i){let t="THREE."+i.shift();rs?rs("log",t,...i):console.log(t,...i)}function Ph(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=Ph(i);let t="THREE."+i.shift();if(rs)rs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=Ph(i);let t="THREE."+i.shift();if(rs)rs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qn(...i){let t=i.join(" ");t in Mc||(Mc[t]=!0,Zt(...i))}function Nh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dh={[Jr]:Jr,[jr]:na,[ta]:ta,[ss]:ea,[$r]:$r,[na]:jr,[ia]:ia,[ea]:ss},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Do=Math.PI/180,oa=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function Ru(i,t){return(i%t+t)%t}function Uo(i,t,e){return(1-e)*i+e*t}function yo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Xl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Iu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var $l=class $l{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$l.prototype.isVector2=!0;var Mt=$l,Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],M=r[a+3];if(d!==M||l!==u||c!==p||h!==g){let m=l*u+c*p+h*g+d*M;m<0&&(u=-u,p=-p,g=-g,M=-M,m=-m);let f=1-o;if(m<.9995){let w=Math.acos(m),T=Math.sin(w);f=Math.sin(f*w)/T,o=Math.sin(o*w)/T,l=l*f+u*o,c=c*f+p*o,h=h*f+g*o,d=d*f+M*o}else{l=l*f+u*o,c=c*f+p*o,h=h*f+g*o,d=d*f+M*o;let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-o*p,t[e+2]=c*g+h*p+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jl=class jl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fo.copy(this).projectOnVector(t),this.sub(Fo)}reflect(t){return this.sub(Fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jl.prototype.isVector3=!0;var D=jl,Fo=new D,yc=new Kn,tc=class tc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],M=s[0],m=s[3],f=s[6],w=s[1],T=s[4],y=s[7],E=s[2],b=s[5],_=s[8];return r[0]=a*M+o*w+l*E,r[3]=a*m+o*T+l*b,r[6]=a*f+o*y+l*_,r[1]=c*M+h*w+d*E,r[4]=c*m+h*T+d*b,r[7]=c*f+h*y+d*_,r[2]=u*M+p*w+g*E,r[5]=u*m+p*T+g*b,r[8]=u*f+p*y+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=e*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=d*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=p*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oo.makeScale(t,e)),this}rotate(t){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oo.makeRotation(-t)),this}translate(t,e){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};tc.prototype.isMatrix3=!0;var Kt=tc,Oo=new Kt,Lc=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pu(){let i={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bn?Ds:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ni]:{primaries:t,whitePoint:n,transfer:Ds,toXYZ:Lc,fromXYZ:Sc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Lc,fromXYZ:Sc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var he=Pu();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hi,la=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hi===void 0&&(Hi=Fs("canvas")),Hi.width=t.width,Hi.height=t.height;let s=Hi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nu=0,as=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bo(s[a].image)):r.push(Bo(s[a]))}else r=Bo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?la.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Du=0,zo=new D,Ke=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=cn,a=pi,o=zn,l=Sn,c=i.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=ys(),this.name="",this.source=new as(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zo).x}get height(){return this.source.getSize(zo).y}get depth(){return this.source.getSize(zo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Cl;Ke.DEFAULT_ANISOTROPY=1;var ec=class ec{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],M=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,y=(p+1)/2,E=(f+1)/2,b=(h+u)/4,_=(d+M)/4,S=(g+m)/4;return T>y&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=_/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=S/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-M)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ec.prototype.isVector4=!0;var pe=ec,ca=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new as(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Os=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ua=class Ua{constructor(t,e,n,s,r,a,o,l,c,h,d,u,p,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,p,g,M,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,p,g,M,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=M,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ua().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Wi.setFromMatrixColumn(t,0).length(),r=1/Wi.setFromMatrixColumn(t,1).length(),a=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,g=o*h,M=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,g=c*h,M=c*d;e[0]=u+M*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,g=c*h,M=c*d;e[0]=u-M*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*d,g=o*h,M=o*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+M,e[1]=l*d,e[5]=M*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=M-u*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-M*d}else if(t.order==="XZY"){let u=a*l,p=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+M,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uu,t,Fu)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),mi.crossVectors(n,_n),mi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),mi.crossVectors(n,_n)),mi.normalize(),Mr.crossVectors(_n,mi),s[0]=mi.x,s[4]=Mr.x,s[8]=_n.x,s[1]=mi.y,s[5]=Mr.y,s[9]=_n.y,s[2]=mi.z,s[6]=Mr.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],M=n[6],m=n[10],f=n[14],w=n[3],T=n[7],y=n[11],E=n[15],b=s[0],_=s[4],S=s[8],P=s[12],L=s[1],N=s[5],F=s[9],I=s[13],z=s[2],G=s[6],W=s[10],U=s[14],$=s[3],H=s[7],j=s[11],ct=s[15];return r[0]=a*b+o*L+l*z+c*$,r[4]=a*_+o*N+l*G+c*H,r[8]=a*S+o*F+l*W+c*j,r[12]=a*P+o*I+l*U+c*ct,r[1]=h*b+d*L+u*z+p*$,r[5]=h*_+d*N+u*G+p*H,r[9]=h*S+d*F+u*W+p*j,r[13]=h*P+d*I+u*U+p*ct,r[2]=g*b+M*L+m*z+f*$,r[6]=g*_+M*N+m*G+f*H,r[10]=g*S+M*F+m*W+f*j,r[14]=g*P+M*I+m*U+f*ct,r[3]=w*b+T*L+y*z+E*$,r[7]=w*_+T*N+y*G+E*H,r[11]=w*S+T*F+y*W+E*j,r[15]=w*P+T*I+y*U+E*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],M=t[7],m=t[11],f=t[15],w=l*p-c*u,T=o*p-c*d,y=o*u-l*d,E=a*p-c*h,b=a*u-l*h,_=a*d-o*h;return e*(M*w-m*T+f*y)-n*(g*w-m*E+f*b)+s*(g*T-M*E+f*_)-r*(g*y-M*b+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],M=t[13],m=t[14],f=t[15],w=e*o-n*a,T=e*l-s*a,y=e*c-r*a,E=n*l-s*o,b=n*c-r*o,_=s*c-r*l,S=h*M-d*g,P=h*m-u*g,L=h*f-p*g,N=d*m-u*M,F=d*f-p*M,I=u*f-p*m,z=w*I-T*F+y*N+E*L-b*P+_*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/z;return t[0]=(o*I-l*F+c*N)*G,t[1]=(s*F-n*I-r*N)*G,t[2]=(M*_-m*b+f*E)*G,t[3]=(u*b-d*_-p*E)*G,t[4]=(l*L-a*I-c*P)*G,t[5]=(e*I-s*L+r*P)*G,t[6]=(m*y-g*_-f*T)*G,t[7]=(h*_-u*y+p*T)*G,t[8]=(a*F-o*L+c*S)*G,t[9]=(n*L-e*F-r*S)*G,t[10]=(g*b-M*y+f*w)*G,t[11]=(d*y-h*b-p*w)*G,t[12]=(o*P-a*N-l*S)*G,t[13]=(e*N-n*P+s*S)*G,t[14]=(M*T-g*E-m*w)*G,t[15]=(h*E-d*T+u*w)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,g=r*d,M=a*h,m=a*d,f=o*d,w=l*c,T=l*h,y=l*d,E=n.x,b=n.y,_=n.z;return s[0]=(1-(M+f))*E,s[1]=(p+y)*E,s[2]=(g-T)*E,s[3]=0,s[4]=(p-y)*b,s[5]=(1-(u+f))*b,s[6]=(m+w)*b,s[7]=0,s[8]=(g+T)*_,s[9]=(m-w)*_,s[10]=(1-(u+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Wi.set(s[0],s[1],s[2]).length(),o=Wi.set(s[4],s[5],s[6]).length(),l=Wi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cn.copy(this);let c=1/a,h=1/o,d=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,e.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Qn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,M;if(l)g=r/(a-r),M=a*r/(a-r);else if(o===Qn)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Us)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Qn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,M;if(l)g=1/(a-r),M=a/(a-r);else if(o===Qn)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===Us)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ua.prototype.isMatrix4=!0;var we=Ua,Wi=new D,Cn=new we,Uu=new D(0,0,0),Fu=new D(1,1,1),mi=new D,Mr=new D,_n=new D,bc=new we,wc=new Kn,Mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wc.setFromEuler(this),this.setFromQuaternion(wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ou=0,Qc=new D,Xi=new Kn,ri=new we,yr=new D,Ts=new D,Bu=new D,zu=new Kn,Tc=new D(1,0,0),Ec=new D(0,1,0),Ac=new D(0,0,1),Rc={type:"added"},ku={type:"removed"},qi={type:"childadded",child:null},ko={type:"childremoved",child:null},Go=!0,Vo=!0,Fn=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Mi,n=new Kn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new Kt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Go,this.matrixWorldAutoUpdate=Vo,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(Tc,t)}rotateY(t){return this.rotateOnAxis(Ec,t)}rotateZ(t){return this.rotateOnAxis(Ac,t)}translateOnAxis(t,e){return Qc.copy(t).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tc,t)}translateY(t){return this.translateOnAxis(Ec,t)}translateZ(t){return this.translateOnAxis(Ac,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Ts,yr,this.up):ri.lookAt(yr,Ts,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(ri),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rc),qi.child=t,this.dispatchEvent(qi),qi.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ku),ko.child=t,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rc),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,t,Bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Go}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Go=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vo=t}};Fn.DEFAULT_UP=new D(0,1,0);var Un=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gu={type:"move"},os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),f=this._getHandJoint(c,M);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Ai={h:0,s:0,l:0};function Ho(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=Ru(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ho(a,r,t+1/3),this.g=Ho(a,r,t),this.b=Ho(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=Uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return he.workingToColorSpace(en.copy(this),t),Math.round(oe(en.r*255,0,255))*65536+Math.round(oe(en.g*255,0,255))*256+Math.round(oe(en.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=vn){he.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(In),t.getHSL(Ai),In.s===0&&(In.h=Ai.h),Ai.s===0&&(Ai.h=In.h);let n=Uo(In.h,Ai.h,e),s=Uo(In.s,Ai.s,e),r=Uo(In.l,Ai.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new le;le.NAMES=Uh;var zs=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pn=new D,ai=new D,Wo=new D,oi=new D,Yi=new D,Zi=new D,Cc=new D,Xo=new D,qo=new D,Yo=new D,Zo=new pe,Ko=new pe,Jo=new pe,ks=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),ai.subVectors(n,e),Wo.subVectors(t,e);let a=Pn.dot(Pn),o=Pn.dot(ai),l=Pn.dot(Wo),c=ai.dot(ai),h=ai.dot(Wo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Zo.setScalar(0),Ko.setScalar(0),Jo.setScalar(0),Zo.fromBufferAttribute(t,e),Ko.fromBufferAttribute(t,n),Jo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zo,r.x),a.addScaledVector(Ko,r.y),a.addScaledVector(Jo,r.z),a}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),ai.subVectors(t,e),Pn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Pn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Yi.subVectors(s,n),Zi.subVectors(r,n),Xo.subVectors(t,n);let l=Yi.dot(Xo),c=Zi.dot(Xo);if(l<=0&&c<=0)return e.copy(n);qo.subVectors(t,s);let h=Yi.dot(qo),d=Zi.dot(qo);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Yi,a);Yo.subVectors(t,r);let p=Yi.dot(Yo),g=Zi.dot(Yo);if(g>=0&&p<=g)return e.copy(r);let M=p*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Zi,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Cc.subVectors(r,s),o=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Cc,o);let f=1/(m+M+u);return a=M*f,o=u*f,e.copy(n).addScaledVector(Yi,a).addScaledVector(Zi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(t.matrixWorld),this.union(Lr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Es),Sr.subVectors(this.max,Es),Ki.subVectors(t.a,Es),Ji.subVectors(t.b,Es),$i.subVectors(t.c,Es),!$o(Vu,Ki,Ji,$i,Sr)))return!1;gi.subVectors(Ji,Ki),_i.subVectors($i,Ji),Ri.subVectors(Ki,$i);let e=[0,-gi.z,gi.y,0,-_i.z,_i.y,0,-Ri.z,Ri.y,gi.z,0,-gi.x,_i.z,0,-_i.x,Ri.z,0,-Ri.x,-gi.y,gi.x,0,-_i.y,_i.x,0,-Ri.y,Ri.x,0];return $o(e,Ki,Ji,$i,Sr)?(br.crossVectors(gi,_i),e=[br.x,br.y,br.z],$o(e,Ki,Ji,$i,Sr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new D,new D,new D,new D,new D,new D,new D,new D],Nn=new D,Lr=new yi,Ki=new D,Ji=new D,$i=new D,gi=new D,_i=new D,Ri=new D,Es=new D,Sr=new D,br=new D,Ci=new D,Vu=[1,0,0,0,1,0,0,0,1];function $o(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ci.fromArray(i,r);let o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=t.dot(Ci),c=e.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ze=new D,wr=new Mt,Hu=0,Ze=class extends Zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ch,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?Xl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wr.fromBufferAttribute(this,e),wr.applyMatrix3(t),this.setXY(e,wr.x,wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.array)}};var ls=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cs=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var De=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wu=new yi,As=new D,jo=new D,Di=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);let e=As.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(jo)),this.expandByPoint(As.copy(t.center).sub(jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xu=0,wn=new we,tl=new Fn,ji=new D,xn=new yi,Rs=new yi,Hn=new D,Qr=new D,Tr=new D,$e=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tu(t)?cs:ls)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return tl.lookAt(t),tl.updateMatrix(),this.applyMatrix4(tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qr.addVectors(this.boundingBox.min,xn.min),Tr.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Qr),this.boundingBox.expandByPoint(Tr)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Qr.addVectors(xn.min,Rs.min),Tr.addVectors(xn.max,Rs.max),xn.expandByPoint(Qr),xn.expandByPoint(Tr)):(xn.expandByPoint(Rs.min),xn.expandByPoint(Rs.max))}xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Hn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Hn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Hn.fromBufferAttribute(o,c),l&&(ji.fromBufferAttribute(t,c),Hn.add(ji)),s=Math.max(s,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new D,l[P]=new D;let h=new D,d=new D,u=new D,p=new Mt,g=new Mt,M=new Mt,m=new D,f=new D;function w(P,L,N){c[P]=c[L]=c[N]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,L),u.fromBufferAttribute(n,N),p.fromBufferAttribute(r,P),g.fromBufferAttribute(r,L),M.fromBufferAttribute(r,N),d.sub(h),u.sub(h),g.sub(p),M.sub(p);let F=1/(g.x*M.y-M.x*g.y);isFinite(F)&&(m.copy(d).multiplyScalar(M.y).addScaledVector(u,-g.y).multiplyScalar(F),f.copy(u).multiplyScalar(g.x).addScaledVector(d,-M.x).multiplyScalar(F),o[P].add(m),o[L].add(m),o[N].add(m),l[P].add(f),l[L].add(f),l[N].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,L=T.length;P<L;++P){let N=T[P],F=N.start,I=N.count;for(let z=F,G=Math.min(t.count,F+I);z<G;z+=3)w(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new D,E=new D,b=new D,_=new D;function S(P){b.fromBufferAttribute(s,P),_.copy(b);let L=o[P];y.copy(L),y.sub(b.multiplyScalar(b.dot(L))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),E.crossVectors(_,L);let F=E.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,F)}for(let P=0,L=n.count;P<L;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),M=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Hn.fromBufferAttribute(t,e),Hn.normalize(),t.setXYZ(e,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new Ze(u,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var el=new D,qu=new D,Yu=new Kt,Dn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=el.subVectors(n,e).cross(qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(el),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yu.getNormalMatrix(t),s=this.coplanarPoint(el).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zu=0,Li=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=vs,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=Ll,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ci=new D,nl=new D,Er=new D,Ar=new D,Gs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nl.copy(t).add(e).multiplyScalar(.5),Er.copy(e).sub(t).normalize(),Ar.copy(this.origin).sub(nl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Er),o=Ar.dot(this.direction),l=-Ar.dot(Er),c=Ar.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let M=1/h;d*=M,u*=M,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(nl).addScaledVector(Er,u),p}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,p=t.z-a.z,g=e.x-a.x,M=e.y-a.y,m=e.z-a.z,f=n.x-a.x,w=n.y-a.y,T=n.z-a.z,y=Math.abs(l),E=Math.abs(c),b=Math.abs(h),_,S,P,L,N,F,I,z,G,W,U,$;if(y>=E&&y>=b?(P=l,F=d,G=g,$=f,l>=0?(_=c,S=h,L=u,N=p,I=M,z=m,W=w,U=T):(_=h,S=c,L=p,N=u,I=m,z=M,W=T,U=w)):E>=b?(P=c,F=u,G=M,$=w,c>=0?(_=h,S=l,L=p,N=d,I=m,z=g,W=T,U=f):(_=l,S=h,L=d,N=p,I=g,z=m,W=f,U=T)):(P=h,F=p,G=m,$=T,h>=0?(_=l,S=c,L=d,N=u,I=g,z=M,W=f,U=w):(_=c,S=l,L=u,N=d,I=M,z=g,W=w,U=f)),P===0)return null;let H=_/P,j=S/P,ct=1/P,bt=L-H*F,Gt=N-j*F,X=I-H*G,ft=z-j*G,Et=W-H*$,zt=U-j*$,Lt=Et*ft-zt*X,Bt=bt*zt-Gt*Et,ye=X*Gt-ft*bt;if(s){if(Lt<0||Bt<0||ye<0)return null}else if((Lt<0||Bt<0||ye<0)&&(Lt>0||Bt>0||ye>0))return null;let Ft=Lt+Bt+ye;if(Ft===0)return null;let Jt=ct*(Lt*F+Bt*G+ye*$);return(Ft>0?Jt<0:Jt>0)?null:this.at(Jt/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hs=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ic=new we,Ii=new Gs,Rr=new Di,Pc=new D,Cr=new D,Ir=new D,Pr=new D,Nc=new D,Dc=new D,Uc=new D,Nr=new Mt,Dr=new Mt,Ur=new Mt,il=new pe,Fr=new pe,Fc=new D,Or=new D,Le=class extends Fn{constructor(t=new $e,e=new hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Fr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(il.fromBufferAttribute(a[c],e),o?Fr.addScaledVector(il,d):Fr.addScaledVector(il.sub(n),d))}n.add(Fr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),Ii.copy(t.ray).recast(t.near),!(Rr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Rr,Pc)===null||Ii.origin.distanceToSquared(Pc)>(t.far-t.near)**2))&&(Ic.copy(r).invert(),Ii.copy(t.ray).applyMatrix4(Ic),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let m=u[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,E=T;y<E;y+=3){let b=o.getX(y),_=o.getX(y+1),S=o.getX(y+2);s=Br(this,f,t,n,c,h,d,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=g,f=M;m<f;m+=3){let w=o.getX(m),T=o.getX(m+1),y=o.getX(m+2);s=Br(this,a,t,n,c,h,d,w,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let m=u[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,E=T;y<E;y+=3){let b=y,_=y+1,S=y+2;s=Br(this,f,t,n,c,h,d,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=g,f=M;m<f;m+=3){let w=m,T=m+1,y=m+2;s=Br(this,a,t,n,c,h,d,w,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ku(i,t,e,n,s,r,a,o){let l;if(t.side===hn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Jn,o),l===null)return null;Or.copy(o),Or.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Or);return c<e.near||c>e.far?null:{distance:c,point:Or.clone(),object:i}}function Br(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Cr),i.getVertexAttribute("position",l,Ir),i.getVertexAttribute("position",c,Pr);let h=Ku(i,t,e,n,Cr,Ir,Pr,Fc);if(h){let d=new D;ks.getBarycoord(Fc,Cr,Ir,Pr,d),s&&(i.getVertexAttribute("uv",o,Nr),i.getVertexAttribute("uv",l,Dr),i.getVertexAttribute("uv",c,Ur),h.uv=new Mt().addScaledVector(Nr,d.x).addScaledVector(Dr,d.y).addScaledVector(Ur,d.z)),r&&(i.getVertexAttribute("uv1",o,Nr),i.getVertexAttribute("uv1",l,Dr),i.getVertexAttribute("uv1",c,Ur),h.uv1=new Mt().addScaledVector(Nr,d.x).addScaledVector(Dr,d.y).addScaledVector(Ur,d.z)),a&&(i.getVertexAttribute("normal",o,Nc),i.getVertexAttribute("normal",l,Dc),i.getVertexAttribute("normal",c,Uc),h.normal=new D().addScaledVector(Nc,d.x).addScaledVector(Dc,d.y).addScaledVector(Uc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};ks.getNormal(Cr,Ir,Pr,u.normal),h.face=u,h.barycoord=d}return h}var ua=class extends Ke{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ae,h=Ae,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var us=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Pi=new Di,Ju=new Mt(.5,.5),zr=new D,Ui=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],g=r[8],M=r[9],m=r[10],f=r[11],w=r[12],T=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,p-h,f-g,E-w).normalize(),s[1].setComponents(c+a,p+h,f+g,E+w).normalize(),s[2].setComponents(c+o,p+d,f+M,E+T).normalize(),s[3].setComponents(c-o,p-d,f-M,E-T).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,p-u,f-m,E-y).normalize();else if(s[4].setComponents(c-l,p-u,f-m,E-y).normalize(),e===Qn)s[5].setComponents(c+l,p+u,f+m,E+y).normalize();else if(e===Us)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){Pi.center.set(0,0,0);let e=Ju.distanceTo(t.center);return Pi.radius=.7071067811865476+e,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zr.x=s.normal.x>0?t.max.x:t.min.x,zr.y=s.normal.y>0?t.max.y:t.min.y,zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oc=new we,da=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Oc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(Oc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var fa=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bc=new we,ul=new Gs,kr=new Di,Gr=new D,Vs=class extends Fn{constructor(t=new $e,e=new fa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,t.ray.intersectsSphere(kr)===!1)return;Bc.copy(s).invert(),ul.copy(t.ray).applyMatrix4(Bc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,M=p;g<M;g++){let m=c.getX(g);Gr.fromBufferAttribute(d,m),zc(Gr,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,M=p;g<M;g++)Gr.fromBufferAttribute(d,g),zc(Gr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zc(i,t,e,n,s,r,a){let o=ul.distanceSqToPoint(i);if(o<e){let l=new D;ul.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Hs=class extends Ke{constructor(t=[],e=fi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ds=class extends Ke{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends Ke{constructor(t,e,n=On,s,r,a,o=Ae,l=Ae,c,h=Yn,d=1){if(h!==Yn&&h!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new as(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ws=class extends ui{constructor(t,e=On,n=fi,s,r,a=Ae,o=Ae,l,c=Yn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xs=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fn=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(d,2));function g(M,m,f,w,T,y,E,b,_,S,P){let L=y/_,N=E/S,F=y/2,I=E/2,z=b/2,G=_+1,W=S+1,U=0,$=0,H=new D;for(let j=0;j<W;j++){let ct=j*N-I;for(let bt=0;bt<G;bt++){let Gt=bt*L-F;H[M]=Gt*w,H[m]=ct*T,H[f]=z,c.push(H.x,H.y,H.z),H[M]=0,H[m]=0,H[f]=b>0?1:-1,h.push(H.x,H.y,H.z),d.push(bt/_),d.push(1-j/S),U+=1}}for(let j=0;j<S;j++)for(let ct=0;ct<_;ct++){let bt=u+ct+G*j,Gt=u+ct+G*(j+1),X=u+(ct+1)+G*(j+1),ft=u+(ct+1)+G*j;l.push(bt,Gt,ft),l.push(Gt,X,ft),$+=6}o.addGroup(p,$,P),p+=$,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qs=class i extends $e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],g=0,M=[],m=n/2,f=0;w(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(p,2));function w(){let y=new D,E=new D,b=0,_=(e-t)/n;for(let S=0;S<=r;S++){let P=[],L=S/r,N=L*(e-t)+t;for(let F=0;F<=s;F++){let I=F/s,z=I*l+o,G=Math.sin(z),W=Math.cos(z);E.x=N*G,E.y=-L*n+m,E.z=N*W,d.push(E.x,E.y,E.z),y.set(G,_,W).normalize(),u.push(y.x,y.y,y.z),p.push(I,1-L),P.push(g++)}M.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let L=M[P][S],N=M[P+1][S],F=M[P+1][S+1],I=M[P][S+1];(t>0||P!==0)&&(h.push(L,N,I),b+=3),(e>0||P!==r-1)&&(h.push(N,F,I),b+=3)}c.addGroup(f,b,0),f+=b}function T(y){let E=g,b=new Mt,_=new D,S=0,P=y===!0?t:e,L=y===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*L,0),u.push(0,L,0),p.push(.5,.5),g++;let N=g;for(let F=0;F<=s;F++){let z=F/s*l+o,G=Math.cos(z),W=Math.sin(z);_.x=P*W,_.y=m*L,_.z=P*G,d.push(_.x,_.y,_.z),u.push(0,L,0),b.x=G*.5+.5,b.y=W*.5*L+.5,p.push(b.x,b.y),g++}for(let F=0;F<s;F++){let I=E+F,z=N+F;y===!0?h.push(z,z+1,I):h.push(z+1,z,I),S+=3}c.addGroup(f,S,y===!0?1:2),f+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Mt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new we;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(oe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(oe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fs=class extends yn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pa=class extends fs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ql(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var kc=new D,Gc=new D,sl=new ql,rl=new ql,al=new ql,ma=class extends yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Gc.subVectors(s[0],s[1]).add(s[0]),c=Gc);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(kc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),M=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),sl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,M,m),rl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,M,m),al.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,M,m)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),rl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),al.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(sl.calc(l),rl.calc(l),al.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function $u(i,t){let e=1-i;return e*e*t}function ju(i,t){return 2*(1-i)*i*t}function td(i,t){return i*i*t}function Is(i,t,e,n){return $u(i,t)+ju(i,e)+td(i,n)}function ed(i,t){let e=1-i;return e*e*e*t}function nd(i,t){let e=1-i;return 3*e*e*i*t}function id(i,t){return 3*(1-i)*i*i*t}function sd(i,t){return i*i*i*t}function Ps(i,t,e,n,s){return ed(i,t)+nd(i,e)+id(i,n)+sd(i,s)}var Ys=class extends yn{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ps(t,s.x,r.x,a.x,o.x),Ps(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends yn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ps(t,s.x,r.x,a.x,o.x),Ps(t,s.y,r.y,a.y,o.y),Ps(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zs=class extends yn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends yn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ks=class extends yn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Is(t,s.x,r.x,a.x),Is(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends yn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Is(t,s.x,r.x,a.x),Is(t,s.y,r.y,a.y),Is(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Js=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Vc(o,l.x,c.x,h.x,d.x),Vc(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},dl=Object.freeze({__proto__:null,ArcCurve:pa,CatmullRomCurve3:ma,CubicBezierCurve:Ys,CubicBezierCurve3:ga,EllipseCurve:fs,LineCurve:Zs,LineCurve3:_a,QuadraticBezierCurve:Ks,QuadraticBezierCurve3:xa,SplineCurve:Js}),va=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new dl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},di=class extends va{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Zs(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ks(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ys(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Js(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new fs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fi=class extends di{constructor(t){super(t),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new di().fromJSON(s))}return this}};function rd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Fh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=hd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let p=i[u],g=i[u+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return $s(r,a,e,o,l,c,0),a}function Fh(i,t,e,n,s){let r;if(s===yd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Hc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Hc(a/n|0,i[a],i[a+1],r);return r&&ps(r,r.next)&&(tr(r),r=r.next),r}function Oi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ps(e,e.next)||Ee(e.prev,e,e.next)===0)){if(tr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $s(i,t,e,n,s,r,a){if(!i)return;!a&&r&&md(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?od(i,n,s,r):ad(i)){t.push(l.i,i.i,c.i),tr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ld(Oi(i),t),$s(i,t,e,n,s,r,2)):a===2&&cd(i,t,e,n,s,r):$s(Oi(i),t,e,n,s,r,1);break}}}function ad(i){let t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&Cs(s,o,r,l,a,c,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function od(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ee(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),g=Math.min(h,d,u),M=Math.max(o,l,c),m=Math.max(h,d,u),f=fl(p,g,t,e,n),w=fl(M,m,t,e,n),T=i.prevZ,y=i.nextZ;for(;T&&T.z>=f&&y&&y.z<=w;){if(T.x>=p&&T.x<=M&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Cs(o,h,l,d,c,u,T.x,T.y)&&Ee(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=p&&y.x<=M&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Cs(o,h,l,d,c,u,y.x,y.y)&&Ee(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=f;){if(T.x>=p&&T.x<=M&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Cs(o,h,l,d,c,u,T.x,T.y)&&Ee(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=w;){if(y.x>=p&&y.x<=M&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Cs(o,h,l,d,c,u,y.x,y.y)&&Ee(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ld(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ps(n,s)&&Bh(n,e,e.next,s)&&js(n,s)&&js(s,n)&&(t.push(n.i,e.i,s.i),tr(e),tr(e.next),e=i=s),e=e.next}while(e!==i);return Oi(e)}function cd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xd(a,o)){let l=zh(a,o);a=Oi(a,a.next),l=Oi(l,l.next),$s(a,t,e,n,s,r,0),$s(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function hd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Fh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_d(c))}s.sort(ud);for(let r=0;r<s.length;r++)e=dd(s[r],e);return e}function ud(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function dd(i,t){let e=fd(i,t);if(!e)return t;let n=zh(e,i);return Oi(n,n.next),Oi(e,e.next)}function fd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ps(i,e))return e;do{if(ps(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Oh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);js(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&pd(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function pd(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function md(i,t,e,n){let s=i;do s.z===0&&(s.z=fl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gd(s)}function gd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function fl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _d(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Oh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Cs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Oh(i,t,e,n,s,r,a,o)}function xd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vd(i,t)&&(js(i,t)&&js(t,i)&&Md(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||ps(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ps(i,t){return i.x===t.x&&i.y===t.y}function Bh(i,t,e,n){let s=Hr(Ee(i,t,e)),r=Hr(Ee(i,t,n)),a=Hr(Ee(e,n,i)),o=Hr(Ee(e,n,t));return!!(s!==r&&a!==o||s===0&&Vr(i,e,t)||r===0&&Vr(i,n,t)||a===0&&Vr(e,i,n)||o===0&&Vr(e,t,n))}function Vr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Hr(i){return i>0?1:i<0?-1:0}function vd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Bh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function js(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function Md(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zh(i,t){let e=pl(i.i,i.x,i.y),n=pl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hc(i,t,e,n){let s=pl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ml=class{static triangulate(t,e,n=2){return rd(t,e,n)}},vi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Wc(t),Xc(n,t);let a=t.length;e.forEach(Wc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Xc(n,e[l]);let o=ml.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Xc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ms=class i extends $e{constructor(t=new Fi([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new De(s,3)),this.setAttribute("uv",new De(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Ld,T,y=!1,E,b,_,S;if(f){T=f.getSpacedPoints(h),y=!0,u=!1;let tt=f.isCatmullRomCurve3?f.closed:!1;E=f.computeFrenetFrames(h,tt),b=new D,_=new D,S=new D}u||(m=0,p=0,g=0,M=0);let P=o.extractPoints(c),L=P.shape,N=P.holes;!vi.isClockWise(L)&&(L=L.reverse());for(let tt=0,gt=N.length;tt<gt;tt++){let dt=N[tt];vi.isClockWise(dt)&&(N[tt]=dt.reverse())}function I(tt){let dt=10000000000000001e-36,At=tt[0];for(let yt=1;yt<=tt.length;yt++){let kt=yt%tt.length,pt=tt[kt],ee=pt.x-At.x,ne=pt.y-At.y,ce=ee*ee+ne*ne,C=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(At.x),Math.abs(At.y)),Re=dt*C*C;if(ce<=Re){tt.splice(kt,1),yt--;continue}At=pt}}I(L),N.forEach(I);let z=N.length,G=L;for(let tt=0;tt<z;tt++){let gt=N[tt];L=L.concat(gt)}function W(tt,gt,dt){return gt||Yt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(gt,dt)}let U=L.length;function $(tt,gt,dt){let At,yt,kt,pt=tt.x-gt.x,ee=tt.y-gt.y,ne=dt.x-tt.x,ce=dt.y-tt.y,C=pt*pt+ee*ee,Re=pt*ce-ee*ne;if(Math.abs(Re)>Number.EPSILON){let ie=Math.sqrt(C),Dt=Math.sqrt(ne*ne+ce*ce),rt=gt.x-ee/ie,xe=gt.y+pt/ie,Pt=dt.x-ce/Dt,Xt=dt.y+ne/Dt,Q=((Pt-rt)*ce-(Xt-xe)*ne)/(pt*ce-ee*ne);At=rt+pt*Q-tt.x,yt=xe+ee*Q-tt.y;let x=At*At+yt*yt;if(x<=2)return new Mt(At,yt);kt=Math.sqrt(x/2)}else{let ie=!1;pt>Number.EPSILON?ne>Number.EPSILON&&(ie=!0):pt<-Number.EPSILON?ne<-Number.EPSILON&&(ie=!0):Math.sign(ee)===Math.sign(ce)&&(ie=!0),ie?(At=-ee,yt=pt,kt=Math.sqrt(C)):(At=pt,yt=ee,kt=Math.sqrt(C/2))}return new Mt(At/kt,yt/kt)}let H=[];for(let tt=0,gt=G.length,dt=gt-1,At=tt+1;tt<gt;tt++,dt++,At++)dt===gt&&(dt=0),At===gt&&(At=0),H[tt]=$(G[tt],G[dt],G[At]);let j=[],ct,bt=H.concat();for(let tt=0,gt=z;tt<gt;tt++){let dt=N[tt];ct=[];for(let At=0,yt=dt.length,kt=yt-1,pt=At+1;At<yt;At++,kt++,pt++)kt===yt&&(kt=0),pt===yt&&(pt=0),ct[At]=$(dt[At],dt[kt],dt[pt]);j.push(ct),bt=bt.concat(ct)}let Gt;if(m===0)Gt=vi.triangulateShape(G,N);else{let tt=[],gt=[];for(let dt=0;dt<m;dt++){let At=dt/m,yt=p*Math.cos(At*Math.PI/2),kt=g*Math.sin(At*Math.PI/2)+M;for(let pt=0,ee=G.length;pt<ee;pt++){let ne=W(G[pt],H[pt],kt);Bt(ne.x,ne.y,-yt),At===0&&tt.push(ne)}for(let pt=0,ee=z;pt<ee;pt++){let ne=N[pt];ct=j[pt];let ce=[];for(let C=0,Re=ne.length;C<Re;C++){let ie=W(ne[C],ct[C],kt);Bt(ie.x,ie.y,-yt),At===0&&ce.push(ie)}At===0&&gt.push(ce)}}Gt=vi.triangulateShape(tt,gt)}let X=Gt.length,ft=g+M;for(let tt=0;tt<U;tt++){let gt=u?W(L[tt],bt[tt],ft):L[tt];y?(_.copy(E.normals[0]).multiplyScalar(gt.x),b.copy(E.binormals[0]).multiplyScalar(gt.y),S.copy(T[0]).add(_).add(b),Bt(S.x,S.y,S.z)):Bt(gt.x,gt.y,0)}for(let tt=1;tt<=h;tt++)for(let gt=0;gt<U;gt++){let dt=u?W(L[gt],bt[gt],ft):L[gt];y?(_.copy(E.normals[tt]).multiplyScalar(dt.x),b.copy(E.binormals[tt]).multiplyScalar(dt.y),S.copy(T[tt]).add(_).add(b),Bt(S.x,S.y,S.z)):Bt(dt.x,dt.y,d/h*tt)}for(let tt=m-1;tt>=0;tt--){let gt=tt/m,dt=p*Math.cos(gt*Math.PI/2),At=g*Math.sin(gt*Math.PI/2)+M;for(let yt=0,kt=G.length;yt<kt;yt++){let pt=W(G[yt],H[yt],At);Bt(pt.x,pt.y,d+dt)}for(let yt=0,kt=N.length;yt<kt;yt++){let pt=N[yt];ct=j[yt];for(let ee=0,ne=pt.length;ee<ne;ee++){let ce=W(pt[ee],ct[ee],At);y?Bt(ce.x,ce.y+T[h-1].y,T[h-1].x+dt):Bt(ce.x,ce.y,d+dt)}}}Et(),zt();function Et(){let tt=s.length/3;if(u){let gt=0,dt=U*gt;for(let At=0;At<X;At++){let yt=Gt[At];ye(yt[2]+dt,yt[1]+dt,yt[0]+dt)}gt=h+m*2,dt=U*gt;for(let At=0;At<X;At++){let yt=Gt[At];ye(yt[0]+dt,yt[1]+dt,yt[2]+dt)}}else{for(let gt=0;gt<X;gt++){let dt=Gt[gt];ye(dt[2],dt[1],dt[0])}for(let gt=0;gt<X;gt++){let dt=Gt[gt];ye(dt[0]+U*h,dt[1]+U*h,dt[2]+U*h)}}n.addGroup(tt,s.length/3-tt,0)}function zt(){let tt=s.length/3,gt=0;Lt(G,gt),gt+=G.length;for(let dt=0,At=N.length;dt<At;dt++){let yt=N[dt];Lt(yt,gt),gt+=yt.length}n.addGroup(tt,s.length/3-tt,1)}function Lt(tt,gt){let dt=tt.length;for(;--dt>=0;){let At=dt,yt=dt-1;yt<0&&(yt=tt.length-1);for(let kt=0,pt=h+m*2;kt<pt;kt++){let ee=U*kt,ne=U*(kt+1),ce=gt+At+ee,C=gt+yt+ee,Re=gt+yt+ne,ie=gt+At+ne;Ft(ce,C,Re,ie)}}}function Bt(tt,gt,dt){l.push(tt),l.push(gt),l.push(dt)}function ye(tt,gt,dt){Jt(tt),Jt(gt),Jt(dt);let At=s.length/3,yt=w.generateTopUV(n,s,At-3,At-2,At-1);ae(yt[0]),ae(yt[1]),ae(yt[2])}function Ft(tt,gt,dt,At){Jt(tt),Jt(gt),Jt(At),Jt(gt),Jt(dt),Jt(At);let yt=s.length/3,kt=w.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);ae(kt[0]),ae(kt[1]),ae(kt[3]),ae(kt[1]),ae(kt[2]),ae(kt[3])}function Jt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function ae(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Sd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dl[s.type]().fromJSON(s)),new i(n,t.options)}},Ld={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Mt(r,a),new Mt(o,l),new Mt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],M=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Mt(a,1-l),new Mt(c,1-d),new Mt(u,1-g),new Mt(M,1-f)]:[new Mt(o,1-l),new Mt(h,1-d),new Mt(p,1-g),new Mt(m,1-f)]}};function Sd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Tn=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,p=[],g=[],M=[],m=[];for(let f=0;f<h;f++){let w=f*u-a;for(let T=0;T<c;T++){let y=T*d-r;g.push(y,-w,0),M.push(0,0,1),m.push(T/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){let T=w+c*f,y=w+c*(f+1),E=w+1+c*(f+1),b=w+1+c*f;p.push(T,y,b),p.push(y,E,b)}this.setIndex(p),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(M,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Gi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(qc(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(qc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=Gi(i[e]);for(let s in n)t[s]=n[s]}return t}function qc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var kh={clone:Gi,merge:sn},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(s.value);break;case"v2":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ma=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ya=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},La=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Si=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sa=class extends Si{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ll,endingEnd:ll}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cl:r=t,o=2*e-n;break;case hl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cl:a=t,l=2*n-e;break;case hl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),M=g*g,m=M*g,f=-u*m+2*u*M-u*g,w=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*g+1,T=(-1-p)*m+(1.5+p)*M+.5*g,y=p*m-p*M;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+w*a[c+E]+T*a[l+E]+y*a[d+E];return r}},ba=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},wa=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qa=class extends Si{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),M=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*g;return r}let u=o*2,p=t-1;for(let g=0;g!==o;++g){let M=a[c+g],m=a[l+g],f=p*u+g*2,w=d[f],T=d[f+1],y=t*u+g*2,E=h[y],b=h[y+1],_=Ed(n,e,w,E,s);r[g]=Gh(_,M,T,b,m)}return r}};function Gh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Td(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ed(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Gh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Td(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ts(e,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ts(t.times,Array),values:ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Wr(t.settings)&&(n.settings={inTangents:ts(t.settings.inTangents,Array),outTangents:ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ns:e=this.InterpolantFactoryMethodDiscrete;break;case aa:e=this.InterpolantFactoryMethodLinear;break;case Zr:e=this.InterpolantFactoryMethodSmooth;break;case ol:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return aa;case this.InterpolantFactoryMethodSmooth:return Zr;case this.InterpolantFactoryMethodBezier:return ol}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Wr(this.settings)&&(Yc(this.settings.inTangents,t),Yc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Wr(this.settings)&&(Zc(this.settings.inTangents,t),Zc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Au(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let M=e[d+g];if(M!==e[u+g]||M!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Wr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Zc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=aa;var bi=class extends Ln{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Ns;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="color";var Ea=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Ea.prototype.ValueTypeName="number";var Aa=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},er=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends Ln{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Ns;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="vector";var Ca=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vh=new Ca,Ia=class{constructor(t){this.manager=t!==void 0?t:Vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=new D,qr=new Kn,Wn=new D,nr=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xr,qr,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xr,qr,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Xr,qr,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xr,qr,Wn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xi=new D,Kc=new Mt,Jc=new Mt,ln=class extends nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Kc,Jc),e.subVectors(Jc,Kc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Do*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pa=class extends nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ir=class extends $e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var es=-90,ns=1,gs=class extends Fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(es,ns,t,e);s.layers=this.layers,this.add(s);let r=new ln(es,ns,t,e);r.layers=this.layers,this.add(r);let a=new ln(es,ns,t,e);a.layers=this.layers,this.add(a);let o=new ln(es,ns,t,e);o.layers=this.layers,this.add(o);let l=new ln(es,ns,t,e);l.layers=this.layers,this.add(l);let c=new ln(es,ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Na=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zl="\\[\\]\\.:\\/",Ad=new RegExp("["+Zl+"]","g"),Kl="[^"+Zl+"]",Rd="[^"+Zl.replace("\\.","")+"]",Cd=/((?:WC+[\/:])*)/.source.replace("WC",Kl),Id=/(WCOD+)?/.source.replace("WCOD",Rd),Pd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),Nd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),Dd=new RegExp("^"+Cd+Id+Pd+Nd+"$"),Ud=["material","materials","bones","map"],Yr=["__proto__","constructor","prototype"],gl=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ad,"")}static parseTrackName(t){let e=Dd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ud.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yr.includes(n)||Yr.includes(e.objectIndex)||Yr.includes(s)||Yr.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=gl;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z1=new Float32Array(1);var nc=class nc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};nc.prototype.isMatrix2=!0;var _l=nc,$c=new Mt,Da=class{constructor(t=new Mt(1/0,1/0),e=new Mt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$c.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$c).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var _s=class{constructor(){this.type="ShapePath",this.color=new le,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new di,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,d=c.length;for(let u=0,p=d-1;u<d;p=u++){let g=c[u],M=c[p];g.y>l.y!=M.y>l.y&&l.x<(M.x-g.x)*(l.y-g.y)/(M.y-g.y)+g.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new Mt);if(t(h,l))return h;let d=h.y,u=[],p=l.length;for(let g=0;g<p;g++){let M=l[g],m=l[(g+1)%p];if(M.y>d!=m.y>d){let f=M.x+(d-M.y)*(m.x-M.x)/(m.y-M.y);u.push(f)}}return u.length>1&&(u.sort((g,M)=>g-M),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Zt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=vi.area(c);if(h===0)continue;let d=new Da;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Fi;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new di;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function Jl(i,t,e,n){let s=Fd(n);switch(e){case Fl:return i*t;case Bl:return i*t/s.components*s.byteLength;case ka:return i*t/s.components*s.byteLength;case Ei:return i*t*2/s.components*s.byteLength;case Ga:return i*t*2/s.components*s.byteLength;case Ol:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case Va:return i*t*4/s.components*s.byteLength;case or:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:case qa:return Math.max(i,16)*Math.max(t,8)/4;case Ha:case Xa:return Math.max(i,8)*Math.max(t,8)/2;case Ya:case Za:case Ja:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:case ur:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case io:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ho:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mo:case go:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xo:case vo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dr:case Mo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fd(i){switch(i){case Sn:case Pl:return{byteLength:1,components:1};case Ms:case Nl:case Bn:return{byteLength:2,components:1};case Ba:case za:return{byteLength:2,components:4};case On:case Oa:case pn:return{byteLength:4,components:1};case Dl:case Ul:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function uu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wd(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let M=u[p],m=u[g];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++p,u[p]=m)}u.length=p+1;for(let g=0,M=u.length;g<M;g++){let m=u[g];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Xd=`#ifdef USE_ALPHAHASH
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
#endif`,wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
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
}`,w0=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Xd,alphahash_pars_fragment:qd,alphamap_fragment:Yd,alphamap_pars_fragment:Zd,alphatest_fragment:Kd,alphatest_pars_fragment:Jd,aomap_fragment:$d,aomap_pars_fragment:jd,batching_pars_vertex:tf,batching_vertex:ef,begin_vertex:nf,beginnormal_vertex:sf,bsdfs:rf,iridescence_fragment:af,bumpmap_pars_fragment:of,clipping_planes_fragment:lf,clipping_planes_pars_fragment:cf,clipping_planes_pars_vertex:hf,clipping_planes_vertex:uf,color_fragment:df,color_pars_fragment:ff,color_pars_vertex:pf,color_vertex:mf,common:gf,defaultnormal_vertex:_f,displacementmap_pars_vertex:xf,displacementmap_vertex:vf,emissivemap_fragment:Mf,emissivemap_pars_fragment:yf,colorspace_fragment:Lf,colorspace_pars_fragment:Sf,envmap_fragment:bf,envmap_common_pars_fragment:wf,envmap_pars_fragment:Qf,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Of,envmap_vertex:Ef,fog_vertex:Af,fog_pars_vertex:Rf,fog_fragment:Cf,fog_pars_fragment:If,gradientmap_pars_fragment:Pf,lightmap_pars_fragment:Nf,lights_lambert_fragment:Df,lights_lambert_pars_fragment:Uf,lights_pars_begin:Ff,lights_toon_fragment:Bf,lights_toon_pars_fragment:zf,lights_phong_fragment:kf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Hf,lights_fragment_begin:Wf,lights_fragment_maps:Xf,lights_fragment_end:qf,lightprobes_pars_fragment:Yf,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:Kf,logdepthbuf_pars_vertex:Jf,logdepthbuf_vertex:$f,map_fragment:jf,map_pars_fragment:tp,map_particle_fragment:ep,map_particle_pars_fragment:np,metalnessmap_fragment:ip,metalnessmap_pars_fragment:sp,morphinstance_vertex:rp,morphcolor_vertex:ap,morphnormal_vertex:op,morphtarget_pars_vertex:lp,morphtarget_vertex:cp,normal_fragment_begin:hp,normal_fragment_maps:up,normal_pars_fragment:dp,normal_pars_vertex:fp,normal_vertex:pp,normalmap_pars_fragment:mp,clearcoat_normal_fragment_begin:gp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:xp,iridescence_pars_fragment:vp,opaque_fragment:Mp,packing:yp,premultiplied_alpha_fragment:Lp,project_vertex:Sp,dithering_fragment:bp,dithering_pars_fragment:wp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:Tp,shadowmap_pars_fragment:Ep,shadowmap_pars_vertex:Ap,shadowmap_vertex:Rp,shadowmask_pars_fragment:Cp,skinbase_vertex:Ip,skinning_pars_vertex:Pp,skinning_vertex:Np,skinnormal_vertex:Dp,specularmap_fragment:Up,specularmap_pars_fragment:Fp,tonemapping_fragment:Op,tonemapping_pars_fragment:Bp,transmission_fragment:zp,transmission_pars_fragment:kp,uv_pars_fragment:Gp,uv_pars_vertex:Vp,uv_vertex:Hp,worldpos_vertex:Wp,background_vert:Xp,background_frag:qp,backgroundCube_vert:Yp,backgroundCube_frag:Zp,cube_vert:Kp,cube_frag:Jp,depth_vert:$p,depth_frag:jp,distance_vert:t0,distance_frag:e0,equirect_vert:n0,equirect_frag:i0,linedashed_vert:s0,linedashed_frag:r0,meshbasic_vert:a0,meshbasic_frag:o0,meshlambert_vert:l0,meshlambert_frag:c0,meshmatcap_vert:h0,meshmatcap_frag:u0,meshnormal_vert:d0,meshnormal_frag:f0,meshphong_vert:p0,meshphong_frag:m0,meshphysical_vert:g0,meshphysical_frag:_0,meshtoon_vert:x0,meshtoon_frag:v0,points_vert:M0,points_frag:y0,shadow_vert:L0,shadow_frag:S0,sprite_vert:b0,sprite_frag:w0},mr=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Bi});r.uniforms.tEquirect.value=e;let a=new Le(s,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=cn),new gs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},bo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new gs(1,10,null),this._boxMesh=new Le(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===fi||t.mapping===Ti?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wo(i,t,e){return new mr(i,{minFilter:pi,generateMipmaps:t,type:Bn,colorSpace:Ni,depthBuffer:e})}function Ss(i,t,e){return new He({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:hn,blending:Bi,depthTest:!1,depthWrite:!1})}function Hh(i){return Ss(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wh(i){return Ss(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Q0=256,Xh=256,T0=512,rc=class{constructor(t){this._cubeMapGenerator=new bo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yo(6/r),16),Q0),o=Math.min(2*a,Xh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wo(a,!1,!1),n.texture.minFilter=cn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=E0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===fi||t.mapping===Ti?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(yo(s),Xh),T0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function E0(){return Ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ti={basic:{uniforms:sn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:sn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:sn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:sn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:sn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new le(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:sn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:sn([Tt.points,Tt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:sn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:sn([Tt.common,Tt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:sn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:sn([Tt.sprite,Tt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:sn([Tt.common,Tt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:sn([Tt.lights,Tt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};ti.physical={uniforms:sn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Lo={r:0,b:0,g:0},A0=new we,du=new Kt;du.set(-1,0,0,0,1,0,0,0,1);function R0(i,t,e,n,s,r){let a=new le(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,g=null;function M(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let _=b.mapping;(_===fi||_===Ti||_===rr||_===ar)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=t.get(b)}return b}function m(E){let b=E.background,_=p.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(E,_));let S=E.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==S){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new rc(i)),_.renderTarget=g.fromTexture(b,S,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function f(E){let b=!1,_=M(E);_===null?T(a,o):_&&_.isColor&&(T(_,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(E,b){let _=M(b);_&&_.isCubeTexture?(c===void 0&&(c=new Le(new fn(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Gi(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(du),c.material.toneMapped=he.getTransfer(_.colorSpace)!==me,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Le(new Tn(2,2),new He({name:"BackgroundMaterial",uniforms:Gi(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=he.getTransfer(_.colorSpace)!==me,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,b){E.getRGB(Lo,Yl(i)),e.buffers.color.setClear(Lo.r,Lo.g,Lo.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:f,addToRenderList:w,dispose:y}}function C0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,F,I,z,G){let W=!1,U=d(N,z,I,F);r!==U&&(r=U,c(r.object)),W=p(N,z,I,G),W&&g(N,z,I,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(N,F,I,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,F,I,z){let G=z.wireframe===!0,W=n[F.id];W===void 0&&(W={},n[F.id]=W);let U=N.isInstancedMesh===!0?N.id:0,$=W[U];$===void 0&&($={},W[U]=$);let H=$[I.id];H===void 0&&(H={},$[I.id]=H);let j=H[G];return j===void 0&&(j=u(l()),H[G]=j),j}function u(N){let F=[],I=[],z=[];for(let G=0;G<e;G++)F[G]=0,I[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:z,object:N,attributes:{},index:null}}function p(N,F,I,z){let G=r.attributes,W=F.attributes,U=0,$=I.getAttributes();for(let H in $)if($[H].location>=0){let ct=G[H],bt=W[H];if(bt===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(bt=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(bt=N.instanceColor)),ct===void 0||ct.attribute!==bt||bt&&ct.data!==bt.data)return!0;U++}return r.attributesNum!==U||r.index!==z}function g(N,F,I,z){let G={},W=F.attributes,U=0,$=I.getAttributes();for(let H in $)if($[H].location>=0){let ct=W[H];ct===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(ct=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(ct=N.instanceColor));let bt={};bt.attribute=ct,ct&&ct.data&&(bt.data=ct.data),G[H]=bt,U++}r.attributes=G,r.attributesNum=U,r.index=z}function M(){let N=r.newAttributes;for(let F=0,I=N.length;F<I;F++)N[F]=0}function m(N){f(N,0)}function f(N,F){let I=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;I[N]=1,z[N]===0&&(i.enableVertexAttribArray(N),z[N]=1),G[N]!==F&&(i.vertexAttribDivisor(N,F),G[N]=F)}function w(){let N=r.newAttributes,F=r.enabledAttributes;for(let I=0,z=F.length;I<z;I++)F[I]!==N[I]&&(i.disableVertexAttribArray(I),F[I]=0)}function T(N,F,I,z,G,W,U){U===!0?i.vertexAttribIPointer(N,F,I,G,W):i.vertexAttribPointer(N,F,I,z,G,W)}function y(N,F,I,z){M();let G=z.attributes,W=I.getAttributes(),U=F.defaultAttributeValues;for(let $ in W){let H=W[$];if(H.location>=0){let j=G[$];if(j===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let ct=j.normalized,bt=j.itemSize,Gt=t.get(j);if(Gt===void 0)continue;let X=Gt.buffer,ft=Gt.type,Et=Gt.bytesPerElement,zt=ft===i.INT||ft===i.UNSIGNED_INT||j.gpuType===Oa;if(j.isInterleavedBufferAttribute){let Lt=j.data,Bt=Lt.isInterleavedBuffer===!0?Lt.stride:Lt.itemSize,ye=j.offset;if(Lt.isInstancedInterleavedBuffer||Lt.isInstancedBufferAttribute){for(let Ft=0;Ft<H.locationSize;Ft++)f(H.location+Ft,Lt.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let Ft=0;Ft<H.locationSize;Ft++)m(H.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ft=0;Ft<H.locationSize;Ft++)T(H.location+Ft,bt/H.locationSize,ft,ct,Bt*Et,(ye+bt/H.locationSize*Ft)*Et,zt)}else{if(j.isInstancedBufferAttribute){for(let Lt=0;Lt<H.locationSize;Lt++)f(H.location+Lt,j.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Lt=0;Lt<H.locationSize;Lt++)m(H.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Lt=0;Lt<H.locationSize;Lt++)T(H.location+Lt,bt/H.locationSize,ft,ct,bt*Et,bt/H.locationSize*Lt*Et,zt)}}else if(U!==void 0){let ct=U[$];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(H.location,ct);break;case 3:i.vertexAttrib3fv(H.location,ct);break;case 4:i.vertexAttrib4fv(H.location,ct);break;default:i.vertexAttrib1fv(H.location,ct)}}}}w()}function E(){P();for(let N in n){let F=n[N];for(let I in F){let z=F[I];for(let G in z){let W=z[G];for(let U in W)h(W[U].object),delete W[U];delete z[G]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let I in F){let z=F[I];for(let G in z){let W=z[G];for(let U in W)h(W[U].object),delete W[U];delete z[G]}}delete n[N.id]}function _(N){for(let F in n){let I=n[F];for(let z in I){let G=I[z];if(G[N.id]===void 0)continue;let W=G[N.id];for(let U in W)h(W[U].object),delete W[U];delete G[N.id]}}}function S(N){for(let F in n){let I=n[F],z=N.isInstancedMesh===!0?N.id:0,G=I[z];if(G!==void 0){for(let W in G){let U=G[W];for(let $ in U)h(U[$].object),delete U[$];delete G[W]}delete I[z],Object.keys(I).length===0&&delete n[F]}}}function P(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:m,disableUnusedAttributes:w}}function I0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function P0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==zn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Sn&&_!==pn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:y,maxSamples:E,samples:b}}function N0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Dn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,T=w*4,y=f.clippingState||null;l.value=y,y=h(g,u,T,p);for(let E=0;E!==T;++E)y[E]=e[E];f.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){let M=d!==null?d.length:0,m=null;if(M!==0){if(m=l.value,g!==!0||m===null){let f=p+M*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,y=p;T!==M;++T,y+=4)a.copy(d[T]).applyMatrix4(w,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var qh=256,D0=3,U0=20,fu=256,pu=16,F0=3,O0=new D,B0=new le,Qo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=O0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(B0));let m=new gs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qh,yo(t))}_fromTexture(t,e){t.mapping===fi||t.mapping===Ti?this._setSize(t.image.length===0?qh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=wo(t,!1,!1),n=Math.log2(t)-D0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=z0(),this._integrationMaterial=k0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-F0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(fu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=G0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function z0(){return Ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fu}u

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
	`)}function k0(){return Ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pu}},`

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
	`)}function G0(){return Ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function V0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===rr||p===ar)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let M=new mr(g.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===rr||p===ar,M=p===fi||p===Ti;if(g||M){let m=e.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Qo(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return g&&w&&w.height>0||M&&w&&l(w)?(n===null&&(n=new Qo(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===rr?u.mapping=fi:p===ar&&(u.mapping=Ti),u}function l(u){let p=0,g=6;for(let M=0;M<g;M++)u[M]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function H0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qn("WebGLRenderer: "+n+" extension not supported."),s}}}function W0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(t.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(g){let M=g.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function d(g){let M=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let w=M!==null?M.count:m.count-1,T=m.count>=65535?cs:ls,y=new T(Math.ceil(w/3)*6,1),E=y.array;if(M!==null){let _=M.array;f=M.version;for(let S=0,P=0;S<w;S+=3){let L=_[S+0],N=_[S+1],F=_[S+2];E[P++]=L,E[P++]=N,E[P++]=N,E[P++]=F,E[P++]=F,E[P++]=L}}else{f=m.version;for(let _=0,S=0;_<w;_+=3){let P=_+0,L=_+1,N=_+2;E[S++]=P,E[S++]=L,E[S++]=L,E[S++]=N,E[S++]=N,E[S++]=P}}y.version=f;let b=r.get(g);b&&t.remove(b),r.set(g,y)}function u(g){let M=r.get(g);if(M){let m=g.index;m!==null&&M.version<m.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let M=s[g].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function X0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let M=0;for(let m=0;m<p;m++)M+=u[m];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function q0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Y0(i,t,e){let n=new WeakMap,s=new pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),M===!0&&(T=3);let y=o.attributes.position.count*T,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*E*4*d),_=new Os(b,y,E,d);_.type=pn,_.needsUpdate=!0;let S=T*4;for(let L=0;L<d;L++){let N=m[L],F=f[L],I=w[L],z=y*E*4*L;for(let G=0;G<N.count;G++){let W=G*S;p===!0&&(s.fromBufferAttribute(N,G),b[z+W+0]=s.x,b[z+W+1]=s.y,b[z+W+2]=s.z,b[z+W+3]=0),g===!0&&(s.fromBufferAttribute(F,G),b[z+W+4]=s.x,b[z+W+5]=s.y,b[z+W+6]=s.z,b[z+W+7]=0),M===!0&&(s.fromBufferAttribute(I,G),b[z+W+8]=s.x,b[z+W+9]=s.y,b[z+W+10]=s.z,b[z+W+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new Mt(y,E)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Z0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var K0={[bl]:"LINEAR_TONE_MAPPING",[wl]:"REINHARD_TONE_MAPPING",[Ql]:"CINEON_TONE_MAPPING",[Tl]:"ACES_FILMIC_TONE_MAPPING",[Al]:"AGX_TONE_MAPPING",[Rl]:"NEUTRAL_TONE_MAPPING",[El]:"CUSTOM_TONE_MAPPING"};function J0(i,t,e,n,s,r){let a=new Mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $e;h.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new De([0,2,0,0,2,0],2));let d=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Le(h,d),p=new Pa(-1,1,1,-1,0,1),g=null,M=null,m=!1,f,w=null,T=[],y=!1,E=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let S=0;S<T.length;S++){let P=T[S];P.setSize&&P.setSize(b,_)}},this.setEffects=function(b){T=b,y=T.length>0&&T[0].isRenderPass===!0;let _=a.width,S=a.height;T.length>0&&o===null&&(o=new Mn(_,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(_,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(L=>L.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new ui(_,S),r===!0&&(c.format=$n,c.type=ki)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let L=0;L<T.length;L++){let N=T[L];N.setSize&&N.setSize(_,S),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===En&&T.length===0)return!1;if(w=_,_!==null){let S=_.width,P=_.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return y===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=En,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=f,m=!0;let _=performance.now(),S=(_-E)/1e3;E=_;let P=a,L=o;for(let N=0;N<T.length;N++){let F=T[N];F.enabled!==!1&&(F.render(b,L,P,S),F.needsSwap!==!1&&(P=L,L=L===o?l:o))}if(g!==b.outputColorSpace||M!==b.toneMapping){g=b.outputColorSpace,M=b.toneMapping,d.defines={},he.getTransfer(g)===me&&(d.defines.SRGB_TRANSFER="");let N=K0[M];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(w),b.render(u,p),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var mu=new Ke,gu=new ui(1,1),_u=new Ws(1),xu=new Os,vu=new ha,Mu=new Hs,Yh=[],Zh=[],Kh=new Float32Array(16),Jh=new Float32Array(9),$h=new Float32Array(4);function bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yh[s];if(r===void 0&&(r=new Float32Array(s),Yh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Eo(i,t){let e=Zh[t];e===void 0&&(e=new Int32Array(t),Zh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function t3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function e3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function n3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;$h.set(n),i.uniformMatrix2fv(this.addr,!1,$h),Xe(e,n)}}function i3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Jh.set(n),i.uniformMatrix3fv(this.addr,!1,Jh),Xe(e,n)}}function s3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Kh.set(n),i.uniformMatrix4fv(this.addr,!1,Kh),Xe(e,n)}}function r3(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function a3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function o3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function l3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function c3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function u3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function d3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function Ao(i){return i.version===0&&(i.compareFunction=Vl,i.needsUpdate=!0),i}function f3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ao(gu):r=mu,e.setTexture2D(t||r,s)}function p3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vu,s)}function m3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ao(_u):r=Mu,e.setTextureCube(t||r,s)}function g3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xu,s)}function _3(i){switch(i){case 5126:return $0;case 35664:return j0;case 35665:return t3;case 35666:return e3;case 35674:return n3;case 35675:return i3;case 35676:return s3;case 5124:case 35670:return r3;case 35667:case 35671:return a3;case 35668:case 35672:return o3;case 35669:case 35673:return l3;case 5125:return c3;case 36294:return h3;case 36295:return u3;case 36296:return d3;case 35678:case 36198:case 36298:case 36306:case 35682:return f3;case 35679:case 36299:case 36307:return p3;case 35680:case 36300:case 36308:case 36293:return m3;case 36289:case 36303:case 36311:case 36292:return g3}}function x3(i,t){i.uniform1fv(this.addr,t)}function v3(i,t){let e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function M3(i,t){let e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function y3(i,t){let e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function L3(i,t){let e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function S3(i,t){let e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b3(i,t){let e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w3(i,t){i.uniform1iv(this.addr,t)}function Q3(i,t){i.uniform2iv(this.addr,t)}function T3(i,t){i.uniform3iv(this.addr,t)}function E3(i,t){i.uniform4iv(this.addr,t)}function A3(i,t){i.uniform1uiv(this.addr,t)}function R3(i,t){i.uniform2uiv(this.addr,t)}function C3(i,t){i.uniform3uiv(this.addr,t)}function I3(i,t){i.uniform4uiv(this.addr,t)}function P3(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ao(gu):a=mu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function N3(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vu,r[a])}function D3(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ao(_u):a=Mu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function U3(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xu,r[a])}function F3(i){switch(i){case 5126:return x3;case 35664:return v3;case 35665:return M3;case 35666:return y3;case 35674:return L3;case 35675:return S3;case 35676:return b3;case 5124:case 35670:return w3;case 35667:case 35671:return Q3;case 35668:case 35672:return T3;case 35669:case 35673:return E3;case 5125:return A3;case 36294:return R3;case 36295:return C3;case 36296:return I3;case 35678:case 36198:case 36298:case 36306:case 35682:return P3;case 35679:case 36299:case 36307:return N3;case 35680:case 36300:case 36308:case 36293:return D3;case 36289:case 36303:case 36311:case 36292:return U3}}var ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_3(e.type)}},oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F3(e.type)}},lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ic=/(\w+)(\])?(\[|\.)?/g;function jh(i,t){i.seq.push(t),i.map[t.id]=t}function O3(i,t,e){let n=i.name,s=n.length;for(ic.lastIndex=0;;){let r=ic.exec(n),a=ic.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jh(e,c===void 0?new ac(o,i,t):new oc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new lc(o),jh(e,d)),e=d}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);O3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function tu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var B3=37297,z3=0;function k3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var eu=new Kt;function G3(i){he._getMatrix(eu,he.workingColorSpace,i);let t=`mat3( ${eu.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Ds:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+k3(i.getShaderSource(t),o)}else return r}function V3(i,t){let e=G3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H3={[bl]:"Linear",[wl]:"Reinhard",[Ql]:"Cineon",[Tl]:"ACESFilmic",[Al]:"AgX",[Rl]:"Neutral",[El]:"Custom"};function W3(i,t){let e=H3[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var So=new D;function X3(){he.getLuminanceCoefficients(So);let i=So.x.toFixed(4),t=So.y.toFixed(4),e=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function Y3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function pr(i){return i!==""}function iu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function su(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var K3=/^[ \t]*#include +<([\w\d./]+)>/gm;function cc(i){return i.replace(K3,J3)}function J3(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cc(e)}var $3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(i){return i.replace($3,j3)}function j3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function au(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var t1={[sr]:"SHADOWMAP_TYPE_PCF",[xs]:"SHADOWMAP_TYPE_VSM"};function e1(i){return t1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n1={[Ti]:"ENVMAP_MODE_REFRACTION"};function i1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":n1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var s1={[Sl]:"ENVMAP_BLENDING_MULTIPLY",[Mh]:"ENVMAP_BLENDING_MIX",[yh]:"ENVMAP_BLENDING_ADD"};function r1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":s1[i.combine]||"ENVMAP_BLENDING_NONE"}function a1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=e1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=i1(e),d=r1(e),u=q3(e),p=Y3(r),g=s.createProgram(),M,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(pr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(pr).join(`
`),m.length>0&&(m+=`
`)):(M=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),m=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?re.tonemapping_pars_fragment:"",e.toneMapping!==En?W3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,V3("linearToOutputTexel",e.outputColorSpace),X3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),a=cc(a),a=iu(a,e),a=su(a,e),o=cc(o),o=iu(o,e),o=su(o,e),a=ru(a),o=ru(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=f+M+a,T=f+m+o,y=tu(s,s.VERTEX_SHADER,w),E=tu(s,s.FRAGMENT_SHADER,T);s.attachShader(g,y),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(L){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(E)||"",z=N.trim(),G=F.trim(),W=I.trim(),U=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,E);else{let H=nu(s,y,"vertex"),j=nu(s,E,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+H+`
`+j)}else z!==""?Zt("WebGLProgram: Program Info Log:",z):(G===""||W==="")&&($=!1);$&&(L.diagnostics={runnable:U,programLog:z,vertexShader:{log:G,prefix:M},fragmentShader:{log:W,prefix:m}})}s.deleteShader(y),s.deleteShader(E),_=new Ls(s,g),S=Z3(s,g)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,B3)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z3++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var o1=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uc(t),e.set(t,n)),n}},uc=class{constructor(t){this.id=o1++,this.code=t,this.usedTimes=0}};function l1(i){return i===Ei||i===ur||i===dr}function c1(i,t,e,n,s,r){let a=new Bs,o=new hc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,P,L,N,F){let I=L.fog,z=N.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=t.get(_.envMap||G,W),$=u[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&Zt("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let j=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ct=j!==void 0?j.length:0,bt=0;z.morphAttributes.position!==void 0&&(bt=1),z.morphAttributes.normal!==void 0&&(bt=2),z.morphAttributes.color!==void 0&&(bt=3);let Gt,X,ft,Et;if($){let St=ti[$];Gt=St.vertexShader,X=St.fragmentShader}else{Gt=_.vertexShader,X=_.fragmentShader;let St=o.getVertexShaderStage(_),jt=o.getFragmentShaderStage(_);o.update(_,St,jt),ft=St.id,Et=jt.id}let zt=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Bt=N.isInstancedMesh===!0,ye=N.isBatchedMesh===!0,Ft=!!_.map,Jt=!!_.matcap,ae=!!U,tt=ae&&U.isPMREMTexture===!0,gt=!!_.aoMap,dt=!!_.lightMap,At=!!_.bumpMap&&_.wireframe===!1,yt=!!_.normalMap,kt=!!_.displacementMap,pt=!!_.emissiveMap,ee=!!_.metalnessMap,ne=!!_.roughnessMap,ce=_.anisotropy>0,C=_.clearcoat>0,Re=_.diffuseRoughness>0,ie=_.dispersion>0,Dt=_.retroreflectivity>0,rt=_.iridescence>0,xe=_.sheen>0,Pt=_.transmission>0,Xt=ce&&!!_.anisotropyMap,Q=C&&!!_.clearcoatMap,x=C&&!!_.clearcoatNormalMap,O=C&&!!_.clearcoatRoughnessMap,it=Re&&!!_.diffuseRoughnessMap,J=rt&&!!_.iridescenceMap,mt=rt&&!!_.iridescenceThicknessMap,at=xe&&!!_.sheenColorMap,q=xe&&!!_.sheenRoughnessMap,Z=!!_.specularMap,ht=!!_.specularColorMap,Rt=!!_.specularIntensityMap,A=Pt&&!!_.transmissionMap,Y=Pt&&!!_.thicknessMap,nt=!!_.gradientMap,lt=!!_.alphaMap,_t=_.alphaTest>0,wt=!!_.alphaHash,Vt=!!_.extensions,et=En;_.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(et=i.toneMapping);let $t=tt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Nt={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Gt,fragmentShader:X,defines:_.defines,customVertexShaderID:ft,customFragmentShaderID:Et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:ye,batchingColor:ye&&N._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&N.instanceColor!==null,instancingMorph:Bt&&N.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ft,matcap:Jt,envMap:ae,envMapMode:ae&&U.mapping,envMapPMREM:tt,envMapMaxLod:tt?$t.length-1:null,envMapSize:tt?$t[0].width:null,aoMap:gt,lightMap:dt,bumpMap:At,normalMap:yt,displacementMap:kt,emissiveMap:pt,normalMapObjectSpace:yt&&_.normalMapType===bh,normalMapTangentSpace:yt&&_.normalMapType===zl,packedNormalMap:yt&&_.normalMapType===zl&&l1(_.normalMap.format),metalnessMap:ee,roughnessMap:ne,anisotropy:ce,anisotropyMap:Xt,clearcoat:C,clearcoatMap:Q,clearcoatNormalMap:x,clearcoatRoughnessMap:O,diffuseRoughness:Re,diffuseRoughnessMap:it,dispersion:ie,retroreflection:Dt,iridescence:rt,iridescenceMap:J,iridescenceThicknessMap:mt,sheen:xe,sheenColorMap:at,sheenRoughnessMap:q,specularMap:Z,specularColorMap:ht,specularIntensityMap:Rt,transmission:Pt,transmissionMap:A,thicknessMap:Y,gradientMap:nt,opaque:_.transparent===!1&&_.blending===vs&&_.alphaToCoverage===!1,alphaMap:lt,alphaTest:_t,alphaHash:wt,combine:_.combine,mapUv:Ft&&p(_.map.channel),aoMapUv:gt&&p(_.aoMap.channel),lightMapUv:dt&&p(_.lightMap.channel),bumpMapUv:At&&p(_.bumpMap.channel),normalMapUv:yt&&p(_.normalMap.channel),displacementMapUv:kt&&p(_.displacementMap.channel),emissiveMapUv:pt&&p(_.emissiveMap.channel),metalnessMapUv:ee&&p(_.metalnessMap.channel),roughnessMapUv:ne&&p(_.roughnessMap.channel),anisotropyMapUv:Xt&&p(_.anisotropyMap.channel),clearcoatMapUv:Q&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:at&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:q&&p(_.sheenRoughnessMap.channel),specularMapUv:Z&&p(_.specularMap.channel),specularColorMapUv:ht&&p(_.specularColorMap.channel),specularIntensityMapUv:Rt&&p(_.specularIntensityMap.channel),transmissionMapUv:A&&p(_.transmissionMap.channel),thicknessMapUv:Y&&p(_.thicknessMap.channel),alphaMapUv:lt&&p(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(yt||ce),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Ft||lt),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Lt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:bt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Ft&&_.map.isVideoTexture===!0&&he.getTransfer(_.map.colorSpace)===me,decodeVideoTextureEmissive:pt&&_.emissiveMap.isVideoTexture===!0&&he.getTransfer(_.emissiveMap.colorSpace)===me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nn,flipSided:_.side===hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Vt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&_.extensions.multiDraw===!0||ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function M(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(S,_),f(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function f(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function w(_){let S=u[_.type],P;if(S){let L=ti[S];P=kh.clone(L.uniforms)}else P=_.uniforms;return P}function T(_,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new a1(i,S,_,s),c.push(P),h.set(S,P)),P}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:w,acquireProgram:T,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:b}}function h1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function u1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ou(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,M,m,f){let w=i[t];return w===void 0?(w={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:f},i[t]=w):(w.id=u.id,w.object=u,w.geometry=p,w.material=g,w.materialVariant=a(u),w.groupOrder=M,w.renderOrder=u.renderOrder,w.z=m,w.group=f),t++,w}function l(u,p,g,M,m,f,w){w.reversedDepth===!0&&(m=-m);let T=o(u,p,g,M,m,f);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(u,p,g,M,m,f){let w=o(u,p,g,M,m,f);g.transmission>0?n.unshift(w):g.transparent===!0?s.unshift(w):e.unshift(w)}function h(u,p){e.length>1&&e.sort(u||u1),n.length>1&&n.sort(p||ou),s.length>1&&s.sort(p||ou)}function d(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function d1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new lu,i.set(n,[a])):s>=r.length?(a=new lu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function f1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new le};break;case"SpotLight":e={position:new D,direction:new D,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function p1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var m1=0;function g1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _1(i){let t=new f1,e=p1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new we,a=new we;function o(c){let h=0,d=0,u=0,p=0,g=0,M=0,m=0,f=0,w=0,T=0,y=0,E=0,b=0,_=0,S=0,P=0;c.sort(g1);for(let N=0,F=c.length;N<F;N++){let I=c[N],z=I.color,G=I.intensity,W=I.distance,U=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ei?U=I.shadow.map.texture:U=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*G,d+=z.g*G,u+=z.b*G;else if(I.isSunLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,j=e.get(I);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=j,n.sunShadowMap[g]=U;let ct=H.getViewportCount();for(let bt=0;bt<ct;bt++)n.sunShadowMatrix[M+bt]=H.getMatrix(bt),n.sunShadowCascade[M+bt]=H._cascadeData[bt];M+=ct,g++}n.sun[p]=$,p++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,j=e.get(I);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=I.shadow.matrix,E++}n.directional[m]=$,m++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(z).multiplyScalar(G),$.distance=W,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[w]=$;let H=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,H.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[w]=H.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.spotShadow[w]=j,n.spotShadowMap[w]=U,_++}w++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(z).multiplyScalar(G),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=$,T++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let H=I.shadow,j=e.get(I);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,n.pointShadow[f]=j,n.pointShadowMap[f]=U,n.pointShadowMatrix[f]=I.shadow.matrix,b++}n.point[f]=$,f++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(G),$.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[y]=$,y++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==p||L.directionalLength!==m||L.pointLength!==f||L.spotLength!==w||L.rectAreaLength!==T||L.hemiLength!==y||L.numSunShadows!==g||L.numDirectionalShadows!==E||L.numPointShadows!==b||L.numSpotShadows!==_||L.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=m,n.spot.length=w,n.rectArea.length=T,n.point.length=f,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,L.sunLength=p,L.directionalLength=m,L.pointLength=f,L.spotLength=w,L.rectAreaLength=T,L.hemiLength=y,L.numSunShadows=g,L.numDirectionalShadows=E,L.numPointShadows=b,L.numSpotShadows=_,L.numSpotMaps=S,n.version=m1++)}function l(c,h){let d=0,u=0,p=0,g=0,M=0,m=0,f=h.matrixWorldInverse;for(let w=0,T=c.length;w<T;w++){let y=c[w];if(y.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(f),d++}else if(y.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),u++}else if(y.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),g++}else if(y.isRectAreaLight){let E=n.rectArea[M];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function cu(i){let t=new _1(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function x1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cu(i),t.set(s,[o])):r>=a.length?(o=new cu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var v1=`void main() {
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
}`,y1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],L1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],hu=new we,fr=new D,sc=new D;function S1(i,t,e){let n=new Ui,s=new Mt,r=new Mt,a=new pe,o=new ya,l=new La,c={},h=e.maxTextureSize,d={[Jn]:hn,[hn]:Jn,[nn]:nn},u=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:v1,fragmentShader:M1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Le(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let f=this.type;this.render=function(b,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===eh&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let P=i.getRenderTarget(),L=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Bi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let I=f!==this.type;I&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(G=>G.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,G=b.length;z<G;z++){let W=b[z],U=W.shadow;if(U===void 0){Zt("WebGLShadowMap:",W,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let $=U.getFrameExtents();s.multiply($),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,U.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===xs){if(W.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Mn(s.x,s.y,{format:Ei,type:Bn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),U.map.texture.name=W.name+".shadowMap",U.map.depthTexture=new ui(s.x,s.y,pn),U.map.depthTexture.name=W.name+".shadowMapDepth",U.map.depthTexture.format=Yn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ae,U.map.depthTexture.magFilter=Ae}else W.isPointLight?(U.map=new mr(s.x),U.map.depthTexture=new Ws(s.x,On)):(U.map=new Mn(s.x,s.y),U.map.depthTexture=new ui(s.x,s.y,On)),U.map.depthTexture.name=W.name+".shadowMap",U.map.depthTexture.format=Yn,this.type===sr?(U.map.depthTexture.compareFunction=H?Gl:kl,U.map.depthTexture.minFilter=cn,U.map.depthTexture.magFilter=cn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ae,U.map.depthTexture.magFilter=Ae);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let j=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();W.isPointLight!==!0&&U.updateMatrices(W,S);let ct=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let bt=0;bt<j;bt++){let Gt=U.getCamera(bt);if(W.isPointLight){let X=U.camera,ft=U.matrix,Et=W.distance||X.far;Et!==X.far&&(X.far=Et,X.updateProjectionMatrix()),fr.setFromMatrixPosition(W.matrixWorld),X.position.copy(fr),sc.copy(X.position),sc.add(y1[bt]),X.up.copy(L1[bt]),X.lookAt(sc),X.updateMatrixWorld(),ft.makeTranslation(-fr.x,-fr.y,-fr.z),hu.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),U._frustum.setFromProjectionMatrix(hu,X.coordinateSystem,X.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(U.map),i.clear());let X=U.getViewport(bt);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),F.viewport(a)}n=U.getFrustum(bt),y(_,S,Gt,W,ct,this.type)}U.isPointLightShadow!==!0&&this.type===xs&&w(U,S),U.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(P,L,N)};function w(b,_){let S=t.update(M);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Mn(s.x,s.y,{format:Ei,type:Bn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,M,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,S,p,M,null)}function T(b,_,S,P){let L=null,N=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)L=N;else if(L=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=L.uuid,I=_.uuid,z=c[F];z===void 0&&(z={},c[F]=z);let G=z[I];G===void 0&&(G=L.clone(),z[I]=G,_.addEventListener("dispose",E)),L=G}if(L.visible=_.visible,L.wireframe=_.wireframe,P===xs?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:d[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let F=i.properties.get(L);F.light=S}return L}function y(b,_,S,P,L,N){if(b.visible===!1)return;if(b.layers.test(L)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===xs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let z=t.update(b),G=b.material;if(Array.isArray(G)){let W=z.groups;for(let U=0,$=W.length;U<$;U++){let H=W[U],j=G[H.materialIndex];if(j&&j.visible){let ct=T(b,j,P,N);b.onBeforeShadow(i,b,_,S,z,ct,H),i.renderBufferDirect(S,null,z,ct,b,H),b.onAfterShadow(i,b,_,S,z,ct,H)}}}else if(G.visible){let W=T(b,G,P,N);b.onBeforeShadow(i,b,_,S,z,W,null),i.renderBufferDirect(S,null,z,W,b,null),b.onAfterShadow(i,b,_,S,z,W,null)}}let I=b.children;for(let z=0,G=I.length;z<G;z++)y(I[z],_,S,P,L,N)}function E(b){b.target.removeEventListener("dispose",E);for(let S in c){let P=c[S],L=b.target.uuid;L in P&&(P[L].dispose(),delete P[L])}}}function b1(i,t){function e(){let A=!1,Y=new pe,nt=null,lt=new pe(0,0,0,0);return{setMask:function(_t){nt!==_t&&!A&&(i.colorMask(_t,_t,_t,_t),nt=_t)},setLocked:function(_t){A=_t},setClear:function(_t,wt,Vt,et,$t){$t===!0&&(_t*=et,wt*=et,Vt*=et),Y.set(_t,wt,Vt,et),lt.equals(Y)===!1&&(i.clearColor(_t,wt,Vt,et),lt.copy(Y))},reset:function(){A=!1,nt=null,lt.set(-1,0,0,0)}}}function n(){let A=!1,Y=!1,nt=null,lt=null,_t=null;return{setReversed:function(wt){if(Y!==wt){let Vt=t.get("EXT_clip_control");wt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Y=wt;let et=_t;_t=null,this.setClear(et)}},getReversed:function(){return Y},setTest:function(wt){wt?Lt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(wt){nt!==wt&&!A&&(i.depthMask(wt),nt=wt)},setFunc:function(wt){if(Y&&(wt=Dh[wt]),lt!==wt){switch(wt){case Jr:i.depthFunc(i.NEVER);break;case $r:i.depthFunc(i.ALWAYS);break;case jr:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case ta:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=wt}},setLocked:function(wt){A=wt},setClear:function(wt){_t!==wt&&(_t=wt,Y&&(wt=1-wt),i.clearDepth(wt))},reset:function(){A=!1,nt=null,lt=null,_t=null,Y=!1}}}function s(){let A=!1,Y=null,nt=null,lt=null,_t=null,wt=null,Vt=null,et=null,$t=null;return{setTest:function(Nt){A||(Nt?Lt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Nt){Y!==Nt&&!A&&(i.stencilMask(Nt),Y=Nt)},setFunc:function(Nt,St,jt){(nt!==Nt||lt!==St||_t!==jt)&&(i.stencilFunc(Nt,St,jt),nt=Nt,lt=St,_t=jt)},setOp:function(Nt,St,jt){(wt!==Nt||Vt!==St||et!==jt)&&(i.stencilOp(Nt,St,jt),wt=Nt,Vt=St,et=jt)},setLocked:function(Nt){A=Nt},setClear:function(Nt){$t!==Nt&&(i.clearStencil(Nt),$t=Nt)},reset:function(){A=!1,Y=null,nt=null,lt=null,_t=null,wt=null,Vt=null,et=null,$t=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],M=null,m=!1,f=null,w=null,T=null,y=null,E=null,b=null,_=null,S=new le(0,0,0),P=0,L=!1,N=null,F=null,I=null,z=null,G=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,$=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=$>=2);let j=null,ct={},bt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),X=new pe().fromArray(bt),ft=new pe().fromArray(Gt);function Et(A,Y,nt,lt){let _t=new Uint8Array(4),wt=i.createTexture();i.bindTexture(A,wt),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<nt;Vt++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(Y+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return wt}let zt={};zt[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Lt(i.DEPTH_TEST),a.setFunc(ss),yt(!1),kt(xl),Lt(i.CULL_FACE),dt(Bi);function Lt(A){h[A]!==!0&&(i.enable(A),h[A]=!0)}function Bt(A){h[A]!==!1&&(i.disable(A),h[A]=!1)}function ye(A,Y){return A===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[A]===Y?!1:(i.bindFramebuffer(A,Y),u[A]=Y,!0)}function Ft(A){return A===i.FRAMEBUFFER&&(A=i.DRAW_FRAMEBUFFER),u[A]||null}function Jt(A,Y){let nt=g,lt=!1;if(A){nt=p.get(Y),nt===void 0&&(nt=[],p.set(Y,nt));let _t=A.textures;if(nt.length!==_t.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Vt=_t.length;wt<Vt;wt++)nt[wt]=i.COLOR_ATTACHMENT0+wt;nt.length=_t.length,lt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,lt=!0);lt&&i.drawBuffers(nt)}function ae(A){return M!==A?(i.useProgram(A),M=A,!0):!1}let tt={[zi]:i.FUNC_ADD,[ih]:i.FUNC_SUBTRACT,[sh]:i.FUNC_REVERSE_SUBTRACT};tt[rh]=i.MIN,tt[ah]=i.MAX;let gt={[oh]:i.ZERO,[lh]:i.ONE,[ch]:i.SRC_COLOR,[yl]:i.SRC_ALPHA,[mh]:i.SRC_ALPHA_SATURATE,[fh]:i.DST_COLOR,[uh]:i.DST_ALPHA,[hh]:i.ONE_MINUS_SRC_COLOR,[Ll]:i.ONE_MINUS_SRC_ALPHA,[ph]:i.ONE_MINUS_DST_COLOR,[dh]:i.ONE_MINUS_DST_ALPHA,[gh]:i.CONSTANT_COLOR,[_h]:i.ONE_MINUS_CONSTANT_COLOR,[xh]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(A,Y,nt,lt,_t,wt,Vt,et,$t,Nt){if(A===Bi){m===!0&&(Bt(i.BLEND),m=!1);return}if(m===!1&&(Lt(i.BLEND),m=!0),A!==nh){if(A!==f||Nt!==L){if((w!==zi||E!==zi)&&(i.blendEquation(i.FUNC_ADD),w=zi,E=zi),Nt)switch(A){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFunc(i.ONE,i.ONE);break;case vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ml:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",A);break}else switch(A){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vl:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ml:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",A);break}T=null,y=null,b=null,_=null,S.set(0,0,0),P=0,f=A,L=Nt}return}_t=_t||Y,wt=wt||nt,Vt=Vt||lt,(Y!==w||_t!==E)&&(i.blendEquationSeparate(tt[Y],tt[_t]),w=Y,E=_t),(nt!==T||lt!==y||wt!==b||Vt!==_)&&(i.blendFuncSeparate(gt[nt],gt[lt],gt[wt],gt[Vt]),T=nt,y=lt,b=wt,_=Vt),(et.equals(S)===!1||$t!==P)&&(i.blendColor(et.r,et.g,et.b,$t),S.copy(et),P=$t),f=A,L=!1}function At(A,Y){A.side===nn?Bt(i.CULL_FACE):Lt(i.CULL_FACE);let nt=A.side===hn;Y&&(nt=!nt),yt(nt),A.blending===vs&&A.transparent===!1?dt(Bi):dt(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let lt=A.stencilWrite;o.setTest(lt),lt&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ee(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(A){N!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),N=A)}function kt(A){A!==jc?(Lt(i.CULL_FACE),A!==F&&(A===xl?i.cullFace(i.BACK):A===th?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),F=A}function pt(A){A!==I&&(U&&i.lineWidth(A),I=A)}function ee(A,Y,nt){A?(Lt(i.POLYGON_OFFSET_FILL),(z!==Y||G!==nt)&&(z=Y,G=nt,a.getReversed()&&(Y=-Y,nt=-nt),i.polygonOffset(Y,nt))):Bt(i.POLYGON_OFFSET_FILL)}function ne(A){A?Lt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function ce(A){A===void 0&&(A=i.TEXTURE0+W-1),j!==A&&(i.activeTexture(A),j=A)}function C(A,Y,nt){nt===void 0&&(j===null?nt=i.TEXTURE0+W-1:nt=j);let lt=ct[nt];lt===void 0&&(lt={type:void 0,texture:void 0},ct[nt]=lt),(lt.type!==A||lt.texture!==Y)&&(j!==nt&&(i.activeTexture(nt),j=nt),i.bindTexture(A,Y||zt[A]),lt.type=A,lt.texture=Y)}function Re(){let A=ct[j];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function ie(){try{i.compressedTexImage2D(...arguments)}catch(A){Yt("WebGLState:",A)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(A){Yt("WebGLState:",A)}}function rt(){try{i.texSubImage2D(...arguments)}catch(A){Yt("WebGLState:",A)}}function xe(){try{i.texSubImage3D(...arguments)}catch(A){Yt("WebGLState:",A)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(A){Yt("WebGLState:",A)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(A){Yt("WebGLState:",A)}}function Q(){try{i.texStorage2D(...arguments)}catch(A){Yt("WebGLState:",A)}}function x(){try{i.texStorage3D(...arguments)}catch(A){Yt("WebGLState:",A)}}function O(){try{i.texImage2D(...arguments)}catch(A){Yt("WebGLState:",A)}}function it(){try{i.texImage3D(...arguments)}catch(A){Yt("WebGLState:",A)}}function J(A){return d[A]!==void 0?d[A]:i.getParameter(A)}function mt(A,Y){d[A]!==Y&&(i.pixelStorei(A,Y),d[A]=Y)}function at(A){X.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),X.copy(A))}function q(A){ft.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),ft.copy(A))}function Z(A,Y){let nt=c.get(Y);nt===void 0&&(nt=new WeakMap,c.set(Y,nt));let lt=nt.get(A);lt===void 0&&(lt=i.getUniformBlockIndex(Y,A.name),i.uniformBlockBinding(Y,lt,lt),nt.set(A,lt))}function ht(A,Y,nt){let _t=c.get(Y).get(A);l[_t]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,nt),l[_t]=nt)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,ct={},u={},l={},p=new WeakMap,g=[],M=null,m=!1,f=null,w=null,T=null,y=null,E=null,b=null,_=null,S=new le(0,0,0),P=0,L=!1,N=null,F=null,I=null,z=null,G=null,X.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Lt,disable:Bt,bindFramebuffer:ye,getBoundFramebuffer:Ft,drawBuffers:Jt,useProgram:ae,setBlending:dt,setMaterial:At,setFlipSided:yt,setCullFace:kt,setLineWidth:pt,setPolygonOffset:ee,setScissorTest:ne,activeTexture:ce,bindTexture:C,unbindTexture:Re,compressedTexImage2D:ie,compressedTexImage3D:Dt,texImage2D:O,texImage3D:it,pixelStorei:mt,getParameter:J,updateUBOMapping:Z,uniformBlockBinding:ht,texStorage2D:Q,texStorage3D:x,texSubImage2D:rt,texSubImage3D:xe,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Xt,scissor:at,viewport:q,reset:Rt}}function w1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,M=new FinalizationRegistry(Q=>g.delete(Q)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(Q,x){return m?new OffscreenCanvas(Q,x):Fs("canvas")}function w(Q,x,O){let it=1,J=Xt(Q);if((J.width>O||J.height>O)&&(it=O/Math.max(J.width,J.height)),it<1)if(typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Q instanceof ImageBitmap||typeof VideoFrame<"u"&&Q instanceof VideoFrame){let mt=Math.floor(it*J.width),at=Math.floor(it*J.height);u===void 0&&(u=f(mt,at));let q=x?f(mt,at):u;return q.width=mt,q.height=at,q.getContext("2d").drawImage(Q,0,0,mt,at),Zt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+mt+"x"+at+")."),q}else return"data"in Q&&Zt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),Q;return Q}function T(Q){return Q.type===pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:Q.generateMipmaps}function y(Q){i.generateMipmap(Q)}function E(Q){return Q.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Q.isWebGL3DRenderTarget?i.TEXTURE_3D:Q.isWebGLArrayRenderTarget||Q.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(Q,x,O,it,J,mt=!1){if(Q!==null){if(i[Q]!==void 0)return i[Q];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Q+"'")}let at;it&&(at=t.get("EXT_texture_norm16"),at||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(O===i.FLOAT&&(q=i.R32F),O===i.HALF_FLOAT&&(q=i.R16F),O===i.UNSIGNED_BYTE&&(q=i.R8),O===i.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),O===i.SHORT&&at&&(q=at.R16_SNORM_EXT)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.R8UI),O===i.UNSIGNED_SHORT&&(q=i.R16UI),O===i.UNSIGNED_INT&&(q=i.R32UI),O===i.BYTE&&(q=i.R8I),O===i.SHORT&&(q=i.R16I),O===i.INT&&(q=i.R32I)),x===i.RG&&(O===i.FLOAT&&(q=i.RG32F),O===i.HALF_FLOAT&&(q=i.RG16F),O===i.UNSIGNED_BYTE&&(q=i.RG8),O===i.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),O===i.SHORT&&at&&(q=at.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RG8UI),O===i.UNSIGNED_SHORT&&(q=i.RG16UI),O===i.UNSIGNED_INT&&(q=i.RG32UI),O===i.BYTE&&(q=i.RG8I),O===i.SHORT&&(q=i.RG16I),O===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(q=i.RGB16UI),O===i.UNSIGNED_INT&&(q=i.RGB32UI),O===i.BYTE&&(q=i.RGB8I),O===i.SHORT&&(q=i.RGB16I),O===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),O===i.UNSIGNED_INT&&(q=i.RGBA32UI),O===i.BYTE&&(q=i.RGBA8I),O===i.SHORT&&(q=i.RGBA16I),O===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),O===i.SHORT&&at&&(q=at.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let Z=mt?Ds:he.getTransfer(J);O===i.FLOAT&&(q=i.RGBA32F),O===i.HALF_FLOAT&&(q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(q=Z===me?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),O===i.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(Q,x){let O;return Q?x===null||x===On||x===ki?O=i.DEPTH24_STENCIL8:x===pn?O=i.DEPTH32F_STENCIL8:x===Ms&&(O=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===On||x===ki?O=i.DEPTH_COMPONENT24:x===pn?O=i.DEPTH_COMPONENT32F:x===Ms&&(O=i.DEPTH_COMPONENT16),O}function S(Q,x){return T(Q)===!0||Q.isFramebufferTexture&&Q.minFilter!==Ae&&Q.minFilter!==cn?Math.log2(Math.max(x.width,x.height))+1:Q.mipmaps.length>0?Q.mipmaps.length:Q.isCompressedTexture&&Array.isArray(Q.image)?x.mipmaps.length:1}function P(Q){let x=new WeakRef(Q);n.get(Q).__ref=x,g.add(x),M.register(Q,x,x)}function L(Q){let x=n.get(Q).__ref;x!==void 0&&(g.delete(x),M.unregister(x))}function N(Q){I(Q.target)}function F(Q){z(Q.target)}function I(Q){Q.removeEventListener("dispose",N),L(Q),W(Q),Q.isVideoTexture&&h.delete(Q),Q.isHTMLTexture&&d.delete(Q)}function z(Q){Q.removeEventListener("dispose",F),L(Q),$(Q)}function G(){for(let Q of g){let x=Q.deref();x!==void 0&&(x.isRenderTarget===!0?z(x):I(x))}g.clear(),d.clear()}function W(Q){let x=n.get(Q);if(x.__webglInit===void 0)return;let O=Q.source,it=p.get(O);if(it){let J=it[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&U(Q),Object.keys(it).length===0&&p.delete(O)}n.remove(Q)}function U(Q){let x=n.get(Q);i.deleteTexture(x.__webglTexture);let O=Q.source,it=p.get(O);delete it[x.__cacheKey],a.memory.textures--}function $(Q){let x=n.get(Q);x.__depthDisposeCallback&&x.__depthDisposeCallback();let O=Q.depthTexture;if(O&&O.renderTarget===Q&&I(O),Q.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let mt=0;mt<x.__webglFramebuffer[J].length;mt++)i.deleteFramebuffer(x.__webglFramebuffer[J][mt]);else i.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)i.deleteFramebuffer(x.__webglFramebuffer[J]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let it=Q.textures;for(let J=0,mt=it.length;J<mt;J++){let at=n.get(it[J]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(it[J])}n.remove(Q)}let H=0;function j(){H=0}function ct(){return H}function bt(Q){H=Q}function Gt(){let Q=H;return Q>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(Q+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,Q}function X(Q){let x=[];return x.push(Q.wrapS),x.push(Q.wrapT),x.push(Q.wrapR||0),x.push(Q.magFilter),x.push(Q.minFilter),x.push(Q.anisotropy),x.push(Q.internalFormat),x.push(Q.format),x.push(Q.type),x.push(Q.generateMipmaps),x.push(Q.mipmapsAutoUpdate),x.push(Q.premultiplyAlpha),x.push(Q.flipY),x.push(Q.unpackAlignment),x.push(Q.colorSpace),x.join()}function ft(Q,x){let O=n.get(Q);if(Q.isVideoTexture&&xe(Q),Q.isRenderTargetTexture===!1&&Q.isExternalTexture!==!0&&Q.version>0&&O.__version!==Q.version){let it=Q.image;if(it===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(O,Q,x);return}}else Q.isExternalTexture&&(O.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function Et(Q,x){let O=n.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&O.__version!==Q.version){dt(O,Q,x);return}else Q.isExternalTexture&&(O.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function zt(Q,x){let O=n.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&O.__version!==Q.version){dt(O,Q,x);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function Lt(Q,x){let O=n.get(Q);if(Q.version>0&&O.__version!==Q.version){At(O,Q,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let Bt={[sa]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},ye={[Ae]:i.NEAREST,[Fa]:i.NEAREST_MIPMAP_NEAREST,[Il]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Lh]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},Ft={[Qh]:i.NEVER,[Vl]:i.ALWAYS,[Th]:i.LESS,[kl]:i.LEQUAL,[Eh]:i.EQUAL,[Gl]:i.GEQUAL,[Ah]:i.GREATER,[Rh]:i.NOTEQUAL};function Jt(Q,x){let O=x.magFilter,it=x.minFilter;if(x.type===pn&&x.format!==Yn&&x.format!==$n&&t.has("OES_texture_float_linear")===!1&&((O!==Ae||it!==Ae&&it!==Fa)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Ae,it=it!==Ae&&it!==cn&&x.mipmaps.length>0?Fa:Ae),i.texParameteri(Q,i.TEXTURE_WRAP_S,Bt[x.wrapS]),i.texParameteri(Q,i.TEXTURE_WRAP_T,Bt[x.wrapT]),(Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Q,i.TEXTURE_WRAP_R,Bt[x.wrapR]),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,ye[O]),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,ye[it]),x.compareFunction&&(i.texParameteri(Q,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Q,i.TEXTURE_COMPARE_FUNC,Ft[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ae||x.minFilter!==Il&&x.minFilter!==pi||x.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Q,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ae(Q,x){let O=!1;Q.__webglInit===void 0&&(Q.__webglInit=!0,x.addEventListener("dispose",N),P(x));let it=x.source,J=p.get(it);J===void 0&&(J={},p.set(it,J));let mt=X(x);if(mt!==Q.__cacheKey){J[mt]===void 0&&(J[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),J[mt].usedTimes++;let at=J[Q.__cacheKey];at!==void 0&&(J[Q.__cacheKey].usedTimes--,at.usedTimes===0&&U(x)),Q.__cacheKey=mt,Q.__webglTexture=J[mt].texture}return O}function tt(Q,x,O){return Math.floor(Math.floor(Q/O)/x)}function gt(Q,x,O,it){let mt=Q.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,it,x.data);else{mt.sort((Rt,A)=>Rt.start-A.start);let at=0;for(let Rt=1;Rt<mt.length;Rt++){let A=mt[at],Y=mt[Rt],nt=A.start+A.count,lt=tt(Y.start,x.width,4),_t=tt(A.start,x.width,4);Y.start<=nt+1&&lt===_t&&tt(Y.start+Y.count-1,x.width,4)===lt?A.count=Math.max(A.count,Y.start+Y.count-A.start):(++at,mt[at]=Y)}mt.length=at+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Rt=0,A=mt.length;Rt<A;Rt++){let Y=mt[Rt],nt=Math.floor(Y.start/4),lt=Math.ceil(Y.count/4),_t=nt%x.width,wt=Math.floor(nt/x.width),Vt=lt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,_t,wt,Vt,et,O,it,x.data)}Q.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function dt(Q,x,O){let it=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(it=i.TEXTURE_3D);let J=ae(Q,x),mt=x.source;e.bindTexture(it,Q.__webglTexture,i.TEXTURE0+O);let at=n.get(mt);if(mt.version!==at.__version||J===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let et=he.getPrimaries(he.workingColorSpace),$t=x.colorSpace===bn?null:he.getPrimaries(x.colorSpace),Nt=x.colorSpace===bn||et===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Z=w(x.image,!1,s.maxTextureSize);Z=Pt(x,Z);let ht=r.convert(x.format,x.colorSpace),Rt=r.convert(x.type),A=b(x.internalFormat,ht,Rt,x.normalized,x.colorSpace,x.isVideoTexture);Jt(it,x);let Y,nt=x.mipmaps,lt=x.isVideoTexture!==!0,_t=at.__version===void 0||J===!0,wt=mt.dataReady,Vt=S(x,Z);if(x.isDepthTexture)A=_(x.format===$n,x.type),_t&&(lt?e.texStorage2D(i.TEXTURE_2D,1,A,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,A,Z.width,Z.height,0,ht,Rt,null));else if(x.isDataTexture)if(nt.length>0){lt&&_t&&e.texStorage2D(i.TEXTURE_2D,Vt,A,nt[0].width,nt[0].height);for(let et=0,$t=nt.length;et<$t;et++)Y=nt[et],lt?wt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Y.width,Y.height,ht,Rt,Y.data):e.texImage2D(i.TEXTURE_2D,et,A,Y.width,Y.height,0,ht,Rt,Y.data);x.generateMipmaps=!1}else lt?(_t&&e.texStorage2D(i.TEXTURE_2D,Vt,A,Z.width,Z.height),wt&&gt(x,Z,ht,Rt)):e.texImage2D(i.TEXTURE_2D,0,A,Z.width,Z.height,0,ht,Rt,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){lt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,A,nt[0].width,nt[0].height,Z.depth);for(let et=0,$t=nt.length;et<$t;et++)if(Y=nt[et],x.format!==zn)if(ht!==null)if(lt){if(wt)if(x.layerUpdates.size>0){let Nt=Jl(Y.width,Y.height,x.format,x.type);for(let St of x.layerUpdates){let jt=Y.data.subarray(St*Nt/Y.data.BYTES_PER_ELEMENT,(St+1)*Nt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,St,Y.width,Y.height,1,ht,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Y.width,Y.height,Z.depth,ht,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,A,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Y.width,Y.height,Z.depth,ht,Rt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,A,Y.width,Y.height,Z.depth,0,ht,Rt,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{lt&&_t&&e.texStorage2D(i.TEXTURE_2D,Vt,A,nt[0].width,nt[0].height);for(let et=0,$t=nt.length;et<$t;et++)Y=nt[et],x.format!==zn?ht!==null?lt?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Y.width,Y.height,ht,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,et,A,Y.width,Y.height,0,Y.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?wt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Y.width,Y.height,ht,Rt,Y.data):e.texImage2D(i.TEXTURE_2D,et,A,Y.width,Y.height,0,ht,Rt,Y.data)}else if(x.isDataArrayTexture)if(lt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,A,Z.width,Z.height,Z.depth),wt)if(x.layerUpdates.size>0){let et=Jl(Z.width,Z.height,x.format,x.type);for(let $t of x.layerUpdates){let Nt=Z.data.subarray($t*et/Z.data.BYTES_PER_ELEMENT,($t+1)*et/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,Z.width,Z.height,1,ht,Rt,Nt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ht,Rt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,A,Z.width,Z.height,Z.depth,0,ht,Rt,Z.data);else if(x.isData3DTexture)lt?(_t&&e.texStorage3D(i.TEXTURE_3D,Vt,A,Z.width,Z.height,Z.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ht,Rt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,A,Z.width,Z.height,Z.depth,0,ht,Rt,Z.data);else if(x.isFramebufferTexture){if(_t)if(lt)e.texStorage2D(i.TEXTURE_2D,Vt,A,Z.width,Z.height);else{let et=Z.width,$t=Z.height;for(let Nt=0;Nt<Vt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,A,et,$t,0,ht,Rt,null),et>>=1,$t>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==et){et.appendChild(Z),d.add(x),et.onpaint=jt=>{let Qe=jt.changedElements;for(let K of d)Qe.includes(K.image)&&(K.needsUpdate=!0)},et.requestPaint();return}let $t;try{$t=et.getElementImageDefaultSize(Z)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;et.requestPaint();return}let Nt=Math.ceil($t.width),St=Math.ceil($t.height);if(Nt===0||St===0)return;(_t||Q.__width!==Nt||Q.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),Q.__width=Nt,Q.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Nt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(lt&&_t){let et=Xt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Vt,A,et.width,et.height)}for(let et=0,$t=nt.length;et<$t;et++)Y=nt[et],lt?wt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ht,Rt,Y):e.texImage2D(i.TEXTURE_2D,et,A,ht,Rt,Y);x.generateMipmaps=!1}else if(lt){if(_t){let et=Xt(Z);e.texStorage2D(i.TEXTURE_2D,Vt,A,et.width,et.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Rt,Z)}else e.texImage2D(i.TEXTURE_2D,0,A,ht,Rt,Z);T(x)&&x.mipmapsAutoUpdate===!0&&y(it),at.__version=mt.version,x.onUpdate&&x.onUpdate(x)}Q.__version=x.version}function At(Q,x,O){if(x.image.length!==6)return;let it=ae(Q,x),J=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+O);let mt=n.get(J);if(J.version!==mt.__version||it===!0){e.activeTexture(i.TEXTURE0+O);let at=he.getPrimaries(he.workingColorSpace),q=x.colorSpace===bn?null:he.getPrimaries(x.colorSpace),Z=x.colorSpace===bn||at===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ht=x.isCompressedTexture||x.image[0].isCompressedTexture,Rt=x.image[0]&&x.image[0].isDataTexture,A=[];for(let St=0;St<6;St++)!ht&&!Rt?A[St]=w(x.image[St],!0,s.maxCubemapSize):A[St]=Rt?x.image[St].image:x.image[St],A[St]=Pt(x,A[St]);let Y=A[0],nt=r.convert(x.format,x.colorSpace),lt=r.convert(x.type),_t=b(x.internalFormat,nt,lt,x.normalized,x.colorSpace),wt=x.isVideoTexture!==!0,Vt=mt.__version===void 0||it===!0,et=J.dataReady,$t=S(x,Y);Jt(i.TEXTURE_CUBE_MAP,x);let Nt;if(x.isDepthTexture){if(_t=_(x.format===$n,x.type),Vt)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,Y.width,Y.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,Y.width,Y.height,0,nt,lt,null)}else if(ht){wt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,_t,Y.width,Y.height);for(let St=0;St<6;St++){Nt=A[St].mipmaps;for(let jt=0;jt<Nt.length;jt++){let Qe=Nt[jt];x.format!==zn?nt!==null?wt?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,0,0,Qe.width,Qe.height,nt,Qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,_t,Qe.width,Qe.height,0,Qe.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,0,0,Qe.width,Qe.height,nt,lt,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,_t,Qe.width,Qe.height,0,nt,lt,Qe.data)}}}else{if(Nt=x.mipmaps,wt&&Vt){Nt.length>0&&$t++;let St=Xt(A[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,_t,St.width,St.height)}for(let St=0;St<6;St++)if(Rt){wt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,A[St].width,A[St].height,nt,lt,A[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,A[St].width,A[St].height,0,nt,lt,A[St].data);for(let jt=0;jt<Nt.length;jt++){let K=Nt[jt].image[St].image;wt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,0,0,K.width,K.height,nt,lt,K.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,_t,K.width,K.height,0,nt,lt,K.data)}}else{wt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,nt,lt,A[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,_t,nt,lt,A[St]);for(let jt=0;jt<Nt.length;jt++){let Qe=Nt[jt];wt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,0,0,nt,lt,Qe.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,_t,nt,lt,Qe.image[St])}}}T(x)&&x.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),mt.__version=J.version,x.onUpdate&&x.onUpdate(x)}Q.__version=x.version}function yt(Q,x,O,it,J,mt){let at=r.convert(O.format,O.colorSpace),q=r.convert(O.type),Z=b(O.internalFormat,at,q,O.normalized,O.colorSpace),ht=n.get(x),Rt=n.get(O);if(Rt.__renderTarget=x,!ht.__hasExternalTextures){let A=Math.max(1,x.width>>mt),Y=Math.max(1,x.height>>mt);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,mt,Z,A,Y,x.depth,0,at,q,null):e.texImage2D(J,mt,Z,A,Y,0,at,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,Q),rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,J,Rt.__webglTexture,0,Dt(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,J,Rt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(Q,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,Q),x.depthBuffer){let it=x.depthTexture,J=it&&it.isDepthTexture?it.type:null,mt=_(x.stencilBuffer,J),at=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(x),mt,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(x),mt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,mt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Q)}else{let it=x.textures;for(let J=0;J<it.length;J++){let mt=it[J],at=r.convert(mt.format,mt.colorSpace),q=r.convert(mt.type),Z=b(mt.internalFormat,at,q,mt.normalized,mt.colorSpace);rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(x),Z,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(x),Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(Q,x,O){let it=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,Q),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(x.depthTexture);J.__renderTarget=x;let mt=it?x.depthTexture.image[0]:x.depthTexture.image;(!J.__webglTexture||mt.width!==x.width||mt.height!==x.height)&&(mt.width=x.width,mt.height=x.height,x.depthTexture.needsUpdate=!0),it?Lt(x.depthTexture,0):ft(x.depthTexture,0);let at=J.__webglTexture,q=Dt(x),Z=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ht=x.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Yn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Z,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Z,at,0);else if(x.depthTexture.format===$n)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Z,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Z,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(Q){let x=n.get(Q),O=Q.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==Q.depthTexture){let it=Q.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),it){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,it.removeEventListener("dispose",J)};it.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=it}if(Q.depthTexture&&!x.__autoAllocateDepthBuffer)if(O)for(let it=0;it<6;it++)pt(x.__webglFramebuffer[it],Q,it);else Q.texture.mipmaps.length>0?pt(x.__webglFramebuffer[0],Q,0):pt(x.__webglFramebuffer,Q,0);else if(O){x.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[it]),x.__webglDepthbuffer[it]===void 0)x.__webglDepthbuffer[it]=i.createRenderbuffer(),kt(x.__webglDepthbuffer[it],Q,!1);else{let J=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=x.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,mt)}}else if(Q.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),kt(x.__webglDepthbuffer,Q,!1);else{let J=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(Q,x,O){let it=n.get(Q);x!==void 0&&yt(it.__webglFramebuffer,Q,Q.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&ee(Q)}function ce(Q){let x=Q.texture,O=n.get(Q),it=n.get(x);Q.addEventListener("dispose",F),P(Q);let J=Q.textures,mt=Q.isWebGLCubeRenderTarget===!0,at=J.length>1;if(at||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=x.version,a.memory.textures++),mt){O.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){O.__webglFramebuffer[q]=[];for(let Z=0;Z<x.mipmaps.length;Z++)O.__webglFramebuffer[q][Z]=i.createFramebuffer()}else O.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){O.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)O.__webglFramebuffer[q]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(at)for(let q=0,Z=J.length;q<Z;q++){let ht=n.get(J[q]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(Q.samples>0&&rt(Q)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let q=0;q<J.length;q++){let Z=J[q];O.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[q]);let ht=r.convert(Z.format,Z.colorSpace),Rt=r.convert(Z.type),A=b(Z.internalFormat,ht,Rt,Z.normalized,Z.colorSpace,Q.isXRRenderTarget===!0),Y=Dt(Q);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,A,Q.width,Q.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,O.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),Q.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(O.__webglDepthRenderbuffer,Q,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)yt(O.__webglFramebuffer[q][Z],Q,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Z);else yt(O.__webglFramebuffer[q],Q,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);T(x)?y(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,Z=J.length;q<Z;q++){let ht=J[q],Rt=n.get(ht),A=i.TEXTURE_2D;(Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(A=Q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(A,Rt.__webglTexture),Jt(A,ht),yt(O.__webglFramebuffer,Q,ht,i.COLOR_ATTACHMENT0+q,A,0),T(ht)&&y(A)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(q=Q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,it.__webglTexture),Jt(q,x),x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)yt(O.__webglFramebuffer[Z],Q,x,i.COLOR_ATTACHMENT0,q,Z);else yt(O.__webglFramebuffer,Q,x,i.COLOR_ATTACHMENT0,q,0);T(x)?y(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}Q.depthBuffer&&ee(Q)}function C(Q){let x=Q.textures;for(let O=0,it=x.length;O<it;O++){let J=x[O];if(T(J)&&J.mipmapsAutoUpdate===!0){let mt=E(Q),at=n.get(J).__webglTexture;e.bindTexture(mt,at),y(mt),e.unbindTexture()}}}let Re=[];function ie(Q){if(Q.samples>0){if(rt(Q)===!1){let x=Q.textures,O=Q.width,it=Q.height,J=i.COLOR_BUFFER_BIT,mt=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(Q),q=x.length>1;if(q)for(let ht=0;ht<x.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),Q.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let ht=0;ht<x.length;ht++){if(Q.resolveDepthBuffer&&(Q.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),Q.stencilBuffer&&Q.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[ht]);let Rt=n.get(x[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,O,it,0,0,O,it,J,i.NEAREST),l===!0&&(Re.length=0,Re.push(i.COLOR_ATTACHMENT0+ht),Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&Re.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let ht=0;ht<x.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,at.__webglColorRenderbuffer[ht]);let Rt=n.get(x[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&l){let x=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Dt(Q){return Math.min(s.maxSamples,Q.samples)}function rt(Q){let x=n.get(Q);return Q.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function xe(Q){let x=a.render.frame;h.get(Q)!==x&&(h.set(Q,x),Q.update())}function Pt(Q,x){let O=Q.colorSpace,it=Q.format,J=Q.type;return Q.isCompressedTexture===!0||Q.isVideoTexture===!0||O!==Ni&&O!==bn&&(he.getTransfer(O)===me?(it!==zn||J!==Sn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",O)),x}function Xt(Q){return typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement?(c.width=Q.naturalWidth||Q.width,c.height=Q.naturalHeight||Q.height):typeof VideoFrame<"u"&&Q instanceof VideoFrame?(c.width=Q.displayWidth,c.height=Q.displayHeight):(c.width=Q.width,c.height=Q.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=j,this.getTextureUnits=ct,this.setTextureUnits=bt,this.setTexture2D=ft,this.setTexture2DArray=Et,this.setTexture3D=zt,this.setTextureCube=Lt,this.rebindTextures=ne,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=rt,this.dispose=G}function Q1(i,t){function e(n,s=bn){let r,a=he.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===Ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ul)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pl)return i.BYTE;if(n===Nl)return i.SHORT;if(n===Ms)return i.UNSIGNED_SHORT;if(n===Oa)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Fl)return i.ALPHA;if(n===Ol)return i.RGB;if(n===zn)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===Bl)return i.RED;if(n===ka)return i.RED_INTEGER;if(n===Ei)return i.RG;if(n===Ga)return i.RG_INTEGER;if(n===Va)return i.RGBA_INTEGER;if(n===or||n===lr||n===cr||n===hr)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===Za||n===Ka||n===Ja||n===$a||n===ur||n===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===Za)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ja)return r.COMPRESSED_R11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ur)return r.COMPRESSED_RG11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===to)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===no)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===io)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===so)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ro)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ao)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===co)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ho)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===po)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===go||n===_o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mo)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xo||n===vo||n===dr||n===Mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var T1=`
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

}`,dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:T1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fc=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,M=typeof XRWebGLBinding<"u",m=new dc,f={},w=e.getContextAttributes(),T=null,y=null,E=[],b=[],_=new Mt,S=null,P=null,L=new ln;L.viewport=new pe;let N=new ln;N.viewport=new pe;let F=[L,N],I=new Na,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ft=E[X];return ft===void 0&&(ft=new os,E[X]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(X){let ft=E[X];return ft===void 0&&(ft=new os,E[X]=ft),ft.getGripSpace()},this.getHand=function(X){let ft=E[X];return ft===void 0&&(ft=new os,E[X]=ft),ft.getHandSpace()};function W(X){let ft=b.indexOf(X.inputSource);if(ft===-1)return;let Et=E[ft];Et!==void 0&&(Et.update(X.inputSource,X.frame,c||a),Et.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",$);for(let X=0;X<E.length;X++){let ft=b[X];ft!==null&&(b[X]=null,E[X].disconnect(ft))}z=null,G=null,m.reset();for(let X in f)delete f[X];if(t.setRenderTarget(T),p=null,u=null,d=null,s=null,y=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),P!==null){let X=P.camera;X.fov=P.fov,X.zoom=P.zoom,X.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",U),s.addEventListener("inputsourceschange",$),w.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,zt=null,Lt=null;w.depth&&(Lt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=w.stencil?$n:Yn,zt=w.stencil?ki:On);let Bt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Mn(u.textureWidth,u.textureHeight,{format:zn,type:Sn,depthTexture:new ui(u.textureWidth,u.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Mn(p.framebufferWidth,p.framebufferHeight,{format:zn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(X){for(let ft=0;ft<X.removed.length;ft++){let Et=X.removed[ft],zt=b.indexOf(Et);zt>=0&&(b[zt]=null,E[zt].disconnect(Et))}for(let ft=0;ft<X.added.length;ft++){let Et=X.added[ft],zt=b.indexOf(Et);if(zt===-1){for(let Bt=0;Bt<E.length;Bt++)if(Bt>=b.length){b.push(Et),zt=Bt;break}else if(b[Bt]===null){b[Bt]=Et,zt=Bt;break}if(zt===-1)break}let Lt=E[zt];Lt&&Lt.connect(Et)}}function H(X,ft){ft===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ft.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ft=X.near,Et=X.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),I.near=N.near=L.near=ft,I.far=N.far=L.far=Et,(z!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,G=I.far),I.layers.mask=X.layers.mask|6,L.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let zt=X.parent,Lt=I.cameras;H(I,zt);for(let Bt=0;Bt<Lt.length;Bt++)H(Lt[Bt],zt);I.projectionMatrix.copy(L.projectionMatrix),I.projectionMatrixInverse.copy(L.projectionMatrixInverse),P===null&&X.isPerspectiveCamera&&(P={camera:X,fov:X.fov,zoom:X.zoom}),j(X,I,zt)};function j(X,ft,Et){Et===null?X.matrix.copy(ft.matrixWorld):(X.matrix.copy(Et.matrixWorld),X.matrix.invert(),X.matrix.multiply(ft.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ft.projectionMatrix),X.projectionMatrixInverse.copy(ft.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=oa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(X){return f[X]};let ct=null;function bt(X,ft){if(h=ft.getViewerPose(c||a),g=ft,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let zt=!1;Et.length!==I.cameras.length&&(I.cameras.length=0,zt=!0);for(let Ft=0;Ft<Et.length;Ft++){let Jt=Et[Ft],ae=null;if(p!==null)ae=p.getViewport(Jt);else{let gt=d.getViewSubImage(u,Jt);ae=gt.viewport,Ft===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let tt=F[Ft];tt===void 0&&(tt=new ln,tt.layers.enable(Ft),tt.viewport=new pe,F[Ft]=tt),tt.matrix.fromArray(Jt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Jt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ae.x,ae.y,ae.width,ae.height),Ft===0&&(I.matrix.copy(tt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),zt===!0&&I.cameras.push(tt)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let Ft=d.getDepthInformation(Et[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,s.renderState)}if(Lt&&Lt.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let Ft=0;Ft<Et.length;Ft++){let Jt=Et[Ft].camera;if(Jt){let ae=f[Jt];ae||(ae=new Xs,f[Jt]=ae);let tt=d.getCameraImage(Jt);ae.sourceTexture=tt}}}}for(let Et=0;Et<E.length;Et++){let zt=b[Et],Lt=E[Et];zt!==null&&Lt!==void 0&&Lt.update(zt,ft,c||a)}ct&&ct(X,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),g=null}let Gt=new uu;Gt.setAnimationLoop(bt),this.setAnimationLoop=function(X){ct=X},this.dispose=function(){}}},A1=new we,yu=new Kt;yu.set(-1,0,0,0,1,0,0,0,1);function R1(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Yl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,T,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),M(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,w,T):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===hn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===hn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=t.get(f),T=w.envMap,y=w.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yu),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=T*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===hn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function M(m,f){let w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C1(i,t,e,n){let s={},r={};function a(w,T){let y=T.program;n.uniformBlockBinding(w,y,s[w.id])}function o(w,T){let y=s[w.id];y===void 0&&(g(w),y=l(w),s[w.id]=y,w.addEventListener("dispose",m));let E=T.program;n.updateUBOMapping(w,E);let b=t.render.frame;r[w.id]!==b&&(c(w),r[w.id]=b)}function l(w){let T=i.createBuffer(),y=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(w){let T=s[w.id],y=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,_=y.length;b<_;b++){let S=y[b];if(Array.isArray(S))for(let P=0,L=S.length;P<L;P++)h(S[P],b,P,E);else h(S,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,T,y,E){if(u(w,T,y,E)===!0){let b=w.__offset,_=w.value;if(Array.isArray(_)){let S=0;for(let P=0;P<_.length;P++){let L=_[P],N=M(L,!0);d(L,w.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,w.__data)}}function d(w,T,y){typeof w=="number"||typeof w=="boolean"?T[y]=w:w.isMatrix3?(T[y]=w.elements[0],T[y+1]=w.elements[1],T[y+2]=w.elements[2],T[y+3]=0,T[y+4]=w.elements[3],T[y+5]=w.elements[4],T[y+6]=w.elements[5],T[y+7]=0,T[y+8]=w.elements[6],T[y+9]=w.elements[7],T[y+10]=w.elements[8],T[y+11]=0):ArrayBuffer.isView(w)?T.set(w.subarray(0,T.length-y),y):w.toArray(T,y)}function u(w,T,y,E){let b=w.value,_=T+"_"+y;if(Array.isArray(b)){E[_]===void 0&&(E[_]=[]);let S=E[_],P=!1;for(let L=0;L<b.length;L++)p(b[L],S,L)===!0&&(P=!0);return P}return p(b,E,_)}function p(w,T,y){if(T[y]===void 0)return typeof w=="number"||typeof w=="boolean"?T[y]=w:ArrayBuffer.isView(w)?T[y]=w.slice():T[y]=w.clone(),!0;{let E=T[y];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return T[y]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(E.equals(w)===!1)return E.copy(w),!0}}return!1}function g(w){let T=w.uniforms,y=0,E=16;for(let _=0,S=T.length;_<S;_++){let P=Array.isArray(T[_])?T[_]:[T[_]];for(let L=0,N=P.length;L<N;L++){let F=P[L],I=Array.isArray(F.value)?F.value:[F.value],z=Array.isArray(T[_])||Array.isArray(F.value),G=y;for(let U=0,$=I.length;U<$;U++){let H=I[U],j=M(H,z),ct=y%E,bt=ct%j.boundary,Gt=ct+bt;y+=bt,Gt!==0&&E-Gt<j.storage&&(y+=E-Gt),U===0&&(G=y),y+=j.storage}let W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((y-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let b=y%E;return b>0&&(y+=E-b),w.__size=y,w.__cache={},this}function M(w,T){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=16,y.storage=48):w.isMatrix4?(y.boundary=16,y.storage=64):w.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(y.boundary=16,y.storage=w.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",w),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(w){let T=w.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:f}}var I1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function P1(){return jn===null&&(jn=new ua(I1,16,16,Ei,Bn),jn.name="DFG_LUT",jn.minFilter=cn,jn.magFilter=cn,jn.wrapS=Xn,jn.wrapT=Xn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var To=class{constructor(t={}){let{canvas:e=Ih(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Sn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=p,m=new Set([Va,Ga,ka]),f=new Set([Sn,On,Ms,ki,Ba,za]),w=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,_=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,N=!1,F=null,I=null,z=null,G=null;this._outputColorSpace=vn;let W=0,U=0,$=null,H=-1,j=null,ct=new pe,bt=new pe,Gt=null,X=new le(0),ft=0,Et=e.width,zt=e.height,Lt=1,Bt=null,ye=null,Ft=new pe(0,0,Et,zt),Jt=new pe(0,0,Et,zt),ae=!1,tt=new Ui,gt=new da,dt=!1,At=!1,yt=new we,kt=new D,pt=new pe,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function ce(){return $===null?Lt:1}let C=n;function Re(v,R){return e.getContext(v,R)}let ie,Dt,rt,xe,Pt,Xt,Q,x,O,it,J,mt,at,q,Z,ht,Rt,A,Y,nt,lt,_t,wt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",St,!1),C===null){let R="webgl2";if(C=Re(R,v),C===null)throw Re(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(v){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Yt("WebGLRenderer: "+v.message),v}function Vt(){ie=new H0(C),ie.init(),lt=new Q1(C,ie),Dt=new P0(C,ie,t,lt),rt=new b1(C,ie),Dt.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),I=C.createFramebuffer(),z=C.createFramebuffer(),G=C.createFramebuffer(),xe=new q0(C),Pt=new h1,Xt=new w1(C,ie,rt,Pt,Dt,lt,xe),Q=new V0(L),x=new Wd(C),_t=new C0(C,x),O=new W0(C,x,xe,_t),it=new Z0(C,O,x,_t,xe),A=new Y0(C,Dt,Xt),Z=new N0(Pt),J=new c1(L,Q,ie,Dt,_t,Z),mt=new R1(L,Pt),at=new d1,q=new x1(ie),Rt=new R0(L,Q,rt,it,g,l),ht=new S1(L,it,Dt),wt=new C1(C,xe,Dt,rt),Y=new I0(C,ie,xe),nt=new X0(C,ie,xe),xe.programs=J.programs,L.capabilities=Dt,L.extensions=ie,L.properties=Pt,L.renderLists=at,L.shadowMap=ht,L.state=rt,L.info=xe}M!==Sn&&(P=new J0(M,e.width,e.height,o,s,r));let et=new fc(L,C);this.xr=et,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let v=ie.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ie.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Lt},this.setPixelRatio=function(v){v===void 0||v===Lt||(Lt=v,this.setSize(Et,zt,!1))},this.getSize=function(v){return v.set(Et,zt)},this.setSize=function(v,R,V=!0){if(et.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=v,zt=R,e.width=Math.floor(v*Lt),e.height=Math.floor(R*Lt),V===!0&&(e.style.width=v+"px",e.style.height=R+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,v,R)},this.getDrawingBufferSize=function(v){return v.set(Et*Lt,zt*Lt).floor()},this.setDrawingBufferSize=function(v,R,V){Et=v,zt=R,Lt=V,e.width=Math.floor(v*V),e.height=Math.floor(R*V),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,v,R)},this.setEffects=function(v){if(M===Sn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let R=0;R<v.length;R++)if(v[R].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ct)},this.getViewport=function(v){return v.copy(Ft)},this.setViewport=function(v,R,V,B){v.isVector4?Ft.set(v.x,v.y,v.z,v.w):Ft.set(v,R,V,B),rt.viewport(ct.copy(Ft).multiplyScalar(ce()).round())},this.getScissor=function(v){return v.copy(Jt)},this.setScissor=function(v,R,V,B){v.isVector4?Jt.set(v.x,v.y,v.z,v.w):Jt.set(v,R,V,B),rt.scissor(bt.copy(Jt).multiplyScalar(ce()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(v){rt.setScissorTest(ae=v)},this.setOpaqueSort=function(v){Bt=v},this.setTransparentSort=function(v){ye=v},this.getClearColor=function(v){return v.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(v=!0,R=!0,V=!0){let B=0;if(v){let k=!1;if($!==null){let vt=$.texture.format;k=m.has(vt)}if(k){let vt=$.texture.type,It=f.has(vt),ut=Rt.getClearColor(),Qt=Rt.getClearAlpha(),Ot=ut.r,Ht=ut.g,se=ut.b;It?(w[0]=Ot,w[1]=Ht,w[2]=se,w[3]=Qt,C.clearBufferuiv(C.COLOR,0,w)):(T[0]=Ot,T[1]=Ht,T[2]=se,T[3]=Qt,C.clearBufferiv(C.COLOR,0,T))}else B|=C.COLOR_BUFFER_BIT}R&&(B|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&C.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),F=v},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),P!==null&&P.dispose(),Rt.dispose(),at.dispose(),q.dispose(),Xt.dispose(),Pt.dispose(),Q.dispose(),it.dispose(),O.dispose(),_t.dispose(),wt.dispose(),J.dispose(),et.dispose(),et.removeEventListener("sessionstart",ge),et.removeEventListener("sessionend",Ce),Te.stop()};function $t(v){v.preventDefault(),Wl("WebGLRenderer: Context Lost."),N=!0}function Nt(){Wl("WebGLRenderer: Context Restored."),N=!1;let v=xe.autoReset,R=ht.enabled,V=ht.autoUpdate,B=ht.needsUpdate,k=ht.type;Vt(),xe.autoReset=v,ht.enabled=R,ht.autoUpdate=V,ht.needsUpdate=B,ht.type=k}function St(v){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function jt(v){let R=v.target;R.removeEventListener("dispose",jt),Qe(R)}function Qe(v){K(v),Pt.remove(v)}function K(v){let R=Pt.get(v).programs;R!==void 0&&(R.forEach(function(V){J.releaseProgram(V)}),(v.isShaderMaterial||v.isNodeMaterial)&&J.releaseShaderCache(v))}this.renderBufferDirect=function(v,R,V,B,k,vt){R===null&&(R=ee);let It=k.isMesh&&k.matrixWorld.determinantAffine()<0,ut=Je(v,R,V,B,k);rt.setMaterial(B,It);let Qt=V.index,Ot=1;if(B.wireframe===!0){if(Qt=O.getWireframeAttribute(V),Qt===void 0)return;Ot=2}let Ht=V.drawRange,se=V.attributes.position,xt=Ht.start*Ot,Wt=(Ht.start+Ht.count)*Ot;vt!==null&&(xt=Math.max(xt,vt.start*Ot),Wt=Math.min(Wt,(vt.start+vt.count)*Ot)),Qt!==null?(xt=Math.max(xt,0),Wt=Math.min(Wt,Qt.count)):se!=null&&(xt=Math.max(xt,0),Wt=Math.min(Wt,se.count));let Me=Wt-xt;if(Me<0||Me===1/0)return;_t.setup(k,B,ut,V,Qt);let _e,ue=Y;if(Qt!==null&&(_e=x.get(Qt),ue=nt,ue.setIndex(_e)),k.isMesh)B.wireframe===!0?(rt.setLineWidth(B.wireframeLinewidth*ce()),ue.setMode(C.LINES)):ue.setMode(C.TRIANGLES);else if(k.isLine){let Be=B.linewidth;Be===void 0&&(Be=1),rt.setLineWidth(Be*ce()),k.isLineSegments?ue.setMode(C.LINES):k.isLineLoop?ue.setMode(C.LINE_LOOP):ue.setMode(C.LINE_STRIP)}else k.isPoints?ue.setMode(C.POINTS):k.isSprite&&ue.setMode(C.TRIANGLES);if(k.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))ue.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Be=k._multiDrawStarts,Ct=k._multiDrawCounts,Ge=k._multiDrawCount,de=Qt?x.get(Qt).bytesPerElement:1,ii=Pt.get(B).currentProgram.getUniforms();for(let qe=0;qe<Ge;qe++)ii.setValue(C,"_gl_DrawID",qe),ue.render(Be[qe]/de,Ct[qe])}else if(k.isInstancedMesh)ue.renderInstances(xt,Me,k.count);else if(V.isInstancedBufferGeometry){let Be=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ct=Math.min(V.instanceCount,Be);ue.renderInstances(xt,Me,Ct)}else ue.render(xt,Me)};function ot(v,R,V,B){F!==null&&v.isNodeMaterial&&F.setObject(B,v),dt===!0&&Z.setState(v,V,!1),v.transparent===!0&&v.side===nn&&v.forceSinglePass===!1?(v.side=hn,v.needsUpdate=!0,dn(v,R,B),v.side=Jn,v.needsUpdate=!0,dn(v,R,B),v.side=nn):dn(v,R,B)}this.compile=function(v,R,V=null){V===null&&(V=v),F!==null&&F.renderStart(v,R,V),b=q.get(V),b.init(R),S.push(b),V.traverseVisible(function(k){k.isLight&&k.layers.test(R.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),v!==V&&v.traverseVisible(function(k){k.isLight&&k.layers.test(R.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),At=this.localClippingEnabled,dt=Z.init(this.clippingPlanes,At),dt===!0&&Z.setGlobalState(this.clippingPlanes,R),F!==null&&ht.render(b.state.shadowsArray,V,R);let B=new Set;return v.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let vt=k.material;if(vt)if(Array.isArray(vt))for(let It=0;It<vt.length;It++){let ut=vt[It];ot(ut,V,R,k),B.add(ut)}else ot(vt,V,R,k),B.add(vt)}),b=S.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(v,R,V=null){let B=this.compile(v,R,V);return new Promise(k=>{function vt(){if(B.forEach(function(It){let Qt=Pt.get(It).currentProgram;(Qt===void 0||Qt.isReady())&&B.delete(It)}),B.size===0){k(v);return}setTimeout(vt,10)}ie.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let st=null;function Ut(v){st&&st(v)}function ge(){Te.stop()}function Ce(){Te.start()}let Te=new uu;Te.setAnimationLoop(Ut),typeof self<"u"&&Te.setContext(self),this.setAnimationLoop=function(v){st=v,et.setAnimationLoop(v),v===null?Te.stop():Te.start()},et.addEventListener("sessionstart",ge),et.addEventListener("sessionend",Ce),this.render=function(v,R){if(R!==void 0&&R.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(v,R);let V=et.enabled===!0&&et.isPresenting===!0,B=P!==null&&($===null||V)&&P.begin(L,$);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(R),R=et.getCamera()),v.isScene===!0&&v.onBeforeRender(L,v,R,$),b=q.get(v,S.length),b.init(R),b.state.textureUnits=Xt.getTextureUnits(),S.push(b),yt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?gt.setFromArrayCamera(R):tt.setFromProjectionMatrix(yt,Qn,R.reversedDepth),At=this.localClippingEnabled,dt=Z.init(this.clippingPlanes,At),E=at.get(v,_.length),E.init(),_.push(E),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let It=L.xr.getDepthSensingMesh();It!==null&&te(It,R,-1/0,L.sortObjects)}te(v,R,0,L.sortObjects),E.finish(),F!==null&&F.updateLights(b.state.lightsArray),L.sortObjects===!0&&E.sort(Bt,ye),ne=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ne&&Rt.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),dt===!0&&Z.beginShadows();let k=b.state.shadowsArray;if(ht.render(k,v,R),dt===!0&&Z.endShadows(),(B&&P.hasRenderPass())===!1){let It=E.opaque,ut=E.transmissive;if(b.setupLights(),R.isArrayCamera){let Qt=R.cameras;if(ut.length>0)for(let Ot=0,Ht=Qt.length;Ot<Ht;Ot++){let se=Qt[Ot];gn(It,ut,v,se)}ne&&Rt.render(v);for(let Ot=0,Ht=Qt.length;Ot<Ht;Ot++){let se=Qt[Ot];Ue(E,v,se,se.viewport)}}else ut.length>0&&gn(It,ut,v,R),ne&&Rt.render(v),Ue(E,v,R)}$!==null&&U===0&&(Xt.updateMultisampleRenderTarget($),Xt.updateRenderTargetMipmap($)),B&&P.end(L),v.isScene===!0&&v.onAfterRender(L,v,R),_t.resetDefaultState(),H=-1,j=null,S.pop(),S.length>0?(b=S[S.length-1],Xt.setTextureUnits(b.state.textureUnits),dt===!0&&Z.setGlobalState(L.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,F!==null&&F.renderEnd()};function te(v,R,V,B){if(v.visible===!1)return;if(v.layers.test(R.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(R);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){let It=R.isArrayCamera?gt:tt;if(!v.frustumCulled||v.intersectsFrustum(It)){B&&pt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(yt);let ut=it.update(v),Qt=v.material;Qt.visible&&E.push(v,ut,Qt,V,pt.z,null,R)}}else if(v.isMesh||v.isLine||v.isPoints){let It=R.isArrayCamera?gt:tt;if(!v.frustumCulled||v.intersectsFrustum(It)){let ut=it.update(v),Qt=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),pt.copy(v.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),pt.copy(ut.boundingSphere.center)),pt.applyMatrix4(v.matrixWorld).applyMatrix4(yt)),Array.isArray(Qt)){let Ot=ut.groups;for(let Ht=0,se=Ot.length;Ht<se;Ht++){let xt=Ot[Ht],Wt=Qt[xt.materialIndex];Wt&&Wt.visible&&E.push(v,ut,Wt,V,pt.z,xt,R)}}else Qt.visible&&E.push(v,ut,Qt,V,pt.z,null,R)}}}let vt=v.children;for(let It=0,ut=vt.length;It<ut;It++)te(vt[It],R,V,B)}function Ue(v,R,V,B){let{opaque:k,transmissive:vt,transparent:It}=v;b.setupLightsView(V),dt===!0&&Z.setGlobalState(L.clippingPlanes,V),B&&rt.viewport(ct.copy(B)),k.length>0&&Ne(k,R,V),vt.length>0&&Ne(vt,R,V),It.length>0&&Ne(It,R,V),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function gn(v,R,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[B.id]===void 0){let xt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[B.id]=new Mn(1,1,{generateMipmaps:!0,type:xt?Bn:Sn,minFilter:pi,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let vt=b.state.transmissionRenderTarget[B.id],It=B.viewport||ct;vt.setSize(It.z*L.transmissionResolutionScale,It.w*L.transmissionResolutionScale);let ut=L.getRenderTarget(),Qt=L.getActiveCubeFace(),Ot=L.getActiveMipmapLevel();L.setRenderTarget(vt),L.getClearColor(X),ft=L.getClearAlpha(),ft<1&&L.setClearColor(16777215,.5),L.clear(),ne&&Rt.render(V);let Ht=L.toneMapping;L.toneMapping=En;let se=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),b.setupLightsView(B),dt===!0&&Z.setGlobalState(L.clippingPlanes,B),Ne(v,V,B),Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let Wt=0,Me=R.length;Wt<Me;Wt++){let _e=R[Wt],{object:ue,geometry:Be,material:Ct,group:Ge}=_e;if(Ct.side===nn&&ue.layers.test(B.layers)){let de=Ct.side;Ct.side=hn,Ct.needsUpdate=!0,Fe(ue,V,B,Be,Ct,Ge),Ct.side=de,Ct.needsUpdate=!0,xt=!0}}xt===!0&&(Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt))}L.setRenderTarget(ut,Qt,Ot),L.setClearColor(X,ft),se!==void 0&&(B.viewport=se),L.toneMapping=Ht}function Ne(v,R,V){let B=R.isScene===!0?R.overrideMaterial:null;for(let k=0,vt=v.length;k<vt;k++){let It=v[k],{object:ut,geometry:Qt,group:Ot}=It,Ht=It.material;Ht.allowOverride===!0&&B!==null&&(Ht=B),ut.layers.test(V.layers)&&Fe(ut,R,V,Qt,Ht,Ot)}}function Fe(v,R,V,B,k,vt){F!==null&&k.isNodeMaterial&&F.setObject(v,k),v.onBeforeRender(L,R,V,B,k,vt),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),k.onBeforeRender(L,R,V,B,v,vt),k.transparent===!0&&k.side===nn&&k.forceSinglePass===!1?(k.side=hn,k.needsUpdate=!0,L.renderBufferDirect(V,R,B,k,v,vt),k.side=Jn,k.needsUpdate=!0,L.renderBufferDirect(V,R,B,k,v,vt),k.side=nn):L.renderBufferDirect(V,R,B,k,v,vt),v.onAfterRender(L,R,V,B,k,vt)}function an(v){let R=0;for(let V of v)V.texture!==null&&R++;return R}function dn(v,R,V){R.isScene!==!0&&(R=ee);let B=Pt.get(v),k=b.state.lights,vt=b.state.shadowsArray,It=k.state.version,ut=J.getParameters(v,k.state,vt,R,V,b.state.lightProbeGridArray),Qt=J.getProgramCacheKey(ut),Ot=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,B.fog=R.fog;let Ht=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=Q.get(v.envMap||B.environment,Ht),B.envMapRotation=B.environment!==null&&v.envMap===null?R.environmentRotation:v.envMapRotation,Ot===void 0&&(v.addEventListener("dispose",jt),Ot=new Map,B.programs=Ot,B.programVariants=new Map);let se=Ot.get(Qt);if(se!==void 0){if(B.currentProgram===se&&B.lightsStateVersion===It)return ve(v,ut),se}else ut.uniforms=J.getUniforms(v),F!==null&&v.isNodeMaterial&&F.build(v,V,ut),v.onBeforeCompile(ut,L),se=J.acquireProgram(ut,Qt),Ot.set(Qt,se),B.uniforms=ut.uniforms;let xt=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(xt.clippingPlanes=Z.uniform),ve(v,ut),B.needsLights=ke(v),B.lightsStateVersion=It,B.needsLights&&(xt.ambientLightColor.value=k.state.ambient,xt.sunLights.value=k.state.sun,xt.sunLightShadows.value=k.state.sunShadow,xt.directionalLights.value=k.state.directional,xt.directionalLightShadows.value=k.state.directionalShadow,xt.spotLights.value=k.state.spot,xt.spotLightShadows.value=k.state.spotShadow,xt.rectAreaLights.value=k.state.rectArea,xt.ltc_1.value=k.state.rectAreaLTC1,xt.ltc_2.value=k.state.rectAreaLTC2,xt.pointLights.value=k.state.point,xt.pointLightShadows.value=k.state.pointShadow,xt.hemisphereLights.value=k.state.hemi,xt.sunShadowMatrix.value=k.state.sunShadowMatrix,xt.sunShadowCascade.value=k.state.sunShadowCascade,xt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,xt.spotLightMatrix.value=k.state.spotLightMatrix,xt.spotLightMap.value=k.state.spotLightMap,xt.pointShadowMatrix.value=k.state.pointShadowMatrix),B.numLightProbeGrids=an(b.state.lightProbeGridArray),B.currentProgram=se,B.uniformsList=null,se}function kn(v,R,V,B,k){let vt=Pt.get(v),It=vt.currentProgram.id+","+B+","+k,ut=vt.programVariants.get(It);return ut===void 0?(ut=dn(v,R,V),vt.programVariants.set(It,ut)):(vt.currentProgram=ut,vt.uniformsList=null,vt.outputColorSpace=B,vt.toneMapping=k),ut}function qt(v){if(v.uniformsList===null){let R=v.currentProgram.getUniforms();v.uniformsList=Ls.seqWithValue(R.seq,v.uniforms)}return v.uniformsList}function ve(v,R){let V=Pt.get(v);V.outputColorSpace=R.outputColorSpace,V.batching=R.batching,V.batchingColor=R.batchingColor,V.instancing=R.instancing,V.instancingColor=R.instancingColor,V.instancingMorph=R.instancingMorph,V.skinning=R.skinning,V.morphTargets=R.morphTargets,V.morphNormals=R.morphNormals,V.morphColors=R.morphColors,V.morphTargetsCount=R.morphTargetsCount,V.numClippingPlanes=R.numClippingPlanes,V.numIntersection=R.numClipIntersection,V.vertexAlphas=R.vertexAlphas,V.vertexTangents=R.vertexTangents,V.toneMapping=R.toneMapping}function Je(v,R,V,B,k){R.isScene!==!0&&(R=ee),Xt.resetTextureUnits();let vt=R.fog,It=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?R.environment:null,ut=$===null?L.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:he.workingColorSpace,Qt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ot=Q.get(B.envMap||It,Qt),Ht=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,se=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),xt=!!V.morphAttributes.position,Wt=!!V.morphAttributes.normal,Me=!!V.morphAttributes.color,_e=En;B.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(_e=L.toneMapping);let ue=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Be=ue!==void 0?ue.length:0,Ct=Pt.get(B),Ge=b.state.lights;if(dt===!0&&(At===!0||v!==j)){let Se=v===j&&B.id===H;Z.setState(B,v,Se)}let de=!1,ii=!1;B.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==Ge.state.version||k.isBatchedMesh&&Ct.batching===!1||!k.isBatchedMesh&&Ct.batching===!0||k.isBatchedMesh&&Ct.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ct.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ct.instancing===!1||!k.isInstancedMesh&&Ct.instancing===!0||k.isSkinnedMesh&&Ct.skinning===!1||!k.isSkinnedMesh&&Ct.skinning===!0||k.isInstancedMesh&&Ct.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ct.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ct.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ct.instancingMorph===!1&&k.morphTexture!==null||Ct.envMap!==Ot||B.fog===!0&&Ct.fog!==vt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Z.numPlanes||Ct.numIntersection!==Z.numIntersection)||Ct.vertexAlphas!==Ht||Ct.vertexTangents!==se||Ct.morphTargets!==xt||Ct.morphNormals!==Wt||Ct.morphColors!==Me||Ct.morphTargetsCount!==Be||Ct.numLightProbeGrids!==an(b.state.lightProbeGridArray)?de=!0:(Ct.outputColorSpace!==ut||Ct.toneMapping!==_e)&&(ii=!0):(de=!0,Ct.__version=B.version);let qe=Ct.currentProgram;(de===!0||ii===!0)&&(qe=ii===!0?kn(B,R,k,ut,_e):dn(B,R,k),F&&B.isNodeMaterial&&F.onUpdateProgram(B,qe,Ct));let Vi=!1,Gn=!1,si=!1,fe=qe.getUniforms(),Ye=Ct.uniforms;if(rt.useProgram(qe.program)&&(Vi=!0,Gn=!0,si=!0),B.id!==H&&(H=B.id,Gn=!0),Vi||j!==v){rt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),fe.setValue(C,"projectionMatrix",v.projectionMatrix),fe.setValue(C,"viewMatrix",v.matrixWorldInverse);let Ve=fe.map.cameraPosition;Ve!==void 0&&Ve.setValue(C,kt.setFromMatrixPosition(v.matrixWorld)),Dt.logarithmicDepthBuffer&&fe.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&fe.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),j!==v&&(j=v,Gn=!0,si=!0)}if(Ct.needsLights&&(Ge.state.sunShadowMap.length>0&&fe.setValue(C,"sunShadowMap",Ge.state.sunShadowMap,Xt),Ge.state.directionalShadowMap.length>0&&fe.setValue(C,"directionalShadowMap",Ge.state.directionalShadowMap,Xt),Ge.state.spotShadowMap.length>0&&fe.setValue(C,"spotShadowMap",Ge.state.spotShadowMap,Xt),Ge.state.pointShadowMap.length>0&&fe.setValue(C,"pointShadowMap",Ge.state.pointShadowMap,Xt)),k.isSkinnedMesh){fe.setOptional(C,k,"bindMatrix"),fe.setOptional(C,k,"bindMatrixInverse");let Se=k.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),fe.setValue(C,"boneTexture",Se.boneTexture,Xt))}k.isBatchedMesh&&(fe.setOptional(C,k,"batchingTexture"),fe.setValue(C,"batchingTexture",k._matricesTexture,Xt),fe.setOptional(C,k,"batchingIdTexture"),fe.setValue(C,"batchingIdTexture",k._indirectTexture,Xt),fe.setOptional(C,k,"batchingColorTexture"),k._colorsTexture!==null&&fe.setValue(C,"batchingColorTexture",k._colorsTexture,Xt));let Rn=V.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&A.update(k,V,qe),(Gn||Ct.receiveShadow!==k.receiveShadow)&&(Ct.receiveShadow=k.receiveShadow,fe.setValue(C,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&R.environment!==null&&(Ye.envMapIntensity.value=R.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=P1()),Gn){if(fe.setValue(C,"toneMappingExposure",L.toneMappingExposure),Ct.needsLights&&Oe(Ye,si),vt&&B.fog===!0&&mt.refreshFogUniforms(Ye,vt),mt.refreshMaterialUniforms(Ye,B,Lt,zt,b.state.transmissionRenderTarget[v.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Se=y,Ve=0;for(let Vn of b.state.lightProbeGridArray)Vn.texture!==null&&(Se.textures[Ve]=Vn.texture,Se.min[Ve]=Vn.boundingBox.min,Se.max[Ve]=Vn.boundingBox.max,Se.resolution[Ve]=Vn.resolution,Se.intensity[Ve]=Vn.intensity,Ve++);for(let Vn in Se)Se[Vn].length=Ve;Ye.probesSH.value=Se.textures,Ye.probesMin.value=Se.min,Ye.probesMax.value=Se.max,Ye.probesResolution.value=Se.resolution,Ye.probesIntensity.value=Se.intensity}Ls.upload(C,qt(Ct),Ye,Xt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ls.upload(C,qt(Ct),Ye,Xt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&fe.setValue(C,"center",k.center),fe.setValue(C,"modelViewMatrix",k.modelViewMatrix),fe.setValue(C,"normalMatrix",k.normalMatrix),fe.setValue(C,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){let Se=B.uniformsGroups;for(let Ve=0,Vn=Se.length;Ve<Vn;Ve++){let vc=Se[Ve];wt.update(vc,qe),wt.bind(vc,qe)}}return qe}function Oe(v,R){v.ambientLightColor.needsUpdate=R,v.sunLights.needsUpdate=R,v.sunLightShadows.needsUpdate=R,v.directionalLights.needsUpdate=R,v.directionalLightShadows.needsUpdate=R,v.pointLights.needsUpdate=R,v.pointLightShadows.needsUpdate=R,v.spotLights.needsUpdate=R,v.spotLightShadows.needsUpdate=R,v.rectAreaLights.needsUpdate=R,v.hemisphereLights.needsUpdate=R}function ke(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(v,R,V){let B=Pt.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Pt.get(v.texture).__webglTexture=R,Pt.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,R){let V=Pt.get(v);V.__webglFramebuffer=R,V.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(v,R=0,V=0){$=v,W=R,U=V;let B=null,k=!1,vt=!1;if(v){let ut=Pt.get(v);if(ut.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(C.FRAMEBUFFER,ut.__webglFramebuffer),ct.copy(v.viewport),bt.copy(v.scissor),Gt=v.scissorTest,rt.viewport(ct),rt.scissor(bt),rt.setScissorTest(Gt),H=-1;return}else if(ut.__webglFramebuffer===void 0)Xt.setupRenderTarget(v);else if(ut.__hasExternalTextures)Xt.rebindTextures(v,Pt.get(v.texture).__webglTexture,Pt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ht=v.depthTexture;if(ut.__boundDepthTexture!==Ht){if(Ht!==null&&Pt.has(Ht)&&(v.width!==Ht.image.width||v.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(v)}}let Qt=v.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(vt=!0);let Ot=Pt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ot[R])?B=Ot[R][V]:B=Ot[R],k=!0):v.samples>0&&Xt.useMultisampledRTT(v)===!1?B=Pt.get(v).__webglMultisampledFramebuffer:Array.isArray(Ot)?B=Ot[V]:B=Ot,ct.copy(v.viewport),bt.copy(v.scissor),Gt=v.scissorTest}else ct.copy(Ft).multiplyScalar(Lt).round(),bt.copy(Jt).multiplyScalar(Lt).round(),Gt=ae;if(V!==0&&(B=I),rt.bindFramebuffer(C.FRAMEBUFFER,B)&&rt.drawBuffers(v,B),rt.viewport(ct),rt.scissor(bt),rt.setScissorTest(Gt),k){let ut=Pt.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+R,ut.__webglTexture,V)}else if(vt){let ut=R;for(let Qt=0;Qt<v.textures.length;Qt++){let Ot=Pt.get(v.textures[Qt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Qt,Ot.__webglTexture,V,ut)}}else if(v!==null&&V!==0){let ut=Pt.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ut.__webglTexture,V)}H=-1};function on(v){let R=Pt.get(v);return(R.__readFormat!==v.format||R.__readType!==v.type)&&(R.__readFormat=v.format,R.__readType=v.type,R.__formatReadable=Dt.textureFormatReadable(v.format),R.__typeReadable=Dt.textureTypeReadable(v.type)),R}this.readRenderTargetPixels=function(v,R,V,B,k,vt,It,ut=0){if(!(v&&v.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=Pt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&It!==void 0&&(Qt=Qt[It]),Array.isArray(Qt)&&(Qt=Qt[0]),Qt){let Ot=rt.getBoundFramebuffer(C.READ_FRAMEBUFFER);rt.bindFramebuffer(C.READ_FRAMEBUFFER,Qt);try{let Ht=v.textures[ut],se=Ht.format,xt=Ht.type;v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ut);let Wt=on(Ht);if(Wt.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=v.width-B&&V>=0&&V<=v.height-k&&C.readPixels(R,V,B,k,lt.convert(se),lt.convert(xt),vt)}finally{rt.bindFramebuffer(C.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(v,R,V,B,k,vt,It,ut=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=Pt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&It!==void 0&&(Qt=Qt[It]),Array.isArray(Qt)&&(Qt=Qt[0]),Qt)if(R>=0&&R<=v.width-B&&V>=0&&V<=v.height-k){let Ot=rt.getBoundFramebuffer(C.READ_FRAMEBUFFER);rt.bindFramebuffer(C.READ_FRAMEBUFFER,Qt);let Ht=v.textures[ut],se=Ht.format,xt=Ht.type;v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ut);let Wt=on(Ht);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Me),C.bufferData(C.PIXEL_PACK_BUFFER,vt.byteLength,C.STREAM_READ),C.readPixels(R,V,B,k,lt.convert(se),lt.convert(xt),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(C.READ_FRAMEBUFFER,Ot);let _e=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Nh(C,_e,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Me),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,vt),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Me),C.deleteSync(_e),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,R=null,V=0){let B=Math.pow(2,-V),k=Math.floor(v.image.width*B),vt=Math.floor(v.image.height*B),It=R!==null?R.x:0,ut=R!==null?R.y:0;Xt.setTexture2D(v,0),rt.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,It,ut,k,vt),rt.unbindTexture()},this.copyTextureToTexture=function(v,R,V=null,B=null,k=0,vt=0){let It,ut,Qt,Ot,Ht,se,xt,Wt,Me,_e=v.isCompressedTexture?v.mipmaps[vt]:v.image;if(V!==null)It=V.max.x-V.min.x,ut=V.max.y-V.min.y,Qt=V.isBox3?V.max.z-V.min.z:1,Ot=V.min.x,Ht=V.min.y,se=V.isBox3?V.min.z:0;else{let fe=Math.pow(2,-k);It=Math.floor(v.width*fe),ut=Math.floor(v.height*fe),v.isDataArrayTexture?Qt=_e.depth:v.isData3DTexture?Qt=Math.floor(_e.depth*fe):Qt=1,Ot=0,Ht=0,se=0}B!==null?(xt=B.x,Wt=B.y,Me=B.z):(xt=0,Wt=0,Me=0);let ue=lt.convert(R.format),Be=lt.convert(R.type),Ct;R.isData3DTexture?(Xt.setTexture3D(R,0),Ct=C.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Xt.setTexture2DArray(R,0),Ct=C.TEXTURE_2D_ARRAY):(Xt.setTexture2D(R,0),Ct=C.TEXTURE_2D),rt.activeTexture(C.TEXTURE0),rt.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,R.flipY),rt.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),rt.pixelStorei(C.UNPACK_ALIGNMENT,R.unpackAlignment);let Ge=rt.getParameter(C.UNPACK_ROW_LENGTH),de=rt.getParameter(C.UNPACK_IMAGE_HEIGHT),ii=rt.getParameter(C.UNPACK_SKIP_PIXELS),qe=rt.getParameter(C.UNPACK_SKIP_ROWS),Vi=rt.getParameter(C.UNPACK_SKIP_IMAGES);rt.pixelStorei(C.UNPACK_ROW_LENGTH,_e.width),rt.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_e.height),rt.pixelStorei(C.UNPACK_SKIP_PIXELS,Ot),rt.pixelStorei(C.UNPACK_SKIP_ROWS,Ht),rt.pixelStorei(C.UNPACK_SKIP_IMAGES,se);let Gn=v.isDataArrayTexture||v.isData3DTexture,si=R.isDataArrayTexture||R.isData3DTexture;if(v.isDepthTexture){let fe=Pt.get(v),Ye=Pt.get(R),Rn=Pt.get(fe.__renderTarget),Se=Pt.get(Ye.__renderTarget);rt.bindFramebuffer(C.READ_FRAMEBUFFER,Rn.__webglFramebuffer),rt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ve=0;Ve<Qt;Ve++)Gn&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pt.get(v).__webglTexture,k,se+Ve),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pt.get(R).__webglTexture,vt,Me+Ve)),C.blitFramebuffer(Ot,Ht,Ot+It,Ht+ut,xt,Wt,xt+It,Wt+ut,C.DEPTH_BUFFER_BIT,C.NEAREST);rt.bindFramebuffer(C.READ_FRAMEBUFFER,null),rt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(k!==0||v.isRenderTargetTexture||Pt.has(v)){let fe=Pt.get(v),Ye=Pt.get(R);rt.bindFramebuffer(C.READ_FRAMEBUFFER,z),rt.bindFramebuffer(C.DRAW_FRAMEBUFFER,G);for(let Rn=0;Rn<Qt;Rn++)Gn?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,fe.__webglTexture,k,se+Rn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fe.__webglTexture,k),si?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ye.__webglTexture,vt,Me+Rn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ye.__webglTexture,vt),k!==0?C.blitFramebuffer(Ot,Ht,Ot+It,Ht+ut,xt,Wt,xt+It,Wt+ut,C.COLOR_BUFFER_BIT,C.NEAREST):si?C.copyTexSubImage3D(Ct,vt,xt,Wt,Me+Rn,Ot,Ht,It,ut):C.copyTexSubImage2D(Ct,vt,xt,Wt,Ot,Ht,It,ut);rt.bindFramebuffer(C.READ_FRAMEBUFFER,null),rt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else si?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(Ct,vt,xt,Wt,Me,It,ut,Qt,ue,Be,_e.data):R.isCompressedArrayTexture?C.compressedTexSubImage3D(Ct,vt,xt,Wt,Me,_e.width,_e.height,Qt,ue,_e.data):C.texSubImage3D(Ct,vt,xt,Wt,Me,It,ut,Qt,ue,Be,_e):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,vt,xt,Wt,It,ut,ue,Be,_e.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,vt,xt,Wt,_e.width,_e.height,ue,_e.data):C.texSubImage2D(C.TEXTURE_2D,vt,xt,Wt,It,ut,ue,Be,_e);rt.pixelStorei(C.UNPACK_ROW_LENGTH,Ge),rt.pixelStorei(C.UNPACK_IMAGE_HEIGHT,de),rt.pixelStorei(C.UNPACK_SKIP_PIXELS,ii),rt.pixelStorei(C.UNPACK_SKIP_ROWS,qe),rt.pixelStorei(C.UNPACK_SKIP_IMAGES,Vi),vt===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&C.generateMipmap(Ct),rt.unbindTexture()},this.initRenderTarget=function(v){Pt.get(v).__webglFramebuffer===void 0&&Xt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Xt.setTextureCube(v,0):v.isData3DTexture?Xt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Xt.setTexture2DArray(v,0):Xt.setTexture2D(v,0),rt.unbindTexture()},this.resetState=function(){W=0,U=0,$=null,rt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};function ei(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new $e;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Lu(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let M=0;M<a[h].length;++M)p.push(a[h][M][u]);let g=Lu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Lu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?pn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ze(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<e;g++){let M=h.getComponent(u,g);o.setComponent(u+d,g,M)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var D1=new Float64Array(1),h5=new Int32Array(D1.buffer);var gr=new D;function An(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;gr.copy(t),gr[n]=0,gr.normalize();let c=.5*a/(a+o),h=1-gr.angleTo(i)/l;return Math.sign(gr[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ro=class i extends fn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,M=new D,m=.5/a;for(let f=0,w=0;f<d.length;f+=3,w+=2)switch(l.fromArray(d,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[f+0]=h.x*Math.sign(l.x)+c.x*r,d[f+1]=h.y*Math.sign(l.y)+c.y*r,d[f+2]=h.z*Math.sign(l.z)+c.z*r,u[f+0]=c.x,u[f+1]=c.y,u[f+2]=c.z,Math.floor(f/g)){case 0:M.set(1,0,0),p[w+0]=An(M,c,"z","y",r,n),p[w+1]=1-An(M,c,"y","z",r,e);break;case 1:M.set(-1,0,0),p[w+0]=1-An(M,c,"z","y",r,n),p[w+1]=1-An(M,c,"y","z",r,e);break;case 2:M.set(0,1,0),p[w+0]=1-An(M,c,"x","z",r,t),p[w+1]=An(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),p[w+0]=1-An(M,c,"x","z",r,t),p[w+1]=1-An(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),p[w+0]=1-An(M,c,"x","y",r,t),p[w+1]=1-An(M,c,"y","x",r,e);break;case 5:M.set(0,0,-1),p[w+0]=An(M,c,"x","y",r,t),p[w+1]=1-An(M,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var pc={"!":"M254 338 L286 502 L286 714 L65 714 L65 502 L97 338 M70 0 L280 0 L280 210 L70 210 M111 267 L239 267 L248 308 L103 308",'"':"M56 389 L56 714 L236 714 L236 389 M323 389 L323 714 L503 714 L503 389","#":"M774 338 L787 409 L951 409 L974 549 L811 549 L840 714 L675 714 L646 549 L435 549 L464 714 L300 714 L271 549 L98 549 L76 409 L246 409 L233 338 L398 338 L410 409 L622 409 L609 338 M550 0 L715 0 L744 165 L916 165 L939 305 L769 305 L769 308 L604 308 L603 305 L392 305 L393 308 L228 308 L227 305 L63 305 L40 165 L203 165 L174 0 L339 0 L368 165 L579 165",$:"M810 338 Q782 371 734 393 Q677 420 591 430 L493 442 L493 575 Q503 574 512 572 Q548 565 568 552 Q589 538 593 518 L817 518 Q813 568 786 607 Q759 646 710 673 Q660 700 590 714 Q545 723 493 726 L493 814 L365 814 L365 726 Q313 722 268 713 Q195 697 144 668 Q93 638 66 596 Q39 555 39 502 Q39 456 56 420 Q74 383 108 357 Q121 347 137 338 M365 -102 L493 -102 L493 -13 Q564 -10 621 1 Q697 16 748 46 Q799 76 825 119 Q851 162 851 219 Q851 270 830 308 L213 308 Q259 296 316 288 L365 283 L365 142 Q338 148 316 157 Q292 167 276 182 Q259 197 252 216 L29 216 Q33 161 62 118 Q91 76 145 46 Q199 16 275 1 Q316 -7 365 -11 M493 136 L493 267 L570 258 Q589 255 602 249 Q614 243 620 234 Q626 225 626 211 Q626 188 604 171 Q581 154 541 144 Q519 139 493 136 M365 458 L328 462 Q308 464 294 472 Q279 479 271 490 Q263 501 263 514 Q263 535 282 550 Q301 564 338 572 Q350 574 365 576","%":"M253 338 L299 338 Q338 341 371 351 Q413 365 444 390 Q474 416 490 452 Q506 488 506 531 Q506 591 478 634 Q449 678 398 702 Q347 725 276 725 Q223 725 180 712 Q138 698 108 672 Q78 647 62 612 Q46 576 46 531 Q46 473 74 430 Q102 386 154 362 Q198 342 253 338 M916 -11 Q969 -11 1011 2 Q1053 16 1083 42 Q1113 67 1129 103 Q1145 139 1145 184 Q1145 242 1117 286 Q1110 298 1100 308 L730 308 Q711 288 699 263 Q683 227 683 184 Q683 124 712 80 Q741 37 793 13 Q845 -11 916 -11 M484 338 L676 338 L975 714 L783 714 M215 0 L407 0 L652 308 L461 308 M916 107 Q893 107 876 116 Q860 125 852 142 Q843 160 843 184 Q843 202 848 216 Q852 230 862 240 Q872 249 886 254 Q899 258 916 258 Q939 258 954 250 Q970 241 978 224 Q987 208 987 184 Q987 165 982 151 Q978 137 969 128 Q960 118 947 112 Q934 107 916 107 M276 456 Q253 456 236 465 Q220 474 212 491 Q204 508 204 531 Q204 549 208 563 Q213 577 222 586 Q231 596 244 602 Q258 607 276 607 Q299 607 315 598 Q331 589 340 572 Q348 555 348 531 Q348 513 344 499 Q339 485 330 476 Q320 466 307 461 Q294 456 276 456 M1064 338 Q1052 346 1038 353 Q987 376 916 376 Q863 376 820 363 Q791 353 767 338","&":"M664 0 L928 0 L732 175 Q752 199 769 222 Q794 256 811 293 Q815 301 818 308 L623 308 Q616 297 608 287 L583 308 L326 308 L483 166 Q464 156 443 149 Q409 137 366 137 Q334 137 308 148 Q282 158 268 176 Q253 195 253 220 Q253 238 264 260 Q274 281 302 301 Q307 305 312 308 L84 308 Q67 287 57 264 Q42 227 42 191 Q42 144 64 106 Q85 69 126 43 Q166 17 222 3 Q277 -11 344 -11 Q446 -11 515 12 Q565 29 604 55 M550 338 L500 383 Q538 402 568 428 Q601 456 620 489 Q639 522 639 558 Q639 610 610 646 Q581 683 528 704 Q475 724 400 724 Q318 724 261 700 Q204 677 175 638 Q146 598 146 551 Q146 505 170 466 Q189 437 220 406 Q211 402 202 397 Q146 370 112 338 M397 475 Q397 476 397 476 Q373 496 359 516 Q345 536 345 557 Q345 573 351 584 Q357 594 369 600 Q381 605 395 605 Q417 605 432 593 Q446 581 446 560 Q446 541 438 522 Q429 502 411 486 Q405 480 397 475 M829 338 Q834 355 839 373 L656 373 Q649 355 641 338","'":"M56 389 L56 714 L236 714 L236 389","(":"M476 -169 L476 6 Q425 17 387 44 Q349 71 324 112 Q300 154 287 207 Q275 254 274 308 L71 308 Q72 200 101 116 Q131 27 186 -34 Q241 -94 315 -128 Q389 -162 476 -169 M274 338 Q275 380 282 417 Q290 461 306 498 Q323 536 347 565 Q371 594 403 614 Q435 633 476 641 L476 816 Q406 811 344 788 Q283 764 232 724 Q182 683 146 625 Q110 567 90 491 Q72 422 71 338",")":"M35 -169 Q105 -164 166 -141 Q228 -118 278 -78 Q329 -38 366 20 Q402 77 422 153 Q440 223 441 308 L237 308 Q236 266 229 228 Q221 184 204 148 Q188 111 164 82 Q140 54 108 34 Q76 15 35 6 M441 338 Q439 445 411 528 Q381 617 326 678 Q271 740 197 774 Q123 809 35 816 L35 641 Q86 631 124 604 Q162 576 186 534 Q211 492 224 439 Q235 392 237 338","*":"M212 354 L86 420 L164 515 L51 529 L72 659 L203 623 L186 754 L324 754 L308 623 L443 659 L458 527 L345 518 L424 420 L303 355 L254 454","+":"M282 6 L438 6 L438 233 L665 233 L665 308 L56 308 L56 233 L282 233 M665 338 L665 389 L438 389 L438 615 L282 615 L282 389 L56 389 L56 338",",":"M35 -153 L113 210 L326 210 L187 -153","-":"M71 229 L71 391 L491 391 L491 229",".":"M55 0 L55 210 L265 210 L265 0","/":"M30 0 L474 714 L716 714 L271 0","0":"M875 338 Q875 348 875 357 Q875 466 824 550 Q772 633 678 680 Q585 728 456 728 Q391 728 335 716 Q279 703 232 680 Q185 657 148 624 Q112 591 87 550 Q62 509 49 460 Q36 412 36 357 Q36 348 36 338 L255 338 Q255 348 255 357 Q255 385 260 412 Q266 438 278 461 Q289 484 305 504 Q321 523 344 536 Q366 550 394 558 Q422 565 456 565 Q522 565 566 536 Q611 508 634 461 Q656 414 656 357 Q656 348 655 338 M456 -14 Q520 -14 576 -2 Q632 11 678 34 Q725 57 762 90 Q798 123 824 164 Q849 206 862 254 Q869 280 872 308 L651 308 Q651 306 650 303 Q644 277 633 254 Q622 230 605 211 Q588 192 566 178 Q544 164 516 156 Q489 149 456 149 Q389 149 344 178 Q300 206 277 254 Q265 280 259 308 L38 308 Q47 229 87 165 Q138 81 232 34 Q327 -14 456 -14","1":"M461 338 L461 714 L245 714 L245 571 L34 571 L34 410 L245 410 L245 338 M245 0 L461 0 L461 308 L245 308","2":"M41 0 L798 0 L798 161 L350 161 Q374 173 397 184 Q420 196 447 208 Q474 220 508 234 L593 271 Q636 289 670 308 L227 308 Q210 299 194 290 Q139 258 105 222 Q71 187 56 146 Q41 104 41 53 M715 338 Q761 373 782 413 Q804 453 804 502 Q804 574 762 624 Q719 675 638 702 Q557 729 444 729 Q324 729 238 702 Q151 674 102 621 Q54 568 45 491 L267 491 Q275 529 318 548 Q360 566 436 566 Q503 566 541 548 Q579 531 579 498 Q579 482 566 467 Q554 452 525 436 Q496 421 446 400 L327 353 Q309 346 292 338","3":"M760 338 Q748 346 733 352 Q702 366 659 370 Q698 378 727 391 Q777 414 800 450 Q823 485 823 529 Q823 573 800 610 Q777 646 730 673 Q682 700 610 714 Q538 729 439 729 Q336 729 264 708 Q192 688 146 654 Q101 621 78 582 Q56 544 52 507 L271 507 Q276 521 289 532 Q302 544 323 552 Q344 560 374 564 Q403 568 440 568 Q497 568 532 559 Q567 550 584 534 Q602 519 602 497 Q602 478 592 464 Q582 451 564 445 Q545 439 520 439 L348 439 L348 338 M443 -15 Q546 -15 620 2 Q693 18 740 48 Q787 77 810 117 Q832 157 832 204 Q832 250 809 290 Q803 300 795 308 L348 308 L348 290 L531 290 Q556 290 573 283 Q590 276 599 264 Q608 251 608 233 Q608 215 598 200 Q588 184 568 172 Q548 161 517 154 Q486 148 443 148 Q400 148 368 152 Q337 157 316 166 Q295 174 282 186 Q268 197 262 212 L41 212 Q44 174 64 134 Q85 94 132 60 Q178 27 254 6 Q330 -15 443 -15","4":"M527 0 L738 0 L738 148 L867 148 L867 308 L21 308 L21 148 L527 148 M738 338 L738 714 L524 714 L42 338 L299 338 L527 516 L527 338","5":"M811 338 Q801 357 787 374 Q742 425 665 451 Q588 477 494 477 Q436 477 387 468 Q338 458 303 439 Q283 429 267 416 L287 553 L779 553 L779 714 L105 714 L49 338 L349 338 Q387 347 436 347 Q483 347 518 338 M440 -15 Q542 -15 616 4 Q689 23 737 58 Q785 92 808 140 Q832 187 832 244 Q832 279 823 308 L582 308 Q585 306 588 302 Q608 280 608 246 Q608 222 596 203 Q584 184 561 172 Q538 159 506 154 Q475 148 435 148 Q397 148 368 151 Q339 154 318 161 Q297 168 283 178 Q269 189 262 205 L41 205 Q46 164 70 124 Q93 85 140 54 Q186 22 260 4 Q334 -15 440 -15 M45 308 L43 295 L260 295 Q268 302 276 308","6":"M819 338 Q813 349 807 359 Q772 411 702 440 Q631 470 526 470 Q455 470 396 456 Q337 442 297 417 Q272 402 256 382 Q257 433 270 468 Q284 508 310 532 Q337 555 374 565 Q411 575 458 575 Q495 575 524 570 Q554 565 574 556 Q593 546 599 530 L821 530 Q814 587 776 632 Q737 677 659 703 Q581 729 455 729 Q386 729 329 717 Q272 705 226 682 Q179 660 144 628 Q110 595 87 554 Q64 512 52 462 Q41 412 41 354 Q41 346 41 338 M444 -15 Q553 -15 628 4 Q704 23 752 58 Q799 92 820 138 Q842 185 842 239 Q842 276 831 308 L539 308 Q542 308 544 307 Q582 298 600 279 Q618 260 618 233 Q618 213 608 197 Q598 181 577 170 Q556 160 523 154 Q490 148 444 148 Q383 148 344 158 Q305 168 287 187 Q269 206 269 233 Q269 253 278 268 Q288 284 309 295 Q325 303 348 308 L42 308 Q48 215 81 149 Q121 67 210 26 Q298 -15 444 -15","7":"M656 338 L796 538 L796 714 L20 714 L20 551 L561 551 L408 338 M165 0 L420 0 L635 308 L387 308","8":"M749 338 Q732 349 713 357 Q678 371 638 376 Q674 381 703 396 Q749 418 775 454 Q801 491 801 535 Q801 596 757 640 Q713 683 632 706 Q550 729 439 729 Q355 729 289 716 Q223 703 176 678 Q128 653 104 617 Q79 581 79 535 Q79 491 106 454 Q132 418 179 396 Q209 381 245 376 Q221 373 198 366 Q161 356 132 338 M439 -15 Q536 -15 610 0 Q683 15 732 42 Q781 70 806 110 Q832 150 832 199 Q832 255 800 295 Q794 302 787 308 L93 308 Q77 293 65 274 Q46 241 46 199 Q46 133 90 85 Q135 37 223 11 Q311 -15 439 -15 M439 147 Q379 147 342 156 Q304 166 286 183 Q269 200 269 224 Q269 242 278 256 Q288 271 309 282 Q330 292 362 297 Q395 302 439 302 Q498 302 536 292 Q573 283 590 266 Q608 248 608 224 Q608 206 598 192 Q589 177 568 167 Q548 157 516 152 Q484 147 439 147 M439 448 Q388 448 354 456 Q319 463 302 477 Q285 491 285 511 Q285 526 294 538 Q304 550 324 558 Q343 566 372 570 Q400 574 439 574 Q491 574 526 566 Q560 559 577 545 Q594 531 594 511 Q594 491 577 477 Q560 463 526 456 Q491 448 439 448","9":"M841 338 Q842 349 842 360 Q842 484 802 566 Q762 647 674 688 Q585 729 439 729 Q330 729 254 710 Q178 691 131 656 Q84 622 62 576 Q41 529 41 475 Q41 408 76 356 Q82 347 89 338 M427 -15 Q496 -15 553 -3 Q610 9 656 32 Q703 54 738 86 Q772 119 796 160 Q819 202 830 252 Q836 279 839 308 L625 308 Q622 272 613 246 Q598 206 572 182 Q546 159 508 149 Q471 139 425 139 Q388 139 358 144 Q328 149 308 158 Q289 168 283 184 L61 184 Q68 127 107 82 Q146 38 224 12 Q303 -15 427 -15 M438 397 Q377 397 338 406 Q300 416 282 435 Q264 454 264 481 Q264 502 274 518 Q284 533 305 544 Q326 554 359 560 Q392 566 438 566 Q501 566 540 556 Q578 546 596 527 Q613 508 613 481 Q613 461 604 446 Q594 430 573 419 Q552 408 518 402 Q485 397 438 397 M120 308 Q146 288 181 273 Q251 244 357 244 Q428 244 486 258 Q545 272 586 298 Q594 303 602 308",":":"M75 0 L75 210 L286 210 L286 0 M75 322 L75 533 L286 533 L286 322",";":"M125 306 L125 517 L336 517 L336 306 M45 -153 L124 210 L337 210 L198 -153","<":"M665 23 L665 204 L286 308 L56 308 L56 225 M376 338 L665 417 L665 599 L56 396 L56 338","=":"M56 106 L665 106 L665 260 L56 260 M56 360 L665 360 L665 514 L56 514",">":"M56 23 L665 225 L665 308 L434 308 L56 204 M665 338 L665 396 L56 599 L56 417 L344 338","?":"M580 338 Q585 340 589 342 Q630 358 662 375 Q694 392 716 414 Q738 436 750 464 Q762 493 762 532 Q762 591 724 636 Q686 680 610 704 Q533 729 415 729 Q298 729 218 705 Q139 681 95 634 Q51 586 40 511 L254 511 Q259 533 276 549 Q293 565 325 572 Q357 580 405 580 Q449 580 478 575 Q507 570 522 557 Q537 544 537 523 Q537 507 528 496 Q519 485 502 475 Q484 465 460 454 Q435 444 405 431 Q344 405 317 377 Q298 358 288 338 M272 0 L483 0 L483 189 L272 189 M274 240 L481 240 L481 250 Q481 273 496 289 Q505 299 519 308 L279 308 Q274 287 274 267","@":"M846 308 L334 308 Q329 306 325 304 Q297 288 281 262 Q265 236 265 198 Q265 138 315 100 Q365 61 461 61 Q533 61 584 82 Q636 103 670 146 L670 142 Q670 114 683 98 Q696 83 718 78 Q739 72 763 72 L873 72 Q911 72 942 86 Q972 100 996 125 Q1019 150 1035 184 Q1051 219 1060 261 Q1065 284 1067 308 L957 308 Q956 300 955 292 Q952 267 946 248 Q940 230 930 218 Q920 206 908 200 Q896 195 881 195 L846 195 M165 338 Q170 390 191 435 Q218 494 271 538 Q324 583 402 608 Q479 632 579 632 Q678 632 750 610 Q821 587 868 547 Q914 507 936 457 Q959 407 959 350 Q959 344 958 338 L1068 338 Q1068 343 1068 349 Q1068 430 1039 500 Q1010 569 950 620 Q891 672 798 700 Q706 729 580 729 Q453 729 355 698 Q257 666 190 609 Q122 552 87 475 Q59 411 54 338 M480 -130 L733 -130 L733 -31 L493 -31 Q419 -31 358 -8 Q298 16 254 60 Q211 105 188 168 Q164 230 164 307 Q164 308 164 308 L53 308 Q53 307 53 305 Q53 206 85 126 Q117 46 174 -11 Q232 -68 310 -99 Q388 -130 480 -130 M846 338 L846 361 Q846 423 818 463 Q789 503 730 524 Q670 544 579 544 Q495 544 436 530 Q376 516 342 484 Q307 453 296 400 L480 400 Q488 420 511 429 Q534 438 572 438 Q612 438 636 428 Q661 418 661 392 L661 388 Q661 374 652 368 Q643 362 625 359 L467 344 Q449 341 431 338 M520 183 Q491 183 473 192 Q455 202 455 221 Q455 235 466 244 Q476 253 499 256 L599 267 Q616 270 632 272 Q648 275 661 281 L661 272 Q661 255 646 234 Q630 213 599 198 Q568 183 520 183",A:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338",B:"M784 338 Q774 344 763 348 Q724 364 674 368 Q711 374 740 386 Q789 407 814 446 Q840 484 840 538 Q840 621 781 668 Q722 714 616 714 L58 714 L58 338 M58 0 L615 0 Q695 0 752 23 Q809 46 839 90 Q869 133 869 194 Q869 248 841 288 Q834 299 824 308 L58 308 M274 161 L274 290 L583 290 Q601 290 615 282 Q629 274 637 259 Q645 244 645 224 Q645 205 638 191 Q630 177 616 169 Q602 161 583 161 M274 436 L274 553 L564 553 Q591 553 606 537 Q622 521 622 495 Q622 477 615 464 Q608 450 594 443 Q581 436 563 436",C:"M246 338 Q246 348 246 357 Q246 390 254 418 Q261 445 276 468 Q290 492 311 510 Q332 527 359 540 Q386 552 418 558 Q451 565 488 565 Q547 565 593 552 Q639 539 668 514 Q698 490 709 455 L939 455 Q928 542 871 602 Q814 663 717 696 Q620 728 488 728 Q416 728 354 716 Q291 705 240 682 Q188 660 147 628 Q106 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 M488 -14 Q621 -14 718 18 Q815 50 872 111 Q928 172 939 259 L709 259 Q698 224 668 200 Q639 175 594 162 Q548 149 488 149 Q413 149 359 174 Q305 200 275 246 Q258 274 251 308 L24 308 Q33 225 78 160 Q135 76 240 31 Q344 -14 488 -14",D:"M937 338 Q937 348 937 357 Q937 444 907 510 Q877 577 824 622 Q770 668 700 691 Q629 714 548 714 L58 714 L58 338 L274 338 L274 551 L519 551 Q552 551 586 540 Q621 530 650 508 Q679 485 696 448 Q714 411 714 357 Q714 347 714 338 M58 0 L548 0 Q613 0 671 15 Q729 30 778 59 Q827 88 862 131 Q898 174 918 231 Q930 267 935 308 L710 308 Q707 294 703 282 Q691 249 672 226 Q652 204 626 190 Q601 176 574 170 Q546 163 519 163 L274 163 L274 308 L58 308",E:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308",F:"M734 338 L734 423 L274 423 L274 551 L774 551 L774 714 L58 714 L58 338 M58 0 L274 0 L274 269 L734 269 L734 308 L58 308",G:"M431 -14 Q502 -14 563 2 Q624 19 671 53 Q703 76 727 107 L727 0 L932 0 L932 308 L509 308 L509 247 L703 247 Q683 214 652 192 Q620 170 578 160 Q536 149 488 149 Q415 149 360 174 Q306 199 276 245 Q258 273 251 308 L24 308 Q31 252 54 203 Q87 134 144 86 Q202 38 276 12 Q349 -14 431 -14 M246 338 Q246 348 246 357 Q246 390 254 418 Q261 446 276 469 Q291 492 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q550 565 593 552 Q636 540 662 520 Q689 501 700 480 L930 480 Q922 536 888 581 Q853 626 796 659 Q739 692 662 710 Q585 728 489 728 Q418 728 356 716 Q293 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 M932 338 L932 387 L509 387 L509 338",H:"M870 338 L870 714 L655 714 L655 437 L274 437 L274 714 L58 714 L58 338 M58 0 L274 0 L274 274 L655 274 L655 0 L870 0 L870 308 L58 308",I:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308",J:"M7 0 L247 0 Q323 0 382 28 Q442 56 476 110 Q510 164 510 240 L510 308 L294 308 L294 271 Q294 218 264 190 Q233 163 181 163 L7 163 M510 338 L510 714 L294 714 L294 338",K:"M664 338 Q655 349 646 357 Q626 378 604 392 Q581 407 552 417 L879 714 L609 714 L274 396 L274 714 L58 714 L58 338 M58 0 L274 0 L274 165 L379 258 Q405 282 430 279 Q454 276 474 248 L654 0 L914 0 L689 307 Q688 308 688 308 L58 308",L:"M58 0 L737 0 L737 163 L274 163 L274 308 L58 308 M274 338 L274 714 L58 714 L58 338",M:"M253 338 L253 473 L308 338 L511 338 L365 714 L58 714 L58 338 M584 338 L761 338 L815 471 L815 338 L1024 338 L1024 714 L732 714 M523 308 L320 308 L446 0 L622 0 L748 308 L573 308 L548 245 M815 308 L815 0 L1024 0 L1024 308 M58 0 L253 0 L253 308 L58 308",N:"M253 338 L253 456 L352 338 L616 338 L300 714 L58 714 L58 338 M641 308 L377 308 L637 0 L878 0 L878 308 L684 308 L684 258 M684 338 L878 338 L878 714 L684 714 M58 0 L253 0 L253 308 L58 308",O:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14",P:"M804 338 Q811 351 817 364 Q836 410 836 468 Q836 525 816 571 Q797 617 760 648 Q724 680 672 697 Q619 714 551 714 L58 714 L58 338 M58 0 L274 0 L274 220 L551 220 Q619 220 672 237 Q724 254 760 286 Q772 297 782 308 L58 308 M274 385 L274 551 L532 551 Q567 551 590 529 Q612 507 612 468 Q612 442 602 424 Q591 405 573 395 Q555 385 532 385",Q:"M914 0 L1016 0 L1016 148 L959 148 Q928 148 897 158 Q897 159 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q722 294 722 292 L703 308 L517 308 L494 283 L617 174 Q616 174 616 173 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 Q560 -14 622 -2 Q684 9 736 32 Q751 38 765 45 Q795 23 824 14 Q864 0 914 0 M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M545 338 L669 338 L601 398",R:"M709 338 Q730 345 747 355 Q798 383 820 426 Q843 468 843 518 Q843 583 812 626 Q781 670 723 692 Q665 714 583 714 L58 714 L58 338 M58 0 L274 0 L274 246 L492 246 Q545 246 572 224 Q598 201 610 160 L658 0 L883 0 L825 193 Q810 242 786 272 Q768 295 743 308 L58 308 M274 408 L274 551 L548 551 Q573 551 596 536 Q620 520 620 480 Q620 454 609 438 Q598 422 582 415 Q565 408 548 408",S:"M810 338 Q782 371 734 393 Q677 420 591 430 L328 462 Q308 464 294 472 Q279 479 271 490 Q263 501 263 514 Q263 535 282 550 Q301 564 338 572 Q375 579 426 579 Q476 579 512 572 Q548 565 568 552 Q589 538 593 518 L817 518 Q813 568 786 607 Q759 646 710 673 Q660 700 590 714 Q520 728 432 728 Q341 728 268 712 Q195 697 144 668 Q93 638 66 596 Q39 555 39 502 Q39 456 56 420 Q74 383 108 357 Q121 347 137 338 M448 -14 Q546 -14 622 1 Q697 16 748 46 Q799 76 825 119 Q851 162 851 219 Q851 270 830 308 L213 308 Q259 296 316 288 L570 258 Q589 255 602 249 Q614 243 620 234 Q626 225 626 211 Q626 188 604 171 Q581 154 541 144 Q501 135 448 135 Q408 135 374 140 Q341 146 316 156 Q292 167 276 182 Q259 197 252 216 L29 216 Q33 161 62 118 Q91 76 145 46 Q199 16 275 1 Q351 -14 448 -14",T:"M532 338 L532 553 L827 553 L827 714 L22 714 L22 553 L317 553 L317 338 M317 0 L532 0 L532 308 L317 308",U:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338",V:"M361 0 L616 0 L766 308 L560 308 L501 179 L442 308 L211 308 M428 338 L255 714 L14 714 L197 338 M780 338 L963 714 L747 714 L574 338",W:"M590 338 L640 494 L691 338 L897 338 L776 714 L532 714 L415 338 M907 308 L701 308 L802 0 L1051 0 L1142 308 L962 308 L937 213 M233 0 L482 0 L580 308 L406 308 L376 214 L351 308 L141 308 M343 338 L243 714 L20 714 L132 338 M970 338 L1151 338 L1262 714 L1067 714",X:"M630 338 L600 372 L916 714 L673 714 L483 501 L304 714 L32 714 L344 360 L324 338 M16 0 L259 0 L463 232 L657 0 L929 0 L656 308 L297 308",Y:"M613 338 L890 714 L662 714 L461 428 L259 714 L10 714 L289 338 M343 0 L559 0 L559 264 L591 308 L311 308 L343 264",Z:"M540 338 L783 541 L783 714 L64 714 L64 551 L498 551 L242 338 M43 0 L800 0 L800 163 L330 163 L504 308 L206 308 L43 173","[":"M271 338 L271 661 L450 661 L450 816 L82 816 L82 338 M82 -169 L450 -169 L450 -14 L271 -14 L271 308 L82 308","\\":"M475 0 L30 714 L272 714 L716 0","]":"M403 338 L403 816 L34 816 L34 661 L213 661 L213 338 M34 -169 L403 -169 L403 308 L213 308 L213 -14 L34 -14","^":"M38 435 L196 714 L438 714 L596 435 L402 435 L298 634 L337 634 L231 435",_:"M51 -159 L51 0 L717 0 L717 -159","`":"M221 597 L102 734 L293 734 L388 597",a:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",b:"M477 -14 Q519 -14 560 -4 Q600 7 635 28 Q670 50 696 82 Q722 115 737 159 Q752 203 752 258 Q752 285 748 308 L530 308 Q540 284 540 257 Q540 237 534 218 Q529 199 517 183 Q505 167 488 155 Q470 143 446 136 Q423 129 395 129 Q347 129 314 147 Q282 165 266 194 Q249 224 249 257 Q249 278 255 296 Q257 303 259 308 L44 308 L44 0 L251 0 L251 65 Q265 51 284 37 Q317 14 365 0 Q413 -14 477 -14 M743 338 Q733 379 713 410 Q674 470 611 499 Q548 528 477 528 Q413 528 365 514 Q317 500 284 477 Q265 463 251 449 L251 714 L44 714 L44 338 L278 338 Q288 350 301 359 Q319 371 342 378 Q366 385 395 385 Q443 385 475 367 Q496 355 511 338",c:"M381 -14 Q484 -14 556 11 Q629 36 670 80 Q712 125 720 186 L506 186 Q489 163 458 146 Q426 129 380 129 Q331 129 300 146 Q268 163 252 192 Q237 221 237 257 Q237 279 242 298 Q244 303 246 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q108 55 188 20 Q267 -14 381 -14 M499 338 L718 338 Q706 397 669 438 Q628 482 556 505 Q484 528 381 528 Q312 528 256 515 Q200 502 157 478 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L262 338 Q272 351 287 361 Q304 372 327 378 Q350 385 380 385 Q411 385 436 378 Q461 372 479 359 Q491 350 499 338",d:"M299 -14 Q355 -14 402 -2 Q449 9 485 32 Q508 46 525 64 L525 0 L732 0 L732 308 L517 308 Q527 284 527 257 Q527 237 521 218 Q515 199 504 183 Q492 167 474 155 Q457 143 434 136 Q411 129 382 129 Q335 129 302 147 Q269 165 253 194 Q237 224 237 257 Q237 278 243 296 Q244 303 247 308 L29 308 Q25 284 25 258 Q25 166 64 106 Q104 45 166 16 Q229 -14 299 -14 M732 338 L732 714 L525 714 L525 450 Q511 464 493 477 Q460 500 412 514 Q364 528 299 528 Q257 528 217 518 Q177 507 142 486 Q108 465 81 433 Q54 401 40 357 Q37 348 35 338 L266 338 Q276 350 289 359 Q307 371 330 378 Q354 385 382 385 Q430 385 462 367 Q484 355 498 338",e:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338",f:"M332 338 L332 383 L488 383 L488 514 L332 514 L332 520 Q332 547 348 564 Q365 580 397 580 L488 580 L488 714 L316 714 Q256 714 214 692 Q171 669 148 627 Q124 585 124 525 L124 514 L12 514 L12 383 L124 383 L124 338 M124 0 L332 0 L332 308 L124 308",g:"M392 -204 Q455 -204 515 -192 Q575 -180 624 -152 Q674 -124 703 -78 Q732 -32 732 35 L732 308 L521 308 Q527 292 527 272 Q527 252 520 234 Q514 217 502 203 Q491 189 474 179 Q456 169 433 164 Q410 158 382 158 Q336 158 304 172 Q272 187 254 213 Q237 239 237 272 Q237 292 242 308 L27 308 Q25 291 25 273 Q25 187 64 130 Q103 73 167 44 Q231 16 303 16 Q366 16 413 30 Q460 45 493 68 Q511 81 525 95 L525 18 Q525 -15 508 -36 Q491 -57 462 -67 Q432 -77 394 -77 Q344 -77 310 -66 Q275 -55 266 -33 L60 -33 Q69 -91 114 -129 Q160 -167 232 -186 Q304 -204 392 -204 M732 338 L732 514 L525 514 L525 449 Q511 463 493 477 Q460 500 413 514 Q366 528 303 528 Q260 528 219 518 Q178 508 143 488 Q108 468 81 438 Q54 408 40 366 Q35 353 32 338 L259 338 Q260 340 261 342 Q274 356 292 366 Q309 376 332 381 Q355 386 382 386 Q430 386 462 372 Q489 360 506 338",h:"M287 338 Q298 350 312 358 Q341 375 381 375 Q443 375 469 339 Q469 339 470 338 L699 338 Q693 381 677 415 Q650 469 600 498 Q549 528 475 528 Q413 528 366 512 Q320 497 287 469 Q267 453 251 434 L251 714 L44 714 L44 338 M44 0 L251 0 L251 238 Q251 278 266 308 L44 308 M702 308 L485 308 Q496 280 496 240 L496 0 L703 0 L703 283 Q703 296 702 308",i:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M45 567 L251 567 L251 714 L45 714",j:"M-25 -190 L96 -190 Q149 -190 188 -168 Q228 -147 250 -109 Q272 -71 272 -21 L272 308 L64 308 L64 -3 Q64 -26 50 -41 Q37 -56 12 -56 L-25 -56 M272 338 L272 514 L64 514 L64 338 M65 567 L272 567 L272 714 L65 714",k:"M44 0 L251 0 L251 105 L308 158 Q333 181 356 178 Q379 176 396 152 L506 0 L746 0 L588 216 Q559 254 535 274 Q511 294 476 307 L477 308 L44 308 M251 338 L251 714 L44 714 L44 338 M510 338 L705 514 L466 514 L280 338",l:"M251 338 L251 714 L44 714 L44 338 M44 0 L251 0 L251 308 L44 308",m:"M276 338 Q286 352 301 361 Q323 375 352 375 Q389 375 412 349 Q416 344 419 338 L666 338 Q677 352 692 361 Q714 375 743 375 Q769 375 787 363 Q801 355 810 338 L1030 338 Q1024 382 1009 417 Q985 469 938 498 Q892 528 824 528 Q780 528 734 514 Q688 499 653 469 Q634 452 622 430 Q613 451 599 467 Q572 499 532 514 Q492 528 445 528 Q405 528 362 514 Q319 500 284 470 Q266 453 252 431 L252 514 L45 514 L45 338 M650 308 L430 308 Q435 288 435 261 L435 0 L642 0 L642 254 Q642 285 650 308 M45 0 L252 0 L252 254 Q252 285 260 308 L45 308 M1032 308 L821 308 Q825 288 825 261 L825 0 L1032 0 L1032 291 Q1032 300 1032 308",n:"M288 338 Q300 350 315 358 Q346 375 390 375 Q431 375 458 359 Q472 351 482 338 L716 338 Q712 363 704 386 Q689 431 660 463 Q630 495 586 512 Q542 528 483 528 Q422 528 373 512 Q324 497 289 470 Q268 453 252 434 L252 514 L45 514 L45 338 M719 308 L500 308 Q511 280 511 240 L511 0 L720 0 L720 283 Q720 296 719 308 M45 0 L252 0 L252 238 Q252 278 267 308 L45 308",o:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338",p:"M45 -190 L252 -190 L252 64 Q266 50 284 37 Q317 14 365 0 Q413 -14 478 -14 Q520 -14 560 -4 Q600 7 634 28 Q669 49 696 81 Q722 113 737 157 Q752 201 752 256 Q752 284 748 308 L530 308 Q540 284 540 257 Q540 237 534 218 Q529 199 517 183 Q505 167 488 155 Q470 143 446 136 Q423 129 395 129 Q347 129 314 147 Q282 165 266 194 Q249 224 249 257 Q249 278 255 296 Q257 302 259 308 L45 308 M742 338 Q733 378 712 409 Q673 469 611 498 Q549 528 478 528 Q413 528 365 514 Q317 500 284 477 Q266 464 252 450 L252 514 L45 514 L45 338 L279 338 Q289 350 302 359 Q320 371 343 378 Q366 385 395 385 Q442 385 475 367 Q496 355 511 338",q:"M525 -190 L732 -190 L732 308 L517 308 Q527 284 527 257 Q527 237 521 218 Q515 199 504 183 Q492 167 474 155 Q457 143 434 136 Q411 129 382 129 Q335 129 302 147 Q269 165 253 194 Q237 224 237 257 Q237 278 243 296 Q244 302 247 308 L29 308 Q25 284 25 256 Q25 164 64 104 Q104 44 166 15 Q229 -14 299 -14 Q364 -14 412 0 Q460 14 493 37 Q511 50 525 64 M732 338 L732 514 L525 514 L525 450 Q511 464 493 477 Q460 500 412 514 Q364 528 299 528 Q257 528 217 518 Q177 507 142 486 Q108 464 81 432 Q54 399 40 355 Q37 347 35 338 L266 338 Q276 350 289 359 Q307 371 330 378 Q354 385 382 385 Q430 385 462 367 Q484 355 498 338",r:"M409 338 Q415 339 421 339 L495 339 L495 514 L452 514 Q389 514 346 495 Q304 476 278 434 Q264 410 252 376 L252 514 L45 514 L45 338 M45 0 L252 0 L252 159 Q252 213 273 254 Q291 287 320 308 L45 308",s:"M350 -14 Q425 -14 484 -3 Q542 8 583 30 Q624 53 645 86 Q666 118 666 162 Q666 213 640 245 Q615 277 572 294 Q551 303 527 308 L48 308 Q61 274 94 250 Q147 212 261 198 L422 179 Q438 176 446 171 Q454 166 454 154 Q454 142 442 133 Q431 124 408 119 Q384 114 350 114 Q314 114 288 118 Q263 122 250 130 Q237 139 233 151 L26 151 Q30 116 50 86 Q69 56 108 34 Q146 11 206 -2 Q266 -14 350 -14 M309 338 L284 342 Q267 344 258 350 Q248 355 248 366 Q248 376 257 384 Q266 391 285 396 Q304 400 333 400 Q365 400 386 396 Q407 393 418 386 Q429 380 432 369 L637 369 Q631 418 600 454 Q569 489 506 508 Q442 528 337 528 Q264 528 208 516 Q153 503 116 480 Q78 458 59 426 Q40 395 40 356 Q40 347 41 338",t:"M338 338 L338 383 L515 383 L515 514 L338 514 L338 653 L130 653 L130 514 L12 514 L12 383 L130 383 L130 338 M313 0 L515 0 L515 134 L412 134 Q373 134 356 154 Q338 174 338 209 L338 308 L130 308 L130 174 Q130 92 180 46 Q229 0 313 0",u:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338",v:"M279 0 L512 0 L675 308 L477 308 L407 165 L338 308 L117 308 M324 338 L239 514 L8 514 L101 338 M691 338 L784 514 L577 514 L492 338",w:"M205 0 L408 0 L513 308 L360 308 L324 204 L293 308 L90 308 M724 308 L550 308 L656 0 L849 0 L959 308 L791 308 L759 205 M523 338 L531 364 L540 338 L714 338 L653 514 L430 514 L370 338 M284 338 L231 514 L14 514 L79 338 M800 338 L970 338 L1033 514 L853 514",x:"M5 0 L235 0 L367 148 L496 0 L761 0 L505 268 L543 308 L207 308 L252 260 M572 338 L740 514 L510 514 L391 381 L279 514 L13 514 L179 338",y:"M96 -190 L228 -190 Q319 -190 376 -153 Q434 -116 478 -37 L670 308 L471 308 L415 198 L355 308 L129 308 L303 12 L286 -16 Q271 -39 254 -48 Q236 -58 210 -58 L96 -58 M339 338 L243 514 L8 514 L111 338 M687 338 L785 514 L575 514 L486 338",z:"M23 0 L651 0 L651 129 L305 129 L556 308 L252 308 L23 144 M598 338 L642 370 L642 514 L34 514 L34 385 L358 385 L293 338","{":"M525 -169 L525 -11 Q487 -7 459 6 Q431 18 413 38 Q395 58 386 86 Q378 114 378 149 L378 167 Q378 213 363 246 Q348 278 322 297 Q314 303 304 308 L66 308 L66 237 Q125 233 150 205 Q176 177 176 122 L176 67 Q176 9 202 -36 Q227 -82 274 -113 Q321 -144 385 -158 Q449 -173 525 -169 M307 338 Q315 343 322 349 Q348 368 363 400 Q378 433 378 478 L378 497 Q378 532 387 560 Q396 587 414 608 Q432 628 460 640 Q488 653 525 657 L525 816 Q449 820 385 805 Q321 790 274 758 Q227 727 202 682 Q176 636 176 577 L176 523 Q176 469 150 441 Q125 413 66 409 L66 338","|":"M92 -190 L92 816 L283 816 L283 -190","}":"M35 -169 Q112 -173 176 -158 Q240 -144 288 -113 Q335 -82 360 -36 Q385 9 385 67 L385 122 Q385 177 411 205 Q437 233 496 237 L496 308 L258 308 Q248 303 239 297 Q213 278 198 246 Q184 213 184 167 L184 149 Q184 114 175 86 Q166 58 148 38 Q129 18 101 6 Q73 -7 35 -11 M496 338 L496 409 Q437 413 411 441 Q385 469 385 523 L385 577 Q385 636 360 682 Q335 727 288 758 Q240 790 176 805 Q112 820 35 816 L35 657 Q72 653 100 640 Q128 628 146 608 Q165 587 174 560 Q184 532 184 497 L184 478 Q184 433 198 400 Q213 368 239 349 Q246 343 255 338","~":"M504 208 Q469 208 434 216 Q398 225 365 236 Q332 247 304 256 Q277 265 257 265 Q241 265 230 260 Q220 254 214 242 Q207 230 206 214 L56 214 Q56 291 80 334 Q104 378 140 396 Q177 415 216 415 Q250 415 286 406 Q321 397 354 386 Q387 375 415 366 Q443 357 462 357 Q478 357 489 362 Q500 368 506 380 Q511 391 512 407 L665 407 Q665 332 641 288 Q617 245 580 226 Q543 208 504 208","\xA0":"","\xA1":"M65 0 L286 0 L286 212 L267 308 L84 308 L65 212 M70 504 L280 504 L280 714 L70 714 M261 338 L239 447 L111 447 L90 338","\xA2":"M327 -102 L422 -102 L422 -13 Q499 -9 556 11 Q629 36 670 80 Q712 125 720 186 L506 186 Q489 163 458 146 Q442 138 422 134 L422 308 L327 308 L327 136 Q312 140 299 146 Q268 163 252 192 Q237 221 237 257 Q237 279 242 298 Q244 303 246 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q108 55 188 20 Q247 -6 327 -12 M499 338 L718 338 Q706 397 669 438 Q628 482 556 505 Q499 523 422 527 L422 615 L327 615 L327 526 Q290 523 256 515 Q200 502 157 478 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L262 338 Q272 351 287 361 Q304 372 327 378 Q327 378 327 378 L327 338 L422 338 L422 381 Q429 380 436 378 Q461 372 479 359 Q491 350 499 338","\xA3":"M611 338 L611 398 L327 398 Q321 423 317 447 Q312 471 312 489 Q312 510 322 527 Q331 544 349 556 Q367 568 393 574 Q419 580 453 580 Q497 580 527 574 Q557 568 574 556 Q590 543 596 521 L818 521 Q815 569 792 608 Q769 646 725 673 Q681 700 614 714 Q546 729 453 729 Q364 729 296 713 Q228 697 182 668 Q137 638 114 598 Q91 557 91 507 Q91 477 98 452 Q105 428 115 405 Q116 401 118 398 L51 398 L51 338 M71 0 L808 0 L808 163 L284 163 Q309 188 325 221 Q333 240 338 262 L611 262 L611 308 L51 308 L51 262 L136 262 Q135 256 134 251 Q129 227 114 203 Q100 179 71 154","\xA4":"M139 46 L219 127 Q248 114 282 106 Q317 97 358 97 Q397 97 432 106 Q467 114 496 127 L576 46 L659 128 L583 204 Q598 227 605 252 Q612 276 612 303 Q612 306 612 308 L463 308 Q463 305 463 302 Q463 267 433 242 Q403 218 358 218 Q312 218 282 242 Q252 267 252 302 Q252 305 252 308 L103 308 Q103 306 103 303 Q103 276 110 252 Q118 227 133 204 L56 129 M608 338 Q607 346 605 353 Q598 377 583 400 L659 476 L576 558 L496 477 Q467 491 432 498 Q397 506 358 506 Q317 506 283 498 Q249 491 220 477 L139 558 L56 476 L132 400 Q118 377 110 353 Q108 346 107 338 L262 338 Q269 351 282 361 Q312 386 358 386 Q404 386 434 361 Q446 351 453 338","\xA5":"M819 338 L819 371 L651 371 L904 714 L676 714 L475 428 L273 714 L24 714 L278 371 L102 371 L102 338 M102 267 L355 267 L357 264 L357 213 L102 213 L102 109 L357 109 L357 0 L572 0 L572 109 L819 109 L819 213 L572 213 L572 264 L574 267 L819 267 L819 308 L102 308","\xA6":"M87 -190 L278 -190 L278 211 L87 211 M87 415 L278 415 L278 816 L87 816","\xA7":"M779 338 Q779 343 779 347 Q779 380 760 404 Q742 429 704 446 Q667 464 608 475 L318 531 Q292 537 282 546 Q272 555 271 566 Q271 579 282 590 Q294 600 322 606 Q349 612 397 612 Q445 612 476 606 Q508 600 526 589 Q543 578 549 563 L749 563 Q737 610 702 646 Q668 682 598 702 Q529 723 410 723 Q285 723 212 701 Q139 679 108 643 Q77 607 77 563 Q77 527 96 495 Q116 463 164 443 Q130 433 107 416 Q84 398 72 375 Q64 358 61 338 L261 338 Q257 347 257 357 Q257 373 267 384 Q277 395 294 399 Q310 403 329 400 L529 363 Q548 360 559 354 Q570 347 576 338 M442 -51 Q556 -51 627 -30 Q698 -9 732 28 Q765 65 765 110 Q765 135 757 156 Q749 178 730 197 Q710 216 677 231 Q709 239 732 255 Q754 271 766 295 Q770 301 772 308 L581 308 Q580 297 572 288 Q563 277 547 272 Q531 268 511 271 L310 308 Q310 308 310 308 L62 308 Q65 286 78 268 Q96 243 134 225 Q173 207 233 195 L530 138 Q554 134 562 126 Q570 118 570 109 Q570 95 556 84 Q541 73 512 68 Q483 62 441 62 Q389 62 358 70 Q326 79 310 92 Q294 105 289 117 L88 117 Q94 81 115 50 Q136 20 176 -2 Q217 -25 282 -38 Q347 -51 442 -51","\xA8":"M102 571 L102 714 L282 714 L282 571 M349 571 L349 714 L527 714 L527 571","\xA9":"M1044 338 Q1044 340 1044 342 Q1044 419 1012 488 Q979 556 916 610 Q853 663 760 694 Q668 724 547 724 Q426 724 334 694 Q241 663 178 610 Q115 556 83 488 Q51 419 51 342 Q51 340 51 338 L168 338 Q168 341 168 343 Q168 401 192 452 Q217 503 265 542 Q313 580 384 602 Q455 623 547 623 Q641 623 712 602 Q782 580 830 542 Q877 503 901 452 Q925 401 925 343 Q925 341 925 338 M547 -41 Q668 -41 760 -10 Q853 21 916 74 Q979 127 1012 196 Q1037 250 1042 308 L923 308 Q918 269 901 233 Q877 182 830 143 Q782 104 712 82 Q641 60 547 60 Q455 60 384 82 Q313 104 265 143 Q217 182 193 233 Q176 269 170 308 L52 308 Q58 250 83 196 Q115 127 178 74 Q241 21 334 -10 Q426 -41 547 -41 M279 338 L420 338 Q420 342 420 345 Q420 366 426 384 Q432 402 444 416 Q456 429 472 438 Q488 447 508 452 Q527 456 549 456 Q587 456 610 447 Q634 438 646 425 Q658 412 662 400 L808 400 Q803 443 774 480 Q744 516 688 539 Q633 562 548 562 Q497 562 455 551 Q413 540 380 520 Q348 501 325 474 Q302 447 290 414 Q278 382 278 345 Q278 342 279 338 M548 123 Q633 123 690 146 Q747 170 778 208 Q808 245 813 290 L666 290 Q662 277 648 262 Q635 248 611 238 Q587 229 549 229 Q512 229 483 242 Q454 256 437 282 Q429 294 425 308 L282 308 Q288 268 311 233 Q344 183 404 153 Q464 123 548 123",\u00AA:"M225 377 Q286 377 328 396 Q371 416 398 451 L398 387 L551 387 L551 612 Q551 659 528 692 Q505 725 452 742 Q400 758 311 758 Q247 758 200 745 Q152 732 122 706 Q92 680 82 639 L236 639 Q239 651 256 658 Q274 665 312 665 Q348 665 370 657 Q393 649 393 633 L393 632 Q393 621 384 617 Q374 613 362 611 L228 599 Q179 595 140 584 Q102 572 79 550 Q56 527 56 488 Q56 457 73 432 Q90 406 128 392 Q165 377 225 377 M56 278 L551 278 L551 308 L56 308 M268 473 Q245 473 230 481 Q215 489 215 506 Q215 517 222 524 Q230 532 250 534 L337 546 Q349 547 364 549 Q379 551 393 555 L393 551 Q393 536 384 522 Q375 508 358 497 Q342 486 319 480 Q296 473 268 473 M551 338 L551 349 L56 349 L56 338","\xAB":"M232 48 L443 48 L255 263 L295 308 L83 308 L43 263 M553 48 L764 48 L577 263 L616 308 L404 308 L364 263 M322 338 L443 477 L232 477 L109 338 M431 338 L643 338 L764 477 L553 477","\xAC":"M510 54 L665 54 L665 308 L56 308 L56 234 L510 234 M665 338 L665 389 L56 389 L56 338","\xAE":"M480 338 Q534 367 564 412 Q596 461 596 517 Q596 574 564 622 Q532 670 470 700 Q409 729 320 729 Q230 729 168 700 Q107 670 76 622 Q45 574 45 517 Q45 461 76 412 Q105 367 160 338 M320 360 Q251 360 204 382 Q158 403 134 439 Q111 475 111 518 Q111 561 134 596 Q158 631 204 652 Q251 673 320 673 Q389 673 436 652 Q482 631 506 596 Q530 561 530 518 Q530 475 506 439 Q482 403 436 382 Q389 360 320 360 M191 400 L270 400 L270 479 L322 479 Q339 479 348 473 Q356 467 362 452 L377 400 L461 400 L440 463 Q432 485 422 495 Q411 505 394 506 Q420 514 434 532 Q448 549 448 571 Q448 601 424 618 Q401 635 360 635 L191 635 M270 535 L270 579 L340 579 Q349 579 357 574 Q365 570 365 557 Q365 545 357 540 Q349 535 340 535 M320 304 Q353 304 382 308 L258 308 Q287 304 320 304","\xAF":"M101 590 L101 713 L563 713 L563 590","\xB0":"M252 336 Q196 336 150 362 Q103 388 76 432 Q50 476 50 531 Q50 587 76 631 Q103 675 150 701 Q196 727 252 727 Q308 727 354 701 Q399 675 426 631 Q453 587 453 531 Q453 476 426 432 Q399 388 354 362 Q308 336 252 336 M252 461 Q281 461 300 482 Q319 502 319 531 Q319 560 300 581 Q281 602 252 602 Q222 602 203 581 Q184 560 184 531 Q184 502 203 482 Q222 461 252 461","\xB1":"M437 338 L437 346 L665 346 L665 500 L437 500 L437 635 L283 635 L283 500 L56 500 L56 346 L283 346 L283 338 M56 11 L665 11 L665 165 L56 165 M283 211 L437 211 L437 308 L283 308","\xB2":"M36 372 L36 414 Q36 453 52 481 Q68 509 102 532 Q135 554 185 574 Q215 587 248 598 Q280 609 302 622 Q325 636 325 654 Q325 667 308 678 Q291 690 252 690 Q209 690 190 678 Q172 665 169 654 L36 654 Q43 708 95 747 Q147 786 259 786 Q359 786 411 752 Q463 718 463 654 Q463 631 454 612 Q446 594 430 579 Q414 564 390 551 Q366 538 334 526 Q320 520 306 514 Q291 509 276 502 Q260 496 244 488 Q227 481 212 474 L461 474 L461 372","\xB3":"M259 365 Q173 365 124 386 Q75 406 56 437 Q36 468 36 500 L170 500 Q173 490 182 482 Q190 475 208 471 Q227 467 259 467 Q291 467 309 473 Q327 479 334 489 Q341 499 341 509 Q341 521 331 530 Q321 538 298 538 L215 538 L215 622 L294 622 Q308 622 318 626 Q328 629 332 636 Q337 642 337 651 Q337 665 322 678 Q306 691 258 691 Q232 691 214 686 Q197 681 187 674 Q177 667 172 657 L41 657 Q42 683 64 712 Q85 742 132 764 Q180 786 259 786 Q343 786 389 768 Q435 751 454 725 Q472 699 472 672 Q472 641 453 618 Q434 594 388 583 Q440 573 458 548 Q477 523 477 494 Q477 466 464 442 Q451 419 424 402 Q398 384 357 374 Q316 365 259 365","\xB4":"M102 597 L195 734 L388 734 L267 597",\u00B5:"M45 -190 L252 -190 L252 -5 Q265 -8 280 -11 Q294 -14 314 -14 Q377 -14 430 17 Q483 48 512 95 L512 0 L709 0 L709 308 L502 308 L502 272 Q502 232 486 202 Q471 172 441 156 Q411 139 368 139 Q329 139 304 155 Q278 171 265 202 Q252 232 252 274 L252 308 L45 308 M252 338 L252 514 L45 514 L45 338 M709 338 L709 514 L502 514 L502 338","\xB6":"M473 338 L473 714 L299 714 Q246 714 198 694 Q151 673 115 636 Q79 600 58 552 Q38 503 38 447 Q38 391 58 343 Q59 340 60 338 M353 -190 L473 -190 L473 308 L76 308 Q92 281 114 257 Q150 221 198 200 Q246 180 299 180 L353 180 M539 -190 L659 -190 L659 308 L539 308 M539 338 L659 338 L659 714 L539 714","\xB7":"M95 229 L95 440 L306 440 L306 229","\xB8":"M225 -234 Q184 -234 158 -222 Q131 -210 118 -189 Q105 -168 102 -145 L189 -145 Q194 -157 205 -162 Q216 -166 228 -166 Q247 -166 257 -157 Q267 -148 267 -133 Q267 -120 258 -111 Q249 -102 232 -102 Q222 -102 214 -106 Q207 -110 202 -115 L133 -74 L192 10 L277 10 L239 -44 Q259 -43 286 -50 Q312 -58 332 -78 Q353 -98 353 -135 Q353 -184 317 -209 Q281 -234 225 -234","\xB9":"M137 372 L137 594 L20 594 L20 698 L137 698 L137 779 L275 779 L275 372",\u00BA:"M308 376 Q368 376 414 390 Q459 404 491 430 Q523 455 540 490 Q556 525 556 567 Q556 624 527 667 Q498 710 442 734 Q387 758 308 758 Q249 758 203 744 Q157 730 125 704 Q93 679 77 644 Q61 609 61 567 Q61 511 90 468 Q118 425 174 400 Q229 376 308 376 M308 474 Q279 474 256 486 Q234 497 222 518 Q211 539 211 567 Q211 588 218 605 Q224 622 237 635 Q250 648 268 654 Q286 661 308 661 Q338 661 360 649 Q381 637 394 616 Q406 595 406 567 Q406 546 398 529 Q391 512 378 500 Q366 487 348 480 Q330 474 308 474 M61 278 L556 278 L556 308 L61 308 M556 338 L556 349 L61 349 L61 338","\xBB":"M43 48 L254 48 L443 263 L403 308 L191 308 L230 263 M364 48 L576 48 L764 263 L724 308 L512 308 L552 263 M377 338 L254 477 L43 477 L164 338 M486 338 L697 338 L576 477 L364 477","\xBC":"M794 0 L923 0 L923 71 L992 71 L992 171 L923 171 L923 308 L678 308 L530 182 L530 71 L794 71 M137 338 L275 338 L275 714 L137 714 L137 633 L20 633 L20 529 L137 529 M524 338 L778 714 L640 714 L386 338 M157 0 L294 0 L503 308 L365 308 M714 338 L923 338 L923 407 L794 407 M655 171 L794 288 L794 171 M137 307 L275 307 L275 308 L137 308","\xBD":"M584 0 L1009 0 L1009 102 L760 102 Q775 109 792 116 Q808 124 824 130 Q839 136 854 142 Q869 148 882 153 Q914 165 938 178 Q963 191 979 206 Q995 221 1003 240 Q1011 259 1011 282 Q1011 296 1008 308 L853 308 Q855 307 856 306 Q873 295 873 282 Q873 263 850 250 Q828 237 796 226 Q763 214 733 202 Q683 182 650 160 Q616 137 600 108 Q584 80 584 41 M137 338 L275 338 L275 714 L137 714 L137 633 L20 633 L20 529 L137 529 M524 338 L778 714 L640 714 L386 338 M157 0 L294 0 L503 308 L365 308 M606 338 L998 338 Q985 363 959 380 Q907 414 807 414 Q695 414 643 375 Q620 358 606 338 M744 308 L590 308 Q586 295 584 281 L718 281 Q721 293 739 305 Q741 307 744 308 M137 307 L275 307 L275 308 L137 308","\xBE":"M90 338 L427 338 Q452 355 464 378 Q477 401 477 429 Q477 458 458 483 Q440 508 388 518 Q434 529 453 552 Q472 576 472 607 Q472 634 454 660 Q435 686 389 704 Q343 721 259 721 Q180 721 132 699 Q85 677 64 648 Q42 618 41 592 L172 592 Q177 602 187 609 Q197 616 214 621 Q232 626 258 626 Q306 626 322 613 Q337 600 337 586 Q337 577 332 570 Q328 564 318 560 Q308 557 294 557 L215 557 L215 473 L298 473 Q321 473 331 464 Q341 456 341 444 Q341 434 334 424 Q327 414 309 408 Q291 402 259 402 Q227 402 208 406 Q190 410 182 418 Q173 425 170 435 L36 435 Q36 403 56 372 Q68 353 90 338 M935 0 L1064 0 L1064 71 L1133 71 L1133 171 L1064 171 L1064 308 L820 308 L671 182 L671 71 L935 71 M665 338 L920 714 L781 714 L527 338 M298 0 L436 0 L645 308 L506 308 M855 338 L1064 338 L1064 407 L935 407 M796 171 L935 288 L935 171 M259 300 Q311 300 350 308 L166 308 Q205 300 259 300","\xBF":"M386 -15 Q503 -15 582 9 Q662 33 706 81 Q751 129 761 203 L548 203 Q544 181 526 166 Q508 150 476 142 Q444 134 397 134 Q354 134 324 139 Q294 144 279 158 Q264 171 264 191 Q264 207 274 218 Q283 229 300 239 Q317 249 342 260 Q367 270 397 283 Q425 296 446 308 L94 308 Q90 304 85 300 Q63 278 52 250 Q40 221 40 182 Q40 123 78 78 Q115 34 192 10 Q269 -15 386 -15 M319 525 L529 525 L529 714 L319 714 M486 338 Q512 365 520 393 Q528 421 528 447 L528 474 L320 474 L320 464 Q320 442 306 426 Q291 409 266 396 Q242 384 212 372 Q172 356 140 339 Q139 339 138 338",\u00C0:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M401 797 L568 797 L473 934 L282 934",\u00C1:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M393 797 L558 797 L679 934 L487 934",\u00C2:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934",\u00C3:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M252 796 L369 796 Q370 811 380 822 Q390 834 407 834 Q428 834 458 822 Q488 809 522 796 Q555 784 586 784 Q621 784 648 802 Q676 820 693 854 Q710 887 710 934 L593 934 Q593 921 584 910 Q575 898 555 898 Q534 898 504 910 Q475 923 442 935 Q409 947 377 947 Q342 947 314 929 Q285 911 269 878 Q253 844 252 796",\u00C4:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M268 792 L447 792 L447 935 L268 935 M514 792 L693 792 L693 935 L514 935",\u00C5:"M783 338 L594 713 Q602 722 608 733 Q625 762 625 799 Q625 837 606 866 Q587 896 554 912 Q522 929 480 929 Q439 929 406 912 Q373 896 354 866 Q335 837 335 799 Q335 762 352 733 Q358 722 367 713 L178 338 L383 338 L472 529 L561 338 M8 0 L225 0 L291 140 L653 140 L719 0 L954 0 L798 308 L575 308 L581 296 L364 296 L369 308 L163 308 M480 742 Q454 742 436 757 Q418 772 418 799 Q418 824 436 840 Q454 855 480 855 Q506 855 524 840 Q541 824 541 799 Q541 772 524 757 Q506 742 480 742",\u00C6:"M1342 338 L1342 435 L877 435 L877 551 L1381 551 L1381 714 L549 714 L259 338 L499 338 L661 553 L661 338 M-2 0 L243 0 L345 134 L661 134 L661 0 L1382 0 L1381 163 L877 163 L877 280 L1342 280 L1342 308 L661 308 L661 298 L468 298 L476 308 L236 308",\u00C7:"M485 -234 Q541 -234 577 -209 Q613 -184 613 -135 Q613 -98 593 -78 Q573 -58 546 -50 Q519 -43 500 -44 L521 -13 Q634 -10 718 18 Q815 50 872 111 Q928 172 939 259 L709 259 Q698 224 668 200 Q639 175 594 162 Q548 149 488 149 Q413 149 359 174 Q305 200 275 246 Q258 274 251 308 L24 308 Q33 225 78 160 Q135 76 239 31 Q325 -6 436 -12 L393 -74 L462 -115 Q467 -110 474 -106 Q482 -102 492 -102 Q509 -102 518 -111 Q527 -120 527 -133 Q527 -148 517 -157 Q507 -166 488 -166 Q476 -166 465 -162 Q454 -157 449 -145 L362 -145 Q365 -168 378 -189 Q391 -210 418 -222 Q444 -234 485 -234 M246 338 Q246 348 246 357 Q246 390 254 418 Q261 445 276 468 Q290 492 311 510 Q332 527 359 540 Q386 552 418 558 Q451 565 488 565 Q547 565 593 552 Q639 539 668 514 Q698 490 709 455 L939 455 Q928 542 871 602 Q814 663 717 696 Q620 728 488 728 Q416 728 354 716 Q291 705 240 682 Q188 660 147 628 Q106 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338",\u00C8:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M339 797 L506 797 L410 934 L220 934",\u00C9:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M331 797 L496 797 L617 934 L425 934",\u00CA:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934",\u00CB:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M205 792 L384 792 L384 935 L205 935 M452 792 L631 792 L631 935 L452 935",\u00CC:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M87 797 L254 797 L158 934 L-32 934",\u00CD:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M79 797 L244 797 L365 934 L172 934",\u00CE:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M-85 797 L98 797 L166 863 L233 797 L418 797 L267 934 L65 934",\u00CF:"M274 338 L274 714 L58 714 L58 338 M58 0 L274 0 L274 308 L58 308 M-47 792 L132 792 L132 935 L-47 935 M200 792 L379 792 L379 935 L200 935",\u00D0:"M1003 338 Q1004 348 1004 357 Q1004 444 974 510 Q943 577 890 622 Q837 668 766 691 Q695 714 614 714 L124 714 L124 411 L11 411 L11 338 L546 338 L546 411 L340 411 L340 551 L585 551 Q619 551 654 540 Q688 530 716 508 Q745 485 763 448 Q781 411 781 357 Q781 347 780 338 M124 0 L614 0 Q679 0 738 15 Q796 30 844 59 Q893 88 929 131 Q965 174 984 231 Q997 267 1001 308 L776 308 Q774 294 769 282 Q758 249 738 226 Q718 204 693 190 Q668 176 640 170 Q612 163 585 163 L340 163 L340 301 L546 301 L546 308 L11 308 L11 301 L124 301",\u00D1:"M253 338 L253 456 L352 338 L616 338 L300 714 L58 714 L58 338 M641 308 L377 308 L637 0 L878 0 L878 308 L684 308 L684 258 M684 338 L878 338 L878 714 L684 714 M58 0 L253 0 L253 308 L58 308 M241 796 L357 796 Q358 811 368 822 Q379 834 395 834 Q416 834 446 822 Q476 809 510 796 Q544 784 575 784 Q610 784 637 802 Q664 820 681 854 Q698 887 698 934 L582 934 Q582 921 572 910 Q563 898 543 898 Q522 898 492 910 Q463 923 430 935 Q397 947 365 947 Q330 947 302 929 Q274 911 258 878 Q242 844 241 796",\u00D2:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M409 797 L576 797 L481 934 L290 934",\u00D3:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M402 797 L567 797 L688 934 L495 934",\u00D4:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934",\u00D5:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M261 796 L377 796 Q378 811 388 822 Q398 834 415 834 Q436 834 466 822 Q496 809 530 796 Q563 784 595 784 Q630 784 657 802 Q684 820 701 854 Q718 887 718 934 L602 934 Q601 921 592 910 Q583 898 563 898 Q542 898 512 910 Q483 923 450 935 Q417 947 385 947 Q350 947 322 929 Q293 911 278 878 Q262 844 261 796",\u00D6:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M276 792 L455 792 L455 935 L276 935 M522 792 L701 792 L701 935 L522 935","\xD7":"M192 -7 L363 165 L534 -7 L645 104 L473 275 L507 308 L219 308 L253 275 L81 104 M537 338 L645 446 L534 557 L363 385 L192 557 L81 446 L189 338",\u00D8:"M955 338 Q955 348 955 357 Q955 471 898 554 Q885 572 871 588 L956 662 L849 779 L737 682 Q736 682 736 683 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q544 565 589 551 L347 338 L588 338 L712 448 Q730 408 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q433 149 388 163 L553 308 L313 308 L264 266 Q255 286 250 308 L24 308 Q34 225 78 160 Q91 142 105 126 L21 52 L128 -65 L239 32 Q240 31 241 31 Q346 -14 488 -14",\u00D9:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M381 797 L548 797 L453 934 L262 934",\u00DA:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M373 797 L538 797 L659 934 L467 934",\u00DB:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M209 797 L393 797 L460 863 L528 797 L712 797 L562 934 L360 934",\u00DC:"M452 -14 Q577 -14 664 24 Q751 62 797 137 Q840 206 843 308 L649 308 Q647 262 627 227 Q605 189 564 168 Q522 147 462 147 Q401 147 357 168 Q313 189 290 227 Q268 262 266 308 L50 308 Q53 206 99 137 Q149 62 239 24 Q329 -14 452 -14 M266 338 L266 714 L50 714 L50 338 M843 338 L843 714 L649 714 L649 338 M247 792 L427 792 L427 935 L247 935 M494 792 L673 792 L673 935 L494 935",\u00DD:"M613 338 L890 714 L662 714 L461 428 L259 714 L10 714 L289 338 M343 0 L559 0 L559 264 L591 308 L311 308 L343 264 M364 797 L529 797 L650 934 L457 934",\u00DE:"M274 442 L532 442 Q567 442 590 420 Q612 397 612 358 Q612 348 610 338 L835 338 Q836 348 836 358 Q836 416 816 462 Q797 507 760 539 Q724 571 672 588 Q619 604 551 604 L274 604 L274 714 L58 714 L58 338 L274 338 M58 0 L274 0 L274 112 L551 112 Q619 112 672 128 Q724 145 760 177 Q797 209 817 255 Q827 280 832 308 L599 308 Q589 293 573 284 Q555 275 532 275 L274 275 L274 308 L58 308",\u00DF:"M243 338 L243 461 Q243 503 260 530 Q277 557 309 571 Q341 585 385 585 Q441 585 474 563 Q506 541 506 502 Q506 480 496 466 Q486 451 466 444 Q446 437 419 437 L347 437 L347 338 L688 338 Q673 351 654 361 Q626 376 589 383 Q612 391 630 401 Q667 422 685 454 Q703 486 703 531 Q703 566 686 600 Q669 635 632 664 Q595 693 534 710 Q473 728 385 728 Q278 728 200 694 Q121 661 78 601 Q36 541 36 460 L36 338 M716 308 L451 308 Q475 306 492 298 Q513 286 524 266 Q535 246 535 222 Q535 196 524 176 Q512 157 488 146 Q465 134 430 134 L322 134 L322 0 L447 0 Q546 0 612 26 Q679 53 712 100 Q746 146 746 206 Q746 256 724 296 Q720 302 716 308 M36 0 L243 0 L243 308 L36 308",\u00E0:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M294 597 L461 597 L366 734 L175 734 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E1:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M287 597 L452 597 L573 734 L380 734 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E2:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E3:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M146 596 L262 596 Q263 611 274 622 Q284 634 300 634 Q321 634 351 622 Q381 609 415 596 Q449 584 480 584 Q515 584 542 602 Q570 620 586 654 Q603 687 603 734 L487 734 Q487 721 478 710 Q468 698 448 698 Q427 698 398 710 Q368 723 335 735 Q302 747 270 747 Q235 747 207 729 Q179 711 163 678 Q147 644 146 596 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E4:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M160 571 L340 571 L340 714 L160 714 M407 571 L585 571 L585 714 L407 714 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u00E5:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M374 554 Q415 554 448 570 Q480 587 499 617 Q518 647 518 686 Q518 725 499 754 Q480 783 448 800 Q415 816 374 816 Q332 816 300 800 Q267 783 248 754 Q229 725 229 686 Q229 647 248 617 Q267 587 300 570 Q332 554 374 554 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119 M374 629 Q347 629 330 644 Q312 660 312 686 Q312 711 330 726 Q347 742 374 742 Q400 742 418 726 Q435 711 435 686 Q435 660 418 644 Q400 629 374 629",\u00E6:"M238 -14 Q281 -14 327 -8 Q373 -2 418 14 Q464 31 504 63 Q528 82 549 107 Q569 82 593 60 Q630 26 688 6 Q745 -14 834 -14 Q943 -14 1013 10 Q1083 33 1120 71 Q1156 109 1167 154 L953 154 Q935 136 909 128 Q883 119 835 119 Q803 119 778 126 Q753 134 736 147 Q718 160 706 177 Q695 194 689 215 L1173 215 Q1173 266 1164 308 L292 308 L249 304 Q204 300 164 290 Q123 279 91 260 Q59 242 42 213 Q24 184 24 141 Q24 71 80 28 Q135 -14 238 -14 M1157 338 Q1154 347 1151 355 Q1129 413 1086 452 Q1042 491 978 510 Q915 528 833 528 Q771 528 722 518 Q673 507 636 485 Q614 472 595 455 Q580 471 561 484 Q529 505 482 516 Q435 528 369 528 Q280 528 212 510 Q144 493 102 456 Q59 419 48 361 L253 361 Q260 383 290 392 Q321 401 363 401 Q386 401 406 398 Q425 394 439 389 Q453 384 461 376 Q469 367 469 355 L469 354 Q469 345 464 338 L708 338 Q714 347 722 355 Q739 373 766 384 Q793 395 831 395 Q858 395 880 390 Q901 385 918 375 Q936 365 948 349 Q953 344 956 338 M313 119 Q276 119 256 131 Q236 143 236 164 Q236 181 248 191 Q259 201 286 204 L396 218 Q415 220 434 224 Q453 227 469 233 L469 223 Q469 203 458 184 Q448 166 428 151 Q409 136 380 128 Q350 119 313 119",\u00E7:"M379 -234 Q434 -234 470 -209 Q507 -184 507 -135 Q507 -98 486 -78 Q466 -58 439 -50 Q412 -43 393 -44 L415 -13 Q496 -10 556 11 Q629 36 670 80 Q712 125 720 186 L506 186 Q489 163 458 146 Q426 129 380 129 Q331 129 300 146 Q268 163 252 192 Q237 221 237 257 Q237 279 242 298 Q244 303 246 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q108 55 188 20 Q248 -6 330 -12 L287 -74 L355 -115 Q360 -110 368 -106 Q375 -102 386 -102 Q403 -102 412 -111 Q421 -120 421 -133 Q421 -148 411 -157 Q401 -166 382 -166 Q369 -166 358 -162 Q347 -157 342 -145 L256 -145 Q259 -168 272 -189 Q285 -210 311 -222 Q337 -234 379 -234 M499 338 L718 338 Q706 397 669 438 Q628 482 556 505 Q484 528 381 528 Q312 528 256 515 Q200 502 157 478 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L262 338 Q272 351 287 361 Q304 372 327 378 Q350 385 380 385 Q411 385 436 378 Q461 372 479 359 Q491 350 499 338",\u00E8:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M294 597 L461 597 L366 734 L175 734",\u00E9:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M286 597 L452 597 L572 734 L380 734",\u00EA:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734",\u00EB:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M160 571 L340 571 L340 714 L160 714 M407 571 L585 571 L585 714 L407 714",\u00EC:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M69 597 L236 597 L140 734 L-50 734",\u00ED:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M61 597 L226 597 L347 734 L155 734",\u00EE:"M44 0 L251 0 L251 308 L44 308 M-103 597 L80 597 L148 663 L216 597 L400 597 L249 734 L47 734 M251 338 L251 514 L44 514 L44 338",\u00EF:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338 M-66 571 L115 571 L115 714 L-66 714 M181 571 L360 571 L360 714 L181 714",\u00F0:"M730 338 Q726 375 717 410 Q702 468 672 521 Q641 574 595 622 L646 636 L624 714 L523 686 Q504 700 484 714 L240 714 Q303 673 352 638 L261 613 L281 535 L430 576 Q440 567 449 558 Q486 523 508 489 Q519 473 527 458 Q512 472 496 482 Q462 504 423 513 Q384 522 342 522 Q284 522 235 510 Q186 497 148 474 Q109 450 82 417 Q54 384 40 343 Q39 341 38 338 L268 338 Q276 347 287 355 Q304 366 327 373 Q350 380 379 380 Q427 380 459 362 Q477 352 489 338 M379 -15 Q448 -15 504 -2 Q560 11 602 36 Q645 62 674 99 Q703 136 718 184 Q732 232 732 290 Q732 299 732 308 L509 308 Q520 283 520 254 Q520 233 515 214 Q510 196 498 180 Q487 164 470 153 Q454 142 431 135 Q408 128 379 128 Q331 128 300 146 Q268 163 252 192 Q237 221 237 254 Q237 275 242 293 Q245 301 248 308 L31 308 Q25 282 25 254 Q25 177 66 116 Q107 55 186 20 Q266 -15 379 -15",\u00F1:"M288 338 Q300 350 315 358 Q346 375 390 375 Q431 375 458 359 Q472 351 482 338 L716 338 Q712 363 704 386 Q689 431 660 463 Q630 495 586 512 Q542 528 483 528 Q422 528 373 512 Q324 497 289 470 Q268 453 252 434 L252 514 L45 514 L45 338 M719 308 L500 308 Q511 280 511 240 L511 0 L720 0 L720 283 Q720 296 719 308 M45 0 L252 0 L252 238 Q252 278 267 308 L45 308 M162 596 L279 596 Q280 611 290 622 Q300 634 316 634 Q337 634 367 622 Q397 609 431 596 Q465 584 496 584 Q531 584 558 602 Q586 620 602 654 Q619 687 619 734 L503 734 Q503 721 494 710 Q485 698 464 698 Q443 698 414 710 Q384 723 351 735 Q318 747 286 747 Q251 747 223 729 Q195 711 179 678 Q163 644 162 596",\u00F2:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M301 597 L468 597 L372 734 L182 734",\u00F3:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M293 597 L458 597 L579 734 L387 734",\u00F4:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734",\u00F5:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M152 596 L269 596 Q270 611 280 622 Q290 634 306 634 Q328 634 358 622 Q387 609 421 596 Q455 584 486 584 Q521 584 548 602 Q576 620 593 654 Q610 687 610 734 L493 734 Q493 721 484 710 Q475 698 455 698 Q433 698 404 710 Q374 723 342 735 Q309 747 276 747 Q242 747 214 729 Q185 711 169 678 Q153 644 152 596",\u00F6:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M167 571 L347 571 L347 714 L167 714 M413 571 L592 571 L592 714 L413 714","\xF7":"M56 233 L665 233 L665 308 L56 308 M665 338 L665 389 L56 389 L56 338 M273 2 L448 2 L448 175 L273 175 M273 447 L448 447 L448 618 L273 618",\u00F8:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L350 308 L243 215 Q237 235 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 67 115 Q79 98 93 83 L21 20 L103 -64 L195 17 Q272 -14 380 -14 M722 338 Q712 370 694 398 Q682 416 667 431 L738 493 L656 578 L565 497 Q488 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q408 385 430 379 L384 338 M380 129 Q352 129 329 135 L517 299 Q523 279 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129",\u00F9:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338 M290 597 L457 597 L362 734 L171 734",\u00FA:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338 M283 597 L448 597 L569 734 L376 734",\u00FB:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M119 597 L302 597 L370 663 L437 597 L621 597 L471 734 L269 734 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338",\u00FC:"M268 -14 Q359 -14 422 20 Q466 45 495 80 L495 0 L702 0 L702 308 L495 308 L495 276 Q495 234 480 204 Q464 173 434 156 Q404 139 361 139 Q322 139 296 155 Q270 171 258 202 Q245 232 245 274 L245 308 L38 308 L38 232 Q38 175 52 130 Q67 84 96 52 Q124 20 168 3 Q211 -14 268 -14 M245 338 L245 514 L38 514 L38 338 M702 338 L702 514 L495 514 L495 338 M156 571 L336 571 L336 714 L156 714 M403 571 L581 571 L581 714 L403 714",\u00FD:"M96 -190 L228 -190 Q319 -190 376 -153 Q434 -116 478 -37 L670 308 L471 308 L415 198 L355 308 L129 308 L303 12 L286 -16 Q271 -39 254 -48 Q236 -58 210 -58 L96 -58 M339 338 L243 514 L8 514 L111 338 M687 338 L785 514 L575 514 L486 338 M315 597 L480 597 L601 734 L409 734",\u00FE:"M44 -190 L251 -190 L251 65 Q265 51 284 37 Q317 14 365 0 Q413 -14 477 -14 Q519 -14 560 -4 Q600 7 635 28 Q670 49 696 81 Q722 113 737 157 Q752 201 752 256 Q752 284 748 308 L530 308 Q540 284 540 257 Q540 237 534 218 Q529 199 517 183 Q505 167 488 155 Q470 143 446 136 Q423 129 395 129 Q347 129 314 147 Q282 165 266 194 Q249 224 249 257 Q249 278 255 296 Q257 302 259 308 L44 308 M742 338 Q733 378 713 409 Q674 469 611 498 Q548 528 477 528 Q413 528 365 514 Q317 500 284 477 Q265 463 251 449 L251 714 L44 714 L44 338 L278 338 Q288 350 301 359 Q319 371 342 378 Q366 385 395 385 Q443 385 475 367 Q496 355 511 338",\u00FF:"M96 -190 L228 -190 Q319 -190 376 -153 Q434 -116 478 -37 L670 308 L471 308 L415 198 L355 308 L129 308 L303 12 L286 -16 Q271 -39 254 -48 Q236 -58 210 -58 L96 -58 M339 338 L243 514 L8 514 L111 338 M687 338 L785 514 L575 514 L486 338 M189 571 L369 571 L369 714 L189 714 M436 571 L614 571 L614 714 L436 714",\u0131:"M44 0 L251 0 L251 308 L44 308 M251 338 L251 514 L44 514 L44 338",\u0152:"M1413 338 L1413 435 L947 435 L947 551 L1450 551 L1450 714 L731 714 L731 664 Q709 679 685 690 Q644 709 592 718 Q541 728 471 728 Q405 728 346 716 Q286 705 236 683 Q187 661 147 629 Q107 597 79 556 Q51 514 36 464 Q21 415 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 515 700 469 Q731 423 731 358 Q731 348 730 338 M471 -14 Q575 -14 642 8 Q691 23 731 51 L731 0 L1450 0 L1450 163 L947 163 L947 280 L1413 280 L1413 308 L726 308 Q725 302 723 296 Q716 268 700 245 Q685 222 664 204 Q643 187 616 174 Q589 162 557 156 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 237 31 Q338 -14 471 -14",\u0153:"M380 -14 Q472 -14 540 12 Q589 30 624 62 Q663 30 712 11 Q780 -14 872 -14 Q982 -14 1052 10 Q1121 33 1158 72 Q1195 110 1206 155 L991 155 Q974 136 947 128 Q920 119 873 119 Q842 119 818 126 Q793 133 775 146 Q757 158 746 176 Q734 193 728 215 L1211 215 Q1212 266 1203 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q512 199 501 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 300 147 Q268 165 252 194 Q237 224 237 257 Q237 278 242 296 Q244 302 247 308 L30 308 Q25 284 25 257 Q25 176 66 115 Q108 54 188 20 Q267 -14 380 -14 M1196 338 Q1193 347 1190 355 Q1168 413 1125 452 Q1082 491 1018 510 Q954 528 872 528 Q782 528 716 503 Q667 485 630 451 Q610 471 585 484 Q545 507 493 518 Q441 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L265 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q429 385 461 367 Q482 355 496 338 L746 338 Q752 347 759 355 Q776 373 802 384 Q829 395 870 395 Q896 395 918 390 Q939 386 956 376 Q974 365 986 349 Q990 344 994 338",\u02BC:"M91 418 L161 745 L353 745 L228 418","\u02C6":"M103 597 L253 734 L455 734 L605 597 L421 597 L354 663 L286 597","\u02DA":"M248 554 Q207 554 174 570 Q141 587 122 617 Q103 647 103 686 Q103 725 122 754 Q141 783 174 800 Q207 816 248 816 Q290 816 322 800 Q354 783 373 754 Q392 725 392 686 Q392 647 373 617 Q354 587 322 570 Q289 554 248 554 M248 629 Q274 629 292 644 Q309 660 309 686 Q309 711 292 726 Q274 742 248 742 Q222 742 204 726 Q186 711 186 686 Q186 660 204 644 Q222 629 248 629","\u02DC":"M101 596 Q102 644 118 678 Q134 711 162 729 Q190 747 225 747 Q257 747 290 735 Q323 723 352 710 Q382 698 403 698 Q424 698 433 710 Q442 721 442 734 L558 734 Q558 687 542 654 Q525 620 498 602 Q470 584 435 584 Q404 584 370 596 Q336 609 306 622 Q276 634 255 634 Q239 634 229 622 Q219 611 217 596","\u0300":"M220 597 L101 734 L292 734 L387 597","\u0301":"M101 597 L194 734 L387 734 L266 597","\u0302":"M102 597 L252 734 L454 734 L604 597 L420 597 L353 663 L285 597","\u0303":"M100 596 Q101 644 117 678 Q133 711 161 729 Q189 747 224 747 Q256 747 289 735 Q322 723 352 710 Q381 698 402 698 Q423 698 432 710 Q441 721 441 734 L557 734 Q557 687 540 654 Q524 620 496 602 Q469 584 434 584 Q403 584 369 596 Q335 609 305 622 Q275 634 254 634 Q238 634 228 622 Q218 611 216 596","\u0304":"M100 590 L100 713 L562 713 L562 590","\u0308":"M100 571 L100 714 L280 714 L280 571 M347 571 L347 714 L525 714 L525 571","\u0309":"M135 597 L135 673 L217 673 Q228 673 234 678 Q241 682 241 690 Q241 709 217 709 L100 709 L100 799 L229 799 Q288 799 321 773 Q354 747 354 700 Q354 652 321 624 Q288 597 229 597","\u0323":"M102 -204 L102 -57 L309 -57 L309 -204",\u1EA0:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M381 -204 L587 -204 L587 -57 L381 -57",\u1EA1:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M265 -204 L472 -204 L472 -57 L265 -57 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EA4:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M670 914 L835 914 L956 1051 L763 1051",\u1EA5:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M563 714 L729 714 L849 851 L657 851 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EA6:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M710 914 L877 914 L782 1051 L591 1051",\u1EA7:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M604 714 L771 714 L675 851 L485 851 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EA8:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M701 894 L795 894 Q854 894 888 922 Q921 949 921 998 Q921 1044 888 1070 Q854 1097 795 1097 L666 1097 L666 1006 L783 1006 Q807 1006 807 988 Q807 980 800 975 Q794 970 783 970 L701 970",\u1EA9:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M594 694 L688 694 Q748 694 781 722 Q814 749 814 798 Q814 844 781 870 Q748 897 688 897 L560 897 L560 806 L676 806 Q700 806 700 788 Q700 780 694 775 Q688 770 676 770 L594 770 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EAA:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M570 974 Q628 974 660 1012 Q693 1051 695 1120 L584 1120 Q583 1102 574 1092 Q565 1083 549 1083 Q528 1083 503 1095 Q478 1107 450 1118 Q421 1130 386 1130 Q329 1130 296 1090 Q264 1049 262 982 L372 982 Q374 999 385 1008 Q396 1016 412 1016 Q434 1016 457 1006 Q480 995 508 984 Q536 974 570 974 M229 797 L413 797 L480 859 L548 797 L732 797 L585 927 L377 927",\u1EAB:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M463 774 Q522 774 554 812 Q586 851 588 920 L478 920 Q477 902 468 892 Q458 883 443 883 Q422 883 397 895 Q372 907 343 918 Q314 930 279 930 Q223 930 190 890 Q157 849 155 782 L266 782 Q268 799 279 808 Q290 816 306 816 Q328 816 351 806 Q374 795 402 784 Q429 774 463 774 M123 597 L306 597 L374 659 L441 597 L625 597 L478 727 L270 727 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EAC:"M8 0 L225 0 L289 140 L655 140 L719 0 L954 0 L805 308 L578 308 L584 296 L361 296 L366 308 L157 308 M790 338 L609 714 L354 714 L172 338 L380 338 L472 540 L564 338 M229 797 L413 797 L480 863 L548 797 L732 797 L582 934 L380 934 M381 -204 L587 -204 L587 -57 L381 -57",\u1EAD:"M238 -14 Q305 -14 356 1 Q406 16 442 45 Q463 62 479 83 L479 0 L676 0 L676 308 L293 308 L250 304 Q174 297 124 276 Q73 255 48 222 Q24 188 24 141 Q24 69 81 28 Q138 -14 238 -14 M676 338 Q672 398 643 439 Q609 484 542 506 Q474 528 369 528 Q274 528 206 509 Q138 490 98 452 Q59 415 48 361 L253 361 Q259 381 287 391 Q315 401 364 401 Q396 401 420 396 Q443 390 456 380 Q469 370 469 355 L469 354 Q469 345 464 338 M123 597 L306 597 L374 663 L441 597 L625 597 L475 734 L273 734 M265 -204 L472 -204 L472 -57 L265 -57 M313 119 Q277 119 256 131 Q236 143 236 164 Q236 182 248 192 Q261 201 287 204 L395 218 Q436 223 461 230 Q465 231 469 232 L469 223 Q469 200 458 182 Q446 163 425 149 Q404 135 376 127 Q347 119 313 119",\u1EB8:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M314 -204 L521 -204 L521 -57 L314 -57",\u1EB9:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M264 -204 L471 -204 L471 -57 L264 -57",\u1EBE:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M608 914 L773 914 L894 1051 L701 1051",\u1EBF:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M563 714 L728 714 L849 851 L656 851",\u1EC0:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M648 914 L815 914 L720 1051 L529 1051",\u1EC1:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M603 714 L770 714 L675 851 L484 851",\u1EC2:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M639 894 L733 894 Q792 894 825 922 Q858 949 858 998 Q858 1044 825 1070 Q792 1097 733 1097 L604 1097 L604 1006 L721 1006 Q744 1006 744 988 Q744 980 738 975 Q732 970 721 970 L639 970",\u1EC3:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M594 694 L688 694 Q747 694 780 722 Q814 749 814 798 Q814 844 780 870 Q747 897 688 897 L559 897 L559 806 L676 806 Q700 806 700 788 Q700 780 694 775 Q687 770 676 770 L594 770",\u1EC4:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M507 974 Q566 974 598 1012 Q631 1051 633 1120 L522 1120 Q521 1102 512 1092 Q502 1083 487 1083 Q466 1083 441 1095 Q416 1107 387 1118 Q358 1130 323 1130 Q267 1130 234 1090 Q201 1049 199 982 L310 982 Q312 999 323 1008 Q334 1016 350 1016 Q372 1016 395 1006 Q418 995 446 984 Q473 974 507 974 M167 797 L350 797 L418 859 L485 797 L670 797 L522 927 L315 927",\u1EC5:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M463 774 Q521 774 554 812 Q586 851 588 920 L477 920 Q476 902 467 892 Q458 883 442 883 Q421 883 396 895 Q371 907 342 918 Q314 930 279 930 Q222 930 190 890 Q157 849 155 782 L265 782 Q267 799 278 808 Q289 816 305 816 Q327 816 350 806 Q373 795 401 784 Q429 774 463 774 M122 597 L306 597 L373 659 L441 597 L625 597 L478 727 L270 727",\u1EC6:"M739 338 L739 435 L274 435 L274 551 L778 551 L778 714 L58 714 L58 338 M58 0 L778 0 L778 163 L274 163 L274 280 L739 280 L739 308 L58 308 M167 797 L350 797 L418 863 L485 797 L670 797 L519 934 L317 934 M314 -204 L521 -204 L521 -57 L314 -57",\u1EC7:"M376 -14 Q486 -14 556 10 Q625 33 662 71 Q698 109 709 154 L495 154 Q478 136 448 128 Q417 119 377 119 Q327 119 293 136 Q259 154 243 185 Q235 199 231 215 L716 215 Q716 266 707 308 L30 308 Q25 284 25 257 Q25 178 66 116 Q107 55 186 20 Q265 -14 376 -14 M699 338 Q697 347 694 355 Q672 413 628 452 Q585 491 521 510 Q457 528 375 528 Q308 528 252 515 Q197 502 154 478 Q112 455 84 422 Q55 388 40 347 Q39 343 38 338 L248 338 Q249 340 250 341 Q261 358 279 370 Q297 382 320 388 Q344 395 373 395 Q400 395 422 390 Q444 386 462 376 Q479 365 490 349 Q494 344 497 338 M122 597 L306 597 L373 663 L441 597 L625 597 L475 734 L273 734 M264 -204 L471 -204 L471 -57 L264 -57",\u1ECC:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M385 -204 L592 -204 L592 -57 L385 -57",\u1ECD:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M277 -204 L483 -204 L483 -57 L277 -57",\u1ED0:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M678 914 L843 914 L964 1051 L772 1051",\u1ED1:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M570 714 L735 714 L856 851 L663 851",\u1ED2:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M719 914 L886 914 L790 1051 L600 1051",\u1ED3:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M610 714 L777 714 L682 851 L491 851",\u1ED4:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M709 894 L803 894 Q862 894 896 922 Q929 949 929 998 Q929 1044 896 1070 Q862 1097 803 1097 L674 1097 L674 1006 L791 1006 Q815 1006 815 988 Q815 980 809 975 Q803 970 791 970 L709 970",\u1ED5:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M601 694 L695 694 Q754 694 787 722 Q820 749 820 798 Q820 844 787 870 Q754 897 695 897 L566 897 L566 806 L683 806 Q707 806 707 788 Q707 780 700 775 Q694 770 683 770 L601 770",\u1ED6:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M578 974 Q636 974 668 1012 Q701 1051 703 1120 L592 1120 Q591 1102 582 1092 Q573 1083 558 1083 Q537 1083 512 1095 Q487 1107 458 1118 Q429 1130 394 1130 Q337 1130 304 1090 Q272 1049 270 982 L380 982 Q383 999 394 1008 Q405 1016 421 1016 Q443 1016 466 1006 Q489 995 516 984 Q544 974 578 974 M238 797 L421 797 L488 859 L556 797 L740 797 L593 927 L385 927",\u1ED7:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M469 774 Q528 774 560 812 Q593 851 595 920 L484 920 Q483 902 474 892 Q464 883 449 883 Q428 883 403 895 Q378 907 349 918 Q320 930 285 930 Q229 930 196 890 Q163 849 161 782 L272 782 Q274 799 285 808 Q296 816 312 816 Q334 816 357 806 Q380 795 408 784 Q435 774 469 774 M129 597 L312 597 L380 659 L448 597 L632 597 L484 727 L277 727",\u1ED8:"M955 338 Q955 348 955 357 Q955 471 898 554 Q840 637 736 682 Q631 728 488 728 Q417 728 354 716 Q292 705 240 682 Q188 660 148 628 Q107 596 78 554 Q50 513 36 464 Q21 414 21 357 Q21 348 21 338 L246 338 Q246 347 246 357 Q246 390 254 418 Q261 447 276 470 Q291 493 312 510 Q333 528 360 540 Q387 553 420 559 Q452 565 488 565 Q561 565 616 540 Q670 516 700 470 Q730 423 730 357 Q730 348 729 338 M488 -14 Q560 -14 622 -2 Q684 9 736 32 Q788 54 828 86 Q869 118 898 160 Q926 201 940 251 Q949 278 952 308 L725 308 Q724 302 723 296 Q715 267 700 244 Q685 221 664 204 Q643 186 616 174 Q589 161 557 155 Q525 149 488 149 Q416 149 361 174 Q306 198 276 244 Q258 273 250 308 L24 308 Q34 225 78 160 Q136 76 241 31 Q346 -14 488 -14 M238 797 L421 797 L488 863 L556 797 L740 797 L590 934 L388 934 M385 -204 L592 -204 L592 -57 L385 -57",\u1ED9:"M380 -14 Q448 -14 504 -2 Q561 11 604 35 Q647 59 676 92 Q705 125 720 167 Q734 209 734 257 Q734 284 730 308 L513 308 Q523 284 523 257 Q523 237 518 218 Q513 199 502 183 Q490 167 473 155 Q456 143 433 136 Q410 129 380 129 Q331 129 299 147 Q267 165 252 194 Q237 224 237 257 Q237 277 242 296 Q244 302 246 308 L30 308 Q25 284 25 257 Q25 177 66 116 Q108 54 188 20 Q267 -14 380 -14 M722 338 Q712 370 694 398 Q653 459 574 494 Q494 528 380 528 Q311 528 256 516 Q200 503 157 479 Q114 455 84 422 Q55 388 40 347 Q39 343 38 338 L264 338 Q274 350 287 359 Q304 371 327 378 Q350 385 380 385 Q430 385 462 367 Q482 355 496 338 M129 597 L312 597 L380 663 L448 597 L632 597 L482 734 L279 734 M277 -204 L483 -204 L483 -57 L277 -57","\u2002":"","\u2009":"","\u200B":"","\u2013":"M71 231 L71 389 L737 389 L737 231","\u2014":"M71 231 L71 389 L1069 389 L1069 231","\u2018":"M59 418 L186 745 L322 745 L252 418","\u2019":"M59 418 L129 745 L321 745 L196 418","\u201A":"M59 -137 L129 189 L320 189 L195 -137","\u201C":"M59 418 L186 745 L322 745 L252 418 M339 418 L465 745 L601 745 L531 418","\u201D":"M59 418 L129 745 L321 745 L196 418 M338 418 L408 745 L601 745 L474 418","\u201E":"M336 -137 L407 189 L598 189 L472 -137 M59 -137 L129 189 L320 189 L195 -137","\u2022":"M399 338 Q398 379 378 413 Q358 447 324 468 Q289 488 248 488 Q207 488 172 468 Q137 447 116 413 Q96 379 96 338 M248 185 Q289 185 324 206 Q358 226 378 261 Q391 283 396 308 L98 308 Q103 283 116 261 Q137 226 172 206 Q207 185 248 185","\u2026":"M345 0 L345 210 L555 210 L555 0 M635 0 L635 210 L846 210 L846 0 M55 0 L55 210 L265 210 L265 0","\u2032":"M58 408 L129 714 L303 714 L184 408","\u2033":"M58 408 L129 714 L303 714 L184 408 M312 408 L383 714 L557 714 L437 408","\u2039":"M232 48 L443 48 L255 263 L295 308 L83 308 L43 263 M322 338 L443 477 L232 477 L109 338","\u203A":"M43 48 L254 48 L443 263 L403 308 L191 308 L230 263 M377 338 L254 477 L43 477 L164 338","\u2044":"M153 338 L407 714 L269 714 L15 338 M-214 0 L-77 0 L132 308 L-6 308","\u20AC":"M351 338 Q351 348 351 357 Q351 369 352 381 L682 381 L682 490 L396 490 Q405 500 416 510 Q437 528 464 540 Q491 553 524 559 Q556 565 592 565 Q655 565 700 552 Q746 539 774 517 Q803 495 814 466 L1044 466 Q1036 527 1002 575 Q968 623 910 658 Q852 692 772 710 Q692 728 592 728 Q521 728 458 716 Q395 705 344 682 Q292 660 252 628 Q212 596 184 554 Q163 524 150 490 L36 490 L36 381 L128 381 Q127 369 127 357 Q127 348 127 338 M592 -14 Q726 -14 823 17 Q920 48 976 106 Q1033 165 1044 248 L814 248 Q803 219 775 197 Q747 175 701 162 Q655 149 592 149 Q519 149 465 174 Q424 193 396 224 L682 224 L682 308 L36 308 L36 224 L150 224 Q163 190 183 160 Q240 76 344 31 Q449 -14 592 -14","\u2122":"M564 338 L686 338 L686 563 L780 338 L894 338 L986 553 L986 338 L1116 338 L1116 714 L949 714 L842 452 L740 714 L564 714 M344 338 L344 602 L519 602 L519 714 L31 714 L31 602 L205 602 L205 338 M205 308 L344 308 L344 308 L205 308 M1116 308 L986 308 L986 308 L1116 308 M564 308 L686 308 L686 308 L564 308 M881 308 L793 308 L793 308 L881 308","\u2191":"M514 338 L514 387 L563 338 L772 338 L787 353 L419 721 L51 353 L66 338 L275 338 L323 387 L323 338 M323 0 L514 0 L514 308 L323 308 M245 308 L95 308 L169 233 M742 308 L593 308 L669 233","\u2193":"M419 -7 L734 308 L103 308 M514 338 L514 714 L323 714 L323 338 M764 338 L787 361 L669 481 L525 338 M311 338 L169 481 L51 361 L73 338","\u2212":"M56 233 L665 233 L665 308 L56 308 M665 338 L665 389 L56 389 L56 338"};var Ie=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),un=(i,t,e)=>i+(t-i)*e,rn=(i,t,e)=>{let n=Ie((e-i)/(t-i));return n*n*(3-2*n)},mc=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var Su=i=>{let t=new le(i);return new D(t.r,t.g,t.b)},_r=14.2,ws=7.3,mn=6.1,F1=(_r*_r+ws*ws)/(2*ws),O1=(i,t=_r,e=ws)=>{let n=(t*t+e*e)/(2*e);return Math.abs(i)>=t?0:Math.sqrt(n*n-i*i)-(n-e)},xr=`float h1( vec2 p ){ p = fract( p * vec2( .1031, .1030 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 ); }
float vn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3. - 2. * f ); return mix( mix( h1( i ), h1( i + vec2( 1., 0. ) ), f.x ), mix( h1( i + vec2( 0., 1. ) ), h1( i + 1. ), f.x ), f.y ); }`,Po="vec3 tone( vec3 c ){ c = max( c, 0. ); c = c / ( 1. + c * .34 ) * 1.18; float l = dot( c, vec3( .25, .6, .15 ) ); c = max( mix( vec3( l ), c, 1.10 ), 0. ); return pow( min( c, 1. ), vec3( 1. / 2.2 ) ); }",B1=`attribute vec3 aC; attribute vec3 aM; uniform float uMir; varying vec3 vN, vW, vC, vM, vL;
#ifdef SEATS
attribute vec4 aAt;
#endif
void main(){ vec3 p = position, n = normal; vL = position;
#ifdef SEATS
  float c = cos( aAt.w ), s = sin( aAt.w ); p.xz = vec2( c * p.x + s * p.z, -s * p.x + c * p.z ); n.xz = vec2( c * n.x + s * n.z, -s * n.x + c * n.z ); p += aAt.xyz;
#endif
  vec4 w = modelMatrix * vec4( p, 1. ); n = normalize( mat3( modelMatrix ) * n ); if ( uMir > .5 ){ w.y = -w.y; n.y = -n.y; } vN = n; vW = w.xyz; vC = aC; vM = aM; gl_Position = projectionMatrix * viewMatrix * w; }`,z1=`uniform vec3 uKey, uKeyB, uRed, uSeat, uAmb; uniform float uMir, uScan, uLit, uHouse, uT, uName; uniform vec4 uScr; varying vec3 vN, vW, vC, vM, vL; ${xr} ${Po}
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
  col = tone( col ); col += ( h1( gl_FragCoord.xy + fract( uT ) * 91. ) - .5 ) * .016; float al = 1.; if ( uMir > .5 ) al = .85 * exp( -P.y * .16 ); gl_FragColor = vec4( col, al ); }`.replace("uSeatOn( )","uSeatK").replace("uniform vec3 uKey","uniform float uSeatK, uLx; uniform vec3 uKey"),Pe=(i,t,e=.2,n=0)=>{i=i.index?i.toNonIndexed():i;let s=i.attributes.position.count,r=Su(t),a=new Float32Array(s*3),o=new Float32Array(s*3);for(let l=0;l<s;l++)a.set([r.x,r.y,r.z],l*3),o.set([e,0,n],l*3);i.setAttribute("aC",new Ze(a,3)),i.setAttribute("aM",new Ze(o,3));for(let l of Object.keys(i.attributes))["position","normal","aC","aM"].includes(l)||i.deleteAttribute(l);return i},ni=(i,t,e,n,s=2)=>new Ro(i,t,e,s,n),k1=i=>{let t=new _s,e=i.split(" "),n=0;for(;n<e.length;){let s=e[n][0],r=[+e[n].slice(1)];for(n++;n<e.length&&!/[MLQC]/.test(e[n][0]);)r.push(+e[n++]);s==="M"?t.moveTo(...r):s==="L"?t.lineTo(...r):s==="Q"?t.quadraticCurveTo(...r):t.bezierCurveTo(...r)}return t.toShapes(!1)},G1=i=>{let e=document.createElement("canvas"),n=e.getContext("2d",{willReadFrequently:!0}),s="800 220px Zal, system-ui, sans-serif";n.font=s;let r=Math.ceil(n.measureText(i).width)+40,a=Math.ceil(220*1.8);e.width=r,e.height=a,n.font=s,n.fillStyle="#fff",n.textBaseline="alphabetic",n.fillText(i,20,220*1.25);let o=n.getImageData(0,0,r,a).data,l=3,c=Math.floor(r/l),h=Math.floor(a/l),d=(T,y)=>T<0||y<0||T>=c||y>=h?0:o[(y*l*r+T*l)*4+3]/255,u=new Map,p=T=>`${T[0].toFixed(3)},${T[1].toFixed(3)}`,g=(T,y,E,b)=>{let _=(.5-E)/(b-E||1e-6);return[T[0]+(y[0]-T[0])*_,T[1]+(y[1]-T[1])*_]};for(let T=-1;T<h;T++)for(let y=-1;y<c;y++){let E=[[y,T],[y+1,T],[y+1,T+1],[y,T+1]],b=E.map(L=>d(...L)),_=b.reduce((L,N,F)=>L|(N>.5?1<<F:0),0);if(!_||_===15)continue;let S=L=>g(E[L],E[(L+1)%4],b[L],b[(L+1)%4]),P={1:[[3,0]],2:[[0,1]],3:[[3,1]],4:[[1,2]],5:[[3,0],[1,2]],6:[[0,2]],7:[[3,2]],8:[[2,3]],9:[[2,0]],10:[[0,1],[2,3]],11:[[2,1]],12:[[1,3]],13:[[1,0]],14:[[0,3]]}[_];for(let[L,N]of P){let F=S(L),I=S(N);u.set(p(F),I)}}let M=new _s,m=1e3/220*l,f=220*1.25/l;for(;u.size;){let[T]=u.keys(),y=T,E=[];for(;u.has(y);){let b=u.get(y);u.delete(y),E.push(b),y=p(b)}E.length<8||(E=E.filter((b,_)=>_%2===0),E.forEach((b,_)=>{let S=(b[0]-20/l)*m,P=(f-b[1])*m;_?M.lineTo(S,P):M.moveTo(S,P)}),M.currentPath.closePath?.())}let w=[];try{w=M.toShapes(!0),w.length||(w=M.toShapes(!1))}catch{}return{shapes:w,w:(r-40)*1e3/220}},Co=i=>[...i].every(t=>t===" "||pc[t]),V1=(i,t)=>{let e=i.split(" "),n=[i],s=0,r=o=>Math.max(...o.map(l=>[...l].length+.5)),a=(o,l)=>{if(o===e.length){if(l.length>t)return;let c=Math.min(1/r(l),.34/l.length);c>s+1e-6&&(s=c,n=l);return}a(o+1,l.length?[...l.slice(0,-1),`${l[l.length-1]} ${e[o]}`]:[e[o]]),l.length&&a(o+1,[...l,e[o]])};return e.length<9&&a(0,[]),n};function H1(i,t,e){let n=document.createElement("canvas").getContext("2d");n.font="800 200px Saija, Zal, sans-serif";let s=m=>n.measureText(m).width*5,r=V1(i,t>9?2:3),a=r.map(m=>{if(!Co(m)){let T=G1(m);return{parts:[{sh:T.shapes,x:0}],w:T.w}}let f=[],w=0;return[...m].forEach((T,y,E)=>{w=s(E.slice(0,y+1).join(""))-s(T)-y*26,T!==" "&&f.push({sh:k1(pc[T]),x:w})}),{parts:f,w:s(m)-([...m].length-1)*26}}),o=m=>/[gjpqy,;ĝşçÇŞ]/.test(m)||!Co(m)?.2:0,l=.98,c=Math.max(...a.map(m=>m.w)),h=(r.length-1)*l*1e3+730+o(r[r.length-1])*1e3,d=Math.min(t/c,e/h),u=[],p=Math.min(1.35,300*d),g=[];if(a.forEach((m,f)=>{g.push([m.w*d,((r.length-1-f)*l*1e3+o(r[r.length-1])*1e3+323)*d]);let w=(r.length-1-f)*l*1e3+o(r[r.length-1])*1e3;m.parts.forEach(T=>{if(!T.sh.length)return;let y=new ms(T.sh,{depth:p/d,bevelEnabled:!0,bevelThickness:10,bevelSize:7,bevelOffset:-5,bevelSegments:2,curveSegments:7});y.translate(T.x-m.w/2,w,0),u.push(y.index?y.toNonIndexed():y)})}),!u.length)return null;let M=Pe(ei(u.map(m=>{for(let f of Object.keys(m.attributes))f!=="position"&&f!=="normal"&&m.deleteAttribute(f);return m})),"#FFF1E0",.5,1);return M.scale(d,d,d),M.translate(0,0,-p/2),Co(r[r.length-1])||(M.computeBoundingBox(),M.translate(0,-M.boundingBox.min.y,0),M.boundingBox=null),{g:M,w:c*d,h:h*d,base:o(r[r.length-1])*1e3*d,dep:p,cuts:g,s:d,plain:Co(i)}}var W1=`uniform float uOpen, uT, uUp, uGust; varying vec3 vW, vN; varying vec2 vP; varying float vF;
const float A = ${_r.toFixed(2)}, B = ${ws.toFixed(2)}, R = ${F1.toFixed(4)};
float lid( float x ){ return sqrt( max( R * R - x * x, 0. ) ) - ( R - B ); }
vec3 cloth( vec2 q ){ float x = q.x, t = q.y, top = max( lid( x ), 0. ) + 1.2, o = uOpen, slit = max( lid( x * 1.01 ) , 0. ) * ( .98 * o ) + .015, y = mix( top, slit, t );
  float sq = 1. - ( top - slit ) / top; // how gathered it is
  float w1 = x * 3.3 + sin( x * .9 ) * 1.2 + sin( x * .37 + 2. ) * 1.7 + t * .3, c1 = cos( w1 ), f = ( 1. - 2. * pow( abs( sin( w1 * .5 ) ), .92 ) ) * .52 + sin( x * 7.9 + 1.7 + sin( x * 1.9 ) * 1.1 ) * .10 + sin( x * .8 + .6 ) * .22 + c1 * .05;
  float sway = sin( uT * .55 + x * .35 + t * 1.8 ) * .10 * ( .25 + t ) + uGust * sin( uT * 5. + x * .8 + t * 3. ) * .22 * t;
  float swag = sin( ( t * 5.5 + .12 * cos( x * 1.45 ) * 5. ) * 6.2832 / 1.0 * .5 ) * .5 * sq * ( .3 + .7 * t );
  float z = f * ( .46 + sq * .30 ) + sway + swag * .9 + .25 * sq * t; y += swag * .12 * sq + sway * .2; return vec3( x, uUp * y, z ); }
void main(){ vec2 q = position.xy, e = vec2( .018, 0. ); vec3 p = cloth( q ), px = cloth( q + e.xy ) - p, py = cloth( q + e.yx * .5 ) - p; vec3 n = normalize( cross( px, py ) ); if ( n.z < 0. ) n = -n; vN = n; vP = q; vF = p.z; p.y += ${mn.toFixed(2)}; vec4 w = modelMatrix * vec4( p, 1. ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,X1=`uniform sampler2D uText; uniform vec4 uBox; uniform float uOpen, uTxt, uT, uFront, uGlow; uniform vec3 uRed, uKey; varying vec3 vW, vN; varying vec2 vP; varying float vF; ${xr} ${Po}
void main(){ vec3 N = normalize( vN ), V = normalize( cameraPosition - vW ); if ( dot( N, V ) < 0. ) N = -N; float nv = clamp( dot( N, V ), 0., 1. ); vec3 base = vec3( .200, .004, .016 );
  vec3 L1 = normalize( vec3( -.30, .34, .86 ) ), L2 = normalize( vec3( .62, -.10, .74 ) ); float sheen = pow( 1. - nv, 2.2 ); float sp = 1. - smoothstep( .35, 1.25, length( ( vW.xy - vec2( 0., ${mn.toFixed(2)} ) ) / vec2( uBox.z * .78, uBox.w * 1.55 ) ) );
  float ao = pow( smoothstep( -.42, .42, vF ), 1.25 ) * .90 + .10; vec3 col = base * ( .10 + ( 1.45 * max( dot( N, L1 ), 0. ) + .28 * max( dot( N, L2 ), 0. ) ) * ( .10 + 1.05 * sp ) * uFront ) * ao;
  col += vec3( .46, .022, .05 ) * sheen * ( .04 + .55 * sp ) * uFront * ( .3 + .7 * ao );
  // light from the title lamp, thrown onto the folds
  vec2 q = ( vW.xy - uBox.xy ) / uBox.zw * .5 + .5; q.x += vF * .004; if ( q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1. ){ float t = texture2D( uText, q ).r; col += t * uTxt * vec3( 1.95, 1.66, 1.38 ) * ( .42 + .90 * max( dot( N, L1 ), 0. ) ) * ( .62 + .38 * ao ); }
  // the red light behind the slit
  float d = 1. - vP.y; col += uRed * ( exp( -d * 34. ) * 2.2 + exp( -d * 8. ) * .26 ) * uGlow * ( .35 + .65 * ao ); col += uKey * exp( -d * 16. ) * .10 * uOpen;
  col *= .94 + .10 * vn( vW.xy * 60. ); col = tone( col ); col += ( h1( gl_FragCoord.xy + fract( uT ) * 71. ) - .5 ) * .018; gl_FragColor = vec4( col, 1. ); }`,q1=`uniform sampler2D uA, uB; uniform vec4 uFa, uFb; uniform sampler2D uIris; uniform float uMix, uOn, uT, uRedK, uDim, uMir, uEye, uPup, uAsp, uBlink; uniform vec2 uLook; uniform vec3 uRed; varying vec2 vU; varying vec3 vW; ${xr} ${Po}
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
  c = tone( c * 1.22 ); gl_FragColor = vec4( c, uMir > .5 ? .42 * exp( vW.y * .16 ) : 1. ); }`,Io=class{constructor(t,{calm:e=!1,touch:n=!1}={}){this.cv=t,this.calm=e,this.touch=n;let s=this.r=new To({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1});s.outputColorSpace=Ni,s.toneMapping=En,s.setClearColor(327681,1),this.q=1,this.slow=0,this.scene=new zs,this.cam=new ln(40,1,.1,120),this.pos=new D,this.at=new D;let r=a=>({value:a});this.U={uT:r(0),uKey:r(new D),uKeyB:r(new D),uRed:r(Su("#FF2413")),uSeat:r(new D(0,0,25)),uSeatK:r(0),uLx:r(0),uAmb:r(new D(.05,.018,.024)),uScan:r(-40),uLit:r(1),uName:r(1),uHouse:r(0),uScr:r(new pe(6,mn,7,-6))},this.S={uA:r(null),uB:r(null),uFa:r(new pe(0,0,1,1)),uFb:r(new pe(0,0,1,1)),uMix:r(0),uOn:r(0),uRedK:r(0),uDim:r(1),uIris:r(new Ke),uEye:r(1),uPup:r(.13),uAsp:r(1.74),uBlink:r(0),uLook:r(new Mt),uRed:this.U.uRed,uT:this.U.uT},this.K={uOpen:r(0),uT:this.U.uT,uGust:r(0),uText:r(null),uBox:r(new pe(0,mn,6,2.2)),uTxt:r(0),uFront:r(0),uGlow:r(0),uRed:this.U.uRed,uKey:this.U.uKey},this.world=new Un,this.stage=new Un,this.scene.add(this.world,this.stage),this.mats=[],this.build()}mat(t=0,e=!1){return new He({vertexShader:B1,fragmentShader:z1,uniforms:{...this.U,uMir:{value:t}},transparent:!!t,side:t?nn:Jn,defines:e?{SEATS:1}:{}})}build(){let t=(y,E,b,_)=>{let S=new Fi,P=new di,L=40,N=_r*E,F=ws*E,I=N+b*2.1,z=F+b,G=(U,$,H,j)=>{let ct=un(-$,$,U);return[ct,j*O1(ct,$,H)]};for(let U=0;U<=L;U++){let $=G(U/L,I,z,1);U?S.lineTo(...$):S.moveTo(...$)}for(let U=L;U>=0;U--)S.lineTo(...G(U/L,I,z,-1));for(let U=0;U<=L;U++){let $=G(U/L,N,F,1);U?P.lineTo(...$):P.moveTo(...$)}for(let U=L;U>=0;U--)P.lineTo(...G(U/L,N,F,-1));S.holes.push(P);let W=new ms(S,{depth:_,bevelEnabled:!1});return W.translate(0,mn,y),W},e=[],n=[];for(let y=0;y<13;y++){let E=4.4+y*2.9,b=1+y*.07;e.push(Pe(t(E,b,1.3,1.5),y%2?"#4A0A17":"#5E0D1D",.38)),n.push(Pe(t(E+1.5,b*1.003,.075,.05),"#FF4326",0,2))}for(let y=0;y<3;y++){let E=-5.2+y*2.6;e.push(Pe(t(E,1.03+y*.02,2.2,.5),"#3A0811",.4)),n.push(Pe(t(E+.5,1.032+y*.02,.06,.04),"#FF4326",0,2))}let s=t(-6,2.05,8,54);e.push(Pe(s,"#2A060E",.1)),this.solid=ei(e),this.lamp=ei(n),this.world.add(new Le(this.solid,this.mat()));let r=new Le(this.lamp,this.mat());this.world.add(r);let a=ei([Pe(ni(44,1.2,.3,.08).translate(0,-.62,7.9),"#3A0812",.5),Pe(new fn(44,.07,.07).translate(0,-.06,8.06),"#FF3218",0,2)]);this.world.add(new Le(a,this.mat()));let o=new Le(new Tn(44,15).rotateX(-Math.PI/2).translate(0,0,.55),new He({transparent:!0,uniforms:this.U,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4( position, 1. ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uKey, uKeyB, uRed; uniform float uT, uName, uLit, uScan; varying vec3 vW; ${xr} ${Po} void main(){ vec3 V = normalize( cameraPosition - vW ); float fr = pow( 1. - max( V.y, 0. ), 3. ); vec3 c = vec3( .035, .003, .007 ) + ( uKey + uKeyB ) * .05 * exp( -abs( vW.z + 5. ) * .22 ) + uRed * .05 * uName * exp( -abs( vW.z - 1.2 ) * .6 ); c = tone( c ) + ( h1( gl_FragCoord.xy ) - .5 ) * .014; gl_FragColor = vec4( c, mix( .80, .30, fr ) ); }`}));o.renderOrder=-2,this.scene.add(o);let l=[],c=[];this.rows=6,this.rowZ=y=>12.4+y*1.95,this.rowY=y=>-1.2+y*.34;for(let y=-1;y<this.rows+12;y++){let E=this.rowZ(y),b=this.rowY(Math.max(0,y));l.push(Pe(new fn(60,3,1.95).translate(0,b-1.5,E),"#22040B",.06)),y>0&&[-2.15,2.15].forEach(_=>c.push(Pe(new fn(.9,.03,.035).translate(_*0+(_<0?-7.6:7.6),b+.005,E-.97),"#FF3218",0,2)))}this.world.add(new Le(ei(l),this.mat()),new Le(ei(c),this.mat()));let h=ei([Pe(ni(.92,1.02,.24,.115,3).rotateX(.13).translate(0,1.02,.34),"#8E0F22",.16),Pe(ni(.8,.24,.72,.1,3).translate(0,.5,-.06),"#9A1226",.16),Pe(ni(.13,.1,.74,.045).translate(-.53,.8,-.02),"#1B0408",.55),Pe(ni(.13,.1,.74,.045).translate(.53,.8,-.02),"#1B0408",.55),Pe(ni(.09,.8,.5,.03).translate(-.53,.38,.02),"#2A070D",.35),Pe(ni(.09,.8,.5,.03).translate(.53,.38,.02),"#2A070D",.35)]),d=[];for(let y=0;y<this.rows;y++)for(let E=-1;E<=1;E++){let b=E?7:13;for(let _=0;_<b;_++){let S=E?E*(8.55+_*1.12):(_-6)*1.12;if(Math.abs(S)>14.5+y*.4)continue;y===5&&!E&&_===6&&this.U.uSeat.value.set(S,this.rowY(y),this.rowZ(y)),d.push(S,this.rowY(y),this.rowZ(y)+.05,-S*.012)}}let u=new ir;for(let y in h.attributes)u.setAttribute(y,h.attributes[y]);u.setAttribute("aAt",new us(new Float32Array(d),4)),u.instanceCount=d.length/4;let p=new Le(u,this.mat(0,!0));p.frustumCulled=!1,this.world.add(p),this.seats=p,this.card=new Le(new Tn(.8,.368),new hs({transparent:!0,opacity:0}));let g=this.U.uSeat.value;this.card.position.set(g.x,g.y+1.1,g.z+.555),this.card.rotation.x=.13,this.scene.add(this.card),this.cone=new Le(new qs(.18,1.35,9,40,1,!0).translate(0,4.5,0),new He({transparent:!0,depthWrite:!1,blending:Qi,side:nn,uniforms:{uK:this.U.uSeatK,uT:this.U.uT},vertexShader:"varying vec3 vN, vV; varying float vY; void main(){ vec4 w = modelMatrix * vec4( position, 1. ); vN = normalize( mat3( modelMatrix ) * normal ); vV = normalize( cameraPosition - w.xyz ); vY = position.y / 9.; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float uK, uT; varying vec3 vN, vV; varying float vY; void main(){ float f = pow( abs( dot( normalize( vN ), normalize( vV ) ) ), 2.2 ); gl_FragColor = vec4( vec3( 1., .86, .68 ) * f * uK * .17 * smoothstep( 0., .1, vY ) * ( 1.1 - vY * .75 ), 1. ); }"})),this.cone.position.copy(g),this.scene.add(this.cone);let M=new Tn(2,1,this.touch?260:380,this.touch?26:40);{let y=M.attributes.position;for(let E=0;E<y.count;E++)y.setXYZ(E,y.getX(E)*19.5,y.getY(E)+.5,0)}this.velvet=[1,-1].map(y=>{let E=new Le(M,new He({vertexShader:W1,fragmentShader:X1,uniforms:{...this.K,uUp:{value:y}},side:nn}));return E.position.z=3.4,E.frustumCulled=!1,this.scene.add(E),E}),this.line=new Le(new Tn(2,2),new He({transparent:!0,depthWrite:!1,depthTest:!1,blending:Qi,uniforms:{uK:{value:0},uW:{value:0},uRed:this.U.uRed},vertexShader:"varying vec2 vU; void main(){ vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4( position.x * 20., position.y * 1.6, 0., 1. ); }",fragmentShader:"uniform float uK, uW; uniform vec3 uRed; varying vec2 vU; void main(){ float x = abs( vU.x ), m = smoothstep( uW, uW - .04, x ), y = abs( vU.y ) * 1.6; vec3 c = ( vec3( 1., .55, .42 ) * smoothstep( .030, .012, y ) + uRed * ( exp( -y * 16. ) * .9 + exp( -y * 3.6 ) * .22 ) ) * m * uK; gl_FragColor = vec4( c, 1. ); }"})),this.line.position.set(0,mn,4.6),this.line.renderOrder=9,this.scene.add(this.line);let m=this.touch?260:520,f=new Float32Array(m*3),w=new Float32Array(m);for(let y=0;y<m;y++)f.set([(Math.random()-.5)*30,Math.random()*13,-4+Math.random()*36],y*3),w[y]=Math.random();let T=new $e;T.setAttribute("position",new Ze(f,3)),T.setAttribute("aS",new Ze(w,1)),this.dust=new Vs(T,new He({transparent:!0,depthWrite:!1,blending:Qi,uniforms:{uT:this.U.uT,uKey:this.U.uKey,uK:{value:0},uPx:{value:1}},vertexShader:"attribute float aS; uniform float uT, uPx; varying float vA; void main(){ vec3 p = position; p.x += sin( uT * .13 + aS * 40. ) * .9; p.y = mod( p.y - uT * ( .05 + aS * .09 ), 13. ); p.z += cos( uT * .1 + aS * 70. ) * .6; vec4 m = viewMatrix * vec4( p, 1. ); vA = ( .3 + .7 * abs( sin( uT * ( .4 + aS ) + aS * 90. ) ) ) * smoothstep( .6, 2.5, -m.z ); gl_PointSize = uPx * ( .5 + aS ) * 26. / max( -m.z, .6 ); gl_Position = projectionMatrix * m; }",fragmentShader:"uniform vec3 uKey; uniform float uK; varying float vA; void main(){ float d = length( gl_PointCoord - .5 ); gl_FragColor = vec4( ( uKey * .7 + vec3( .16, .09, .07 ) ) * smoothstep( .5, .05, d ) * vA * uK, 1. ); }"})),this.dust.frustumCulled=!1,this.scene.add(this.dust),this.beam=new Le(new $e,new He({transparent:!0,depthWrite:!1,blending:Qi,side:nn,uniforms:{uK:{value:0},uT:this.U.uT,uKey:this.U.uKey},vertexShader:"attribute vec2 aQ; varying vec2 vQ; varying vec3 vW; void main(){ vQ = aQ; vec4 w = modelMatrix * vec4( position, 1. ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uK, uT; uniform vec3 uKey; varying vec2 vQ; varying vec3 vW; ${xr} void main(){ float n = vn( vec2( vQ.x * 9., vQ.y * 2. - uT * .12 ) ) * .6 + vn( vec2( vQ.x * 23., uT * .3 ) ) * .4; gl_FragColor = vec4( ( uKey * .5 + vec3( .10, .08, .07 ) ) * uK * n * smoothstep( 1., .55, vQ.y ) * smoothstep( 0., .08, vQ.y ) * .34, 1. ); }`})),this.beam.frustumCulled=!1,this.scene.add(this.beam),this.screen=new Un,this.scene.add(this.screen)}shape(t){if(this.portrait===t)return;this.portrait=t;let e=t?12.6:9.3,n=t?7:16.2,s=t?6.9:6.35,r=-6,a=t?0:.9;this.sc={w:n,h:e,y:s,z:r},this.S.uAsp.value=n/e,this.U.uScr.value.set(n/2,s,e,r),this.screen.clear(),this.screen.traverse(m=>m.geometry?.dispose());let o=new Tn(n,e,32,1);{let m=o.attributes.position;for(let f=0;f<m.count;f++)m.setZ(f,a*Math.pow(m.getX(f)/(n/2),2))}let l="uniform float uMir; varying vec2 vU; varying vec3 vW; void main(){ vU = uv; vec4 w = modelMatrix * vec4( position, 1. ); if ( uMir > .5 ) w.y = -w.y; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",c=m=>{let f=new Le(o,new He({vertexShader:l,fragmentShader:q1,uniforms:{...this.S,uMir:{value:m}},side:nn,transparent:!!m}));f.position.set(0,s,r),m&&(f.renderOrder=-4),this.screen.add(f)};c(0),c(1);let h=ei([Pe(ni(n+.5,.16,.5,.06).translate(0,s+e/2+.1,r+.35),"#120206",.6),Pe(ni(n+.5,.16,.5,.06).translate(0,s-e/2-.1,r+.35),"#120206",.6),Pe(new Tn(60,30).translate(0,8,r-.4),"#1A0309",.05)]);this.screen.add(new Le(h,this.mat()));let d=[0,12.5,40],u=[],p=[],g=[];for(let m=0;m<4;m++){let f=[[-1,-1],[1,-1],[1,1],[-1,1]],w=f[m],T=f[(m+1)%4],y=u.length/3;u.push(...d,w[0]*n/2,s+w[1]*e/2,r,T[0]*n/2,s+T[1]*e/2,r),p.push(m+.5,1,m,0,m+1,0),g.push(y,y+1,y+2)}let M=this.beam.geometry;M.setAttribute("position",new De(u,3)),M.setAttribute("aQ",new De(p,2)),M.setIndex(g)}setName(t){if(this.nameKey===t+this.portrait)return;this.nameKey=t+this.portrait,this.stage.traverse(o=>o.geometry?.dispose()),this.stage.clear();let e=H1(t,this.portrait?7.6:13.4,this.portrait?6.4:4.4);if(this.nm=e,!e)return;let n=.4,s=Pe(ni(Math.max(e.w+1.6,4),.22,e.dep+1.1,.06).translate(0,.11,0),"#260409",.7),r=Pe(new fn(Math.max(e.w+1.5,3.9),.05,.05).translate(0,.15,e.dep/2+.57),"#FF3218",0,2),a=ei([e.g.translate(0,.22,0),s,r,...e.plain?e.cuts.map(([o,l])=>Pe(new fn(o-.06,13*e.s,e.dep*.55).translate(0,l+.22,-.05),"#FF2A14",0,2)):[]]);[0,1].forEach(o=>{let l=new Le(a,this.mat(o));l.position.z=n,o&&(l.renderOrder=-3),this.stage.add(l)})}title(t){let e=document.createElement("canvas");e.width=2048,e.height=1024,t(e.getContext("2d"),2048,1024);let n=new ds(e);n.colorSpace=bn,n.anisotropy=4,this.K.uText.value?.dispose(),this.K.uText.value=n}tag(t){let e=document.createElement("canvas");e.width=740,e.height=340,t(e.getContext("2d"),740,340);let n=new ds(e);n.colorSpace=bn,n.anisotropy=4,this.card.material.map=n,this.card.material.needsUpdate=!0}picture(t,e=.5){let n=new Ke(t);n.colorSpace=bn,n.generateMipmaps=!0,n.minFilter=pi,n.anisotropy=4,n.needsUpdate=!0;let s=t.naturalWidth||t.width,r=t.naturalHeight||t.height,a=32,o=document.createElement("canvas");o.width=4,o.height=a;let l=o.getContext("2d",{willReadFrequently:!0});l.drawImage(t,0,0,4,a);let c=l.getImageData(0,0,4,a).data,h=[];for(let d=0;d<a;d++){let u=0,p=0,g=0;for(let f=0;f<4;f++){let w=(d*4+f)*4;u+=(c[w]/255)**2.2,p+=(c[w+1]/255)**2.2,g+=(c[w+2]/255)**2.2}u/=4,p/=4,g/=4;let M=u*.25+p*.6+g*.15,m=1.9;h.push([Math.max(0,M+(u-M)*m),Math.max(0,M+(p-M)*m),Math.max(0,M+(g-M)*m)])}return this.r.initTexture(n),{t:n,a:s/r,col:h,focus:e}}frame(t,e,n,s){let r=this.sc.w/this.sc.h,a=1,o=t.a/r;o>1&&(a=1/o,o=1),a/=n,o/=n;let l=Ie(t.focus-a/2,0,1-a),c=1-o,h=t.a<1.2||c>.3?c*(1-e):c/2;return s.set(l,h,a,o),1-(h+o/2)}glow(t,e,n){let s=r=>{let a=Ie(r,0,.999)*t.col.length,o=Math.floor(a),l=Math.min(t.col.length-1,o+1),c=a-o;return t.col[o].map((h,d)=>un(h,t.col[l][d],c))};return[s(e-n),s(e+n)]}size(t,e){this.w=t,this.h=e;let n=Math.min(devicePixelRatio||1,this.touch?1.75:1.5,Math.sqrt(32e5/(t*e)))*this.q,[s,r]=this.ext||[0,0];this.r.setPixelRatio(n),this.r.setSize(t,e+s+r,!1),this.cam.aspect=t/e,s+r?this.cam.setViewOffset(t,e,0,-s,t,e+s+r):this.cam.view&&this.cam.clearViewOffset(),this.shape(t/e<.82),this.dust.material.uniforms.uPx.value=n}pace(t){this.n=(this.n||0)+1,!(this.n<90||t>.058||window.__hq)&&(t>.026?(this.slow++,this.good=0):(this.slow=Math.max(0,this.slow-.6),this.good=t<.0185?(this.good||0)+1:0),this.slow>50&&this.q>.6?(this.slow=0,this.good=-900,this.q=Math.max(.6,this.q*.86),this.size(this.w,this.h)):this.good>420&&this.q<1&&(this.good=0,this.q=Math.min(1,this.q*1.1),this.size(this.w,this.h)))}draw(){this.r.render(this.scene,this.cam)}end(){this.r.dispose(),this.r.forceContextLoss?.()}};var No={wine:{t:"Wholesale wine, ordered online",d:"Every buyer has a negotiated price. I tested that each one sees their own, all the way to the ERP.",u:"/work/wholesale-wine/",f:.5,s:"Wholesale orders and prices"},data:{t:"Many records, one person",d:"Data flows in from every source, then decides who hears from the brand. I led the testing.",u:"/work/customer-data/",f:.36,s:"Customer data"},shopify:{t:"A global store, rebuilt",d:"A Shopify rebuild, tested in five layers, from the first smoke pass to a thumb on a phone.",u:"/work/shopify-rebuild/",f:.645,s:"Shopify store"},countries:{t:"One brand, many countries",d:"International stores for one brand, tested by country, browser and screen.",u:"/work/many-countries/",f:.385,s:"Many countries"},travel:{t:"Tickets that really exist",d:"Availability, booking and confirmation, tested against the supplier\u2019s own answer.",u:"/work/travel-booking/",f:.65,s:"Bookings"}},bu=i=>{let t=[];for(let n of String(i||"").split(/\n+/))for(let s of n.trim().match(/[^.!?।]+[.!?।]*["”’)]*\s*/g)||[]){let r=s.trim();if(r){for(;r.length>96;){let a=r.lastIndexOf(", ",92)+1;a<30&&(a=r.lastIndexOf(" ",92)),a<10&&(a=92),t.push(r.slice(0,a).trim()),r=r.slice(a).trim()}t.push(r)}}let e=[];for(let n of t){let s=e[e.length-1];s&&s.length+n.length<62&&s.length<26?e[e.length-1]=`${s} ${n}`:e.push(n)}return e.slice(0,9)};var gc=i=>new Promise((t,e)=>{let n=new Image;n.decoding="async",n.onload=()=>t(n),n.onerror=e,n.src=i}),je=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},wu=(i,t,e,n,s)=>{do i.font=e.replace("$",n),n*=.96;while(i.measureText(t).width>s&&n>14);return n},Qu=(i,t,e)=>{let n=t.split(" "),s=[""];for(let r of n){let a=`${s[s.length-1]} ${r}`.trim();i.measureText(a).width>e&&s[s.length-1]?s.push(r):s[s.length-1]=a}return s};function _c(i,t,{still:e=!1,at:n=0,tease:s=!1,auto:r=!n&&!s}={}){let a=K=>i.querySelector(K),o=matchMedia("(prefers-reduced-motion: reduce)").matches,l=matchMedia("(pointer: coarse)").matches,c=!1,h=0,d=innerWidth,u=innerHeight,p=(t.work||[]).filter(K=>No[K]).slice(0,3),g=bu(t.note),M=t.person||t.name,m=(t.site||"").replace(/^https?:\/\/(www\.)?/,"").replace(/\/.*$/,""),f={name:0,pull:1.35,seat:2.35,site:3.55};f.subs=f.site+.75,f.show=f.subs+Math.max(1.1,g.length*.52)+.35,f.end=f.show+(p.length?p.length*.95+.1:0),f.stop=f.end+1.25,i.querySelector(".pm-t").style.height=`${(f.stop+1)*100}vh`,a(".pm-h").textContent=`Umang Saija, for ${t.name}`;let w=a(".pm-c"),T=[],y=(K,ot,st,Ut={})=>(w.append(st),T.push({a:K,b:ot,e:st,...Ut}),st),E=je("p","pm-l");E.textContent="One name on the stage tonight.",y(.12,.95,E);let b=je("p","pm-l lf");b.append("Every seat is empty.",je("br"),"Except one."),y(f.seat-.1,f.seat+(innerWidth<innerHeight?.66:.92),b),m&&y(f.site-.02,f.subs-.08,je("p","pm-l sm",`Now playing: ${m}`)),g.forEach((K,ot)=>{let st=Math.max(1.1,g.length*.52)/g.length,Ut=je("p","pm-s");Ut.append(je("span","",K)),y(f.subs+ot*st,f.subs+(ot+1)*st-.03,Ut,{quick:1})}),p.forEach((K,ot)=>{let st=No[K],Ut=je("div","pm-w"),ge=je("a","bt pm-b","See how I tested it");Ut.append(je("h2","",st.t),je("p","",st.d),ge),ge.href=st.u,ge.target="_blank",ge.rel="noopener",y(f.show+ot*.95+.12,f.show+(ot+1)*.95-.02,Ut)});let _=a(".pm-e"),S=_.querySelector("h2");S.textContent="",S.append("Your launch is next,",je("br"),t.name),_.querySelector(".bt").href=`/book/?for=${encodeURIComponent(t.name)}`,T.push({a:f.end+.62,b:99,e:_});let P=a(".pm-k"),L=null;try{if(new URLSearchParams(location.search).has("flat"))throw 0;L=new Io(a("canvas"),{calm:o,touch:l})}catch{L=null}if(!L){i.classList.add("flat"),a(".pm-t").style.height="",a("canvas").remove(),a(".pm-p").remove();let K=je("div","pm-f0");if(K.append(je("b","","Umang Saija"),je("i"),je("strong","",`for ${t.name}`)),w.prepend(K),E.remove(),b.remove(),t.wide){let ot=je("img");ot.src=t.wide,ot.alt=`The front page of ${m}`,ot.className="pm-f1";let st=w.querySelector(".pm-l.sm");st?st.after(ot):w.append(ot)}return w.querySelectorAll(".pm-w").forEach((ot,st)=>{let Ut=je("img");Ut.src=`/premiere/${p[st]}.webp`,Ut.alt="",Ut.loading="lazy",ot.prepend(Ut)}),i.classList.add("on"),{end(){}}}let N=K=>Math.max(1.9,K.split(/\s+/).length*.34+.8),F=Math.max(1.1,g.length*.52),I=[[0,0],[1.05,5.2],[f.pull+.3,1.6],[f.seat,3.4],[f.seat+.62,3.4],[f.site+.1,2.6],[f.subs,3],...g.map((K,ot)=>[f.subs+(ot+1)*F/g.length,N(K)]),[f.show,1.4],...p.flatMap((K,ot)=>[[f.show+ot*.95+.22,1.1],[f.show+(ot+1)*.95-.1,4.6]]),[f.end,1],[f.stop-.3,3.2],[f.stop,.8]].filter((K,ot,st)=>!ot||K[0]>st[ot-1][0]),z=K=>{let ot=1;for(;ot<I.length-1&&K>=I[ot][0];)ot++;return(I[ot][0]-I[ot-1][0])/I[ot][1]},G=I.reduce((K,ot)=>K+ot[1],0),W=a(".pm-p"),U=W.querySelector(".r"),$=W.querySelector("b"),H=r&&!o,j=0,ct=0,bt=0,Gt=0,X=!1,ft=-1,Et=!1,zt=!1,Lt="",Bt=()=>{let K=Et?"again":H?"stop":"play";K!==Lt&&(Lt=K,W.dataset.m=K,$.textContent={again:"Again",stop:"Stop",play:"Play"}[K],W.setAttribute("aria-label",{again:"Play the film again",stop:"Stop the film",play:"Play the film"}[K]))};Bt();let ye=null,Ft=null,Jt=[],ae=null,tt=0,gt=2+p.length,dt=null,At=()=>{let K=document.createElement("canvas"),ot=L.portrait;K.width=ot?720:1280,K.height=ot?1280:734;let st=K.getContext("2d"),Ut=st.createLinearGradient(0,0,0,K.height);return Ut.addColorStop(0,"#FF3A20"),Ut.addColorStop(1,"#8E0A12"),st.fillStyle=Ut,st.fillRect(0,0,K.width,K.height),st.fillStyle="#FFF3E4",st.textAlign="center",wu(st,t.name,"800 $px Saija, Zal, sans-serif",ot?130:190,K.width*.82),st.fillText(t.name,K.width/2,K.height*.53),m&&(st.font="500 34px 'Saija Text', sans-serif",st.fillText(m,K.width/2,K.height*.53+74)),K},yt=async()=>{try{await Promise.race([Promise.all(["800 60px Saija","800 60px Zal","600 18px 'Saija Text'","500 18px 'Saija Text'"].map(st=>document.fonts.load(st,t.name+"Aa"))),new Promise(st=>setTimeout(st,4e3))])}catch{}if(c)return;ee(),L.size(d,u),ne(),tt++;let K=L.portrait?t.tall||t.wide:t.wide||t.tall,ot=[gc("/premiere/iris.webp").then(st=>{let Ut=L.picture(st,.5);L.S.uIris.value=Ut.t}).catch(()=>{}),K?gc(K).then(st=>{Ft=L.picture(st,.5)}).catch(()=>{}).then(()=>tt++):(tt++,null),...p.map((st,Ut)=>gc(`/premiere/${st}.webp`).then(ge=>{Jt[Ut]=L.picture(ge,No[st].f)}).catch(()=>{}).then(()=>tt++))];if(await Promise.all(ot),!c){ae=L.picture(At(),.5),Ft||(Ft=ae),p.forEach((st,Ut)=>{Jt[Ut]||(Jt[Ut]=ae)}),L.S.uA.value=L.S.uB.value=Ft.t;try{await Promise.race([L.r.compileAsync(L.scene,L.cam),new Promise(st=>setTimeout(st,2500))])}catch{}et(0),L.draw(),C=performance.now()}},kt=null,pt=!0,ee=()=>{if(!l)return;let K=a(".pm-v"),ot=64,st=Math.max(0,K.clientHeight-u)+72;L.ext=[ot,st],Object.assign(L.cv.style,{inset:"auto",left:0,top:`${-ot}px`,height:`${u+ot+st}px`})},ne=()=>{L.setName(t.name),pt=!L.portrait;let K=L.nm||{w:6,h:2},ot=d/u,st=qt=>Math.tan(qt*Math.PI/360),Ut=pt?38:52;L.f0=Ut;let ge=(qt,ve)=>Math.max(qt/2/(st(Ut)*ot),ve/2/st(Ut)),Ce=pt?Math.min(6.4,ot*st(Ut)*12*.86):ot*st(Ut)*12*.92,Te=pt?Ce/2:Ce;L.K.uBox.value.set(0,mn,Ce,Te),L.title((qt,ve,Je)=>{qt.clearRect(0,0,ve,Je),qt.fillStyle="#000",qt.fillRect(0,0,ve,Je),qt.fillStyle="#fff",qt.textAlign="center",qt.save(),pt||qt.scale(1,.5);let Oe=pt?Je:Je*2,ke="800 $px Saija, Zal, sans-serif";wu(qt,"Umang Saija",ke,pt?262:330,ve*.92),qt.textBaseline="alphabetic",qt.fillText("Umang Saija",ve/2,Oe/2-(pt?92:130));let on=`for ${t.name}`,v=pt?262:330,R;qt.font=ke.replace("$",v);{let V=ve*.94/qt.measureText(on).width;V>.6&&(v*=Math.min(1,V*.99))}do qt.font=ke.replace("$",v),R=Qu(qt,on,ve*.94),v*=.94;while((R.length>2||Math.max(...R.map(V=>qt.measureText(V).width))>ve*.95)&&v>40);R.forEach((V,B)=>qt.fillText(V,ve/2,Oe/2+v*(.86+B*.98)+(pt?56:90))),qt.restore()}),L.tag((qt,ve,Je)=>{qt.clearRect(0,0,ve,Je),qt.fillStyle="#FFF1DF",qt.beginPath(),qt.roundRect?qt.roundRect(8,8,ve-16,Je-16,26):qt.rect(8,8,ve-16,Je-16),qt.fill(),qt.fillStyle="#E5190A",qt.fillRect(8,Je*.3,ve-16,9),qt.fillStyle="#2A0508",qt.textAlign="center",qt.font="600 50px 'Saija Text', sans-serif",qt.fillText("Reserved for",ve/2,76);let Oe=128,ke;do qt.font=`800 ${Oe}px Saija, Zal, sans-serif`,ke=Qu(qt,M,ve*.88),Oe*=.94;while((ke.length*Oe>190||Math.max(...ke.map(on=>qt.measureText(on).width))>ve*.88)&&Oe>24);qt.textBaseline="middle",ke.forEach((on,v)=>qt.fillText(on,ve/2,Je*.66+(v-(ke.length-1)/2)*Oe))});let te=L.U.uSeat.value,Ue=ge(K.w+(pt?2.4:1),K.h+3),gn=Math.max(0,K.h-(pt?2.4:2)),Ne=(pt?7.4:9.6)+gn*(pt?2.05:1.2),Fe=L.sc,an=te.z-.35-Fe.z,dn=2*Math.atan(Math.max(Fe.w*(pt?1.22:1.12)/2/an/ot,Fe.h*(pt?1.6:1.34)/2/an))*180/Math.PI,kn=K.h*.5+.4;kt=[[0,[-K.w*.4-.8,1,Ne*.8+.4],[-K.w*.16,kn*1.25-gn*.52,.4],Ut],[.62,[K.w*.16,1.3,Ne+.2],[K.w*.06,kn*1.12-gn*.62,.4],Ut],[1.15,[0,Ue>10?4.3:kn*.7+.5,.4+Ue],[0,pt?3.9:4.4,-1],Ut],[1.75,[0,4.6,24],[0,5,0],pt?47:66],[f.seat+.1,pt?[-1.35,te.y+2.35,te.z+3.7]:[0,te.y+2.5,te.z+4.3],pt?[-1.15,te.y+1.55,te.z-1.5]:[0,te.y+1.9,te.z-2],pt?46:58],[f.seat+.72,pt?[-1.1,te.y+2.3,te.z+3.4]:[0,te.y+2.45,te.z+4],pt?[-.95,te.y+1.65,te.z-1.5]:[0,te.y+1.95,te.z-2],pt?46:58],[f.site+.12,[0,te.y+2.35,te.z+.5],[0,3.9,Fe.z],pt?40:46],[f.subs,[0,te.y+1.62,te.z-.35],[0,pt?4.55:5.4,Fe.z],dn],[f.show,[0,te.y+1.66,te.z-.8],[0,pt?4.55:5.4,Fe.z],dn-.6],[f.end,[0,te.y+1.7,te.z-.4],[0,pt?4.45:5.3,Fe.z],dn],[f.end+.7,[0,mn,15.4],[0,mn,0],Ut],[99,[0,mn,15.4],[0,mn,0],Ut]]},ce=(K,ot)=>{let st=0;for(;st<kt.length-2&&K>kt[st+1][0];)st++;let Ut=kt[Math.max(0,st-1)],ge=kt[st],Ce=kt[st+1],Te=kt[Math.min(kt.length-1,st+2)],te=Ie((K-ge[0])/(Ce[0]-ge[0])),Ue=(Ne,Fe)=>ot===3?Ne[3]:Ne[ot][Fe],gn=Ne=>{let Fe=Ce[0]-ge[0],an=(Ue(Ce,Ne)-Ue(ge,Ne))/Fe,dn=st?(Ue(ge,Ne)-Ue(Ut,Ne))/(ge[0]-Ut[0]):0,kn=Te!==Ce?(Ue(Te,Ne)-Ue(Ce,Ne))/(Te[0]-Ce[0]):0,qt=(on,v)=>on*v<=0?0:2*on*v/(on+v),ve=st?qt(dn,an)*Fe:0,Je=Te!==Ce?qt(an,kn)*Fe:0,Oe=te*te,ke=Oe*te;return(2*ke-3*Oe+1)*Ue(ge,Ne)+(ke-2*Oe+te)*ve+(-2*ke+3*Oe)*Ue(Ce,Ne)+(ke-Oe)*Je};return ot===3?gn(0):[gn(0),gn(1),gn(2)]},C=0,Re=performance.now(),ie=Re,Dt=n,rt=n?1:0,xe=!1,Pt=0,Xt=0,Q=0,x=0,O=0,it=0,J=0,mt=0,at=0,q=!1,Z=[0,0,0],ht=[0,0,0],Rt=()=>H&&!Et&&!X&&!Gt&&performance.now()>bt,A=()=>Ie(ft>=0&&Rt()?j:scrollY/u,0,f.stop),Y=(K,ot)=>{let st=scrollY;ft>=0&&Math.abs(st-ft)>6&&(bt=Math.max(bt,K+1500),ft=-1),Rt()?(ft<0&&(j=st/u),ct+=(z(j)-ct)*(1-Math.pow(.05,ot)),j=Math.min(f.stop,j+ct*ot),scrollTo(0,j*u),ft=scrollY):(j=st/u,ft=-1,ct=0);let Ut=Dt>f.stop-.12;Ut!==Et&&(Et=Ut,Ut?(zt=H,H=!1):H=zt),Bt(),U.style.strokeDashoffset=(1-Ie(Dt/(f.stop-.12))).toFixed(4)},nt=()=>{Dt=0,j=0,ft=-1,rt=0,xe=!1,Pt=1,J=0,at=o?1:1.6,q=!1,Et=!1,H=!0,bt=0,Gt=0,scrollTo(0,0),Bt()},lt=()=>{if(Et)return nt();H=!H,bt=0,Bt()};W.addEventListener("click",lt);let _t=K=>{bt=Math.max(bt,performance.now()+K)},wt=K=>K.target.closest&&K.target.closest(".pm-p"),Vt=[[window,"wheel",()=>_t(1400)],[window,"touchstart",K=>{wt(K)||(X=!0)}],[window,"touchend",()=>{X&&(X=!1,_t(1700))}],[window,"touchcancel",()=>{X&&(X=!1,_t(1700))}],[window,"scroll",()=>{!X&&ft<0&&performance.now()<bt&&_t(900)}],[window,"keydown",K=>{/^(Arrow|Page|Home|End)/.test(K.key)?_t(1600):K.key===" "&&!K.target.closest("a,button,input,textarea")&&(K.preventDefault(),lt())}],[w,"pointerover",K=>{K.pointerType==="mouse"&&K.target.closest(".bt")&&(Gt|=1)}],[w,"pointerout",()=>{Gt&=-2}],[w,"focusin",K=>{K.target.matches(":focus-visible")&&(Gt|=2)}],[w,"focusout",()=>{Gt&=-3}]];Vt.forEach(([K,ot,st])=>K.addEventListener(ot,st,{passive:ot!=="keydown"}));let et=K=>{let ot=L.U,st=L.S,Ut=L.K,ge=e||o?1:mc(rt),Ce=rn(f.end+.02,f.end+.62,Dt),Te=ge*(1-Ce);ot.uT.value=at;let te=ce(Dt,1),Ue=ce(Dt,2),gn=[0,mn,15.4],Ne=[0,mn,0],Fe=rn(.25,1,ge),an=o?0:1;for(let xt=0;xt<3;xt++)te[xt]=un(gn[xt],te[xt],Fe),Ue[xt]=un(Ne[xt],Ue[xt],Fe);let dn=Ie((te[2]-5)/18);L.cam.position.set(te[0]+x*(.35+dn*.7)*an,te[1]-O*(.18+dn*.35)*an+Math.sin(at*.5)*.03*an,te[2]),L.cam.lookAt(Ue[0]+x*.1,Ue[1],Ue[2]);let kn=un(L.f0,ce(Dt,3),Fe);L.cam.fov!==kn&&(L.cam.fov=kn),L.cam.updateProjectionMatrix(),Ut.uOpen.value=Math.max(1e-4,Te*1.02),Ut.uGust.value=an*(Math.sin(Math.PI*Ie(ge))*.8+Math.sin(Math.PI*Ie(Ce))*.7);let qt=1-Te;L.velvet.forEach(xt=>{xt.visible=te[2]>3.6||Te<.98}),Ut.uFront.value=Ie(Pt*1.4-.35)*(.25+.75*qt)*(1+.25*Ce),Ut.uGlow.value=Ie(Pt)*qt*qt,Ut.uTxt.value=(e?1:rn(.55,1,Pt))*(1-rn(.02,.35,ge))*(Dt<f.end?1:0);let ve=Ie(1-Te*6);L.line.visible=ve>0,L.line.material.uniforms.uK.value=ve*(.9+.1*Math.sin(at*2.1)),L.line.material.uniforms.uW.value=(Dt>f.end?Ce*1.1:Pt)*1.1;let Je=L.nm,Oe=mc(rn(f.pull+.2,f.seat-.05,Dt)),ke=Je?Je.w/2+1:5;ot.uScan.value=o||e?60:un(-ke-1,ke+2.5,J)+(J>=1?60:0),L.stage.position.y=-Oe*9,L.stage.visible=Oe<.999,ot.uName.value=1-Oe,ot.uLx.value=un(-4,4,.5+.5*Math.sin(at*.4))*.5+te[0]*.5;let on=e||o?1:Ie((rt-.45)/.4),v=1-rn(f.end+.3,f.end+.62,Dt),R=rn(f.site-.3,f.site+.3,Dt),V=on*v;st.uOn.value=V,st.uEye.value=R<1?1:0,st.uPup.value=un(.128+.018*Math.sin(at*.9)*an,pt?1.35:1.5,Math.pow(R,1.7));let B=at*.23%1;st.uBlink.value=an*(B>.965?Math.sin((B-.965)/.035*Math.PI):0)*(R>0?0:1),st.uLook.value.set((l?Math.sin(at*.5)*.1:x*.17)*(1-R),((l?Math.sin(at*.37)*.03:-O*.06)-.045*(1-rn(f.pull,f.seat,Dt)))*(1-R));let k=rn(f.site+.1,f.show-.1,Dt),vt=o?k:Ie(k+.012*Math.sin(at*.35)),It=L.frame(Ft,vt,1,st.uFa.value),ut=L.glow(Ft,It,st.uFa.value.w*.27),Qt=0;if(st.uA.value=st.uB.value=Ft.t,st.uRedK.value=0,p.length&&Dt>f.show-.12){let xt=(Dt-f.show)/.95,Wt=Math.floor(xt+.13),Me=xt-Wt,_e=Ie((Me+.13)/.24),ue=Jt[Math.min(p.length-1,Math.max(0,Wt))],Be=Wt<=0?Ft:Jt[Math.min(p.length-1,Wt-1)],Ct=Ge=>1.02+.07*Ie(Ge);if(Wt<p.length){Qt=rn(0,1,_e),st.uA.value=Be.t,Wt>0&&L.frame(Be,0,Ct(1),st.uFa.value),st.uB.value=ue.t;let Ge=L.frame(ue,0,Ct(Me),st.uFb.value),de=Wt>0?L.glow(Be,.5,.25):ut,ii=L.glow(ue,Ge,.25);ut=de.map((qe,Vi)=>qe.map((Gn,si)=>un(Gn,ii[Vi][si],Qt)))}else st.uA.value=st.uB.value=ue.t,L.frame(ue,0,Ct(1.1),st.uFa.value),L.frame(ue,0,Ct(1.1),st.uFb.value),ut=L.glow(ue,.5,.25)}st.uMix.value=Qt>=.999?1:Qt,R<1&&(ut=ut.map(xt=>xt.map((Wt,Me)=>un([.13,.3,.62][Me],Wt,R))));for(let xt=0;xt<3;xt++){let Wt=K?1-Math.pow(.003,K):1;Z[xt]+=(ut[0][xt]*1.25-Z[xt])*Wt,ht[xt]+=(ut[1][xt]*1.25-ht[xt])*Wt}let Ot=V*un(.62,.95,rn(f.pull,f.site,Dt));ot.uKey.value.set(Z[0]*Ot,Z[1]*Ot,Z[2]*Ot),ot.uKeyB.value.set(ht[0]*Ot,ht[1]*Ot,ht[2]*Ot);let Ht=rn(f.pull,f.seat,Dt);ot.uHouse.value=Te*un(.9,.42+.25*(1-V),Ht);let se=un(.05,.035,V);ot.uAmb.value.set(se*1.5,se*.5,se*.62),ot.uSeatK.value=rn(f.seat-.35,f.seat+.05,Dt)*(1-.55*rn(f.site,f.subs,Dt))*Te,L.card.material.opacity=Ie(ot.uSeatK.value*1.6),L.card.visible=L.card.material.opacity>.01,L.dust.material.uniforms.uK.value=(.35+.65*Ht)*Te,L.beam.material.uniforms.uK.value=V*Ht*(1-.55*rn(f.site,f.subs,Dt))*Te},$t=()=>{for(let K of T){let ot=K.quick?.04:.1,st=K.b>90?Ie((Dt-K.a)/ot):Math.min(Ie((Dt-K.a)/ot),Ie((K.b-Dt)/ot)),Ut=q?st:0;Ut!==K.v&&(K.v=Ut,K.e.style.opacity=Ut.toFixed(3),K.e.style.visibility=Ut>.01?"visible":"hidden",K.e.style.setProperty("--y",`${((1-Ut)*(Dt<(K.a+Math.min(K.b,K.a+2))/2?1:-1)*(K.quick?6:22)).toFixed(1)}px`))}P.classList.toggle("on",q&&Dt<.06&&at>0&&!H),W.classList.toggle("on",q||Et)},Nt=K=>{if(c)return;h=requestAnimationFrame(Nt);let ot=Math.min(.06,(K-ie)/1e3||.016);if(ie=K,document.hidden)return;let st=C?1:.08+.55*tt/gt;if((!C||Pt<1)&&(Pt=Math.min(st,Pt+ot*(C?.95:.5)),!C&&(i.style.setProperty("--ld",Pt.toFixed(3)),!L.w||!kt))||!C)return;mt||(mt=K,i.classList.add("lit")),at+=ot,rt>.62&&Y(K,ot);let Ut=A();!xe&&(at>(o?.1:3.9)&&!s||Ut>.02)&&(xe=!0),xe&&rt<1&&(rt=Math.min(1,rt+ot/(o?.01:3.1)),rt>.42&&(q=!0)),rt>.5&&J<1&&(J=Math.min(1,J+ot/2.6)),rt>=1&&(q=!0),Dt+=(Ut-Dt)*(o?1:1-Math.pow(.006,ot)),Math.abs(Ut-Dt)<4e-4&&(Dt=Ut);let ge=1-Math.pow(.02,ot);x+=(Xt-x)*ge,O+=(Q-O)*ge,et(ot),$t(),L.draw(),L.pace(ot)},St=()=>{let K=innerWidth,ot=innerHeight;l&&K===d&&Math.abs(ot-u)<140||(d=K,u=ot,(L.w||C)&&(ee(),L.size(d,u),ne(),C&&(Ft&&et(0),L.draw())))};addEventListener("resize",St);let jt=K=>{l||(Xt=K.clientX/d*2-1,Q=K.clientY/u*2-1)};addEventListener("pointermove",jt,{passive:!0}),yt(),h=requestAnimationFrame(Nt);let Qe={C:L,P:f,name(K){t.name=K||" ",C&&(ne(),a(".pm-h").textContent=`Umang Saija, for ${K}`)},get p(){return Dt},get ready(){return!!C},get open(){return rt},get playing(){return Rt()},long:G,stop(){H=!1,Bt()},async cover(K=1200,ot=630){cancelAnimationFrame(h);let st=[d,u];d=K,u=ot,L.q=1,window.__hq=1,L.ext=null,L.size(K,ot),ne();let Ut=[rt,Pt,Dt,at];rt=0,Pt=1,Dt=0,at=.4,et(0),L.K.uTxt.value=1.1,L.draw();let ge=await new Promise(Ce=>L.cv.toBlob(Ce,"image/jpeg",.86));return[rt,Pt,Dt,at]=Ut,d=st[0],u=st[1],ee(),L.size(d,u),ne(),ie=performance.now(),h=requestAnimationFrame(Nt),ge},end(){c=!0,cancelAnimationFrame(h),removeEventListener("resize",St),removeEventListener("pointermove",jt),Vt.forEach(([K,ot,st])=>K.removeEventListener(ot,st)),L.end()}};return i.api=Qe,Qe}var vr=document.querySelector(".pm"),xc=document.getElementById("pd").textContent.trim(),Y1=vr.innerHTML,Qs=null;"scrollRestoration"in history&&(history.scrollRestoration="manual");xc&&xc!=="{}"?Qs=_c(vr,JSON.parse(xc)):parent===window?location.replace("/"):(document.addEventListener("click",i=>{i.target.closest("a")&&i.preventDefault()},!0),window.film={get api(){return Qs},name:i=>Qs?.name?.(i),show(i,t=0,e=!1){return Qs?.end?.(),vr.className="pm",vr.innerHTML=Y1,Qs=_c(vr,i,{at:t,auto:e,tease:!t&&!e}),scrollTo(0,t*innerHeight),Qs}},parent.postMessage("film",location.origin));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
