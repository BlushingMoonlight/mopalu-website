(()=>{var Hh=0,Zc=1,Wh=2;var oa=1,qh=2,Qs=3,ii=0,dn=1,an=2,ss=0,js=1,rs=2,Jc=3,$c=4,nl=5;var as=100,Xh=101,Yh=102,Zh=103,Jh=104,$h=200,il=201,Kh=202,Qh=203,Kc=204,la=205,jh=206,ef=207,tf=208,nf=209,sf=210,rf=211,af=212,of=213,lf=214,vo=0,xo=1,_o=2,Ds=3,yo=4,Mo=5,So=6,bo=7,Qc=0,cf=1,uf=2,si=0,jc=1,eu=2,tu=3,nu=4,iu=5,su=6,ru=7;var au=300,Mi=301,Bi=302,ua=303,ha=304,wo=1e3,Kn=1001,Ao=1002,wt=1003,sl=1004;var ou=1005;var Vt=1006,hf=1007;var os=1008;var vn=1009,lu=1010,cu=1011,er=1012,rl=1013,Hn=1014,pn=1015,Wn=1016,al=1017,ol=1018,ls=1020,uu=35902,hu=35899,fu=1021,du=1022,qn=1023,Qn=1026,ri=1027,ll=1028,cl=1029,zi=1030,ul=1031;var hl=1033,fa=33776,da=33777,pa=33778,ma=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,vl=37492,xl=37496,_l=37488,yl=37489,ga=37490,Ml=37491,Sl=37808,bl=37809,wl=37810,Al=37811,Tl=37812,El=37813,Cl=37814,Rl=37815,Pl=37816,Il=37817,Nl=37818,Ll=37819,Dl=37820,Ul=37821,Fl=36492,Ol=36494,Bl=36495,zl=36283,kl=36284,va=36285,Gl=36286;var Rr=2300,To=2301,mo=2302,Fc=2303,Oc=2400,Bc=2401,zc=2402;var ff=3200;var Vl=0,df=1,Xn="",sn="srgb",Pr="srgb-linear",Ir="linear",At="srgb";var go=7680,pu=7681;var mu=517;var pf=519,mf=512,gf=513,vf=514,gu=515,xf=516,_f=517,vu=518,xu=519,_u=35044;var yu="300 es",Tn=2e3,Us=2001;function Od(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Bd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bd.Float16Array=Float16Array);function zd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yf(){let i=Nr("canvas");return i.style.display="block",i}var Qu={},Fs=null;function Lr(...i){let e="THREE."+i.shift();Fs?Fs("log",e,...i):console.log(e,...i)}function Mf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Mf(i);let e="THREE."+i.shift();if(Fs)Fs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=Mf(i);let e="THREE."+i.shift();if(Fs)Fs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function En(...i){let e=i.join(" ");e in Qu||(Qu[e]=!0,nt(...i))}function Sf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bf={[vo]:vo,[_o]:So,[yo]:yo,[Ds]:Mo,[xo]:xo,[So]:_o,[bo]:bo,[Mo]:Ds},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oc=Math.PI/180,Eo=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function kd(i,e){return(i%e+e)%e}function lc(i,e,t){return(1-t)*i+t*e}function Hl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Af(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Tu=class Tu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tu.prototype.isVector2=!0;var be=Tu,ei=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(d!==_||o!==h||c!==f||u!==p){let g=o*h+c*f+u*p+d*_;g<0&&(h=-h,f=-f,p=-p,_=-_,g=-g);let x=1-l;if(g<.9995){let w=Math.acos(g),E=Math.sin(w);x=Math.sin(x*w)/E,l=Math.sin(l*w)/E,o=o*x+h*l,c=c*x+f*l,u=u*x+p*l,d=d*x+_*l}else{o=o*x+h*l,c=c*x+f*l,u=u*x+p*l,d=d*x+_*l;let w=1/Math.sqrt(o*o+c*c+u*u+d*d);o*=w,c*=w,u*=w,d*=w}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return e[t]=l*p+u*d+o*f-c*h,e[t+1]=o*p+u*h+c*d-l*f,e[t+2]=c*p+u*f+l*h-o*d,e[t+3]=u*p-l*d-o*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(s/2),d=l(r/2),h=o(n/2),f=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],u=t[6],d=t[10],h=n+l+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-o)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>l&&n>d){let f=2*Math.sqrt(1+n-l-d);this._w=(u-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(l>d){let f=2*Math.sqrt(1+l-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+u)/f}else{let f=2*Math.sqrt(1+d-n-l);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(o+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=n*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-n*c,this._z=r*u+a*c+n*o-s*l,this._w=a*u-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Eu=class Eu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),u=2*(l*t-r*s),d=2*(r*n-a*t);return this.x=t+o*c+a*d-l*u,this.y=n+o*u+l*c-r*d,this.z=s+o*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Eu.prototype.isVector3=!0;var H=Eu,cc=new H,ju=new ei,Cu=class Cu{constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],_=s[0],g=s[3],x=s[6],w=s[1],E=s[4],S=s[7],R=s[2],b=s[5],m=s[8];return r[0]=a*_+l*w+o*R,r[3]=a*g+l*E+o*b,r[6]=a*x+l*S+o*m,r[1]=c*_+u*w+d*R,r[4]=c*g+u*E+d*b,r[7]=c*x+u*S+d*m,r[2]=h*_+f*w+p*R,r[5]=h*g+f*E+p*b,r[8]=h*x+f*S+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-n*r*u+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],d=u*a-l*c,h=l*o-u*r,f=c*r-a*o,p=t*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(s*c-u*n)*_,e[2]=(l*n-s*a)*_,e[3]=h*_,e[4]=(u*t-s*o)*_,e[5]=(s*r-l*t)*_,e[6]=f*_,e[7]=(n*o-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return En("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(e,t)),this}rotate(e){return En("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-e)),this}translate(e,t){return En("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Cu.prototype.isMatrix3=!0;var rt=Cu,uc=new rt,eh=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),th=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gd(){let i={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pr]:{primaries:e,whitePoint:n,transfer:Ir,toXYZ:eh,fromXYZ:th,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:At,toXYZ:eh,fromXYZ:th,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var mt=Gd();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ms,Co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=Nr("canvas")),ms.width=e.width,ms.height=e.height;let s=ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vd=0,Os=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(hc(s[a].image)):r.push(hc(s[a]))}else r=hc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Hd=0,fc=new H,Jt=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=Vt,a=os,l=qn,o=vn,c=i.DEFAULT_ANISOTROPY,u=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=ki(),this.name="",this.source=new Os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wo:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case Ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wo:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case Ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=au;Jt.DEFAULT_ANISOTROPY=1;var Ru=class Ru{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],u=o[4],d=o[8],h=o[1],f=o[5],p=o[9],_=o[2],g=o[6],x=o[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(f+1)/2,R=(x+1)/2,b=(u+h)/4,m=(d+_)/4,y=(p+g)/4;return E>S&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=m/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=m/r,s=y/r),this.set(n,s,r,t),this}let w=Math.sqrt((g-p)*(g-p)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(g-p)/w,this.y=(d-_)/w,this.z=(h-u)/w,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ru.prototype.isVector4=!0;var yt=Ru,Ro=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Os(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dr=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Po=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tl=class tl{constructor(e,t,n,s,r,a,l,o,c,u,d,h,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,u,d,h,f,p,_,g)}set(e,t,n,s,r,a,l,o,c,u,d,h,f,p,_,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=o,x[2]=c,x[6]=u,x[10]=d,x[14]=h,x[3]=f,x[7]=p,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),a=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,p=l*u,_=l*d;t[0]=o*u,t[4]=-o*d,t[8]=c,t[1]=f+p*c,t[5]=h-_*c,t[9]=-l*o,t[2]=_-h*c,t[6]=p+f*c,t[10]=a*o}else if(e.order==="YXZ"){let h=o*u,f=o*d,p=c*u,_=c*d;t[0]=h+_*l,t[4]=p*l-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-l,t[2]=f*l-p,t[6]=_+h*l,t[10]=a*o}else if(e.order==="ZXY"){let h=o*u,f=o*d,p=c*u,_=c*d;t[0]=h-_*l,t[4]=-a*d,t[8]=p+f*l,t[1]=f+p*l,t[5]=a*u,t[9]=_-h*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let h=a*u,f=a*d,p=l*u,_=l*d;t[0]=o*u,t[4]=p*c-f,t[8]=h*c+_,t[1]=o*d,t[5]=_*c+h,t[9]=f*c-p,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let h=a*o,f=a*c,p=l*o,_=l*c;t[0]=o*u,t[4]=_-h*d,t[8]=p*d+f,t[1]=d,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-_*d}else if(e.order==="XZY"){let h=a*o,f=a*c,p=l*o,_=l*c;t[0]=o*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=l*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wd,e,qd)}lookAt(e,t,n){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ci.crossVectors(n,_n),Ci.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ci.crossVectors(n,_n)),Ci.normalize(),La.crossVectors(_n,Ci),s[0]=Ci.x,s[4]=La.x,s[8]=_n.x,s[1]=Ci.y,s[5]=La.y,s[9]=_n.y,s[2]=Ci.z,s[6]=La.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],_=n[6],g=n[10],x=n[14],w=n[3],E=n[7],S=n[11],R=n[15],b=s[0],m=s[4],y=s[8],B=s[12],P=s[1],O=s[5],q=s[9],L=s[13],U=s[2],W=s[6],k=s[10],A=s[14],N=s[3],I=s[7],G=s[11],K=s[15];return r[0]=a*b+l*P+o*U+c*N,r[4]=a*m+l*O+o*W+c*I,r[8]=a*y+l*q+o*k+c*G,r[12]=a*B+l*L+o*A+c*K,r[1]=u*b+d*P+h*U+f*N,r[5]=u*m+d*O+h*W+f*I,r[9]=u*y+d*q+h*k+f*G,r[13]=u*B+d*L+h*A+f*K,r[2]=p*b+_*P+g*U+x*N,r[6]=p*m+_*O+g*W+x*I,r[10]=p*y+_*q+g*k+x*G,r[14]=p*B+_*L+g*A+x*K,r[3]=w*b+E*P+S*U+R*N,r[7]=w*m+E*O+S*W+R*I,r[11]=w*y+E*q+S*k+R*G,r[15]=w*B+E*L+S*A+R*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],_=e[7],g=e[11],x=e[15],w=o*f-c*h,E=l*f-c*d,S=l*h-o*d,R=a*f-c*u,b=a*h-o*u,m=a*d-l*u;return t*(_*w-g*E+x*S)-n*(p*w-g*R+x*b)+s*(p*E-_*R+x*m)-r*(p*S-_*b+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(a*u-l*c)-n*(r*u-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],_=e[13],g=e[14],x=e[15],w=t*l-n*a,E=t*o-s*a,S=t*c-r*a,R=n*o-s*l,b=n*c-r*l,m=s*c-r*o,y=u*_-d*p,B=u*g-h*p,P=u*x-f*p,O=d*g-h*_,q=d*x-f*_,L=h*x-f*g,U=w*L-E*q+S*O+R*P-b*B+m*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/U;return e[0]=(l*L-o*q+c*O)*W,e[1]=(s*q-n*L-r*O)*W,e[2]=(_*m-g*b+x*R)*W,e[3]=(h*b-d*m-f*R)*W,e[4]=(o*P-a*L-c*B)*W,e[5]=(t*L-s*P+r*B)*W,e[6]=(g*S-p*m-x*E)*W,e[7]=(u*m-h*S+f*E)*W,e[8]=(a*q-l*P+c*y)*W,e[9]=(n*P-t*q-r*y)*W,e[10]=(p*b-_*S+x*w)*W,e[11]=(d*S-u*b-f*w)*W,e[12]=(l*B-a*O-o*y)*W,e[13]=(t*O-n*B+s*y)*W,e[14]=(_*E-p*R-g*w)*W,e[15]=(u*R-d*E+h*w)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,u=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+n,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,u=a+a,d=l+l,h=r*c,f=r*u,p=r*d,_=a*u,g=a*d,x=l*d,w=o*c,E=o*u,S=o*d,R=n.x,b=n.y,m=n.z;return s[0]=(1-(_+x))*R,s[1]=(f+S)*R,s[2]=(p-E)*R,s[3]=0,s[4]=(f-S)*b,s[5]=(1-(h+x))*b,s[6]=(g+w)*b,s[7]=0,s[8]=(p+E)*m,s[9]=(g-w)*m,s[10]=(1-(h+_))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=gs.set(s[0],s[1],s[2]).length(),l=gs.set(s[4],s[5],s[6]).length(),o=gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,u=1/l,d=1/o;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,t.setFromRotationMatrix(Un),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=Tn,o=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(o)p=r/(a-r),_=a*r/(a-r);else if(l===Tn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===Us)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Tn,o=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(o)p=1/(a-r),_=a/(a-r);else if(l===Tn)p=-2/(a-r),_=-(a+r)/(a-r);else if(l===Us)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};tl.prototype.isMatrix4=!0;var gt=tl,gs=new H,Un=new gt,Wd=new H(0,0,0),qd=new H(1,1,1),Ci=new H,La=new H,_n=new H,nh=new gt,ih=new ei,vi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ih.setFromEuler(this),this.setFromQuaternion(ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xd=0,sh=new H,vs=new ei,hi=new gt,Da=new H,gr=new H,Yd=new H,Zd=new ei,rh=new H(1,0,0),ah=new H(0,1,0),oh=new H(0,0,1),lh={type:"added"},Jd={type:"removed"},xs={type:"childadded",child:null},dc={type:"childremoved",child:null},pc=!0,mc=!0,$t=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new vi,n=new ei,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new rt}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=pc,this.matrixWorldAutoUpdate=mc,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(rh,e)}rotateY(e){return this.rotateOnAxis(ah,e)}rotateZ(e){return this.rotateOnAxis(oh,e)}translateOnAxis(e,t){return sh.copy(e).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rh,e)}translateY(e){return this.translateOnAxis(ah,e)}translateZ(e){return this.translateOnAxis(oh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(gr,Da,this.up):hi.lookAt(Da,gr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(hi),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lh),xs.child=e,this.dispatchEvent(xs),xs.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jd),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lh),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,Yd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let d=o[c];r(e.shapes,d)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc=e}};$t.DEFAULT_UP=new H(0,1,0);var Zt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},$d={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),x=this._getHandJoint(c,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent($d)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function gc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=kd(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gc(a,r,e+1/3),this.g=gc(a,r,e),this.b=gc(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return mt.workingToColorSpace(nn.copy(this),e),Math.round(ht(nn.r*255,0,255))*65536+Math.round(ht(nn.g*255,0,255))*256+Math.round(ht(nn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let d=a-l;switch(c=u<=.5?d/(a+l):d/(2-a-l),a){case n:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-n)/d+2;break;case r:o=(n-s)/d+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=sn){mt.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Yi),Fn.s===0&&(Fn.h=Yi.h),Yi.s===0&&(Yi.h=Fn.h);let n=lc(Fn.h,Yi.h,t),s=lc(Fn.s,Yi.s,t),r=lc(Fn.l,Yi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new it;it.NAMES=Tf;var rn=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new H,fi=new H,vc=new H,di=new H,_s=new H,ys=new H,ch=new H,xc=new H,_c=new H,yc=new H,Mc=new yt,Sc=new yt,bc=new yt,ks=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),fi.subVectors(n,t),vc.subVectors(e,t);let a=On.dot(On),l=On.dot(fi),o=On.dot(vc),c=fi.dot(fi),u=fi.dot(vc),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*o-l*u)*h,p=(a*u-l*o)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,di)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,di.x),o.addScaledVector(a,di.y),o.addScaledVector(l,di.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return Mc.setScalar(0),Sc.setScalar(0),bc.setScalar(0),Mc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Mc,r.x),a.addScaledVector(Sc,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),fi.subVectors(e,t),On.cross(fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),On.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;_s.subVectors(s,n),ys.subVectors(r,n),xc.subVectors(e,n);let o=_s.dot(xc),c=ys.dot(xc);if(o<=0&&c<=0)return t.copy(n);_c.subVectors(e,s);let u=_s.dot(_c),d=ys.dot(_c);if(u>=0&&d<=u)return t.copy(s);let h=o*d-u*c;if(h<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(_s,a);yc.subVectors(e,r);let f=_s.dot(yc),p=ys.dot(yc);if(p>=0&&f<=p)return t.copy(r);let _=f*c-o*p;if(_<=0&&c>=0&&p<=0)return l=c/(c-p),t.copy(n).addScaledVector(ys,l);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return ch.subVectors(r,s),l=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(ch,l);let x=1/(g+_+h);return a=_*x,l=h*x,t.copy(n).addScaledVector(_s,a).addScaledVector(ys,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(vr),Fa.subVectors(this.max,vr),Ms.subVectors(e.a,vr),Ss.subVectors(e.b,vr),bs.subVectors(e.c,vr),!wc(Kd,Ms,Ss,bs,Fa)))return!1;Ri.subVectors(Ss,Ms),Pi.subVectors(bs,Ss),Zi.subVectors(Ms,bs);let t=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-Zi.z,Zi.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,Zi.z,0,-Zi.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-Zi.y,Zi.x,0];return wc(t,Ms,Ss,bs,Fa)?(Oa.crossVectors(Ri,Pi),t=[Oa.x,Oa.y,Oa.z],wc(t,Ms,Ss,bs,Fa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new H,new H,new H,new H,new H,new H,new H,new H],Bn=new H,Ua=new Cn,Ms=new H,Ss=new H,bs=new H,Ri=new H,Pi=new H,Zi=new H,vr=new H,Fa=new H,Oa=new H,Ji=new H,Kd=[1,0,0,0,1,0,0,0,1];function wc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let l=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),o=e.dot(Ji),c=t.dot(Ji),u=n.dot(Ji);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var kt=new H,Ba=new be,Qd=0,mn=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_u,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e!==void 0?Wl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Af(e,this.array)}};var Gs=class extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vs=class extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},jd=new Cn,xr=new H,Ac=new H,ti=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Ac)),this.expandByPoint(xr.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ep=0,An=new gt,Tc=new $t,ws=new H,yn=new Cn,_r=new Cn,Jn=new H,za=new H,ka=new H,vt=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Od(e)?Vs:Gs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(za.addVectors(this.boundingBox.min,yn.min),ka.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(za),this.boundingBox.expandByPoint(ka)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];_r.setFromBufferAttribute(l),this.morphTargetsRelative?(za.addVectors(yn.min,_r.min),ka.addVectors(yn.max,_r.max),yn.expandByPoint(za),yn.expandByPoint(ka)):(yn.expandByPoint(_r.min),yn.expandByPoint(_r.max))}yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Jn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Jn.fromBufferAttribute(l,c),o&&(ws.fromBufferAttribute(e,c),Jn.add(ws)),s=Math.max(s,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)l[B]=new H,o[B]=new H;let u=new H,d=new H,h=new H,f=new be,p=new be,_=new be,g=new H,x=new H;function w(B,P,O){c[B]=c[P]=c[O]=1,u.fromBufferAttribute(n,B),d.fromBufferAttribute(n,P),h.fromBufferAttribute(n,O),f.fromBufferAttribute(r,B),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,O),d.sub(u),h.sub(u),p.sub(f),_.sub(f);let q=1/(p.x*_.y-_.x*p.y);isFinite(q)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(q),x.copy(h).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(q),l[B].add(g),l[P].add(g),l[O].add(g),o[B].add(x),o[P].add(x),o[O].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let B=0,P=E.length;B<P;++B){let O=E[B],q=O.start,L=O.count;for(let U=q,W=Math.min(e.count,q+L);U<W;U+=3)w(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new H,R=new H,b=new H,m=new H;function y(B){b.fromBufferAttribute(s,B),m.copy(b);let P=l[B];S.copy(P),S.sub(b.multiplyScalar(b.dot(P))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),R.crossVectors(m,P);let q=R.dot(o[B])<0?-1:1;a.setXYZW(B,S.x,S.y,S.z,q)}for(let B=0,P=n.count;B<P;++B)c[B]&&y(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new H,r=new H,a=new H,l=new H,o=new H,c=new H,u=new H,d=new H;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.add(u),o.add(u),c.add(u),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jn.fromBufferAttribute(e,t),Jn.normalize(),e.setXYZ(t,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,d=l.normalized,h=new c.constructor(o.length*u),f=0,p=0;for(let _=0,g=o.length;_<g;_++){l.isInterleavedBufferAttribute?f=o[_]*l.data.stride+l.offset:f=o[_]*u;for(let x=0;x<u;x++)h[p++]=c[f++]}return new mn(h,u,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);o.push(f)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_u,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=uh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=uh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function uh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ki()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var fn=new H,Hs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Wl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Lr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Lr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Af(e,this.data.array)}},Ec=new H,tp=new H,np=new rt,zn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ec.subVectors(n,t).cross(tp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||np.getNormalMatrix(e),s=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ip=0,kn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=js,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=la,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ws=class extends kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},As,yr=new H,Ts=new H,Es=new H,Cs=new be,Mr=new be,Ef=new gt,Ga=new H,Sr=new H,Va=new H,hh=new be,Cc=new be,fh=new be,Fr=class extends $t{constructor(e=new Ws){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ur(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Hs(n,3,0,!1)),As.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=As,this.material=e,this.center=new be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),Ef.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-Es.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ha(Ga.set(-.5,-.5,0),Es,a,Ts,s,r),Ha(Sr.set(.5,-.5,0),Es,a,Ts,s,r),Ha(Va.set(.5,.5,0),Es,a,Ts,s,r),hh.set(0,0),Cc.set(1,0),fh.set(1,1);let l=e.ray.intersectTriangle(Ga,Sr,Va,!1,yr);if(l===null&&(Ha(Sr.set(-.5,.5,0),Es,a,Ts,s,r),Cc.set(0,1),l=e.ray.intersectTriangle(Ga,Va,Sr,!1,yr),l===null))return;let o=e.ray.origin.distanceTo(yr);o<e.near||o>e.far||t.push({distance:o,point:yr.clone(),uv:ks.getInterpolation(yr,Ga,Sr,Va,hh,Cc,fh,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ha(i,e,t,n,s,r){Cs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Mr.x=r*Cs.x-s*Cs.y,Mr.y=s*Cs.x+r*Cs.y):Mr.copy(Cs),i.copy(e),i.x+=Mr.x,i.y+=Mr.y,i.applyMatrix4(Ef)}var mi=new H,Rc=new H,Wa=new H,qa=new H,ji=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rc.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),qa.copy(this.origin).sub(Rc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wa),l=qa.dot(this.direction),o=-qa.dot(Wa),c=qa.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*o-l,h=a*l-o,p=r*u,d>=0)if(h>=-p)if(h<=p){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*l)+h*(a*d+h+2*o)+c}else h=r,d=Math.max(0,-(a*h+l)),f=-d*d+h*(h+2*o)+c;else h=-r,d=Math.max(0,-(a*h+l)),f=-d*d+h*(h+2*o)+c;else h<=-p?(d=Math.max(0,-(-a*r+l)),h=d>0?-r:Math.min(Math.max(-r,-o),r),f=-d*d+h*(h+2*o)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-o),r),f=h*(h+2*o)+c):(d=Math.max(0,-(a*r+l)),h=d>0?r:Math.min(Math.max(-r,-o),r),f=-d*d+h*(h+2*o)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+l)),f=-d*d+h*(h+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Rc).addScaledVector(Wa,h),f}intersectSphere(e,t){if(e.radius<0)return null;mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(e.min.z-h.z)*d,o=(e.max.z-h.z)*d):(l=(e.max.z-h.z)*d,o=(e.min.z-h.z)*d),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,p=t.x-a.x,_=t.y-a.y,g=t.z-a.z,x=n.x-a.x,w=n.y-a.y,E=n.z-a.z,S=Math.abs(o),R=Math.abs(c),b=Math.abs(u),m,y,B,P,O,q,L,U,W,k,A,N;if(S>=R&&S>=b?(B=o,q=d,W=p,N=x,o>=0?(m=c,y=u,P=h,O=f,L=_,U=g,k=w,A=E):(m=u,y=c,P=f,O=h,L=g,U=_,k=E,A=w)):R>=b?(B=c,q=h,W=_,N=w,c>=0?(m=u,y=o,P=f,O=d,L=g,U=p,k=E,A=x):(m=o,y=u,P=d,O=f,L=p,U=g,k=x,A=E)):(B=u,q=f,W=g,N=E,u>=0?(m=o,y=c,P=d,O=h,L=p,U=_,k=x,A=w):(m=c,y=o,P=h,O=d,L=_,U=p,k=w,A=x)),B===0)return null;let I=m/B,G=y/B,K=1/B,ie=P-I*q,oe=O-G*q,Y=L-I*W,F=U-G*W,V=k-I*N,Z=A-G*N,te=V*F-Z*Y,fe=ie*Z-oe*V,Te=Y*oe-F*ie;if(s){if(te<0||fe<0||Te<0)return null}else if((te<0||fe<0||Te<0)&&(te>0||fe>0||Te>0))return null;let Pe=te+fe+Te;if(Pe===0)return null;let De=K*(te*q+fe*W+Te*N);return(Pe>0?De<0:De>0)?null:this.at(De/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dh=new gt,$i=new ji,Xa=new ti,ph=new H,Ya=new H,Za=new H,Ja=new H,mh=new H,gh=new H,vh=new H,$a=new be,Ka=new be,Qa=new be,Pc=new yt,ja=new yt,xh=new H,eo=new H,je=class extends $t{constructor(e=new vt,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){ja.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=o[c];d!==0&&(Pc.fromBufferAttribute(a[c],t),l?ja.addScaledVector(Pc,d):ja.addScaledVector(Pc.sub(n),d))}n.add(ja)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(Xa.containsPoint($i.origin)===!1&&($i.intersectSphere(Xa,ph)===null||$i.origin.distanceToSquared(ph)>(e.far-e.near)**2))&&(dh.copy(r).invert(),$i.copy(e.ray).applyMatrix4(dh),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){let g=h[p],x=a[g.materialIndex],w=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=w,R=E;S<R;S+=3){let b=l.getX(S),m=l.getX(S+1),y=l.getX(S+2);s=to(this,x,e,n,c,u,d,b,m,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,x=_;g<x;g+=3){let w=l.getX(g),E=l.getX(g+1),S=l.getX(g+2);s=to(this,a,e,n,c,u,d,w,E,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){let g=h[p],x=a[g.materialIndex],w=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=w,R=E;S<R;S+=3){let b=S,m=S+1,y=S+2;s=to(this,x,e,n,c,u,d,b,m,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,x=_;g<x;g+=3){let w=g,E=g+1,S=g+2;s=to(this,a,e,n,c,u,d,w,E,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function sp(i,e,t,n,s,r,a,l){let o;if(e.side===dn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===ii,l),o===null)return null;eo.copy(l),eo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(eo);return c<t.near||c>t.far?null:{distance:c,point:eo.clone(),object:i}}function to(i,e,t,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Ya),i.getVertexAttribute("position",o,Za),i.getVertexAttribute("position",c,Ja);let u=sp(i,e,t,n,Ya,Za,Ja,xh);if(u){let d=new H;ks.getBarycoord(xh,Ya,Za,Ja,d),s&&(i.getVertexAttribute("uv",l,$a),i.getVertexAttribute("uv",o,Ka),i.getVertexAttribute("uv",c,Qa),u.uv=new be().addScaledVector($a,d.x).addScaledVector(Ka,d.y).addScaledVector(Qa,d.z)),r&&(i.getVertexAttribute("uv1",l,$a),i.getVertexAttribute("uv1",o,Ka),i.getVertexAttribute("uv1",c,Qa),u.uv1=new be().addScaledVector($a,d.x).addScaledVector(Ka,d.y).addScaledVector(Qa,d.z)),a&&(i.getVertexAttribute("normal",l,mh),i.getVertexAttribute("normal",o,gh),i.getVertexAttribute("normal",c,vh),u.normal=new H().addScaledVector(mh,d.x).addScaledVector(gh,d.y).addScaledVector(vh,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:l,b:o,c,normal:new H,materialIndex:0};ks.getNormal(Ya,Za,Ja,h.normal),u.face=h,u.barycoord=d}return u}var Gn=class extends Jt{constructor(e=null,t=1,n=1,s,r,a,l,o,c=wt,u=wt,d,h){super(null,a,l,o,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qs=class extends mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rs=new gt,_h=new gt,no=[],yh=new Cn,rp=new gt,br=new je,wr=new ti,es=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),yh.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(yh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),wr.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),e.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),_h.multiplyMatrices(n,Rs),br.matrixWorld=_h,br.raycast(e,no);for(let a=0,l=no.length;a<l;a++){let o=no[a];o.instanceId=r,o.object=this,t.push(o)}no.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gn(new Float32Array(s*this.count),s,this.count,ll,pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ki=new ti,ap=new be(.5,.5),io=new H,Ni=class{constructor(e=new zn,t=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],_=r[9],g=r[10],x=r[11],w=r[12],E=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,f-u,x-p,R-w).normalize(),s[1].setComponents(c+a,f+u,x+p,R+w).normalize(),s[2].setComponents(c+l,f+d,x+_,R+E).normalize(),s[3].setComponents(c-l,f-d,x-_,R-E).normalize(),n)s[4].setComponents(o,h,g,S).normalize(),s[5].setComponents(c-o,f-h,x-g,R-S).normalize();else if(s[4].setComponents(c-o,f-h,x-g,R-S).normalize(),t===Tn)s[5].setComponents(c+o,f+h,x+g,R+S).normalize();else if(t===Us)s[5].setComponents(o,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=ap.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(io.x=s.normal.x>0?e.max.x:e.min.x,io.y=s.normal.y>0?e.max.y:e.min.y,io.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mh=new gt,Io=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Mh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(Mh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ni),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Li=class extends kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},No=new H,Lo=new H,Sh=new gt,Ar=new ji,so=new ti,Ic=new H,bh=new H,Di=class extends $t{constructor(e=new vt,t=new Li){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)No.fromBufferAttribute(t,s-1),Lo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=No.distanceTo(Lo);e.setAttribute("lineDistance",new Ke(n,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,e.ray.intersectsSphere(so)===!1)return;Sh.copy(s).invert(),Ar.copy(e.ray).applyMatrix4(Sh);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let x=u.getX(_),w=u.getX(_+1),E=ro(this,e,Ar,o,x,w,_);E&&t.push(E)}if(this.isLineLoop){let _=u.getX(p-1),g=u.getX(f),x=ro(this,e,Ar,o,_,g,p-1);x&&t.push(x)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let x=ro(this,e,Ar,o,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=ro(this,e,Ar,o,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function ro(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(No.fromBufferAttribute(l,s),Lo.fromBufferAttribute(l,r),t.distanceSqToSegment(No,Lo,Ic,bh)>n)return;Ic.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ic);if(!(c<e.near||c>e.far))return{distance:c,point:bh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var wh=new H,Ah=new H,Or=class extends Di{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)wh.fromBufferAttribute(t,s),Ah.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wh.distanceTo(Ah);e.setAttribute("lineDistance",new Ke(n,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Do=class extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Th=new gt,kc=new ji,ao=new ti,oo=new H,ts=class extends $t{constructor(e=new vt,t=new Do){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;Th.copy(s).invert(),kc.copy(e.ray).applyMatrix4(Th);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=h,_=f;p<_;p++){let g=c.getX(p);oo.fromBufferAttribute(d,g),Eh(oo,g,o,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=h,_=f;p<_;p++)oo.fromBufferAttribute(d,p),Eh(oo,p,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Eh(i,e,t,n,s,r,a){let l=kc.distanceSqToPoint(i);if(l<t){let o=new H;kc.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Br=class extends Jt{constructor(e=[],t=Mi,n,s,r,a,l,o,c,u){super(e,t,n,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ni=class extends Jt{constructor(e,t,n,s,r,a,l,o,c){super(e,t,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends Jt{constructor(e,t,n=Hn,s,r,a,l=wt,o=wt,c,u=Qn,d=1){if(u!==Qn&&u!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zr=class extends xi{constructor(e,t=Hn,n=Mi,s,r,a=wt,l=wt,o,c=Qn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},kr=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vn=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(d,2));function p(_,g,x,w,E,S,R,b,m,y,B){let P=S/m,O=R/y,q=S/2,L=R/2,U=b/2,W=m+1,k=y+1,A=0,N=0,I=new H;for(let G=0;G<k;G++){let K=G*O-L;for(let ie=0;ie<W;ie++){let oe=ie*P-q;I[_]=oe*w,I[g]=K*E,I[x]=U,c.push(I.x,I.y,I.z),I[_]=0,I[g]=0,I[x]=b>0?1:-1,u.push(I.x,I.y,I.z),d.push(ie/m),d.push(1-G/y),A+=1}}for(let G=0;G<y;G++)for(let K=0;K<m;K++){let ie=h+K+W*G,oe=h+K+W*(G+1),Y=h+(K+1)+W*(G+1),F=h+(K+1)+W*G;o.push(ie,oe,F),o.push(oe,Y,F),N+=6}l.addGroup(f,N,B),f+=N,h+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gr=class i extends vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],o=[],c=new H,u=new be;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,o.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vr=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,_=[],g=n/2,x=0;w(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2));function w(){let S=new H,R=new H,b=0,m=(t-e)/n;for(let y=0;y<=r;y++){let B=[],P=y/r,O=P*(t-e)+e;for(let q=0;q<=s;q++){let L=q/s,U=L*o+l,W=Math.sin(U),k=Math.cos(U);R.x=O*W,R.y=-P*n+g,R.z=O*k,d.push(R.x,R.y,R.z),S.set(W,m,k).normalize(),h.push(S.x,S.y,S.z),f.push(L,1-P),B.push(p++)}_.push(B)}for(let y=0;y<s;y++)for(let B=0;B<r;B++){let P=_[B][y],O=_[B+1][y],q=_[B+1][y+1],L=_[B][y+1];(e>0||B!==0)&&(u.push(P,O,L),b+=3),(t>0||B!==r-1)&&(u.push(O,q,L),b+=3)}c.addGroup(x,b,0),x+=b}function E(S){let R=p,b=new be,m=new H,y=0,B=S===!0?e:t,P=S===!0?1:-1;for(let q=1;q<=s;q++)d.push(0,g*P,0),h.push(0,P,0),f.push(.5,.5),p++;let O=p;for(let q=0;q<=s;q++){let U=q/s*o+l,W=Math.cos(U),k=Math.sin(U);m.x=B*k,m.y=g*P,m.z=B*W,d.push(m.x,m.y,m.z),h.push(0,P,0),b.x=W*.5+.5,b.y=k*.5*P+.5,f.push(b.x,b.y),p++}for(let q=0;q<s;q++){let L=R+q,U=O+q;S===!0?u.push(U,U+1,L):u.push(U+1,U,L),y+=3}c.addGroup(x,y,S===!0?1:2),x+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new be:new H);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],a=[],l=new H,o=new gt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(o.makeRotationAxis(l,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xs=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=o-this.aX,f=c-this.aY;o=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uo=class extends Xs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mu(){let i=0,e=0,t=0,n=0;function s(r,a,l,o){i=r,e=l,t=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,u,d){let h=(a-r)/c-(l-r)/(c+u)+(l-a)/u,f=(l-a)/u-(o-a)/(u+d)+(o-l)/d;h*=u,f*=u,s(a,l,h,f)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var Ch=new H,Rh=new H,Nc=new Mu,Lc=new Mu,Dc=new Mu,Ys=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(Rh.subVectors(s[0],s[1]).add(s[0]),c=Rh);let d=s[l%r],h=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(Ch.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ch),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Nc.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,_,g),Lc.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,_,g),Dc.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Lc.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Dc.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Nc.calc(o),Lc.calc(o),Dc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ph(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,o=i*l;return(2*t-2*n+r+a)*o+(-3*t+3*n-2*r-a)*l+r*i+t}function op(i,e){let t=1-i;return t*t*e}function lp(i,e){return 2*(1-i)*i*e}function cp(i,e){return i*i*e}function Er(i,e,t,n){return op(i,e)+lp(i,t)+cp(i,n)}function up(i,e){let t=1-i;return t*t*t*e}function hp(i,e){let t=1-i;return 3*t*t*i*e}function fp(i,e){return 3*(1-i)*i*i*e}function dp(i,e){return i*i*i*e}function Cr(i,e,t,n,s){return up(i,e)+hp(i,t)+fp(i,n)+dp(i,s)}var Hr=class extends Sn{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Cr(e,s.x,r.x,a.x,l.x),Cr(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fo=class extends Sn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Cr(e,s.x,r.x,a.x,l.x),Cr(e,s.y,r.y,a.y,l.y),Cr(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wr=class extends Sn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends Sn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends Sn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends Sn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y),Er(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Ph(l,o.x,c.x,u.x,d.x),Ph(l,o.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Bo=Object.freeze({__proto__:null,ArcCurve:Uo,CatmullRomCurve3:Ys,CubicBezierCurve:Hr,CubicBezierCurve3:Fo,EllipseCurve:Xs,LineCurve:Wr,LineCurve3:Oo,QuadraticBezierCurve:qr,QuadraticBezierCurve3:Xr,SplineCurve:Yr}),zo=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let u=o[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Bo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Zr=class extends zo{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wr(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new qr(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new Hr(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Yr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,o){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,l,o),this}absellipse(e,t,n,s,r,a,l,o){let c=new Xs(e,t,n,s,r,a,l,o);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zs=class extends Zr{constructor(e){super(e),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Zr().fromJSON(s))}return this}};function pp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Cf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=_p(i,e,r,t)),i.length>80*t){l=i[0],o=i[1];let u=l,d=o;for(let h=t;h<s;h+=t){let f=i[h],p=i[h+1];f<l&&(l=f),p<o&&(o=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-l,d-o),c=c!==0?32767/c:0}return Jr(r,a,t,l,o,c,0),a}function Cf(i,e,t,n,s){let r;if(s===Pp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ih(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ih(a/n|0,i[a],i[a+1],r);return r&&Js(r,r.next)&&(Kr(r),r=r.next),r}function ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Js(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Kr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Jr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&wp(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?gp(i,n,s,r):mp(i)){e.push(o.i,i.i,c.i),Kr(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=vp(ns(i),e),Jr(i,e,t,n,s,r,2)):a===2&&xp(i,e,t,n,s,r):Jr(ns(i),e,t,n,s,r,1);break}}}function mp(i){let e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,o=t.y,c=n.y,u=Math.min(s,r,a),d=Math.min(l,o,c),h=Math.max(s,r,a),f=Math.max(l,o,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&Tr(s,l,r,o,a,c,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function gp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ot(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(l,o,c),p=Math.min(u,d,h),_=Math.max(l,o,c),g=Math.max(u,d,h),x=Gc(f,p,e,t,n),w=Gc(_,g,e,t,n),E=i.prevZ,S=i.nextZ;for(;E&&E.z>=x&&S&&S.z<=w;){if(E.x>=f&&E.x<=_&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&Tr(l,u,o,d,c,h,E.x,E.y)&&Ot(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Tr(l,u,o,d,c,h,S.x,S.y)&&Ot(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=x;){if(E.x>=f&&E.x<=_&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&Tr(l,u,o,d,c,h,E.x,E.y)&&Ot(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=w;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Tr(l,u,o,d,c,h,S.x,S.y)&&Ot(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function vp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Js(n,s)&&Pf(n,t,t.next,s)&&$r(n,s)&&$r(s,n)&&(e.push(n.i,t.i,s.i),Kr(t),Kr(t.next),t=i=s),t=t.next}while(t!==i);return ns(t)}function xp(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Ep(a,l)){let o=If(a,l);a=ns(a,a.next),o=ns(o,o.next),Jr(a,e,t,n,s,r,0),Jr(o,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function _p(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,o=r<a-1?e[r+1]*n:i.length,c=Cf(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(Tp(c))}s.sort(yp);for(let r=0;r<s.length;r++)t=Mp(s[r],t);return t}function yp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Mp(i,e){let t=Sp(i,e);if(!t)return e;let n=If(t,i);return ns(n,n.next),ns(t,t.next)}function Sp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Js(i,t))return t;do{if(Js(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&Rf(s<c?n:r,s,o,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);$r(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&bp(a,t)))&&(a=t,u=d)}t=t.next}while(t!==l);return a}function bp(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function wp(i,e,t,n){let s=i;do s.z===0&&(s.z=Gc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ap(s)}function Ap(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Gc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Tp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rf(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function Tr(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&Rf(i,e,t,n,s,r,a,l)}function Ep(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Cp(i,e)&&($r(i,e)&&$r(e,i)&&Rp(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||Js(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Js(i,e){return i.x===e.x&&i.y===e.y}function Pf(i,e,t,n){let s=co(Ot(i,e,t)),r=co(Ot(i,e,n)),a=co(Ot(t,n,i)),l=co(Ot(t,n,e));return!!(s!==r&&a!==l||s===0&&lo(i,t,e)||r===0&&lo(i,n,e)||a===0&&lo(t,i,n)||l===0&&lo(t,e,n))}function lo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function co(i){return i>0?1:i<0?-1:0}function Cp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Pf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $r(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function Rp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function If(i,e){let t=Vc(i.i,i.x,i.y),n=Vc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ih(i,e,t,n){let s=Vc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Hc=class{static triangulate(e,t,n=2){return pp(e,t,n)}},Qi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Nh(e),Lh(n,e);let a=e.length;t.forEach(Nh);for(let o=0;o<t.length;o++)s.push(a),a+=t[o].length,Lh(n,t[o]);let l=Hc.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function Nh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Lh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qr=class i extends vt{constructor(e=new Zs([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:Ip,E,S=!1,R,b,m,y;if(x){E=x.getSpacedPoints(u),S=!0,h=!1;let ee=x.isCatmullRomCurve3?x.closed:!1;R=x.computeFrenetFrames(u,ee),b=new H,m=new H,y=new H}h||(g=0,f=0,p=0,_=0);let B=l.extractPoints(c),P=B.shape,O=B.holes;!Qi.isClockWise(P)&&(P=P.reverse());for(let ee=0,pe=O.length;ee<pe;ee++){let ve=O[ee];Qi.isClockWise(ve)&&(O[ee]=ve.reverse())}function L(ee){let ve=10000000000000001e-36,z=ee[0];for(let Q=1;Q<=ee.length;Q++){let ne=Q%ee.length,se=ee[ne],_e=se.x-z.x,ze=se.y-z.y,Se=_e*_e+ze*ze,D=Math.max(Math.abs(se.x),Math.abs(se.y),Math.abs(z.x),Math.abs(z.y)),He=ve*D*D;if(Se<=He){ee.splice(ne,1),Q--;continue}z=se}}L(P),O.forEach(L);let U=O.length,W=P;for(let ee=0;ee<U;ee++){let pe=O[ee];P=P.concat(pe)}function k(ee,pe,ve){return pe||tt("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(pe,ve)}let A=P.length;function N(ee,pe,ve){let z,Q,ne,se=ee.x-pe.x,_e=ee.y-pe.y,ze=ve.x-ee.x,Se=ve.y-ee.y,D=se*se+_e*_e,He=se*Se-_e*ze;if(Math.abs(He)>Number.EPSILON){let le=Math.sqrt(D),me=Math.sqrt(ze*ze+Se*Se),$=pe.x-_e/le,Me=pe.y+se/le,xe=ve.x-Se/me,ye=ve.y+ze/me,C=((xe-$)*Se-(ye-Me)*ze)/(se*Se-_e*ze);z=$+se*C-ee.x,Q=Me+_e*C-ee.y;let M=z*z+Q*Q;if(M<=2)return new be(z,Q);ne=Math.sqrt(M/2)}else{let le=!1;se>Number.EPSILON?ze>Number.EPSILON&&(le=!0):se<-Number.EPSILON?ze<-Number.EPSILON&&(le=!0):Math.sign(_e)===Math.sign(Se)&&(le=!0),le?(z=-_e,Q=se,ne=Math.sqrt(D)):(z=se,Q=_e,ne=Math.sqrt(D/2))}return new be(z/ne,Q/ne)}let I=[];for(let ee=0,pe=W.length,ve=pe-1,z=ee+1;ee<pe;ee++,ve++,z++)ve===pe&&(ve=0),z===pe&&(z=0),I[ee]=N(W[ee],W[ve],W[z]);let G=[],K,ie=I.concat();for(let ee=0,pe=U;ee<pe;ee++){let ve=O[ee];K=[];for(let z=0,Q=ve.length,ne=Q-1,se=z+1;z<Q;z++,ne++,se++)ne===Q&&(ne=0),se===Q&&(se=0),K[z]=N(ve[z],ve[ne],ve[se]);G.push(K),ie=ie.concat(K)}let oe;if(g===0)oe=Qi.triangulateShape(W,O);else{let ee=[],pe=[];for(let ve=0;ve<g;ve++){let z=ve/g,Q=f*Math.cos(z*Math.PI/2),ne=p*Math.sin(z*Math.PI/2)+_;for(let se=0,_e=W.length;se<_e;se++){let ze=k(W[se],I[se],ne);fe(ze.x,ze.y,-Q),z===0&&ee.push(ze)}for(let se=0,_e=U;se<_e;se++){let ze=O[se];K=G[se];let Se=[];for(let D=0,He=ze.length;D<He;D++){let le=k(ze[D],K[D],ne);fe(le.x,le.y,-Q),z===0&&Se.push(le)}z===0&&pe.push(Se)}}oe=Qi.triangulateShape(ee,pe)}let Y=oe.length,F=p+_;for(let ee=0;ee<A;ee++){let pe=h?k(P[ee],ie[ee],F):P[ee];S?(m.copy(R.normals[0]).multiplyScalar(pe.x),b.copy(R.binormals[0]).multiplyScalar(pe.y),y.copy(E[0]).add(m).add(b),fe(y.x,y.y,y.z)):fe(pe.x,pe.y,0)}for(let ee=1;ee<=u;ee++)for(let pe=0;pe<A;pe++){let ve=h?k(P[pe],ie[pe],F):P[pe];S?(m.copy(R.normals[ee]).multiplyScalar(ve.x),b.copy(R.binormals[ee]).multiplyScalar(ve.y),y.copy(E[ee]).add(m).add(b),fe(y.x,y.y,y.z)):fe(ve.x,ve.y,d/u*ee)}for(let ee=g-1;ee>=0;ee--){let pe=ee/g,ve=f*Math.cos(pe*Math.PI/2),z=p*Math.sin(pe*Math.PI/2)+_;for(let Q=0,ne=W.length;Q<ne;Q++){let se=k(W[Q],I[Q],z);fe(se.x,se.y,d+ve)}for(let Q=0,ne=O.length;Q<ne;Q++){let se=O[Q];K=G[Q];for(let _e=0,ze=se.length;_e<ze;_e++){let Se=k(se[_e],K[_e],z);S?fe(Se.x,Se.y+E[u-1].y,E[u-1].x+ve):fe(Se.x,Se.y,d+ve)}}}V(),Z();function V(){let ee=s.length/3;if(h){let pe=0,ve=A*pe;for(let z=0;z<Y;z++){let Q=oe[z];Te(Q[2]+ve,Q[1]+ve,Q[0]+ve)}pe=u+g*2,ve=A*pe;for(let z=0;z<Y;z++){let Q=oe[z];Te(Q[0]+ve,Q[1]+ve,Q[2]+ve)}}else{for(let pe=0;pe<Y;pe++){let ve=oe[pe];Te(ve[2],ve[1],ve[0])}for(let pe=0;pe<Y;pe++){let ve=oe[pe];Te(ve[0]+A*u,ve[1]+A*u,ve[2]+A*u)}}n.addGroup(ee,s.length/3-ee,0)}function Z(){let ee=s.length/3,pe=0;te(W,pe),pe+=W.length;for(let ve=0,z=O.length;ve<z;ve++){let Q=O[ve];te(Q,pe),pe+=Q.length}n.addGroup(ee,s.length/3-ee,1)}function te(ee,pe){let ve=ee.length;for(;--ve>=0;){let z=ve,Q=ve-1;Q<0&&(Q=ee.length-1);for(let ne=0,se=u+g*2;ne<se;ne++){let _e=A*ne,ze=A*(ne+1),Se=pe+z+_e,D=pe+Q+_e,He=pe+Q+ze,le=pe+z+ze;Pe(Se,D,He,le)}}}function fe(ee,pe,ve){o.push(ee),o.push(pe),o.push(ve)}function Te(ee,pe,ve){De(ee),De(pe),De(ve);let z=s.length/3,Q=w.generateTopUV(n,s,z-3,z-2,z-1);Ve(Q[0]),Ve(Q[1]),Ve(Q[2])}function Pe(ee,pe,ve,z){De(ee),De(pe),De(z),De(pe),De(ve),De(z);let Q=s.length/3,ne=w.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);Ve(ne[0]),Ve(ne[1]),Ve(ne[3]),Ve(ne[1]),Ve(ne[2]),Ve(ne[3])}function De(ee){s.push(o[ee*3+0]),s.push(o[ee*3+1]),s.push(o[ee*3+2])}function Ve(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Np(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bo[s.type]().fromJSON(s)),new i(n,e.options)}},Ip={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],o=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new be(r,a),new be(l,o),new be(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],x=e[r*3+2];return Math.abs(l-u)<Math.abs(a-c)?[new be(a,1-o),new be(c,1-d),new be(h,1-p),new be(_,1-x)]:[new be(l,1-o),new be(u,1-d),new be(f,1-p),new be(g,1-x)]}};function Np(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zt=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,u=o+1,d=e/l,h=t/o,f=[],p=[],_=[],g=[];for(let x=0;x<u;x++){let w=x*h-a;for(let E=0;E<c;E++){let S=E*d-r;p.push(S,-w,0),_.push(0,0,1),g.push(E/l),g.push(1-x/o)}}for(let x=0;x<o;x++)for(let w=0;w<l;w++){let E=w+c*x,S=w+c*(x+1),R=w+1+c*(x+1),b=w+1+c*x;f.push(E,S,b),f.push(S,R,b)}this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _i=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,u=[],d=new H,h=new H,f=[],p=[],_=[],g=[];for(let x=0;x<=n;x++){let w=[],E=x/n,S=a+E*l,R=e*Math.cos(S),b=Math.sqrt(e*e-R*R),m=0;x===0&&a===0?m=.5/t:x===n&&o===Math.PI&&(m=-.5/t);for(let y=0;y<=t;y++){let B=y/t,P=s+B*r;d.x=-b*Math.cos(P),d.y=R,d.z=b*Math.sin(P),p.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),g.push(B+m,1-E),w.push(c++)}u.push(w)}for(let x=0;x<n;x++)for(let w=0;w<t;w++){let E=u[x][w+1],S=u[x][w],R=u[x+1][w],b=u[x+1][w+1];(x!==0||a>0)&&f.push(E,S,b),(x!==n-1||o<Math.PI)&&f.push(S,R,b)}this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $s=class i extends vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],u=[],d=[],h=new H,f=new H,p=new H;for(let _=0;_<=n;_++){let g=a+_/n*l;for(let x=0;x<=s;x++){let w=x/s*r;f.x=(e+t*Math.cos(g))*Math.cos(w),f.y=(e+t*Math.cos(g))*Math.sin(w),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),h.x=e*Math.cos(w),h.y=e*Math.sin(w),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(x/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let x=(s+1)*_+g-1,w=(s+1)*(_-1)+g-1,E=(s+1)*(_-1)+g,S=(s+1)*_+g;o.push(x,w,S),o.push(w,E,S)}this.setIndex(o),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var jr=class i extends vt{constructor(e=new Xr(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new H,o=new H,c=new be,u=new H,d=[],h=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2));function _(){for(let E=0;E<t;E++)g(E);g(r===!1?t:0),w(),x()}function g(E){u=e.getPointAt(E/t,u);let S=a.normals[E],R=a.binormals[E];for(let b=0;b<=s;b++){let m=b/s*Math.PI*2,y=Math.sin(m),B=-Math.cos(m);o.x=B*S.x+y*R.x,o.y=B*S.y+y*R.y,o.z=B*S.z+y*R.z,o.normalize(),h.push(o.x,o.y,o.z),l.x=u.x+n*o.x,l.y=u.y+n*o.y,l.z=u.z+n*o.z,d.push(l.x,l.y,l.z)}}function x(){for(let E=1;E<=t;E++)for(let S=1;S<=s;S++){let R=(s+1)*(E-1)+(S-1),b=(s+1)*E+(S-1),m=(s+1)*E+S,y=(s+1)*(E-1)+S;p.push(R,b,y),p.push(b,m,y)}}function w(){for(let E=0;E<=t;E++)for(let S=0;S<=s;S++)c.x=E/t,c.y=S/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Bo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Dh(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Dh(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=cs(i[t]);for(let s in n)e[s]=n[s]}return e}function Dh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Su(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Nf={clone:cs,merge:on},Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=Lp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(s.value);break;case"v2":this.uniforms[n].value=new be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ko=class extends Mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yi=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},is=class extends yi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return En('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){En('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Go=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vo=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ho=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Bc:r=e,l=2*t-n;break;case zc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Bc:a=e,o=2*n-t;break;case zc:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,g=_*p,x=-h*g+2*h*_-h*p,w=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*p+1,E=(-1-f)*g+(1.5+f)*_+.5*p,S=f*g-f*_;for(let R=0;R!==l;++R)r[R]=x*a[u+R]+w*a[c+R]+E*a[o+R]+S*a[d+R];return r}},Wo=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==l;++h)r[h]=a[c+h]*d+a[o+h]*u;return r}},qo=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xo=class extends Ui{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),_=1-p;for(let g=0;g!==l;++g)r[g]=a[c+g]*_+a[o+g]*p;return r}let h=l*2,f=e-1;for(let p=0;p!==l;++p){let _=a[c+p],g=a[o+p],x=f*h+p*2,w=d[x],E=d[x+1],S=e*h+p*2,R=u[S],b=u[S+1],m=Op(n,t,w,R,s);r[p]=Lf(m,_,E,b,g)}return r}};function Lf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Fp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Op(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Lf(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Fp(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ps(t,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ps(e.times,Array),values:Ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),uo(e.settings)&&(n.settings={inTangents:Ps(e.settings.inTangents,Array),outTangents:Ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case To:t=this.InterpolantFactoryMethodLinear;break;case mo:t=this.InterpolantFactoryMethodSmooth;break;case Fc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;uo(this.settings)&&(Uh(this.settings.inTangents,e),Uh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;uo(this.settings)&&(Fh(this.settings.inTangents,e),Fh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){tt("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){tt("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&zd(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mo,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)o=!0;else{let d=l*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let _=t[d+p];if(_!==t[h+p]||_!==t[f+p]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let d=l*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=To;var Fi=class extends bn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Rr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Yo.prototype.ValueTypeName="color";var Zo=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Zo.prototype.ValueTypeName="number";var Jo=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)ei.slerpFlat(r,0,a,c-l,a,c,o);return r}},ea=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends bn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Rr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};$o.prototype.ValueTypeName="vector";var Ko=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new Ko,Qo=class{constructor(e){this.manager=e!==void 0?e:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},na=class extends ta{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Uc=new gt,Oh=new H,Bh=new H,jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oh),Bh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Uc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Us||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ho=new H,fo=new ei,$n=new H,ia=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ho,fo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,fo,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ho,fo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,fo,$n.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ii=new H,zh=new be,kh=new be,Ft=class extends ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,zh,kh),t.subVectors(kh,zh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var sa=class extends ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wc=class extends jo{constructor(){super(new sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Wc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Is=-90,Ns=1,Ks=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Is,Ns,e,t);s.layers=this.layers,this.add(s);let r=new Ft(Is,Ns,e,t);r.layers=this.layers,this.add(r);let a=new Ft(Is,Ns,e,t);a.layers=this.layers,this.add(a);let l=new Ft(Is,Ns,e,t);l.layers=this.layers,this.add(l);let o=new Ft(Is,Ns,e,t);o.layers=this.layers,this.add(o);let c=new Ft(Is,Ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},el=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bu="\\[\\]\\.:\\/",Bp=new RegExp("["+bu+"]","g"),wu="[^"+bu+"]",zp="[^"+bu.replace("\\.","")+"]",kp=/((?:WC+[\/:])*)/.source.replace("WC",wu),Gp=/(WCOD+)?/.source.replace("WCOD",zp),Vp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),Hp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),Wp=new RegExp("^"+kp+Gp+Vp+Hp+"$"),qp=["material","materials","bones","map"],po=["__proto__","constructor","prototype"],qc=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bp,"")}static parseTrackName(e){let t=Wp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(po.includes(n)||po.includes(t.objectIndex)||po.includes(s)||po.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=qc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kx=new Float32Array(1);var Gh=new gt,aa=class{constructor(e,t,n=0,s=1/0){this.ray=new ji(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gh),this}intersectObject(e,t=!0,n=[]){return Xc(e,this,n,t),n.sort(Vh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xc(e[s],this,n,t);return n.sort(Vh),n}};function Vh(i,e){return i.distance-e.distance}function Xc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Xc(r[a],e,t,!0)}}var Pu=class Pu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Pu.prototype.isMatrix2=!0;var Yc=Pu;function Au(i,e,t,n){let s=Xp(n);switch(t){case fu:return i*e;case ll:return i*e/s.components*s.byteLength;case cl:return i*e/s.components*s.byteLength;case zi:return i*e*2/s.components*s.byteLength;case ul:return i*e*2/s.components*s.byteLength;case du:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case hl:return i*e*4/s.components*s.byteLength;case fa:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:case ml:return Math.max(i,16)*Math.max(e,8)/4;case fl:case pl:return Math.max(i,8)*Math.max(e,8)/2;case gl:case vl:case _l:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xl:case ga:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fl:case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case va:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xp(i){switch(i){case vn:case lu:return{byteLength:1,components:1};case er:case cu:case Wn:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case Hn:case rl:case pn:return{byteLength:4,components:1};case uu:case hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qp(i){let e=new WeakMap;function t(o,c){let u=o.array,d=o.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),o.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,o),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let _=h[f],g=h[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let p=0,_=h.length;p<_;p++){let g=h[p];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rm=`#ifdef USE_AOMAP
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
#endif`,am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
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
#endif`,lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,dm=`#ifdef USE_BUMPMAP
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sm=`#define PI 3.141592653589793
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
} // validated`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zm=`#ifdef USE_GRADIENTMAP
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
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#include <lightprobes_pars_fragment>`,Wm=`#ifdef USE_ANISOTROPY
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
#endif`,qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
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
}`,Km=`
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lg=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Og=`float getShadowMask() {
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
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jg=`uniform sampler2D t2D;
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
}`,e0=`varying vec3 vWorldDirection;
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`#include <common>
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
}`,r0=`#if DEPTH_PACKING == 3200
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
}`,a0=`#define DISTANCE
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
}`,o0=`#define DISTANCE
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`uniform float scale;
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
}`,f0=`#include <common>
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
}`,p0=`#define LAMBERT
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
}`,m0=`#define LAMBERT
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
}`,g0=`#define MATCAP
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
}`,v0=`#define MATCAP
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
}`,x0=`#define NORMAL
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
}`,_0=`#define NORMAL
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
}`,y0=`#define PHONG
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
}`,S0=`#define STANDARD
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
}`,b0=`#define STANDARD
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
}`,w0=`#define TOON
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
}`,A0=`#define TOON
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
}`,T0=`uniform float size;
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
}`,E0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,R0=`uniform vec3 color;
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
}`,P0=`uniform float rotation;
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
}`,I0=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:jp,alphahash_pars_fragment:em,alphamap_fragment:tm,alphamap_pars_fragment:nm,alphatest_fragment:im,alphatest_pars_fragment:sm,aomap_fragment:rm,aomap_pars_fragment:am,batching_pars_vertex:om,batching_vertex:lm,begin_vertex:cm,beginnormal_vertex:um,bsdfs:hm,iridescence_fragment:fm,bumpmap_pars_fragment:dm,clipping_planes_fragment:pm,clipping_planes_pars_fragment:mm,clipping_planes_pars_vertex:gm,clipping_planes_vertex:vm,color_fragment:xm,color_pars_fragment:_m,color_pars_vertex:ym,color_vertex:Mm,common:Sm,defaultnormal_vertex:bm,displacementmap_pars_vertex:wm,displacementmap_vertex:Am,emissivemap_fragment:Tm,emissivemap_pars_fragment:Em,colorspace_fragment:Cm,colorspace_pars_fragment:Rm,envmap_fragment:Pm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Nm,envmap_pars_vertex:Lm,envmap_physical_pars_fragment:Wm,envmap_vertex:Dm,fog_vertex:Um,fog_pars_vertex:Fm,fog_fragment:Om,fog_pars_fragment:Bm,gradientmap_pars_fragment:zm,lightmap_pars_fragment:km,lights_lambert_fragment:Gm,lights_lambert_pars_fragment:Vm,lights_pars_begin:Hm,lights_toon_fragment:qm,lights_toon_pars_fragment:Xm,lights_phong_fragment:Ym,lights_phong_pars_fragment:Zm,lights_physical_fragment:Jm,lights_physical_pars_fragment:$m,lights_fragment_begin:Km,lights_fragment_maps:Qm,lights_fragment_end:jm,lightprobes_pars_fragment:eg,logdepthbuf_fragment:tg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:sg,map_fragment:rg,map_pars_fragment:ag,map_particle_fragment:og,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:ug,morphinstance_vertex:hg,morphcolor_vertex:fg,morphnormal_vertex:dg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:vg,normal_pars_fragment:xg,normal_pars_vertex:_g,normal_vertex:yg,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:bg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Ag,opaque_fragment:Tg,packing:Eg,premultiplied_alpha_fragment:Cg,project_vertex:Rg,dithering_fragment:Pg,dithering_pars_fragment:Ig,roughnessmap_fragment:Ng,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Ug,shadowmap_vertex:Fg,shadowmask_pars_fragment:Og,skinbase_vertex:Bg,skinning_pars_vertex:zg,skinning_vertex:kg,skinnormal_vertex:Gg,specularmap_fragment:Vg,specularmap_pars_fragment:Hg,tonemapping_fragment:Wg,tonemapping_pars_fragment:qg,transmission_fragment:Xg,transmission_pars_fragment:Yg,uv_pars_fragment:Zg,uv_pars_vertex:Jg,uv_vertex:$g,worldpos_vertex:Kg,background_vert:Qg,background_frag:jg,backgroundCube_vert:e0,backgroundCube_frag:t0,cube_vert:n0,cube_frag:i0,depth_vert:s0,depth_frag:r0,distance_vert:a0,distance_frag:o0,equirect_vert:l0,equirect_frag:c0,linedashed_vert:u0,linedashed_frag:h0,meshbasic_vert:f0,meshbasic_frag:d0,meshlambert_vert:p0,meshlambert_frag:m0,meshmatcap_vert:g0,meshmatcap_frag:v0,meshnormal_vert:x0,meshnormal_frag:_0,meshphong_vert:y0,meshphong_frag:M0,meshphysical_vert:S0,meshphysical_frag:b0,meshtoon_vert:w0,meshtoon_frag:A0,points_vert:T0,points_frag:E0,shadow_vert:C0,shadow_frag:R0,sprite_vert:P0,sprite_frag:I0},ya=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:ss});r.uniforms.tEquirect.value=t;let a=new je(s,r),l=t.minFilter;return t.minFilter===os&&(t.minFilter=Vt),new Ks(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Yl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new je(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mi||e.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zl(i,e,t){return new ya(i,{minFilter:os,generateMipmaps:e,type:Wn,colorSpace:Pr,depthBuffer:t})}function ir(i,e,t){return new Mt({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:dn,blending:ss,depthTest:!1,depthWrite:!1})}function Uf(i){return ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ff(i){return ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var N0=256,Of=256,L0=512,Lu=class{constructor(e){this._cubeMapGenerator=new Yl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Hl(6/r),16),N0),l=Math.min(2*a,Of),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Zl(a,!1,!1),n.texture.minFilter=Vt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=D0());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/l),h.sourceSize.value=l,h.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Mi||e.mapping===Bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Hl(s),Of),L0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function D0(){return ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ge={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},oi={basic:{uniforms:on([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:on([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:on([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:on([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:on([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new it(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:on([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:on([Ge.points,Ge.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:on([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:on([Ge.common,Ge.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:on([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:on([Ge.sprite,Ge.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:on([Ge.common,Ge.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:on([Ge.lights,Ge.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};oi.physical={uniforms:on([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var ql={r:0,b:0,g:0},U0=new gt,id=new rt;id.set(-1,0,0,0,1,0,0,0,1);function F0(i,e,t,n,s,r){let a=new it(0),l=s===!0?0:1,o,c,u=null,d=0,h=null,f=new WeakMap,p=null;function _(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let m=b.mapping;(m===Mi||m===Bi||m===ua||m===ha)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(R):b=e.get(b)}return b}function g(R){let b=R.background,m=f.get(R);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(R,m));let y=R.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==y){let B=b.image;if(!(B&&(b.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;p===null&&(p=new Lu(i)),m.renderTarget=p.fromTexture(b,y,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function x(R){let b=!1,m=_(R);m===null?E(a,l):m&&m.isColor&&(E(m,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(R,b){let m=_(b);m&&m.isCubeTexture?(c===void 0&&(c=new je(new Vn(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:cs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,B,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U0.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(id),c.material.toneMapped=mt.getTransfer(m.colorSpace)!==At,(u!==m||d!==m.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=m,d=m.version,h=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new je(new zt(2,2),new Mt({name:"BackgroundMaterial",uniforms:cs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=mt.getTransfer(m.colorSpace)!==At,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||d!==m.version||h!==i.toneMapping)&&(o.material.needsUpdate=!0,u=m,d=m.version,h=i.toneMapping),o.layers.enableAll(),R.unshift(o,o.geometry,o.material,0,0,null))}function E(R,b){R.getRGB(ql,Su(i)),t.buffers.color.setClear(ql.r,ql.g,ql.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),l=b,E(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,E(a,l)},render:x,addToRenderList:w,dispose:S}}function O0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function l(O,q,L,U,W){let k=!1,A=d(O,U,L,q);r!==A&&(r=A,c(r.object)),k=f(O,U,L,W),k&&p(O,U,L,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,S(O,q,L,U),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function o(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function u(O){return i.deleteVertexArray(O)}function d(O,q,L,U){let W=U.wireframe===!0,k=n[q.id];k===void 0&&(k={},n[q.id]=k);let A=O.isInstancedMesh===!0?O.id:0,N=k[A];N===void 0&&(N={},k[A]=N);let I=N[L.id];I===void 0&&(I={},N[L.id]=I);let G=I[W];return G===void 0&&(G=h(o()),I[W]=G),G}function h(O){let q=[],L=[],U=[];for(let W=0;W<t;W++)q[W]=0,L[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:L,attributeDivisors:U,object:O,attributes:{},index:null}}function f(O,q,L,U){let W=r.attributes,k=q.attributes,A=0,N=L.getAttributes();for(let I in N)if(N[I].location>=0){let K=W[I],ie=k[I];if(ie===void 0&&(I==="instanceMatrix"&&O.instanceMatrix&&(ie=O.instanceMatrix),I==="instanceColor"&&O.instanceColor&&(ie=O.instanceColor)),K===void 0||K.attribute!==ie||ie&&K.data!==ie.data)return!0;A++}return r.attributesNum!==A||r.index!==U}function p(O,q,L,U){let W={},k=q.attributes,A=0,N=L.getAttributes();for(let I in N)if(N[I].location>=0){let K=k[I];K===void 0&&(I==="instanceMatrix"&&O.instanceMatrix&&(K=O.instanceMatrix),I==="instanceColor"&&O.instanceColor&&(K=O.instanceColor));let ie={};ie.attribute=K,K&&K.data&&(ie.data=K.data),W[I]=ie,A++}r.attributes=W,r.attributesNum=A,r.index=U}function _(){let O=r.newAttributes;for(let q=0,L=O.length;q<L;q++)O[q]=0}function g(O){x(O,0)}function x(O,q){let L=r.newAttributes,U=r.enabledAttributes,W=r.attributeDivisors;L[O]=1,U[O]===0&&(i.enableVertexAttribArray(O),U[O]=1),W[O]!==q&&(i.vertexAttribDivisor(O,q),W[O]=q)}function w(){let O=r.newAttributes,q=r.enabledAttributes;for(let L=0,U=q.length;L<U;L++)q[L]!==O[L]&&(i.disableVertexAttribArray(L),q[L]=0)}function E(O,q,L,U,W,k,A){A===!0?i.vertexAttribIPointer(O,q,L,W,k):i.vertexAttribPointer(O,q,L,U,W,k)}function S(O,q,L,U){_();let W=U.attributes,k=L.getAttributes(),A=q.defaultAttributeValues;for(let N in k){let I=k[N];if(I.location>=0){let G=W[N];if(G===void 0&&(N==="instanceMatrix"&&O.instanceMatrix&&(G=O.instanceMatrix),N==="instanceColor"&&O.instanceColor&&(G=O.instanceColor)),G!==void 0){let K=G.normalized,ie=G.itemSize,oe=e.get(G);if(oe===void 0)continue;let Y=oe.buffer,F=oe.type,V=oe.bytesPerElement,Z=F===i.INT||F===i.UNSIGNED_INT||G.gpuType===rl;if(G.isInterleavedBufferAttribute){let te=G.data,fe=te.isInterleavedBuffer===!0?te.stride:te.itemSize,Te=G.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let Pe=0;Pe<I.locationSize;Pe++)x(I.location+Pe,te.meshPerAttribute);O.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Pe=0;Pe<I.locationSize;Pe++)g(I.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Pe=0;Pe<I.locationSize;Pe++)E(I.location+Pe,ie/I.locationSize,F,K,fe*V,(Te+ie/I.locationSize*Pe)*V,Z)}else{if(G.isInstancedBufferAttribute){for(let te=0;te<I.locationSize;te++)x(I.location+te,G.meshPerAttribute);O.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let te=0;te<I.locationSize;te++)g(I.location+te);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let te=0;te<I.locationSize;te++)E(I.location+te,ie/I.locationSize,F,K,ie*V,ie/I.locationSize*te*V,Z)}}else if(A!==void 0){let K=A[N];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(I.location,K);break;case 3:i.vertexAttrib3fv(I.location,K);break;case 4:i.vertexAttrib4fv(I.location,K);break;default:i.vertexAttrib1fv(I.location,K)}}}}w()}function R(){B();for(let O in n){let q=n[O];for(let L in q){let U=q[L];for(let W in U){let k=U[W];for(let A in k)u(k[A].object),delete k[A];delete U[W]}}delete n[O]}}function b(O){if(n[O.id]===void 0)return;let q=n[O.id];for(let L in q){let U=q[L];for(let W in U){let k=U[W];for(let A in k)u(k[A].object),delete k[A];delete U[W]}}delete n[O.id]}function m(O){for(let q in n){let L=n[q];for(let U in L){let W=L[U];if(W[O.id]===void 0)continue;let k=W[O.id];for(let A in k)u(k[A].object),delete k[A];delete W[O.id]}}}function y(O){for(let q in n){let L=n[q],U=O.isInstancedMesh===!0?O.id:0,W=L[U];if(W!==void 0){for(let k in W){let A=W[k];for(let N in A)u(A[N].object),delete A[N];delete W[k]}delete L[U],Object.keys(L).length===0&&delete n[q]}}}function B(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:B,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:w}}function B0(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,u){u!==0&&(i.drawArraysInstanced(n,o,c,u),t.update(c,n,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function z0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==qn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let y=m===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==vn&&m!==pn&&!y&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=o(c);u!==c&&(nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:S,maxSamples:R,samples:b}}function k0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new zn,l=new rt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,x=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let w=r?0:n,E=w*4,S=x.clippingState||null;o.value=S,S=u(p,h,E,f);for(let R=0;R!==E;++R)S[R]=t[R];x.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=o.value,p!==!0||g===null){let x=f+_*4,w=h.matrixWorldInverse;l.getNormalMatrix(w),(g===null||g.length<x)&&(g=new Float32Array(x));for(let E=0,S=f;E!==_;++E,S+=4)a.copy(d[E]).applyMatrix4(w,l),a.normal.toArray(g,S),g[S+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Bf=256,G0=3,V0=20,sd=256,rd=16,H0=3,W0=new H,q0=new it,nr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=W0}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,h=o.autoClearColor,f=o.autoClearDepth,p=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(q0));let g=new Ks(n,s,u);return g.position.copy(l),g.update(o,e),o.autoClear=d,o.autoClearColor=h,o.autoClearDepth=f,o.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bf,Hl(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===Bi?this._setSize(e.image.length===0?Bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Zl(e,!1,!1),n=Math.log2(e)-G0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=X0(),this._integrationMaterial=Y0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/rd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-H0)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(sd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Z0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function X0(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sd}u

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
	`)}function Y0(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rd}},`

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
	`)}function Z0(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V0}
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
	`)}function J0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===ua||f===ha)if(e.has(h)){let p=e.get(h).texture;return l(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new ya(p.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),l(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===ua||f===ha,_=f===Mi||f===Bi;if(p||_){let g=t.get(h),x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new nr(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let w=h.image;return p&&w&&w.height>0||_&&w&&o(w)?(n===null&&(n=new nr(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function l(h,f){return f===ua?h.mapping=Mi:f===ha&&(h.mapping=Bi),h}function o(h){let f=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function $0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&En("WebGLRenderer: "+n+" extension not supported."),s}}}function K0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function d(p){let _=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let w=_!==null?_.count:g.count-1,E=g.count>=65535?Vs:Gs,S=new E(Math.ceil(w/3)*6,1),R=S.array;if(_!==null){let m=_.array;x=_.version;for(let y=0,B=0;y<w;y+=3){let P=m[y+0],O=m[y+1],q=m[y+2];R[B++]=P,R[B++]=O,R[B++]=O,R[B++]=q,R[B++]=q,R[B++]=P}}else{x=g.version;for(let m=0,y=0;m<w;m+=3){let B=m+0,P=m+1,O=m+2;R[y++]=B,R[y++]=P,R[y++]=P,R[y++]=O,R[y++]=O,R[y++]=B}}S.version=x;let b=r.get(p);b&&e.remove(b),r.set(p,S)}function h(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&o(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Q0(i,e,t){let n;function s(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let g=0;g<f;g++)_+=h[g];t.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function j0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ev(i,e,t){let n=new WeakMap,s=new yt;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(l);if(h===void 0||h.count!==d){let B=function(){m.dispose(),n.delete(l),l.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],w=l.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),_===!0&&(E=3);let S=l.attributes.position.count*E,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*R*4*d),m=new Dr(b,S,R,d);m.type=pn,m.needsUpdate=!0;let y=E*4;for(let P=0;P<d;P++){let O=g[P],q=x[P],L=w[P],U=S*R*4*P;for(let W=0;W<O.count;W++){let k=W*y;f===!0&&(s.fromBufferAttribute(O,W),b[U+k+0]=s.x,b[U+k+1]=s.y,b[U+k+2]=s.z,b[U+k+3]=0),p===!0&&(s.fromBufferAttribute(q,W),b[U+k+4]=s.x,b[U+k+5]=s.y,b[U+k+6]=s.z,b[U+k+7]=0),_===!0&&(s.fromBufferAttribute(L,W),b[U+k+8]=s.x,b[U+k+9]=s.y,b[U+k+10]=s.z,b[U+k+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:m,size:new be(S,R)},n.set(l,h),l.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function tv(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}var nv={[jc]:"LINEAR_TONE_MAPPING",[eu]:"REINHARD_TONE_MAPPING",[tu]:"CINEON_TONE_MAPPING",[nu]:"ACES_FILMIC_TONE_MAPPING",[su]:"AGX_TONE_MAPPING",[ru]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};function iv(i,e,t,n,s,r){let a=new Mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new vt;u.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let d=new ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new je(u,d),f=new sa(-1,1,1,-1,0,1),p=null,_=null,g=!1,x,w=null,E=[],S=!1,R=performance.now();this.setSize=function(b,m){a.setSize(b,m),l!==null&&l.setSize(b,m),o!==null&&o.setSize(b,m);for(let y=0;y<E.length;y++){let B=E[y];B.setSize&&B.setSize(b,m)}},this.setEffects=function(b){E=b,S=E.length>0&&E[0].isRenderPass===!0;let m=a.width,y=a.height;E.length>0&&l===null&&(l=new Mn(m,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),o=new Mn(m,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&E.some(P=>P.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&c===null&&(c=new xi(m,y),r===!0&&(c.format=ri,c.type=ls)),a.dispose(),a.depthTexture=B?c:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let P=0;P<E.length;P++){let O=E[P];O.setSize&&O.setSize(m,y),B&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(b,m){if(g||b.toneMapping===si&&E.length===0)return!1;if(w=m,m!==null){let y=m.width,B=m.height;(a.width!==y||a.height!==B)&&this.setSize(y,B)}return S===!1&&b.setRenderTarget(a),x=b.toneMapping,b.toneMapping=si,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=x,g=!0;let m=performance.now(),y=(m-R)/1e3;R=m;let B=a,P=l;for(let O=0;O<E.length;O++){let q=E[O];q.enabled!==!1&&(q.render(b,P,B,y),q.needsSwap!==!1&&(B=P,P=P===l?o:l))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,d.defines={},mt.getTransfer(p)===At&&(d.defines.SRGB_TRANSFER="");let O=nv[_];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=B.texture,b.setRenderTarget(w),b.render(h,f),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ad=new Jt,od=new xi(1,1),ld=new zr(1),cd=new Dr,ud=new Po,hd=new Br,zf=[],kf=[],Gf=new Float32Array(16),Vf=new Float32Array(9),Hf=new Float32Array(4);function sr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $l(i,e){let t=kf[e];t===void 0&&(t=new Int32Array(e),kf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function lv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),Wt(t,n)}}function cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),Wt(t,n)}}function uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Gf.set(n),i.uniformMatrix4fv(this.addr,!1,Gf),Wt(t,n)}}function hv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Kl(i){return i.version===0&&(i.compareFunction=xu,i.needsUpdate=!0),i}function _v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kl(od):r=ad,t.setTexture2D(e||r,s)}function yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ud,s)}function Mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kl(ld):r=hd,t.setTextureCube(e||r,s)}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cd,s)}function bv(i){switch(i){case 5126:return sv;case 35664:return rv;case 35665:return av;case 35666:return ov;case 35674:return lv;case 35675:return cv;case 35676:return uv;case 5124:case 35670:return hv;case 35667:case 35671:return fv;case 35668:case 35672:return dv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return vv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return Sv}}function wv(i,e){i.uniform1fv(this.addr,e)}function Av(i,e){let t=sr(e,this.size,2);i.uniform2fv(this.addr,t)}function Tv(i,e){let t=sr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ev(i,e){let t=sr(e,this.size,4);i.uniform4fv(this.addr,t)}function Cv(i,e){let t=sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Rv(i,e){let t=sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Pv(i,e){let t=sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Iv(i,e){i.uniform1iv(this.addr,e)}function Nv(i,e){i.uniform2iv(this.addr,e)}function Lv(i,e){i.uniform3iv(this.addr,e)}function Dv(i,e){i.uniform4iv(this.addr,e)}function Uv(i,e){i.uniform1uiv(this.addr,e)}function Fv(i,e){i.uniform2uiv(this.addr,e)}function Ov(i,e){i.uniform3uiv(this.addr,e)}function Bv(i,e){i.uniform4uiv(this.addr,e)}function zv(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Kl(od):a=ad;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function kv(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ud,r[a])}function Gv(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Kl(ld):a=hd;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Vv(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||cd,r[a])}function Hv(i){switch(i){case 5126:return wv;case 35664:return Av;case 35665:return Tv;case 35666:return Ev;case 35674:return Cv;case 35675:return Rv;case 35676:return Pv;case 5124:case 35670:return Iv;case 35667:case 35671:return Nv;case 35668:case 35672:return Lv;case 35669:case 35673:return Dv;case 5125:return Uv;case 36294:return Fv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Vv}}var Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bv(t.type)}},Uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hv(t.type)}},Fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function Wf(i,e){i.seq.push(e),i.map[e.id]=e}function Wv(i,e,t){let n=i.name,s=n.length;for(Iu.lastIndex=0;;){let r=Iu.exec(n),a=Iu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Wf(t,c===void 0?new Du(l,i,e):new Uu(l,i,e));break}else{let d=t.map[l];d===void 0&&(d=new Fu(l),Wf(t,d)),t=d}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);Wv(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function qf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qv=37297,Xv=0;function Yv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Xf=new rt;function Zv(i){mt._getMatrix(Xf,mt.workingColorSpace,i);let e=`mat3( ${Xf.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Ir:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Yv(i.getShaderSource(e),l)}else return r}function Jv(i,e){let t=Zv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $v={[jc]:"Linear",[eu]:"Reinhard",[tu]:"Cineon",[nu]:"ACESFilmic",[su]:"AgX",[ru]:"Neutral",[iu]:"Custom"};function Kv(i,e){let t=$v[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xl=new H;function Qv(){mt.getLuminanceCoefficients(Xl);let i=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function ex(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function _a(i){return i!==""}function Zf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(i){return i.replace(nx,ix)}function ix(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ou(t)}var sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(sx,rx)}function rx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ax={[oa]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function ox(i){return ax[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lx={[Bi]:"ENVMAP_MODE_REFRACTION"};function cx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ux={[Qc]:"ENVMAP_BLENDING_MULTIPLY",[cf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function hx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ux[i.combine]||"ENVMAP_BLENDING_NONE"}function fx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=ox(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=cx(t),d=hx(t),h=jv(t),f=ex(r),p=s.createProgram(),_,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_a).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_a).join(`
`),g.length>0&&(g+=`
`)):(_=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),g=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?ut.tonemapping_pars_fragment:"",t.toneMapping!==si?Kv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Jv("linearToOutputTexel",t.outputColorSpace),Qv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),a=Ou(a),a=Zf(a,t),a=Jf(a,t),l=Ou(l),l=Zf(l,t),l=Jf(l,t),a=$f(a),l=$f(l),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=x+_+a,E=x+g+l,S=qf(s,s.VERTEX_SHADER,w),R=qf(s,s.FRAGMENT_SHADER,E);s.attachShader(p,S),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",q=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(R)||"",U=O.trim(),W=q.trim(),k=L.trim(),A=!0,N=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,R);else{let I=Yf(s,S,"vertex"),G=Yf(s,R,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+I+`
`+G)}else U!==""?nt("WebGLProgram: Program Info Log:",U):(W===""||k==="")&&(N=!1);N&&(P.diagnostics={runnable:A,programLog:U,vertexShader:{log:W,prefix:_},fragmentShader:{log:k,prefix:g}})}s.deleteShader(S),s.deleteShader(R),m=new tr(s,p),y=tx(s,p)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,qv)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=R,this}var dx=0,Bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zu(e),t.set(e,n)),n}},zu=class{constructor(e){this.id=dx++,this.code=e,this.usedTimes=0}};function px(i){return i===zi||i===ga||i===va}function mx(i,e,t,n,s,r){let a=new Bs,l=new Bu,o=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return o.add(m),m===0?"uv":`uv${m}`}function p(m,y,B,P,O,q){let L=P.fog,U=O.geometry,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,A=e.get(m.envMap||W,k),N=h[m.type],I=n.precision;m.precision!==null&&(I=n.getMaxPrecision(m.precision),I!==m.precision&&nt("WebGLProgram.getParameters:",m.precision,"not supported, using",I,"instead."));let G=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,K=G!==void 0?G.length:0,ie=0;U.morphAttributes.position!==void 0&&(ie=1),U.morphAttributes.normal!==void 0&&(ie=2),U.morphAttributes.color!==void 0&&(ie=3);let oe,Y,F,V;if(N){let Oe=oi[N];oe=Oe.vertexShader,Y=Oe.fragmentShader}else{oe=m.vertexShader,Y=m.fragmentShader;let Oe=l.getVertexShaderStage(m),ct=l.getFragmentShaderStage(m);l.update(m,Oe,ct),F=Oe.id,V=ct.id}let Z=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),fe=O.isInstancedMesh===!0,Te=O.isBatchedMesh===!0,Pe=!!m.map,De=!!m.matcap,Ve=!!A,ee=Ve&&A.isPMREMTexture===!0,pe=!!m.aoMap,ve=!!m.lightMap,z=!!m.bumpMap&&m.wireframe===!1,Q=!!m.normalMap,ne=!!m.displacementMap,se=!!m.emissiveMap,_e=!!m.metalnessMap,ze=!!m.roughnessMap,Se=m.anisotropy>0,D=m.clearcoat>0,He=m.diffuseRoughness>0,le=m.dispersion>0,me=m.retroreflectivity>0,$=m.iridescence>0,Me=m.sheen>0,xe=m.transmission>0,ye=Se&&!!m.anisotropyMap,C=D&&!!m.clearcoatMap,M=D&&!!m.clearcoatNormalMap,j=D&&!!m.clearcoatRoughnessMap,we=He&&!!m.diffuseRoughnessMap,de=$&&!!m.iridescenceMap,Ae=$&&!!m.iridescenceThicknessMap,Ce=Me&&!!m.sheenColorMap,ue=Me&&!!m.sheenRoughnessMap,ge=!!m.specularMap,Ne=!!m.specularColorMap,qe=!!m.specularIntensityMap,X=xe&&!!m.transmissionMap,he=xe&&!!m.thicknessMap,Re=!!m.gradientMap,Ie=!!m.alphaMap,Le=m.alphaTest>0,Be=!!m.alphaHash,et=!!m.extensions,Ee=si;m.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let ot=ee?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,Xe={shaderID:N,shaderType:m.type,shaderName:m.name,vertexShader:oe,fragmentShader:Y,defines:m.defines,customVertexShaderID:F,customFragmentShaderID:V,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:I,batching:Te,batchingColor:Te&&O._colorsTexture!==null,instancing:fe,instancingColor:fe&&O.instanceColor!==null,instancingMorph:fe&&O.morphTexture!==null,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Pe,matcap:De,envMap:Ve,envMapMode:Ve&&A.mapping,envMapPMREM:ee,envMapMaxLod:ee?ot.length-1:null,envMapSize:ee?ot[0].width:null,aoMap:pe,lightMap:ve,bumpMap:z,normalMap:Q,displacementMap:ne,emissiveMap:se,normalMapObjectSpace:Q&&m.normalMapType===df,normalMapTangentSpace:Q&&m.normalMapType===Vl,packedNormalMap:Q&&m.normalMapType===Vl&&px(m.normalMap.format),metalnessMap:_e,roughnessMap:ze,anisotropy:Se,anisotropyMap:ye,clearcoat:D,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:j,diffuseRoughness:He,diffuseRoughnessMap:we,dispersion:le,retroreflection:me,iridescence:$,iridescenceMap:de,iridescenceThicknessMap:Ae,sheen:Me,sheenColorMap:Ce,sheenRoughnessMap:ue,specularMap:ge,specularColorMap:Ne,specularIntensityMap:qe,transmission:xe,transmissionMap:X,thicknessMap:he,gradientMap:Re,opaque:m.transparent===!1&&m.blending===js&&m.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Le,alphaHash:Be,combine:m.combine,mapUv:Pe&&f(m.map.channel),aoMapUv:pe&&f(m.aoMap.channel),lightMapUv:ve&&f(m.lightMap.channel),bumpMapUv:z&&f(m.bumpMap.channel),normalMapUv:Q&&f(m.normalMap.channel),displacementMapUv:ne&&f(m.displacementMap.channel),emissiveMapUv:se&&f(m.emissiveMap.channel),metalnessMapUv:_e&&f(m.metalnessMap.channel),roughnessMapUv:ze&&f(m.roughnessMap.channel),anisotropyMapUv:ye&&f(m.anisotropyMap.channel),clearcoatMapUv:C&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:de&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:ue&&f(m.sheenRoughnessMap.channel),specularMapUv:ge&&f(m.specularMap.channel),specularColorMapUv:Ne&&f(m.specularColorMap.channel),specularIntensityMapUv:qe&&f(m.specularIntensityMap.channel),transmissionMapUv:X&&f(m.transmissionMap.channel),thicknessMapUv:he&&f(m.thicknessMap.channel),alphaMapUv:Ie&&f(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Q||Se),vertexNormals:!!U.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!U.attributes.uv&&(Pe||Ie),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||U.attributes.normal===void 0&&Q===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ie,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Pe&&m.map.isVideoTexture===!0&&mt.getTransfer(m.map.colorSpace)===At,decodeVideoTextureEmissive:se&&m.emissiveMap.isVideoTexture===!0&&mt.getTransfer(m.emissiveMap.colorSpace)===At,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===an,flipSided:m.side===dn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:et&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&m.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Xe.vertexUv1s=o.has(1),Xe.vertexUv2s=o.has(2),Xe.vertexUv3s=o.has(3),o.clear(),Xe}function _(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let B in m.defines)y.push(B),y.push(m.defines[B]);return m.isRawShaderMaterial===!1&&(g(y,m),x(y,m)),y.push(m.customProgramCacheKey),y.join()}function g(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function x(m,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function w(m){let y=h[m.type],B;if(y){let P=oi[y];B=Nf.clone(P.uniforms)}else B=m.uniforms;return B}function E(m,y){let B=u.get(y);return B!==void 0?++B.usedTimes:(B=new fx(i,y,m,s),c.push(B),u.set(y,B)),B}function S(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function R(m){l.remove(m)}function b(){l.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:w,acquireProgram:E,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:b}}function gx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function vx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Qf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function l(h,f,p,_,g,x){let w=i[e];return w===void 0?(w={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:x},i[e]=w):(w.id=h.id,w.object=h,w.geometry=f,w.material=p,w.materialVariant=a(h),w.groupOrder=_,w.renderOrder=h.renderOrder,w.z=g,w.group=x),e++,w}function o(h,f,p,_,g,x,w){w.reversedDepth===!0&&(g=-g);let E=l(h,f,p,_,g,x);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function c(h,f,p,_,g,x){let w=l(h,f,p,_,g,x);p.transmission>0?n.unshift(w):p.transparent===!0?s.unshift(w):t.unshift(w)}function u(h,f){t.length>1&&t.sort(h||vx),n.length>1&&n.sort(f||Qf),s.length>1&&s.sort(f||Qf)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:d,sort:u}}function xx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new jf,i.set(n,[a])):s>=r.length?(a=new jf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function _x(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new it};break;case"SpotLight":t={position:new H,direction:new H,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Mx=0;function Sx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bx(i){let e=new _x,t=yx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new gt,a=new gt;function l(c){let u=0,d=0,h=0,f=0,p=0,_=0,g=0,x=0,w=0,E=0,S=0,R=0,b=0,m=0,y=0,B=0;c.sort(Sx);for(let O=0,q=c.length;O<q;O++){let L=c[O],U=L.color,W=L.intensity,k=L.distance,A=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===zi?A=L.shadow.map.texture:A=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=U.r*W,d+=U.g*W,h+=U.b*W;else if(L.isSunLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let I=L.shadow,G=t.get(L);G.shadowIntensity=I.intensity,G.shadowBias=I.bias,G.shadowNormalBias=I.normalBias,G.shadowRadius=I.radius,G.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=A;let K=I.getViewportCount();for(let ie=0;ie<K;ie++)n.sunShadowMatrix[_+ie]=I.getMatrix(ie),n.sunShadowCascade[_+ie]=I._cascadeData[ie];_+=K,p++}n.sun[f]=N,f++}else if(L.isDirectionalLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let I=L.shadow,G=t.get(L);G.shadowIntensity=I.intensity,G.shadowBias=I.bias,G.shadowNormalBias=I.normalBias,G.shadowRadius=I.radius,G.shadowMapSize=I.mapSize,n.directionalShadow[g]=G,n.directionalShadowMap[g]=A,n.directionalShadowMatrix[g]=L.shadow.matrix,R++}n.directional[g]=N,g++}else if(L.isSpotLight){let N=e.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(U).multiplyScalar(W),N.distance=k,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,n.spot[w]=N;let I=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,I.updateMatrices(L),L.castShadow&&B++),n.spotLightMatrix[w]=I.matrix,L.castShadow){let G=t.get(L);G.shadowIntensity=I.intensity,G.shadowBias=I.bias,G.shadowNormalBias=I.normalBias,G.shadowRadius=I.radius,G.shadowMapSize=I.mapSize,n.spotShadow[w]=G,n.spotShadowMap[w]=A,m++}w++}else if(L.isRectAreaLight){let N=e.get(L);N.color.copy(U).multiplyScalar(W),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=N,E++}else if(L.isPointLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){let I=L.shadow,G=t.get(L);G.shadowIntensity=I.intensity,G.shadowBias=I.bias,G.shadowNormalBias=I.normalBias,G.shadowRadius=I.radius,G.shadowMapSize=I.mapSize,G.shadowCameraNear=I.camera.near,G.shadowCameraFar=I.camera.far,n.pointShadow[x]=G,n.pointShadowMap[x]=A,n.pointShadowMatrix[x]=L.shadow.matrix,b++}n.point[x]=N,x++}else if(L.isHemisphereLight){let N=e.get(L);N.skyColor.copy(L.color).multiplyScalar(W),N.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[S]=N,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let P=n.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==x||P.spotLength!==w||P.rectAreaLength!==E||P.hemiLength!==S||P.numSunShadows!==p||P.numDirectionalShadows!==R||P.numPointShadows!==b||P.numSpotShadows!==m||P.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=g,n.spot.length=w,n.rectArea.length=E,n.point.length=x,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-B,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=B,P.sunLength=f,P.directionalLength=g,P.pointLength=x,P.spotLength=w,P.rectAreaLength=E,P.hemiLength=S,P.numSunShadows=p,P.numDirectionalShadows=R,P.numPointShadows=b,P.numSpotShadows=m,P.numSpotMaps=y,n.version=Mx++)}function o(c,u){let d=0,h=0,f=0,p=0,_=0,g=0,x=u.matrixWorldInverse;for(let w=0,E=c.length;w<E;w++){let S=c[w];if(S.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(x),d++}else if(S.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),h++}else if(S.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),p++}else if(S.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(S.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(x),f++}else if(S.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(x),g++}}}return{setup:l,setupView:o,state:n}}function ed(i){let e=new bx(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function l(d){n.push(d)}function o(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function wx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new ed(i),e.set(s,[l])):r>=a.length?(l=new ed(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`,Ex=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Cx=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],td=new gt,xa=new H,Nu=new H;function Rx(i,e,t){let n=new Ni,s=new be,r=new be,a=new yt,l=new Go,o=new Vo,c={},u=t.maxTextureSize,d={[ii]:dn,[dn]:ii,[an]:an},h=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Ax,fragmentShader:Tx}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new vt;p.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new je(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let x=this.type;this.render=function(b,m,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===qh&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oa);let B=i.getRenderTarget(),P=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),q=i.state;q.setBlending(ss),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let L=x!==this.type;L&&m.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(W=>W.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,W=b.length;U<W;U++){let k=b[U],A=k.shadow;if(A===void 0){nt("WebGLShadowMap:",k,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let N=A.getFrameExtents();s.multiply(N),r.copy(A.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/N.x),s.x=r.x*N.x,A.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/N.y),s.y=r.y*N.y,A.mapSize.y=r.y));let I=i.state.buffers.depth.getReversed();if(A.camera._reversedDepth=I,A.map===null||L===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Qs){if(k.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Mn(s.x,s.y,{format:zi,type:Wn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),A.map.texture.name=k.name+".shadowMap",A.map.depthTexture=new xi(s.x,s.y,pn),A.map.depthTexture.name=k.name+".shadowMapDepth",A.map.depthTexture.format=Qn,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=wt,A.map.depthTexture.magFilter=wt}else k.isPointLight?(A.map=new ya(s.x),A.map.depthTexture=new zr(s.x,Hn)):(A.map=new Mn(s.x,s.y),A.map.depthTexture=new xi(s.x,s.y,Hn)),A.map.depthTexture.name=k.name+".shadowMap",A.map.depthTexture.format=Qn,this.type===oa?(A.map.depthTexture.compareFunction=I?vu:gu,A.map.depthTexture.minFilter=Vt,A.map.depthTexture.magFilter=Vt):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=wt,A.map.depthTexture.magFilter=wt);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let G=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();k.isPointLight!==!0&&A.updateMatrices(k,y);let K=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:y.layers;for(let ie=0;ie<G;ie++){let oe=A.getCamera(ie);if(k.isPointLight){let Y=A.camera,F=A.matrix,V=k.distance||Y.far;V!==Y.far&&(Y.far=V,Y.updateProjectionMatrix()),xa.setFromMatrixPosition(k.matrixWorld),Y.position.copy(xa),Nu.copy(Y.position),Nu.add(Ex[ie]),Y.up.copy(Cx[ie]),Y.lookAt(Nu),Y.updateMatrixWorld(),F.makeTranslation(-xa.x,-xa.y,-xa.z),td.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),A._frustum.setFromProjectionMatrix(td,Y.coordinateSystem,Y.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)i.setRenderTarget(A.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(A.map),i.clear());let Y=A.getViewport(ie);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),q.viewport(a)}n=A.getFrustum(ie),S(m,y,oe,k,K,this.type)}A.isPointLightShadow!==!0&&this.type===Qs&&w(A,y),A.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(B,P,O)};function w(b,m){let y=e.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Mn(s.x,s.y,{format:zi,type:Wn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(m,null,y,h,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(m,null,y,f,_,null)}function E(b,m,y,B){let P=null,O=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)P=O;else if(P=y.isPointLight===!0?o:l,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let q=P.uuid,L=m.uuid,U=c[q];U===void 0&&(U={},c[q]=U);let W=U[L];W===void 0&&(W=P.clone(),U[L]=W,m.addEventListener("dispose",R)),P=W}if(P.visible=m.visible,P.wireframe=m.wireframe,B===Qs?P.side=m.shadowSide!==null?m.shadowSide:m.side:P.side=m.shadowSide!==null?m.shadowSide:d[m.side],P.alphaMap=m.alphaMap,P.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,P.map=m.map,P.clipShadows=m.clipShadows,P.clippingPlanes=m.clippingPlanes,P.clipIntersection=m.clipIntersection,P.displacementMap=m.displacementMap,P.displacementScale=m.displacementScale,P.displacementBias=m.displacementBias,P.wireframeLinewidth=m.wireframeLinewidth,P.linewidth=m.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let q=i.properties.get(P);q.light=y}return P}function S(b,m,y,B,P,O){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===Qs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let U=e.update(b),W=b.material;if(Array.isArray(W)){let k=U.groups;for(let A=0,N=k.length;A<N;A++){let I=k[A],G=W[I.materialIndex];if(G&&G.visible){let K=E(b,G,B,O);b.onBeforeShadow(i,b,m,y,U,K,I),i.renderBufferDirect(y,null,U,K,b,I),b.onAfterShadow(i,b,m,y,U,K,I)}}}else if(W.visible){let k=E(b,W,B,O);b.onBeforeShadow(i,b,m,y,U,k,null),i.renderBufferDirect(y,null,U,k,b,null),b.onAfterShadow(i,b,m,y,U,k,null)}}let L=b.children;for(let U=0,W=L.length;U<W;U++)S(L[U],m,y,B,P,O)}function R(b){b.target.removeEventListener("dispose",R);for(let y in c){let B=c[y],P=b.target.uuid;P in B&&(B[P].dispose(),delete B[P])}}}function Px(i,e){function t(){let X=!1,he=new yt,Re=null,Ie=new yt(0,0,0,0);return{setMask:function(Le){Re!==Le&&!X&&(i.colorMask(Le,Le,Le,Le),Re=Le)},setLocked:function(Le){X=Le},setClear:function(Le,Be,et,Ee,ot){ot===!0&&(Le*=Ee,Be*=Ee,et*=Ee),he.set(Le,Be,et,Ee),Ie.equals(he)===!1&&(i.clearColor(Le,Be,et,Ee),Ie.copy(he))},reset:function(){X=!1,Re=null,Ie.set(-1,0,0,0)}}}function n(){let X=!1,he=!1,Re=null,Ie=null,Le=null;return{setReversed:function(Be){if(he!==Be){let et=e.get("EXT_clip_control");Be?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),he=Be;let Ee=Le;Le=null,this.setClear(Ee)}},getReversed:function(){return he},setTest:function(Be){Be?te(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Be){Re!==Be&&!X&&(i.depthMask(Be),Re=Be)},setFunc:function(Be){if(he&&(Be=bf[Be]),Ie!==Be){switch(Be){case vo:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case _o:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case yo:i.depthFunc(i.EQUAL);break;case Mo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=Be}},setLocked:function(Be){X=Be},setClear:function(Be){Le!==Be&&(Le=Be,he&&(Be=1-Be),i.clearDepth(Be))},reset:function(){X=!1,Re=null,Ie=null,Le=null,he=!1}}}function s(){let X=!1,he=null,Re=null,Ie=null,Le=null,Be=null,et=null,Ee=null,ot=null;return{setTest:function(Xe){X||(Xe?te(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Xe){he!==Xe&&!X&&(i.stencilMask(Xe),he=Xe)},setFunc:function(Xe,Oe,ct){(Re!==Xe||Ie!==Oe||Le!==ct)&&(i.stencilFunc(Xe,Oe,ct),Re=Xe,Ie=Oe,Le=ct)},setOp:function(Xe,Oe,ct){(Be!==Xe||et!==Oe||Ee!==ct)&&(i.stencilOp(Xe,Oe,ct),Be=Xe,et=Oe,Ee=ct)},setLocked:function(Xe){X=Xe},setClear:function(Xe){ot!==Xe&&(i.clearStencil(Xe),ot=Xe)},reset:function(){X=!1,he=null,Re=null,Ie=null,Le=null,Be=null,et=null,Ee=null,ot=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],_=null,g=!1,x=null,w=null,E=null,S=null,R=null,b=null,m=null,y=new it(0,0,0),B=0,P=!1,O=null,q=null,L=null,U=null,W=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,N=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(I)[1]),A=N>=1):I.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),A=N>=2);let G=null,K={},ie=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),Y=new yt().fromArray(ie),F=new yt().fromArray(oe);function V(X,he,Re,Ie){let Le=new Uint8Array(4),Be=i.createTexture();i.bindTexture(X,Be),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<Re;et++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(he+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Be}let Z={};Z[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),te(i.DEPTH_TEST),a.setFunc(Ds),Q(!1),ne(Zc),te(i.CULL_FACE),ve(ss);function te(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function fe(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function Te(X,he){return X===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===he&&h[i.READ_FRAMEBUFFER]===he?!1:(i.bindFramebuffer(i.FRAMEBUFFER,he),h[i.DRAW_FRAMEBUFFER]=he,h[i.READ_FRAMEBUFFER]=he,!0):h[X]===he?!1:(i.bindFramebuffer(X,he),h[X]=he,!0)}function Pe(X){return X===i.FRAMEBUFFER&&(X=i.DRAW_FRAMEBUFFER),h[X]||null}function De(X,he){let Re=p,Ie=!1;if(X){Re=f.get(he),Re===void 0&&(Re=[],f.set(he,Re));let Le=X.textures;if(Re.length!==Le.length||Re[0]!==i.COLOR_ATTACHMENT0){for(let Be=0,et=Le.length;Be<et;Be++)Re[Be]=i.COLOR_ATTACHMENT0+Be;Re.length=Le.length,Ie=!0}}else Re[0]!==i.BACK&&(Re[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Re)}function Ve(X){return _!==X?(i.useProgram(X),_=X,!0):!1}let ee={[as]:i.FUNC_ADD,[Xh]:i.FUNC_SUBTRACT,[Yh]:i.FUNC_REVERSE_SUBTRACT};ee[Zh]=i.MIN,ee[Jh]=i.MAX;let pe={[$h]:i.ZERO,[il]:i.ONE,[Kh]:i.SRC_COLOR,[Kc]:i.SRC_ALPHA,[sf]:i.SRC_ALPHA_SATURATE,[tf]:i.DST_COLOR,[jh]:i.DST_ALPHA,[Qh]:i.ONE_MINUS_SRC_COLOR,[la]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[rf]:i.CONSTANT_COLOR,[af]:i.ONE_MINUS_CONSTANT_COLOR,[of]:i.CONSTANT_ALPHA,[lf]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(X,he,Re,Ie,Le,Be,et,Ee,ot,Xe){if(X===ss){g===!0&&(fe(i.BLEND),g=!1);return}if(g===!1&&(te(i.BLEND),g=!0),X!==nl){if(X!==x||Xe!==P){if((w!==as||R!==as)&&(i.blendEquation(i.FUNC_ADD),w=as,R=as),Xe)switch(X){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",X);break}else switch(X){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",X);break}E=null,S=null,b=null,m=null,y.set(0,0,0),B=0,x=X,P=Xe}return}Le=Le||he,Be=Be||Re,et=et||Ie,(he!==w||Le!==R)&&(i.blendEquationSeparate(ee[he],ee[Le]),w=he,R=Le),(Re!==E||Ie!==S||Be!==b||et!==m)&&(i.blendFuncSeparate(pe[Re],pe[Ie],pe[Be],pe[et]),E=Re,S=Ie,b=Be,m=et),(Ee.equals(y)===!1||ot!==B)&&(i.blendColor(Ee.r,Ee.g,Ee.b,ot),y.copy(Ee),B=ot),x=X,P=!1}function z(X,he){X.side===an?fe(i.CULL_FACE):te(i.CULL_FACE);let Re=X.side===dn;he&&(Re=!Re),Q(Re),X.blending===js&&X.transparent===!1?ve(ss):ve(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let Ie=X.stencilWrite;l.setTest(Ie),Ie&&(l.setMask(X.stencilWriteMask),l.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),l.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),_e(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(X){O!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),O=X)}function ne(X){X!==Hh?(te(i.CULL_FACE),X!==q&&(X===Zc?i.cullFace(i.BACK):X===Wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),q=X}function se(X){X!==L&&(A&&i.lineWidth(X),L=X)}function _e(X,he,Re){X?(te(i.POLYGON_OFFSET_FILL),(U!==he||W!==Re)&&(U=he,W=Re,a.getReversed()&&(he=-he,Re=-Re),i.polygonOffset(he,Re))):fe(i.POLYGON_OFFSET_FILL)}function ze(X){X?te(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Se(X){X===void 0&&(X=i.TEXTURE0+k-1),G!==X&&(i.activeTexture(X),G=X)}function D(X,he,Re){Re===void 0&&(G===null?Re=i.TEXTURE0+k-1:Re=G);let Ie=K[Re];Ie===void 0&&(Ie={type:void 0,texture:void 0},K[Re]=Ie),(Ie.type!==X||Ie.texture!==he)&&(G!==Re&&(i.activeTexture(Re),G=Re),i.bindTexture(X,he||Z[X]),Ie.type=X,Ie.texture=he)}function He(){let X=K[G];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function $(){try{i.texSubImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function Me(){try{i.texSubImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function xe(){try{i.compressedTexSubImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function C(){try{i.texStorage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function M(){try{i.texStorage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function j(){try{i.texImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function we(){try{i.texImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function de(X){return d[X]!==void 0?d[X]:i.getParameter(X)}function Ae(X,he){d[X]!==he&&(i.pixelStorei(X,he),d[X]=he)}function Ce(X){Y.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Y.copy(X))}function ue(X){F.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),F.copy(X))}function ge(X,he){let Re=c.get(he);Re===void 0&&(Re=new WeakMap,c.set(he,Re));let Ie=Re.get(X);Ie===void 0&&(Ie=i.getUniformBlockIndex(he,X.name),i.uniformBlockBinding(he,Ie,Ie),Re.set(X,Ie))}function Ne(X,he,Re){let Le=c.get(he).get(X);o[Le]!==Re&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,Re),o[Le]=Re)}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},G=null,K={},h={},o={},f=new WeakMap,p=[],_=null,g=!1,x=null,w=null,E=null,S=null,R=null,b=null,m=null,y=new it(0,0,0),B=0,P=!1,O=null,q=null,L=null,U=null,W=null,Y.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:te,disable:fe,bindFramebuffer:Te,getBoundFramebuffer:Pe,drawBuffers:De,useProgram:Ve,setBlending:ve,setMaterial:z,setFlipSided:Q,setCullFace:ne,setLineWidth:se,setPolygonOffset:_e,setScissorTest:ze,activeTexture:Se,bindTexture:D,unbindTexture:He,compressedTexImage2D:le,compressedTexImage3D:me,texImage2D:j,texImage3D:we,pixelStorei:Ae,getParameter:de,updateUBOMapping:ge,uniformBlockBinding:Ne,texStorage2D:C,texStorage3D:M,texSubImage2D:$,texSubImage3D:Me,compressedTexSubImage2D:xe,compressedTexSubImage3D:ye,scissor:Ce,viewport:ue,reset:qe}}function Ix(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,M){return g?new OffscreenCanvas(C,M):Nr("canvas")}function w(C,M,j){let we=1,de=ye(C);if((de.width>j||de.height>j)&&(we=j/Math.max(de.width,de.height)),we<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Ae=Math.floor(we*de.width),Ce=Math.floor(we*de.height);h===void 0&&(h=x(Ae,Ce));let ue=M?x(Ae,Ce):h;return ue.width=Ae,ue.height=Ce,ue.getContext("2d").drawImage(C,0,0,Ae,Ce),nt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Ae+"x"+Ce+")."),ue}else return"data"in C&&nt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),C;return C}function E(C){return C.type===pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,M,j,we,de,Ae=!1){if(C!==null){if(i[C]!==void 0)return i[C];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ce;we&&(Ce=e.get("EXT_texture_norm16"),Ce||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=M;if(M===i.RED&&(j===i.FLOAT&&(ue=i.R32F),j===i.HALF_FLOAT&&(ue=i.R16F),j===i.UNSIGNED_BYTE&&(ue=i.R8),j===i.UNSIGNED_SHORT&&Ce&&(ue=Ce.R16_EXT),j===i.SHORT&&Ce&&(ue=Ce.R16_SNORM_EXT)),M===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ue=i.R8UI),j===i.UNSIGNED_SHORT&&(ue=i.R16UI),j===i.UNSIGNED_INT&&(ue=i.R32UI),j===i.BYTE&&(ue=i.R8I),j===i.SHORT&&(ue=i.R16I),j===i.INT&&(ue=i.R32I)),M===i.RG&&(j===i.FLOAT&&(ue=i.RG32F),j===i.HALF_FLOAT&&(ue=i.RG16F),j===i.UNSIGNED_BYTE&&(ue=i.RG8),j===i.UNSIGNED_SHORT&&Ce&&(ue=Ce.RG16_EXT),j===i.SHORT&&Ce&&(ue=Ce.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ue=i.RG8UI),j===i.UNSIGNED_SHORT&&(ue=i.RG16UI),j===i.UNSIGNED_INT&&(ue=i.RG32UI),j===i.BYTE&&(ue=i.RG8I),j===i.SHORT&&(ue=i.RG16I),j===i.INT&&(ue=i.RG32I)),M===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),j===i.UNSIGNED_INT&&(ue=i.RGB32UI),j===i.BYTE&&(ue=i.RGB8I),j===i.SHORT&&(ue=i.RGB16I),j===i.INT&&(ue=i.RGB32I)),M===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),j===i.UNSIGNED_INT&&(ue=i.RGBA32UI),j===i.BYTE&&(ue=i.RGBA8I),j===i.SHORT&&(ue=i.RGBA16I),j===i.INT&&(ue=i.RGBA32I)),M===i.RGB&&(j===i.UNSIGNED_SHORT&&Ce&&(ue=Ce.RGB16_EXT),j===i.SHORT&&Ce&&(ue=Ce.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),M===i.RGBA){let ge=Ae?Ir:mt.getTransfer(de);j===i.FLOAT&&(ue=i.RGBA32F),j===i.HALF_FLOAT&&(ue=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ue=ge===At?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Ce&&(ue=Ce.RGBA16_EXT),j===i.SHORT&&Ce&&(ue=Ce.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function m(C,M){let j;return C?M===null||M===Hn||M===ls?j=i.DEPTH24_STENCIL8:M===pn?j=i.DEPTH32F_STENCIL8:M===er&&(j=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Hn||M===ls?j=i.DEPTH_COMPONENT24:M===pn?j=i.DEPTH_COMPONENT32F:M===er&&(j=i.DEPTH_COMPONENT16),j}function y(C,M){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==wt&&C.minFilter!==Vt?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function B(C){let M=new WeakRef(C);n.get(C).__ref=M,p.add(M),_.register(C,M,M)}function P(C){let M=n.get(C).__ref;M!==void 0&&(p.delete(M),_.unregister(M))}function O(C){L(C.target)}function q(C){U(C.target)}function L(C){C.removeEventListener("dispose",O),P(C),k(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function U(C){C.removeEventListener("dispose",q),P(C),N(C)}function W(){for(let C of p){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?U(M):L(M))}p.clear(),d.clear()}function k(C){let M=n.get(C);if(M.__webglInit===void 0)return;let j=C.source,we=f.get(j);if(we){let de=we[M.__cacheKey];de.usedTimes--,de.usedTimes===0&&A(C),Object.keys(we).length===0&&f.delete(j)}n.remove(C)}function A(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let j=C.source,we=f.get(j);delete we[M.__cacheKey],a.memory.textures--}function N(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let j=C.depthTexture;if(j&&j.renderTarget===C&&L(j),C.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(M.__webglFramebuffer[de]))for(let Ae=0;Ae<M.__webglFramebuffer[de].length;Ae++)i.deleteFramebuffer(M.__webglFramebuffer[de][Ae]);else i.deleteFramebuffer(M.__webglFramebuffer[de]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[de])}else{if(Array.isArray(M.__webglFramebuffer))for(let de=0;de<M.__webglFramebuffer.length;de++)i.deleteFramebuffer(M.__webglFramebuffer[de]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let de=0;de<M.__webglColorRenderbuffer.length;de++)M.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[de]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let we=C.textures;for(let de=0,Ae=we.length;de<Ae;de++){let Ce=n.get(we[de]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(we[de])}n.remove(C)}let I=0;function G(){I=0}function K(){return I}function ie(C){I=C}function oe(){let C=I;return C>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function Y(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function F(C,M){let j=n.get(C);if(C.isVideoTexture&&Me(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&j.__version!==C.version){let we=C.image;if(we===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(j,C,M);return}}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+M)}function V(C,M){let j=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){ve(j,C,M);return}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+M)}function Z(C,M){let j=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){ve(j,C,M);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+M)}function te(C,M){let j=n.get(C);if(C.version>0&&j.__version!==C.version){z(j,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+M)}let fe={[wo]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},Te={[wt]:i.NEAREST,[sl]:i.NEAREST_MIPMAP_NEAREST,[ou]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[hf]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},Pe={[mf]:i.NEVER,[xu]:i.ALWAYS,[gf]:i.LESS,[gu]:i.LEQUAL,[vf]:i.EQUAL,[vu]:i.GEQUAL,[xf]:i.GREATER,[_f]:i.NOTEQUAL};function De(C,M){let j=M.magFilter,we=M.minFilter;if(M.type===pn&&M.format!==Qn&&M.format!==ri&&e.has("OES_texture_float_linear")===!1&&((j!==wt||we!==wt&&we!==sl)&&En("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=wt,we=we!==wt&&we!==Vt&&M.mipmaps.length>0?sl:wt),i.texParameteri(C,i.TEXTURE_WRAP_S,fe[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,fe[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,fe[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Te[j]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Te[we]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Pe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===wt||M.minFilter!==ou&&M.minFilter!==os||M.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ve(C,M){let j=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",O),B(M));let we=M.source,de=f.get(we);de===void 0&&(de={},f.set(we,de));let Ae=Y(M);if(Ae!==C.__cacheKey){de[Ae]===void 0&&(de[Ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),de[Ae].usedTimes++;let Ce=de[C.__cacheKey];Ce!==void 0&&(de[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&A(M)),C.__cacheKey=Ae,C.__webglTexture=de[Ae].texture}return j}function ee(C,M,j){return Math.floor(Math.floor(C/j)/M)}function pe(C,M,j,we){let Ae=C.updateRanges;if(Ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,j,we,M.data);else{Ae.sort((qe,X)=>qe.start-X.start);let Ce=0;for(let qe=1;qe<Ae.length;qe++){let X=Ae[Ce],he=Ae[qe],Re=X.start+X.count,Ie=ee(he.start,M.width,4),Le=ee(X.start,M.width,4);he.start<=Re+1&&Ie===Le&&ee(he.start+he.count-1,M.width,4)===Ie?X.count=Math.max(X.count,he.start+he.count-X.start):(++Ce,Ae[Ce]=he)}Ae.length=Ce+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),ge=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let qe=0,X=Ae.length;qe<X;qe++){let he=Ae[qe],Re=Math.floor(he.start/4),Ie=Math.ceil(he.count/4),Le=Re%M.width,Be=Math.floor(Re/M.width),et=Ie,Ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,Le,Be,et,Ee,j,we,M.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function ve(C,M,j){let we=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(we=i.TEXTURE_3D);let de=Ve(C,M),Ae=M.source;t.bindTexture(we,C.__webglTexture,i.TEXTURE0+j);let Ce=n.get(Ae);if(Ae.version!==Ce.__version||de===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Ee=mt.getPrimaries(mt.workingColorSpace),ot=M.colorSpace===Xn?null:mt.getPrimaries(M.colorSpace),Xe=M.colorSpace===Xn||Ee===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ge=w(M.image,!1,s.maxTextureSize);ge=xe(M,ge);let Ne=r.convert(M.format,M.colorSpace),qe=r.convert(M.type),X=b(M.internalFormat,Ne,qe,M.normalized,M.colorSpace,M.isVideoTexture);De(we,M);let he,Re=M.mipmaps,Ie=M.isVideoTexture!==!0,Le=Ce.__version===void 0||de===!0,Be=Ae.dataReady,et=y(M,ge);if(M.isDepthTexture)X=m(M.format===ri,M.type),Le&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,X,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,X,ge.width,ge.height,0,Ne,qe,null));else if(M.isDataTexture)if(Re.length>0){Ie&&Le&&t.texStorage2D(i.TEXTURE_2D,et,X,Re[0].width,Re[0].height);for(let Ee=0,ot=Re.length;Ee<ot;Ee++)he=Re[Ee],Ie?Be&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,he.width,he.height,Ne,qe,he.data):t.texImage2D(i.TEXTURE_2D,Ee,X,he.width,he.height,0,Ne,qe,he.data);M.generateMipmaps=!1}else Ie?(Le&&t.texStorage2D(i.TEXTURE_2D,et,X,ge.width,ge.height),Be&&pe(M,ge,Ne,qe)):t.texImage2D(i.TEXTURE_2D,0,X,ge.width,ge.height,0,Ne,qe,ge.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ie&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,X,Re[0].width,Re[0].height,ge.depth);for(let Ee=0,ot=Re.length;Ee<ot;Ee++)if(he=Re[Ee],M.format!==qn)if(Ne!==null)if(Ie){if(Be)if(M.layerUpdates.size>0){let Xe=Au(he.width,he.height,M.format,M.type);for(let Oe of M.layerUpdates){let ct=he.data.subarray(Oe*Xe/he.data.BYTES_PER_ELEMENT,(Oe+1)*Xe/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,Oe,he.width,he.height,1,Ne,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,he.width,he.height,ge.depth,Ne,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,X,he.width,he.height,ge.depth,0,he.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,he.width,he.height,ge.depth,Ne,qe,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,X,he.width,he.height,ge.depth,0,Ne,qe,he.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ie&&Le&&t.texStorage2D(i.TEXTURE_2D,et,X,Re[0].width,Re[0].height);for(let Ee=0,ot=Re.length;Ee<ot;Ee++)he=Re[Ee],M.format!==qn?Ne!==null?Ie?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,he.width,he.height,Ne,he.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,X,he.width,he.height,0,he.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?Be&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,he.width,he.height,Ne,qe,he.data):t.texImage2D(i.TEXTURE_2D,Ee,X,he.width,he.height,0,Ne,qe,he.data)}else if(M.isDataArrayTexture)if(Ie){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,X,ge.width,ge.height,ge.depth),Be)if(M.layerUpdates.size>0){let Ee=Au(ge.width,ge.height,M.format,M.type);for(let ot of M.layerUpdates){let Xe=ge.data.subarray(ot*Ee/ge.data.BYTES_PER_ELEMENT,(ot+1)*Ee/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ge.width,ge.height,1,Ne,qe,Xe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ne,qe,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,ge.width,ge.height,ge.depth,0,Ne,qe,ge.data);else if(M.isData3DTexture)Ie?(Le&&t.texStorage3D(i.TEXTURE_3D,et,X,ge.width,ge.height,ge.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ne,qe,ge.data)):t.texImage3D(i.TEXTURE_3D,0,X,ge.width,ge.height,ge.depth,0,Ne,qe,ge.data);else if(M.isFramebufferTexture){if(Le)if(Ie)t.texStorage2D(i.TEXTURE_2D,et,X,ge.width,ge.height);else{let Ee=ge.width,ot=ge.height;for(let Xe=0;Xe<et;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,X,Ee,ot,0,Ne,qe,null),Ee>>=1,ot>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ee=i.canvas;if(Ee.getAttribute("content")!=="drawable"&&Ee.setAttribute("content","drawable"),ge.hasAttribute("drawable")||ge.setAttribute("drawable",""),ge.parentNode!==Ee){Ee.appendChild(ge),d.add(M),Ee.onpaint=ct=>{let Tt=ct.changedElements;for(let xn of d)Tt.includes(xn.image)&&(xn.needsUpdate=!0)},Ee.requestPaint();return}let ot;try{ot=Ee.getElementImageDefaultSize(ge)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;Ee.requestPaint();return}let Xe=Math.ceil(ot.width),Oe=Math.ceil(ot.height);if(Xe===0||Oe===0)return;(Le||C.__width!==Xe||C.__height!==Oe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xe,Oe,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Xe,C.__height=Oe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ge,{width:Xe,height:Oe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Ie&&Le){let Ee=ye(Re[0]);t.texStorage2D(i.TEXTURE_2D,et,X,Ee.width,Ee.height)}for(let Ee=0,ot=Re.length;Ee<ot;Ee++)he=Re[Ee],Ie?Be&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Ne,qe,he):t.texImage2D(i.TEXTURE_2D,Ee,X,Ne,qe,he);M.generateMipmaps=!1}else if(Ie){if(Le){let Ee=ye(ge);t.texStorage2D(i.TEXTURE_2D,et,X,Ee.width,Ee.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,qe,ge)}else t.texImage2D(i.TEXTURE_2D,0,X,Ne,qe,ge);E(M)&&M.mipmapsAutoUpdate===!0&&S(we),Ce.__version=Ae.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function z(C,M,j){if(M.image.length!==6)return;let we=Ve(C,M),de=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+j);let Ae=n.get(de);if(de.version!==Ae.__version||we===!0){t.activeTexture(i.TEXTURE0+j);let Ce=mt.getPrimaries(mt.workingColorSpace),ue=M.colorSpace===Xn?null:mt.getPrimaries(M.colorSpace),ge=M.colorSpace===Xn||Ce===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Ne=M.isCompressedTexture||M.image[0].isCompressedTexture,qe=M.image[0]&&M.image[0].isDataTexture,X=[];for(let Oe=0;Oe<6;Oe++)!Ne&&!qe?X[Oe]=w(M.image[Oe],!0,s.maxCubemapSize):X[Oe]=qe?M.image[Oe].image:M.image[Oe],X[Oe]=xe(M,X[Oe]);let he=X[0],Re=r.convert(M.format,M.colorSpace),Ie=r.convert(M.type),Le=b(M.internalFormat,Re,Ie,M.normalized,M.colorSpace),Be=M.isVideoTexture!==!0,et=Ae.__version===void 0||we===!0,Ee=de.dataReady,ot=y(M,he);De(i.TEXTURE_CUBE_MAP,M);let Xe;if(M.isDepthTexture){if(Le=m(M.format===ri,M.type),et)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,he.width,he.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Le,he.width,he.height,0,Re,Ie,null)}else if(Ne){Be&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Le,he.width,he.height);for(let Oe=0;Oe<6;Oe++){Xe=X[Oe].mipmaps;for(let ct=0;ct<Xe.length;ct++){let Tt=Xe[ct];M.format!==qn?Re!==null?Be?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ct,0,0,Tt.width,Tt.height,Re,Tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ct,Le,Tt.width,Tt.height,0,Tt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ct,0,0,Tt.width,Tt.height,Re,Ie,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ct,Le,Tt.width,Tt.height,0,Re,Ie,Tt.data)}}}else{if(Xe=M.mipmaps,Be&&et){Xe.length>0&&ot++;let Oe=ye(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Le,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(qe){Be?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,X[Oe].width,X[Oe].height,Re,Ie,X[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Le,X[Oe].width,X[Oe].height,0,Re,Ie,X[Oe].data);for(let ct=0;ct<Xe.length;ct++){let xn=Xe[ct].image[Oe].image;Be?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ct+1,0,0,xn.width,xn.height,Re,Ie,xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ct+1,Le,xn.width,xn.height,0,Re,Ie,xn.data)}}else{Be?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Re,Ie,X[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Le,Re,Ie,X[Oe]);for(let ct=0;ct<Xe.length;ct++){let Tt=Xe[ct];Be?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ct+1,0,0,Re,Ie,Tt.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,ct+1,Le,Re,Ie,Tt.image[Oe])}}}E(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Ae.__version=de.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Q(C,M,j,we,de,Ae){let Ce=r.convert(j.format,j.colorSpace),ue=r.convert(j.type),ge=b(j.internalFormat,Ce,ue,j.normalized,j.colorSpace),Ne=n.get(M),qe=n.get(j);if(qe.__renderTarget=M,!Ne.__hasExternalTextures){let X=Math.max(1,M.width>>Ae),he=Math.max(1,M.height>>Ae);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Ae,ge,X,he,M.depth,0,Ce,ue,null):t.texImage2D(de,Ae,ge,X,he,0,Ce,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),$(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,de,qe.__webglTexture,0,me(M)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,de,qe.__webglTexture,Ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(C,M,j){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let we=M.depthTexture,de=we&&we.isDepthTexture?we.type:null,Ae=m(M.stencilBuffer,de),Ce=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;$(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(M),Ae,M.width,M.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(M),Ae,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,C)}else{let we=M.textures;for(let de=0;de<we.length;de++){let Ae=we[de],Ce=r.convert(Ae.format,Ae.colorSpace),ue=r.convert(Ae.type),ge=b(Ae.internalFormat,Ce,ue,Ae.normalized,Ae.colorSpace);$(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(M),ge,M.width,M.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(M),ge,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ge,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(C,M,j){let we=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(M.depthTexture);de.__renderTarget=M;let Ae=we?M.depthTexture.image[0]:M.depthTexture.image;(!de.__webglTexture||Ae.width!==M.width||Ae.height!==M.height)&&(Ae.width=M.width,Ae.height=M.height,M.depthTexture.needsUpdate=!0),we?te(M.depthTexture,0):F(M.depthTexture,0);let Ce=de.__webglTexture,ue=me(M),ge=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,Ne=M.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Qn)$(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,ge,Ce,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,ge,Ce,0);else if(M.depthTexture.format===ri)$(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,ge,Ce,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,ge,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(C){let M=n.get(C),j=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let we=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),we){let de=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,we.removeEventListener("dispose",de)};we.addEventListener("dispose",de),M.__depthDisposeCallback=de}M.__boundDepthTexture=we}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(j)for(let we=0;we<6;we++)se(M.__webglFramebuffer[we],C,we);else C.texture.mipmaps.length>0?se(M.__webglFramebuffer[0],C,0):se(M.__webglFramebuffer,C,0);else if(j){M.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[we]),M.__webglDepthbuffer[we]===void 0)M.__webglDepthbuffer[we]=i.createRenderbuffer(),ne(M.__webglDepthbuffer[we],C,!1);else{let de=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=M.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Ae)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ne(M.__webglDepthbuffer,C,!1);else{let de=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(C,M,j){let we=n.get(C);M!==void 0&&Q(we.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&_e(C)}function Se(C){let M=C.texture,j=n.get(C),we=n.get(M);C.addEventListener("dispose",q),B(C);let de=C.textures,Ae=C.isWebGLCubeRenderTarget===!0,Ce=de.length>1;if(Ce||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=M.version,a.memory.textures++),Ae){j.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps.length>0){j.__webglFramebuffer[ue]=[];for(let ge=0;ge<M.mipmaps.length;ge++)j.__webglFramebuffer[ue][ge]=i.createFramebuffer()}else j.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(M.mipmaps.length>0){j.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)j.__webglFramebuffer[ue]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let ue=0,ge=de.length;ue<ge;ue++){let Ne=n.get(de[ue]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&$(C)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ue=0;ue<de.length;ue++){let ge=de[ue];j.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ue]);let Ne=r.convert(ge.format,ge.colorSpace),qe=r.convert(ge.type),X=b(ge.internalFormat,Ne,qe,ge.normalized,ge.colorSpace,C.isXRRenderTarget===!0),he=me(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,X,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,j.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(j.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),De(i.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps.length>0)for(let ge=0;ge<M.mipmaps.length;ge++)Q(j.__webglFramebuffer[ue][ge],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge);else Q(j.__webglFramebuffer[ue],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);E(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let ue=0,ge=de.length;ue<ge;ue++){let Ne=de[ue],qe=n.get(Ne),X=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(X=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,qe.__webglTexture),De(X,Ne),Q(j.__webglFramebuffer,C,Ne,i.COLOR_ATTACHMENT0+ue,X,0),E(Ne)&&S(X)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,we.__webglTexture),De(ue,M),M.mipmaps.length>0)for(let ge=0;ge<M.mipmaps.length;ge++)Q(j.__webglFramebuffer[ge],C,M,i.COLOR_ATTACHMENT0,ue,ge);else Q(j.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,ue,0);E(M)?S(ue):M.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&_e(C)}function D(C){let M=C.textures;for(let j=0,we=M.length;j<we;j++){let de=M[j];if(E(de)&&de.mipmapsAutoUpdate===!0){let Ae=R(C),Ce=n.get(de).__webglTexture;t.bindTexture(Ae,Ce),S(Ae),t.unbindTexture()}}}let He=[];function le(C){if(C.samples>0){if($(C)===!1){let M=C.textures,j=C.width,we=C.height,de=i.COLOR_BUFFER_BIT,Ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(C),ue=M.length>1;if(ue)for(let Ne=0;Ne<M.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ne=0;Ne<M.length;Ne++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ne]);let qe=n.get(M[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,j,we,0,0,j,we,de,i.NEAREST),o===!0&&(He.length=0,He.push(i.COLOR_ATTACHMENT0+Ne),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&He.push(Ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ne=0;Ne<M.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ne]);let qe=n.get(M[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function me(C){return Math.min(s.maxSamples,C.samples)}function $(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Me(C){let M=a.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function xe(C,M){let j=C.colorSpace,we=C.format,de=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||j!==Pr&&j!==Xn&&(mt.getTransfer(j)===At?(we!==qn||de!==vn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",j)),M}function ye(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=G,this.getTextureUnits=K,this.setTextureUnits=ie,this.setTexture2D=F,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=te,this.rebindTextures=ze,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=$,this.dispose=W}function Nx(i,e){function t(n,s=Xn){let r,a=mt.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lu)return i.BYTE;if(n===cu)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===fu)return i.ALPHA;if(n===du)return i.RGB;if(n===qn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===fa||n===da||n===pa||n===ma)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===vl||n===xl||n===_l||n===yl||n===ga||n===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===vl)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_l)return r.COMPRESSED_R11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ga)return r.COMPRESSED_RG11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sl||n===bl||n===wl||n===Al||n===Tl||n===El||n===Cl||n===Rl||n===Pl||n===Il||n===Nl||n===Ll||n===Dl||n===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===Ol||n===Bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fl)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===kl||n===va||n===Gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dx=`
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

}`,ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:Lx,fragmentShader:Dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,d=null,h=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new ku,x={},w=t.getContextAttributes(),E=null,S=null,R=[],b=[],m=new be,y=null,B=null,P=new Ft;P.viewport=new yt;let O=new Ft;O.viewport=new yt;let q=[P,O],L=new el,U=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let F=R[Y];return F===void 0&&(F=new zs,R[Y]=F),F.getTargetRaySpace()},this.getControllerGrip=function(Y){let F=R[Y];return F===void 0&&(F=new zs,R[Y]=F),F.getGripSpace()},this.getHand=function(Y){let F=R[Y];return F===void 0&&(F=new zs,R[Y]=F),F.getHandSpace()};function k(Y){let F=b.indexOf(Y.inputSource);if(F===-1)return;let V=R[F];V!==void 0&&(V.update(Y.inputSource,Y.frame,c||a),V.dispatchEvent({type:Y.type,data:Y.inputSource}))}function A(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",N);for(let Y=0;Y<R.length;Y++){let F=b[Y];F!==null&&(b[Y]=null,R[Y].disconnect(F))}U=null,W=null,g.reset();for(let Y in x)delete x[Y];if(e.setRenderTarget(E),f=null,h=null,d=null,s=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(m.width,m.height,!1),B!==null){let Y=B.camera;Y.fov=B.fov,Y.zoom=B.zoom,Y.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",A),s.addEventListener("inputsourceschange",N),w.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,Z=null,te=null;w.depth&&(te=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=w.stencil?ri:Qn,Z=w.stencil?ls:Hn);let fe={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(fe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Mn(h.textureWidth,h.textureHeight,{format:qn,type:vn,depthTexture:new xi(h.textureWidth,h.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let V={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,V),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Mn(f.framebufferWidth,f.framebufferHeight,{format:qn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(Y){for(let F=0;F<Y.removed.length;F++){let V=Y.removed[F],Z=b.indexOf(V);Z>=0&&(b[Z]=null,R[Z].disconnect(V))}for(let F=0;F<Y.added.length;F++){let V=Y.added[F],Z=b.indexOf(V);if(Z===-1){for(let fe=0;fe<R.length;fe++)if(fe>=b.length){b.push(V),Z=fe;break}else if(b[fe]===null){b[fe]=V,Z=fe;break}if(Z===-1)break}let te=R[Z];te&&te.connect(V)}}function I(Y,F){F===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(F.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let F=Y.near,V=Y.far;g.texture!==null&&(g.depthNear>0&&(F=g.depthNear),g.depthFar>0&&(V=g.depthFar)),L.near=O.near=P.near=F,L.far=O.far=P.far=V,(U!==L.near||W!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,W=L.far),L.layers.mask=Y.layers.mask|6,P.layers.mask=L.layers.mask&-5,O.layers.mask=L.layers.mask&-3;let Z=Y.parent,te=L.cameras;I(L,Z);for(let fe=0;fe<te.length;fe++)I(te[fe],Z);L.projectionMatrix.copy(P.projectionMatrix),L.projectionMatrixInverse.copy(P.projectionMatrixInverse),B===null&&Y.isPerspectiveCamera&&(B={camera:Y,fov:Y.fov,zoom:Y.zoom}),G(Y,L,Z)};function G(Y,F,V){V===null?Y.matrix.copy(F.matrixWorld):(Y.matrix.copy(V.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(F.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(F.projectionMatrix),Y.projectionMatrixInverse.copy(F.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Eo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return o},this.setFoveation=function(Y){o=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Y){return x[Y]};let K=null;function ie(Y,F){if(u=F.getViewerPose(c||a),p=F,u!==null){let V=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Z=!1;V.length!==L.cameras.length&&(L.cameras.length=0,Z=!0);for(let Pe=0;Pe<V.length;Pe++){let De=V[Pe],Ve=null;if(f!==null)Ve=f.getViewport(De);else{let pe=d.getViewSubImage(h,De);Ve=pe.viewport,Pe===0&&(e.setRenderTargetTextures(S,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(S))}let ee=q[Pe];ee===void 0&&(ee=new Ft,ee.layers.enable(Pe),ee.viewport=new yt,q[Pe]=ee),ee.matrix.fromArray(De.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(De.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Pe===0&&(L.matrix.copy(ee.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Z===!0&&L.cameras.push(ee)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Pe=d.getDepthInformation(V[0]);Pe&&Pe.isValid&&Pe.texture&&g.init(Pe,s.renderState)}if(te&&te.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Pe=0;Pe<V.length;Pe++){let De=V[Pe].camera;if(De){let Ve=x[De];Ve||(Ve=new kr,x[De]=Ve);let ee=d.getCameraImage(De);Ve.sourceTexture=ee}}}}for(let V=0;V<R.length;V++){let Z=b[V],te=R[V];Z!==null&&te!==void 0&&te.update(Z,F,c||a)}K&&K(Y,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),p=null}let oe=new nd;oe.setAnimationLoop(ie),this.setAnimationLoop=function(Y){K=Y},this.dispose=function(){}}},Ux=new gt,fd=new rt;fd.set(-1,0,0,0,1,0,0,0,1);function Fx(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Su(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,w,E,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),d(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),h(g,x),x.isMeshPhysicalMaterial&&f(g,x,S)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),_(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&l(g,x)):x.isPointsMaterial?o(g,x,w,E):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===dn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===dn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let w=e.get(x),E=w.envMap,S=w.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(fd),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function l(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function o(g,x,w,E){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*w,g.scale.value=E*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function h(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,w){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===dn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let w=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ox(i,e,t,n){let s={},r={};function a(w,E){let S=E.program;n.uniformBlockBinding(w,S,s[w.id])}function l(w,E){let S=s[w.id];S===void 0&&(p(w),S=o(w),s[w.id]=S,w.addEventListener("dispose",g));let R=E.program;n.updateUBOMapping(w,R);let b=e.render.frame;r[w.id]!==b&&(c(w),r[w.id]=b)}function o(w){let E=i.createBuffer(),S=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(w){let E=s[w.id],S=w.uniforms,R=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,m=S.length;b<m;b++){let y=S[b];if(Array.isArray(y))for(let B=0,P=y.length;B<P;B++)u(y[B],b,B,R);else u(y,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,E,S,R){if(h(w,E,S,R)===!0){let b=w.__offset,m=w.value;if(Array.isArray(m)){let y=0;for(let B=0;B<m.length;B++){let P=m[B],O=_(P,!0);d(P,w.__data,y),y+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,w.__data)}}function d(w,E,S){typeof w=="number"||typeof w=="boolean"?E[S]=w:w.isMatrix3?(E[S]=w.elements[0],E[S+1]=w.elements[1],E[S+2]=w.elements[2],E[S+3]=0,E[S+4]=w.elements[3],E[S+5]=w.elements[4],E[S+6]=w.elements[5],E[S+7]=0,E[S+8]=w.elements[6],E[S+9]=w.elements[7],E[S+10]=w.elements[8],E[S+11]=0):ArrayBuffer.isView(w)?E.set(w.subarray(0,E.length-S),S):w.toArray(E,S)}function h(w,E,S,R){let b=w.value,m=E+"_"+S;if(Array.isArray(b)){R[m]===void 0&&(R[m]=[]);let y=R[m],B=!1;for(let P=0;P<b.length;P++)f(b[P],y,P)===!0&&(B=!0);return B}return f(b,R,m)}function f(w,E,S){if(E[S]===void 0)return typeof w=="number"||typeof w=="boolean"?E[S]=w:ArrayBuffer.isView(w)?E[S]=w.slice():E[S]=w.clone(),!0;{let R=E[S];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return E[S]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(R.equals(w)===!1)return R.copy(w),!0}}return!1}function p(w){let E=w.uniforms,S=0,R=16;for(let m=0,y=E.length;m<y;m++){let B=Array.isArray(E[m])?E[m]:[E[m]];for(let P=0,O=B.length;P<O;P++){let q=B[P],L=Array.isArray(q.value)?q.value:[q.value],U=Array.isArray(E[m])||Array.isArray(q.value),W=S;for(let A=0,N=L.length;A<N;A++){let I=L[A],G=_(I,U),K=S%R,ie=K%G.boundary,oe=K+ie;S+=ie,oe!==0&&R-oe<G.storage&&(S+=R-oe),A===0&&(W=S),S+=G.storage}let k=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new k((S-W)/Float32Array.BYTES_PER_ELEMENT),q.__offset=W}}let b=S%R;return b>0&&(S+=R-b),w.__size=S,w.__cache={},this}function _(w,E){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=16,S.storage=48):w.isMatrix4?(S.boundary=16,S.storage=64):w.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(S.boundary=16,S.storage=w.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",w),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(w){let E=w.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:l,dispose:x}}var Bx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function zx(){return ai===null&&(ai=new Gn(Bx,16,16,zi,Wn),ai.name="DFG_LUT",ai.minFilter=Vt,ai.magFilter=Vt,ai.wrapS=Kn,ai.wrapT=Kn,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var Jl=class{constructor(e={}){let{canvas:t=yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=vn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,g=new Set([hl,ul,cl]),x=new Set([vn,Hn,er,ls,al,ol]),w=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,m=[],y=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,q=null,L=null,U=null,W=null;this._outputColorSpace=sn;let k=0,A=0,N=null,I=-1,G=null,K=new yt,ie=new yt,oe=null,Y=new it(0),F=0,V=t.width,Z=t.height,te=1,fe=null,Te=null,Pe=new yt(0,0,V,Z),De=new yt(0,0,V,Z),Ve=!1,ee=new Ni,pe=new Io,ve=!1,z=!1,Q=new gt,ne=new H,se=new yt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Se(){return N===null?te:1}let D=n;function He(T,J){return t.getContext(T,J)}let le,me,$,Me,xe,ye,C,M,j,we,de,Ae,Ce,ue,ge,Ne,qe,X,he,Re,Ie,Le,Be;try{let T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),D===null){let J="webgl2";if(D=He(J,T),D===null)throw He(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(T){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),tt("WebGLRenderer: "+T.message),T}function et(){le=new $0(D),le.init(),Ie=new Nx(D,le),me=new z0(D,le,e,Ie),$=new Px(D,le),me.reversedDepthBuffer&&h&&$.buffers.depth.setReversed(!0),L=D.createFramebuffer(),U=D.createFramebuffer(),W=D.createFramebuffer(),Me=new j0(D),xe=new gx,ye=new Ix(D,le,$,xe,me,Ie,Me),C=new J0(P),M=new Qp(D),Le=new O0(D,M),j=new K0(D,M,Me,Le),we=new tv(D,j,M,Le,Me),X=new ev(D,me,ye),ge=new k0(xe),de=new mx(P,C,le,me,Le,ge),Ae=new Fx(P,xe),Ce=new xx,ue=new wx(le),qe=new F0(P,C,$,we,p,o),Ne=new Rx(P,we,me),Be=new Ox(D,Me,me,$),he=new B0(D,le,Me),Re=new Q0(D,le,Me),Me.programs=de.programs,P.capabilities=me,P.extensions=le,P.properties=xe,P.renderLists=Ce,P.shadowMap=Ne,P.state=$,P.info=Me}_!==vn&&(B=new iv(_,t.width,t.height,l,s,r));let Ee=new Gu(P,D);this.xr=Ee,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=le.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=le.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(T){T===void 0||T===te||(te=T,this.setSize(V,Z,!1))},this.getSize=function(T){return T.set(V,Z)},this.setSize=function(T,J,ce=!0){if(Ee.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,Z=J,t.width=Math.floor(T*te),t.height=Math.floor(J*te),ce===!0&&(t.style.width=T+"px",t.style.height=J+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,T,J)},this.getDrawingBufferSize=function(T){return T.set(V*te,Z*te).floor()},this.setDrawingBufferSize=function(T,J,ce){V=T,Z=J,te=ce,t.width=Math.floor(T*ce),t.height=Math.floor(J*ce),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,T,J)},this.setEffects=function(T){if(_===vn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let J=0;J<T.length;J++)if(T[J].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(K)},this.getViewport=function(T){return T.copy(Pe)},this.setViewport=function(T,J,ce,re){T.isVector4?Pe.set(T.x,T.y,T.z,T.w):Pe.set(T,J,ce,re),$.viewport(K.copy(Pe).multiplyScalar(Se()).round())},this.getScissor=function(T){return T.copy(De)},this.setScissor=function(T,J,ce,re){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,J,ce,re),$.scissor(ie.copy(De).multiplyScalar(Se()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(T){$.setScissorTest(Ve=T)},this.setOpaqueSort=function(T){fe=T},this.setTransparentSort=function(T){Te=T},this.getClearColor=function(T){return T.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(T=!0,J=!0,ce=!0){let re=0;if(T){let ae=!1;if(N!==null){let Ue=N.texture.format;ae=g.has(Ue)}if(ae){let Ue=N.texture.type,Ye=x.has(Ue),Fe=qe.getClearColor(),We=qe.getClearAlpha(),Qe=Fe.r,st=Fe.g,pt=Fe.b;Ye?(w[0]=Qe,w[1]=st,w[2]=pt,w[3]=We,D.clearBufferuiv(D.COLOR,0,w)):(E[0]=Qe,E[1]=st,E[2]=pt,E[3]=We,D.clearBufferiv(D.COLOR,0,E))}else re|=D.COLOR_BUFFER_BIT}J&&(re|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(re|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&D.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),q=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),B!==null&&B.dispose(),qe.dispose(),Ce.dispose(),ue.dispose(),ye.dispose(),xe.dispose(),C.dispose(),we.dispose(),j.dispose(),Le.dispose(),Be.dispose(),de.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",ke),Ee.removeEventListener("sessionend",lt),un.stop()};function ot(T){T.preventDefault(),Lr("WebGLRenderer: Context Lost."),O=!0}function Xe(){Lr("WebGLRenderer: Context Restored."),O=!1;let T=Me.autoReset,J=Ne.enabled,ce=Ne.autoUpdate,re=Ne.needsUpdate,ae=Ne.type;et(),Me.autoReset=T,Ne.enabled=J,Ne.autoUpdate=ce,Ne.needsUpdate=re,Ne.type=ae}function Oe(T){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ct(T){let J=T.target;J.removeEventListener("dispose",ct),Tt(J)}function Tt(T){xn(T),xe.remove(T)}function xn(T){let J=xe.get(T).programs;J!==void 0&&(J.forEach(function(ce){de.releaseProgram(ce)}),(T.isShaderMaterial||T.isNodeMaterial)&&de.releaseShaderCache(T))}this.renderBufferDirect=function(T,J,ce,re,ae,Ue){J===null&&(J=_e);let Ye=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Fe=Ia(T,J,ce,re,ae);$.setMaterial(re,Ye);let We=ce.index,Qe=1;if(re.wireframe===!0){if(We=j.getWireframeAttribute(ce),We===void 0)return;Qe=2}let st=ce.drawRange,pt=ce.attributes.position,$e=st.start*Qe,dt=(st.start+st.count)*Qe;Ue!==null&&($e=Math.max($e,Ue.start*Qe),dt=Math.min(dt,(Ue.start+Ue.count)*Qe)),We!==null?($e=Math.max($e,0),dt=Math.min(dt,We.count)):pt!=null&&($e=Math.max($e,0),dt=Math.min(dt,pt.count));let Bt=dt-$e;if(Bt<0||Bt===1/0)return;Le.setup(ae,re,Fe,ce,We);let Rt,Et=he;if(We!==null&&(Rt=M.get(We),Et=Re,Et.setIndex(Rt)),ae.isMesh)re.wireframe===!0?($.setLineWidth(re.wireframeLinewidth*Se()),Et.setMode(D.LINES)):Et.setMode(D.TRIANGLES);else if(ae.isLine){let jt=re.linewidth;jt===void 0&&(jt=1),$.setLineWidth(jt*Se()),ae.isLineSegments?Et.setMode(D.LINES):ae.isLineLoop?Et.setMode(D.LINE_LOOP):Et.setMode(D.LINE_STRIP)}else ae.isPoints?Et.setMode(D.POINTS):ae.isSprite&&Et.setMode(D.TRIANGLES);if(ae.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Et.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let jt=ae._multiDrawStarts,Ze=ae._multiDrawCounts,hn=ae._multiDrawCount,bt=We?M.get(We).bytesPerElement:1,qi=xe.get(re).currentProgram.getUniforms();for(let en=0;en<hn;en++)qi.setValue(D,"_gl_DrawID",en),Et.render(jt[en]/bt,Ze[en])}else if(ae.isInstancedMesh)Et.renderInstances($e,Bt,ae.count);else if(ce.isInstancedBufferGeometry){let jt=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Ze=Math.min(ce.instanceCount,jt);Et.renderInstances($e,Bt,Ze)}else Et.render($e,Bt)};function Ra(T,J,ce,re){q!==null&&T.isNodeMaterial&&q.setObject(re,T),ve===!0&&ge.setState(T,ce,!1),T.transparent===!0&&T.side===an&&T.forceSinglePass===!1?(T.side=dn,T.needsUpdate=!0,_t(T,J,re),T.side=ii,T.needsUpdate=!0,_t(T,J,re),T.side=an):_t(T,J,re)}this.compile=function(T,J,ce=null){ce===null&&(ce=T),q!==null&&q.renderStart(T,J,ce),b=ue.get(ce),b.init(J),y.push(b),ce.traverseVisible(function(ae){ae.isLight&&ae.layers.test(J.layers)&&(b.pushLight(ae),ae.castShadow&&b.pushShadow(ae))}),T!==ce&&T.traverseVisible(function(ae){ae.isLight&&ae.layers.test(J.layers)&&(b.pushLight(ae),ae.castShadow&&b.pushShadow(ae))}),b.setupLights(),q!==null&&q.updateLights(b.state.lightsArray),z=this.localClippingEnabled,ve=ge.init(this.clippingPlanes,z),ve===!0&&ge.setGlobalState(this.clippingPlanes,J),q!==null&&Ne.render(b.state.shadowsArray,ce,J);let re=new Set;return T.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ue=ae.material;if(Ue)if(Array.isArray(Ue))for(let Ye=0;Ye<Ue.length;Ye++){let Fe=Ue[Ye];Ra(Fe,ce,J,ae),re.add(Fe)}else Ra(Ue,ce,J,ae),re.add(Ue)}),b=y.pop(),q!==null&&q.renderEnd(),re},this.compileAsync=function(T,J,ce=null){let re=this.compile(T,J,ce);return new Promise(ae=>{function Ue(){if(re.forEach(function(Ye){let We=xe.get(Ye).currentProgram;(We===void 0||We.isReady())&&re.delete(Ye)}),re.size===0){ae(T);return}setTimeout(Ue,10)}le.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let ds=null;function Pa(T){ds&&ds(T)}function ke(){un.stop()}function lt(){un.start()}let un=new nd;un.setAnimationLoop(Pa),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(T){ds=T,Ee.setAnimationLoop(T),T===null?un.stop():un.start()},Ee.addEventListener("sessionstart",ke),Ee.addEventListener("sessionend",lt),this.render=function(T,J){if(J!==void 0&&J.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;q!==null&&q.renderStart(T,J);let ce=Ee.enabled===!0&&Ee.isPresenting===!0,re=B!==null&&(N===null||ce)&&B.begin(P,N);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(J),J=Ee.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,J,N),b=ue.get(T,y.length),b.init(J),b.state.textureUnits=ye.getTextureUnits(),y.push(b),Q.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?pe.setFromArrayCamera(J):ee.setFromProjectionMatrix(Q,Tn,J.reversedDepth),z=this.localClippingEnabled,ve=ge.init(this.clippingPlanes,z),R=Ce.get(T,m.length),R.init(),m.push(R),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let Ye=P.xr.getDepthSensingMesh();Ye!==null&&Ln(Ye,J,-1/0,P.sortObjects)}Ln(T,J,0,P.sortObjects),R.finish(),q!==null&&q.updateLights(b.state.lightsArray),P.sortObjects===!0&&R.sort(fe,Te),ze=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,ze&&qe.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ge.beginShadows();let ae=b.state.shadowsArray;if(Ne.render(ae,T,J),ve===!0&&ge.endShadows(),(re&&B.hasRenderPass())===!1){let Ye=R.opaque,Fe=R.transmissive;if(b.setupLights(),J.isArrayCamera){let We=J.cameras;if(Fe.length>0)for(let Qe=0,st=We.length;Qe<st;Qe++){let pt=We[Qe];mr(Ye,Fe,T,pt)}ze&&qe.render(T);for(let Qe=0,st=We.length;Qe<st;Qe++){let pt=We[Qe];Ai(R,T,pt,pt.viewport)}}else Fe.length>0&&mr(Ye,Fe,T,J),ze&&qe.render(T),Ai(R,T,J)}N!==null&&A===0&&(ye.updateMultisampleRenderTarget(N),ye.updateRenderTargetMipmap(N)),re&&B.end(P),T.isScene===!0&&T.onAfterRender(P,T,J),Le.resetDefaultState(),I=-1,G=null,y.pop(),y.length>0?(b=y[y.length-1],ye.setTextureUnits(b.state.textureUnits),ve===!0&&ge.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?R=m[m.length-1]:R=null,q!==null&&q.renderEnd()};function Ln(T,J,ce,re){if(T.visible===!1)return;if(T.layers.test(J.layers)){if(T.isGroup)ce=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(J);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Ye=J.isArrayCamera?pe:ee;if(!T.frustumCulled||T.intersectsFrustum(Ye)){re&&se.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Q);let Fe=we.update(T),We=T.material;We.visible&&R.push(T,Fe,We,ce,se.z,null,J)}}else if(T.isMesh||T.isLine||T.isPoints){let Ye=J.isArrayCamera?pe:ee;if(!T.frustumCulled||T.intersectsFrustum(Ye)){let Fe=we.update(T),We=T.material;if(re&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),se.copy(T.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),se.copy(Fe.boundingSphere.center)),se.applyMatrix4(T.matrixWorld).applyMatrix4(Q)),Array.isArray(We)){let Qe=Fe.groups;for(let st=0,pt=Qe.length;st<pt;st++){let $e=Qe[st],dt=We[$e.materialIndex];dt&&dt.visible&&R.push(T,Fe,dt,ce,se.z,$e,J)}}else We.visible&&R.push(T,Fe,We,ce,se.z,null,J)}}}let Ue=T.children;for(let Ye=0,Fe=Ue.length;Ye<Fe;Ye++)Ln(Ue[Ye],J,ce,re)}function Ai(T,J,ce,re){let{opaque:ae,transmissive:Ue,transparent:Ye}=T;b.setupLightsView(ce),ve===!0&&ge.setGlobalState(P.clippingPlanes,ce),re&&$.viewport(K.copy(re)),ae.length>0&&Ti(ae,J,ce),Ue.length>0&&Ti(Ue,J,ce),Ye.length>0&&Ti(Ye,J,ce),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function mr(T,J,ce,re){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[re.id]===void 0){let $e=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[re.id]=new Mn(1,1,{generateMipmaps:!0,type:$e?Wn:vn,minFilter:os,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Ue=b.state.transmissionRenderTarget[re.id],Ye=re.viewport||K;Ue.setSize(Ye.z*P.transmissionResolutionScale,Ye.w*P.transmissionResolutionScale);let Fe=P.getRenderTarget(),We=P.getActiveCubeFace(),Qe=P.getActiveMipmapLevel();P.setRenderTarget(Ue),P.getClearColor(Y),F=P.getClearAlpha(),F<1&&P.setClearColor(16777215,.5),P.clear(),ze&&qe.render(ce);let st=P.toneMapping;P.toneMapping=si;let pt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),b.setupLightsView(re),ve===!0&&ge.setGlobalState(P.clippingPlanes,re),Ti(T,ce,re),ye.updateMultisampleRenderTarget(Ue),ye.updateRenderTargetMipmap(Ue),le.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let dt=0,Bt=J.length;dt<Bt;dt++){let Rt=J[dt],{object:Et,geometry:jt,material:Ze,group:hn}=Rt;if(Ze.side===an&&Et.layers.test(re.layers)){let bt=Ze.side;Ze.side=dn,Ze.needsUpdate=!0,ps(Et,ce,re,jt,Ze,hn),Ze.side=bt,Ze.needsUpdate=!0,$e=!0}}$e===!0&&(ye.updateMultisampleRenderTarget(Ue),ye.updateRenderTargetMipmap(Ue))}P.setRenderTarget(Fe,We,Qe),P.setClearColor(Y,F),pt!==void 0&&(re.viewport=pt),P.toneMapping=st}function Ti(T,J,ce){let re=J.isScene===!0?J.overrideMaterial:null;for(let ae=0,Ue=T.length;ae<Ue;ae++){let Ye=T[ae],{object:Fe,geometry:We,group:Qe}=Ye,st=Ye.material;st.allowOverride===!0&&re!==null&&(st=re),Fe.layers.test(ce.layers)&&ps(Fe,J,ce,We,st,Qe)}}function ps(T,J,ce,re,ae,Ue){q!==null&&ae.isNodeMaterial&&q.setObject(T,ae),T.onBeforeRender(P,J,ce,re,ae,Ue),T.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ae.onBeforeRender(P,J,ce,re,T,Ue),ae.transparent===!0&&ae.side===an&&ae.forceSinglePass===!1?(ae.side=dn,ae.needsUpdate=!0,P.renderBufferDirect(ce,J,re,ae,T,Ue),ae.side=ii,ae.needsUpdate=!0,P.renderBufferDirect(ce,J,re,ae,T,Ue),ae.side=an):P.renderBufferDirect(ce,J,re,ae,T,Ue),T.onAfterRender(P,J,ce,re,ae,Ue)}function Ut(T){let J=0;for(let ce of T)ce.texture!==null&&J++;return J}function _t(T,J,ce){J.isScene!==!0&&(J=_e);let re=xe.get(T),ae=b.state.lights,Ue=b.state.shadowsArray,Ye=ae.state.version,Fe=de.getParameters(T,ae.state,Ue,J,ce,b.state.lightProbeGridArray),We=de.getProgramCacheKey(Fe),Qe=re.programs;re.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?J.environment:null,re.fog=J.fog;let st=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;re.envMap=C.get(T.envMap||re.environment,st),re.envMapRotation=re.environment!==null&&T.envMap===null?J.environmentRotation:T.envMapRotation,Qe===void 0&&(T.addEventListener("dispose",ct),Qe=new Map,re.programs=Qe,re.programVariants=new Map);let pt=Qe.get(We);if(pt!==void 0){if(re.currentProgram===pt&&re.lightsStateVersion===Ye)return Yt(T,Fe),pt}else Fe.uniforms=de.getUniforms(T),q!==null&&T.isNodeMaterial&&q.build(T,ce,Fe),T.onBeforeCompile(Fe,P),pt=de.acquireProgram(Fe,We),Qe.set(We,pt),re.uniforms=Fe.uniforms;let $e=re.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&($e.clippingPlanes=ge.uniform),Yt(T,Fe),re.needsLights=Fd(T),re.lightsStateVersion=Ye,re.needsLights&&($e.ambientLightColor.value=ae.state.ambient,$e.sunLights.value=ae.state.sun,$e.sunLightShadows.value=ae.state.sunShadow,$e.directionalLights.value=ae.state.directional,$e.directionalLightShadows.value=ae.state.directionalShadow,$e.spotLights.value=ae.state.spot,$e.spotLightShadows.value=ae.state.spotShadow,$e.rectAreaLights.value=ae.state.rectArea,$e.ltc_1.value=ae.state.rectAreaLTC1,$e.ltc_2.value=ae.state.rectAreaLTC2,$e.pointLights.value=ae.state.point,$e.pointLightShadows.value=ae.state.pointShadow,$e.hemisphereLights.value=ae.state.hemi,$e.sunShadowMatrix.value=ae.state.sunShadowMatrix,$e.sunShadowCascade.value=ae.state.sunShadowCascade,$e.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,$e.spotLightMatrix.value=ae.state.spotLightMatrix,$e.spotLightMap.value=ae.state.spotLightMap,$e.pointShadowMatrix.value=ae.state.pointShadowMatrix),re.numLightProbeGrids=Ut(b.state.lightProbeGridArray),re.currentProgram=pt,re.uniformsList=null,pt}function Xt(T,J,ce,re,ae){let Ue=xe.get(T),Ye=Ue.currentProgram.id+","+re+","+ae,Fe=Ue.programVariants.get(Ye);return Fe===void 0?(Fe=_t(T,J,ce),Ue.programVariants.set(Ye,Fe)):(Ue.currentProgram=Fe,Ue.uniformsList=null,Ue.outputColorSpace=re,Ue.toneMapping=ae),Fe}function wn(T){if(T.uniformsList===null){let J=T.currentProgram.getUniforms();T.uniformsList=tr.seqWithValue(J.seq,T.uniforms)}return T.uniformsList}function Yt(T,J){let ce=xe.get(T);ce.outputColorSpace=J.outputColorSpace,ce.batching=J.batching,ce.batchingColor=J.batchingColor,ce.instancing=J.instancing,ce.instancingColor=J.instancingColor,ce.instancingMorph=J.instancingMorph,ce.skinning=J.skinning,ce.morphTargets=J.morphTargets,ce.morphNormals=J.morphNormals,ce.morphColors=J.morphColors,ce.morphTargetsCount=J.morphTargetsCount,ce.numClippingPlanes=J.numClippingPlanes,ce.numIntersection=J.numClipIntersection,ce.vertexAlphas=J.vertexAlphas,ce.vertexTangents=J.vertexTangents,ce.toneMapping=J.toneMapping}function Ia(T,J,ce,re,ae){J.isScene!==!0&&(J=_e),ye.resetTextureUnits();let Ue=J.fog,Ye=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?J.environment:null,Fe=N===null?P.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:mt.workingColorSpace,We=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Qe=C.get(re.envMap||Ye,We),st=re.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pt=!!ce.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),$e=!!ce.morphAttributes.position,dt=!!ce.morphAttributes.normal,Bt=!!ce.morphAttributes.color,Rt=si;re.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Rt=P.toneMapping);let Et=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,jt=Et!==void 0?Et.length:0,Ze=xe.get(re),hn=b.state.lights;if(ve===!0&&(z===!0||T!==G)){let Nt=T===G&&re.id===I;ge.setState(re,T,Nt)}let bt=!1,qi=!1;re.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==hn.state.version||ae.isBatchedMesh&&Ze.batching===!1||!ae.isBatchedMesh&&Ze.batching===!0||ae.isBatchedMesh&&Ze.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Ze.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Ze.instancing===!1||!ae.isInstancedMesh&&Ze.instancing===!0||ae.isSkinnedMesh&&Ze.skinning===!1||!ae.isSkinnedMesh&&Ze.skinning===!0||ae.isInstancedMesh&&Ze.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ze.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ze.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ze.instancingMorph===!1&&ae.morphTexture!==null||Ze.envMap!==Qe||re.fog===!0&&Ze.fog!==Ue||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ge.numPlanes||Ze.numIntersection!==ge.numIntersection)||Ze.vertexAlphas!==st||Ze.vertexTangents!==pt||Ze.morphTargets!==$e||Ze.morphNormals!==dt||Ze.morphColors!==Bt||Ze.morphTargetsCount!==jt||Ze.numLightProbeGrids!==Ut(b.state.lightProbeGridArray)?bt=!0:(Ze.outputColorSpace!==Fe||Ze.toneMapping!==Rt)&&(qi=!0):(bt=!0,Ze.__version=re.version);let en=Ze.currentProgram;(bt===!0||qi===!0)&&(en=qi===!0?Xt(re,J,ae,Fe,Rt):_t(re,J,ae),q&&re.isNodeMaterial&&q.onUpdateProgram(re,en,Ze));let Na=!1,Ei=!1,Xi=!1,xt=en.getUniforms(),qt=Ze.uniforms;if($.useProgram(en.program)&&(Na=!0,Ei=!0,Xi=!0),re.id!==I&&(I=re.id,Ei=!0),Na||G!==T){$.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xt.setValue(D,"projectionMatrix",T.projectionMatrix),xt.setValue(D,"viewMatrix",T.matrixWorldInverse);let Gt=xt.map.cameraPosition;Gt!==void 0&&Gt.setValue(D,ne.setFromMatrixPosition(T.matrixWorld)),me.logarithmicDepthBuffer&&xt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&xt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),G!==T&&(G=T,Ei=!0,Xi=!0)}if(Ze.needsLights&&(hn.state.sunShadowMap.length>0&&xt.setValue(D,"sunShadowMap",hn.state.sunShadowMap,ye),hn.state.directionalShadowMap.length>0&&xt.setValue(D,"directionalShadowMap",hn.state.directionalShadowMap,ye),hn.state.spotShadowMap.length>0&&xt.setValue(D,"spotShadowMap",hn.state.spotShadowMap,ye),hn.state.pointShadowMap.length>0&&xt.setValue(D,"pointShadowMap",hn.state.pointShadowMap,ye)),ae.isSkinnedMesh){xt.setOptional(D,ae,"bindMatrix"),xt.setOptional(D,ae,"bindMatrixInverse");let Nt=ae.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),xt.setValue(D,"boneTexture",Nt.boneTexture,ye))}ae.isBatchedMesh&&(xt.setOptional(D,ae,"batchingTexture"),xt.setValue(D,"batchingTexture",ae._matricesTexture,ye),xt.setOptional(D,ae,"batchingIdTexture"),xt.setValue(D,"batchingIdTexture",ae._indirectTexture,ye),xt.setOptional(D,ae,"batchingColorTexture"),ae._colorsTexture!==null&&xt.setValue(D,"batchingColorTexture",ae._colorsTexture,ye));let Dn=ce.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&X.update(ae,ce,en),(Ei||Ze.receiveShadow!==ae.receiveShadow)&&(Ze.receiveShadow=ae.receiveShadow,xt.setValue(D,"receiveShadow",ae.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&J.environment!==null&&(qt.envMapIntensity.value=J.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=zx()),Ei){if(xt.setValue(D,"toneMappingExposure",P.toneMappingExposure),Ze.needsLights&&Ud(qt,Xi),Ue&&re.fog===!0&&Ae.refreshFogUniforms(qt,Ue),Ae.refreshMaterialUniforms(qt,re,te,Z,b.state.transmissionRenderTarget[T.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Nt=S,Gt=0;for(let Zn of b.state.lightProbeGridArray)Zn.texture!==null&&(Nt.textures[Gt]=Zn.texture,Nt.min[Gt]=Zn.boundingBox.min,Nt.max[Gt]=Zn.boundingBox.max,Nt.resolution[Gt]=Zn.resolution,Nt.intensity[Gt]=Zn.intensity,Gt++);for(let Zn in Nt)Nt[Zn].length=Gt;qt.probesSH.value=Nt.textures,qt.probesMin.value=Nt.min,qt.probesMax.value=Nt.max,qt.probesResolution.value=Nt.resolution,qt.probesIntensity.value=Nt.intensity}tr.upload(D,wn(Ze),qt,ye)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(tr.upload(D,wn(Ze),qt,ye),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&xt.setValue(D,"center",ae.center),xt.setValue(D,"modelViewMatrix",ae.modelViewMatrix),xt.setValue(D,"normalMatrix",ae.normalMatrix),xt.setValue(D,"modelMatrix",ae.matrixWorld),re.uniformsGroups!==void 0){let Nt=re.uniformsGroups;for(let Gt=0,Zn=Nt.length;Gt<Zn;Gt++){let Ku=Nt[Gt];Be.update(Ku,en),Be.bind(Ku,en)}}return en}function Ud(T,J){T.ambientLightColor.needsUpdate=J,T.sunLights.needsUpdate=J,T.sunLightShadows.needsUpdate=J,T.directionalLights.needsUpdate=J,T.directionalLightShadows.needsUpdate=J,T.pointLights.needsUpdate=J,T.pointLightShadows.needsUpdate=J,T.spotLights.needsUpdate=J,T.spotLightShadows.needsUpdate=J,T.rectAreaLights.needsUpdate=J,T.hemisphereLights.needsUpdate=J}function Fd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(T,J,ce){let re=xe.get(T);re.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),xe.get(T.texture).__webglTexture=J,xe.get(T.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ce,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,J){let ce=xe.get(T);ce.__webglFramebuffer=J,ce.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(T,J=0,ce=0){N=T,k=J,A=ce;let re=null,ae=!1,Ue=!1;if(T){let Fe=xe.get(T);if(Fe.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(D.FRAMEBUFFER,Fe.__webglFramebuffer),K.copy(T.viewport),ie.copy(T.scissor),oe=T.scissorTest,$.viewport(K),$.scissor(ie),$.setScissorTest(oe),I=-1;return}else if(Fe.__webglFramebuffer===void 0)ye.setupRenderTarget(T);else if(Fe.__hasExternalTextures)ye.rebindTextures(T,xe.get(T.texture).__webglTexture,xe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let st=T.depthTexture;if(Fe.__boundDepthTexture!==st){if(st!==null&&xe.has(st)&&(T.width!==st.image.width||T.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(T)}}let We=T.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ue=!0);let Qe=xe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Qe[J])?re=Qe[J][ce]:re=Qe[J],ae=!0):T.samples>0&&ye.useMultisampledRTT(T)===!1?re=xe.get(T).__webglMultisampledFramebuffer:Array.isArray(Qe)?re=Qe[ce]:re=Qe,K.copy(T.viewport),ie.copy(T.scissor),oe=T.scissorTest}else K.copy(Pe).multiplyScalar(te).round(),ie.copy(De).multiplyScalar(te).round(),oe=Ve;if(ce!==0&&(re=L),$.bindFramebuffer(D.FRAMEBUFFER,re)&&$.drawBuffers(T,re),$.viewport(K),$.scissor(ie),$.setScissorTest(oe),ae){let Fe=xe.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+J,Fe.__webglTexture,ce)}else if(Ue){let Fe=J;for(let We=0;We<T.textures.length;We++){let Qe=xe.get(T.textures[We]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+We,Qe.__webglTexture,ce,Fe)}}else if(T!==null&&ce!==0){let Fe=xe.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Fe.__webglTexture,ce)}I=-1};function $u(T){let J=xe.get(T);return(J.__readFormat!==T.format||J.__readType!==T.type)&&(J.__readFormat=T.format,J.__readType=T.type,J.__formatReadable=me.textureFormatReadable(T.format),J.__typeReadable=me.textureTypeReadable(T.type)),J}this.readRenderTargetPixels=function(T,J,ce,re,ae,Ue,Ye,Fe=0){if(!(T&&T.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ye!==void 0&&(We=We[Ye]),Array.isArray(We)&&(We=We[0]),We){let Qe=$.getBoundFramebuffer(D.READ_FRAMEBUFFER);$.bindFramebuffer(D.READ_FRAMEBUFFER,We);try{let st=T.textures[Fe],pt=st.format,$e=st.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Fe);let dt=$u(st);if(dt.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=T.width-re&&ce>=0&&ce<=T.height-ae&&D.readPixels(J,ce,re,ae,Ie.convert(pt),Ie.convert($e),Ue)}finally{$.bindFramebuffer(D.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(T,J,ce,re,ae,Ue,Ye,Fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ye!==void 0&&(We=We[Ye]),Array.isArray(We)&&(We=We[0]),We)if(J>=0&&J<=T.width-re&&ce>=0&&ce<=T.height-ae){let Qe=$.getBoundFramebuffer(D.READ_FRAMEBUFFER);$.bindFramebuffer(D.READ_FRAMEBUFFER,We);let st=T.textures[Fe],pt=st.format,$e=st.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Fe);let dt=$u(st);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.bufferData(D.PIXEL_PACK_BUFFER,Ue.byteLength,D.STREAM_READ),D.readPixels(J,ce,re,ae,Ie.convert(pt),Ie.convert($e),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),$.bindFramebuffer(D.READ_FRAMEBUFFER,Qe);let Rt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Sf(D,Rt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ue),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Bt),D.deleteSync(Rt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,J=null,ce=0){let re=Math.pow(2,-ce),ae=Math.floor(T.image.width*re),Ue=Math.floor(T.image.height*re),Ye=J!==null?J.x:0,Fe=J!==null?J.y:0;ye.setTexture2D(T,0),$.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,ce,0,0,Ye,Fe,ae,Ue),$.unbindTexture()},this.copyTextureToTexture=function(T,J,ce=null,re=null,ae=0,Ue=0){let Ye,Fe,We,Qe,st,pt,$e,dt,Bt,Rt=T.isCompressedTexture?T.mipmaps[Ue]:T.image;if(ce!==null)Ye=ce.max.x-ce.min.x,Fe=ce.max.y-ce.min.y,We=ce.isBox3?ce.max.z-ce.min.z:1,Qe=ce.min.x,st=ce.min.y,pt=ce.isBox3?ce.min.z:0;else{let xt=Math.pow(2,-ae);Ye=Math.floor(T.width*xt),Fe=Math.floor(T.height*xt),T.isDataArrayTexture?We=Rt.depth:T.isData3DTexture?We=Math.floor(Rt.depth*xt):We=1,Qe=0,st=0,pt=0}re!==null?($e=re.x,dt=re.y,Bt=re.z):($e=0,dt=0,Bt=0);let Et=Ie.convert(J.format),jt=Ie.convert(J.type),Ze;J.isData3DTexture?(ye.setTexture3D(J,0),Ze=D.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ye.setTexture2DArray(J,0),Ze=D.TEXTURE_2D_ARRAY):(ye.setTexture2D(J,0),Ze=D.TEXTURE_2D),$.activeTexture(D.TEXTURE0),$.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,J.flipY),$.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),$.pixelStorei(D.UNPACK_ALIGNMENT,J.unpackAlignment);let hn=$.getParameter(D.UNPACK_ROW_LENGTH),bt=$.getParameter(D.UNPACK_IMAGE_HEIGHT),qi=$.getParameter(D.UNPACK_SKIP_PIXELS),en=$.getParameter(D.UNPACK_SKIP_ROWS),Na=$.getParameter(D.UNPACK_SKIP_IMAGES);$.pixelStorei(D.UNPACK_ROW_LENGTH,Rt.width),$.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Rt.height),$.pixelStorei(D.UNPACK_SKIP_PIXELS,Qe),$.pixelStorei(D.UNPACK_SKIP_ROWS,st),$.pixelStorei(D.UNPACK_SKIP_IMAGES,pt);let Ei=T.isDataArrayTexture||T.isData3DTexture,Xi=J.isDataArrayTexture||J.isData3DTexture;if(T.isDepthTexture){let xt=xe.get(T),qt=xe.get(J),Dn=xe.get(xt.__renderTarget),Nt=xe.get(qt.__renderTarget);$.bindFramebuffer(D.READ_FRAMEBUFFER,Dn.__webglFramebuffer),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Gt=0;Gt<We;Gt++)Ei&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get(T).__webglTexture,ae,pt+Gt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get(J).__webglTexture,Ue,Bt+Gt)),D.blitFramebuffer(Qe,st,Qe+Ye,st+Fe,$e,dt,$e+Ye,dt+Fe,D.DEPTH_BUFFER_BIT,D.NEAREST);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(ae!==0||T.isRenderTargetTexture||xe.has(T)){let xt=xe.get(T),qt=xe.get(J);$.bindFramebuffer(D.READ_FRAMEBUFFER,U),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,W);for(let Dn=0;Dn<We;Dn++)Ei?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xt.__webglTexture,ae,pt+Dn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xt.__webglTexture,ae),Xi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qt.__webglTexture,Ue,Bt+Dn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qt.__webglTexture,Ue),ae!==0?D.blitFramebuffer(Qe,st,Qe+Ye,st+Fe,$e,dt,$e+Ye,dt+Fe,D.COLOR_BUFFER_BIT,D.NEAREST):Xi?D.copyTexSubImage3D(Ze,Ue,$e,dt,Bt+Dn,Qe,st,Ye,Fe):D.copyTexSubImage2D(Ze,Ue,$e,dt,Qe,st,Ye,Fe);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Xi?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ze,Ue,$e,dt,Bt,Ye,Fe,We,Et,jt,Rt.data):J.isCompressedArrayTexture?D.compressedTexSubImage3D(Ze,Ue,$e,dt,Bt,Rt.width,Rt.height,We,Et,Rt.data):D.texSubImage3D(Ze,Ue,$e,dt,Bt,Ye,Fe,We,Et,jt,Rt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ue,$e,dt,Ye,Fe,Et,jt,Rt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ue,$e,dt,Rt.width,Rt.height,Et,Rt.data):D.texSubImage2D(D.TEXTURE_2D,Ue,$e,dt,Ye,Fe,Et,jt,Rt);$.pixelStorei(D.UNPACK_ROW_LENGTH,hn),$.pixelStorei(D.UNPACK_IMAGE_HEIGHT,bt),$.pixelStorei(D.UNPACK_SKIP_PIXELS,qi),$.pixelStorei(D.UNPACK_SKIP_ROWS,en),$.pixelStorei(D.UNPACK_SKIP_IMAGES,Na),Ue===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&D.generateMipmap(Ze),$.unbindTexture()},this.initRenderTarget=function(T){xe.get(T).__webglFramebuffer===void 0&&ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ye.setTextureCube(T,0):T.isData3DTexture?ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ye.setTexture2DArray(T,0):ye.setTexture2D(T,0),$.unbindTexture()},this.resetState=function(){k=0,A=0,N=null,$.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var at=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),St=(i,e,t)=>(t=at((t-i)/(e-i)),t*t*(3-2*t)),ft=(i,e,t)=>i+(e-i)*t,Vu=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=i}),Pn=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255),Ma="assets/cenas/",dd=i=>{Ma=i},rr={},ln=(i,e)=>rr[i]??(rr[i]=Promise.all([fetch(Ma+i+".json").then(t=>{if(!t.ok)throw Error(i);return t.json()}),Vu(Ma+i+".png"),e?Vu(Ma+i+"-luz.png"):null]).then(([t,n,s])=>({...t,arte:n,luzImg:s}))),li=i=>{var e;return rr[e="f"+i]??(rr[e]=Vu(Ma+i+".png"))},Je=(i,e=0)=>{let t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)};function pd({lim:i,vale:e,muda:t,cai:n}){let s=0,r=0,a=0,l=0,o=0,c=0,u=0,d=!1,h=f=>t(i=f);return{zera(){s=0,o=u=0},recomeca(){s=0},conta(f){if(s||(s=r=f,a=l=0),l=Math.max(l,f-r),r=f,a++,f-s<=1e3)return;let p=a*1e3/(f-s),_=l<300,g=e()&&l<900;if(s=f,a=l=0,!g)return void(o=c=u=0);if(o=p<26?o+1:0,c=p>50?c+1:0,u=i<.8&&p<20?u+1:0,u>2)return n();let x=o&&p<14&&_;if((o>1||x)&&i>.8){let w=i>1.2&&!x?1:.75;o=0,d=!0,h(w)}else c>2&&!d&&i<2&&h(2)}}}function md({cv:i,quieto:e,guarda:t,caiu:n,avisa:s}){let r=new Jl({canvas:i,antialias:!0,alpha:!0,stencil:!0,powerPreference:"low-power",preserveDrawingBuffer:t});r.setClearColor(0,0),r.autoClear=!1,r.info.autoReset=!1;let a=[],l=[...document.querySelectorAll("[data-cena]")].map(A=>({el:A,nome:A.dataset.cena,l:0,top:0,h:1}));for(let A of l)A.el.style.touchAction||(A.el.style.touchAction="pan-y");let o={R:r,W:0,H:0,vh:0,dpr:0,t:0,dt:0,vivo:!e,quieto:e,toque:null,sec:Object.fromEntries(l.map(A=>[A.nome,A])),avisa:s,sujo:0,pinta:(A=40)=>{u=Math.max(u,A),O()}},c=innerWidth<800?1.25:2,u=3,d=!1,h=0,f=0,p=null,_=scrollY,g=!1,x=()=>{let A=i.clientWidth,N=i.clientHeight,I=Math.min(devicePixelRatio||1,c);if(o.vh=innerHeight,o.larg=matchMedia("(min-width:600px) and (min-aspect-ratio:11/10)").matches,!A||A===o.W&&N===o.H&&I===o.dpr)return!1;Object.assign(o,{W:A,H:N,dpr:I}),r.setPixelRatio(I),r.setSize(A,N,!1);for(let G of l)G.c=G.f=null;for(let G of a)G.mede?.(o);return u=Math.max(u,3),!0},w=0,E=()=>{let A=o.W/o.H<1.1||!o.larg;for(let N of l){let I=0,G=Math.min(1,N.h/o.vh);if(A&&N.h<o.vh*1.45){let oe=N.el.getBoundingClientRect().top;for(let Y of N.el.querySelectorAll(".texto,.mesa,[data-ocupa]")){let F=Y.getBoundingClientRect();if(!F.height||F.bottom-oe>o.vh*1.45)continue;let V=(F.top-oe)/o.vh,Z=(F.bottom-oe)/o.vh;Y.matches(".texto")?I=Math.max(I,Z):G=Math.min(G,V)}if(G-I<.28){let Y=(I+G)/2;I=Y-.14,G=Y+.14}}else I=0,G=1;let K=(I+G)/2-.5,ie=G-I;N.c=N.c==null?K:N.c+(K-N.c)*.15,N.f=N.f==null?ie:N.f+(ie-N.f)*.15,Math.abs(K-N.c)<.002&&(N.c=K)}};o.reencaixa=()=>{for(let A of l)A.c=A.f=null;o.pinta(3)},o.encaixa=(A,N)=>{let I=Math.round(N*o.vh+(o.vh-o.H)/2);A.setViewOffset(o.W,o.H,0,-I,o.W,o.H)};let S=()=>{(u>30||++w%6===0||l[0]?.c==null)&&E();let A=e?0:_-scrollY;for(let N of l){let I=N.el.getBoundingClientRect();N.top=I.top,N.h=I.height;let G=I.top-A,K=o.vh;N.l=N.h>K*1.2?at(-G/(N.h-K)):at((K-G)/(K+N.h)),N.curta=N.h<=K*1.45;let ie=G<K*.35&&G+N.h>K*.65;N.visto=ie?(N.visto||0)+o.dt:G>K||G+N.h<0?0:N.visto||0,N.m=at((K*.6-G)/Math.max(1,N.h-K*.4))}};function R(A){o.dt=Math.max(0,Math.min(.05,h?(A-h)/1e3:.016)),h=A,o.vivo=!(d||e),o.vivo&&(o.t+=o.dt),_+=(scrollY-_)*(t?1:1-Math.pow(8e-4,o.dt)),Math.abs(_-scrollY)<.5&&(_=scrollY),S(),o.sujo=u,r.info.reset(),r.setScissorTest(!1),r.clear();let N=null,I=0;for(let K of a){let ie=1e9,oe=-1e9;for(let V of K.secoes){let Z=o.sec[V];Z&&(ie=Math.min(ie,Z.top),oe=Math.max(oe,Z.top+Z.h))}if(ie>o.vh*2.2||oe<-o.vh*1.2)continue;K.perto??(K.perto=K.carrega().then(()=>{K.pronta=!0,K.mede?.(o),s("pronta",{cena:K.secoes[0]}),o.pinta()},V=>{console.error(V)}));let Y=Math.max(0,ie),F=Math.min(o.H,oe);if(!(!K.pronta||F-Y<1)){ie<o.vh/2&&oe>o.vh/2&&(N=K),o.fresta=[0,o.H-F,o.W,F-Y],I++&&r.clearDepth();try{K.anda(o),r.setScissorTest(!0),r.setScissor(...o.fresta),r.clear(!1,!0,!0),K.desenha(o)}catch(V){console.error(V),K.pronta=!1}}}r.setScissorTest(!1),o.meio=N;let G=null;for(let K of l)K.top<=o.vh/2&&K.top+K.h>o.vh/2&&(G=K.nome);G!==p&&(p=G,s("cena",{cena:G})),window.__cenas={tri:r.info.render.triangles,cham:r.info.render.calls,dpr:o.dpr,cena:p,quadros:(window.__cenas?.quadros||0)+1},u>0&&u--}let b=()=>{g||(g=!0,r.setScissorTest(!1),r.clear(),n())},m=pd({lim:c,vale:()=>!t&&o.vivo&&!a.some(A=>A.perto&&!A.pronta),muda:A=>{c=A,x()},cai:b}),y=()=>l.some(A=>{let N=A.el.getBoundingClientRect();return N.bottom>-innerHeight*1.2&&N.top<innerHeight*2.2}),B=()=>l.some(A=>{let N=A.el.getBoundingClientRect();return N.bottom>0&&N.top<innerHeight});function P(A){if(f=0,g)return;if(document.hidden||!y()){u&&(u=0,r.setScissorTest(!1),r.clear()),h=0,m.zera();return}let N=B();N?m.conta(A):m.recomeca(),!g&&((N?o.vivo&&!d||u||_!==scrollY:u||a.some(I=>!I.perto))&&R(A),(N||u)&&O())}function O(){f||(f=requestAnimationFrame(P))}let q=A=>A.closest?.("a,button,input,select,textarea,summary,label,[data-controle],[data-livre]");addEventListener("pointerdown",A=>{if(g)return;let N=A.target.closest?.("[data-cena]");if(!N||q(A.target)||A.button>0)return;let I=a.find(G=>G.pronta&&G.secoes.includes(N.dataset.cena));I?.toque&&(o.toque={c:I,x:A.clientX,x0:A.clientX,y0:A.clientY,s:performance.now(),sec:N.dataset.cena},I.baixo?.(A,o),o.pinta())}),addEventListener("pointermove",A=>{let N=o.toque;if(!N)return;let I=A.clientX-N.x;N.x=A.clientX,N.c.move?.(A,I,o),o.pinta()});let L=A=>{let N=o.toque;N&&(o.toque=null,A.type==="pointerup"&&Math.hypot(A.clientX-N.x0,A.clientY-N.y0)<9&&performance.now()-N.s<600&&N.c.toque(A,o,N),N.c.solta?.(N,o),o.pinta())};addEventListener("pointerup",L),addEventListener("pointercancel",L);let U=new aa,W=new be;o.mira=(A,N)=>{let I=i.getBoundingClientRect();return W.set((A.clientX-I.left)/I.width*2-1,1-(A.clientY-I.top)/I.height*2),U.setFromCamera(W,N),U};let k=new H;return o.naTela=(A,N,I,G)=>(k.set(A,N,I).project(G),{x:(k.x+1)/2*o.W,y:(1-k.y)/2*o.H}),o.ponto=(A,N,I,G)=>k.set(A*2-1,1-N*o.vh/o.H*2,.5).unproject(G).sub(G.position).normalize().multiplyScalar(I).add(G.position),addEventListener("scroll",()=>o.pinta(3),{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden||o.pinta(3)}),new ResizeObserver(()=>{x()&&!g&&!document.hidden&&R(performance.now()),o.pinta(3)}).observe(i),addEventListener("resize",()=>{x(),o.pinta(3)}),i.addEventListener("webglcontextlost",A=>{A.preventDefault(),b()}),x(),{e:o,R:r,poe:A=>{A.secoes.some(N=>o.sec[N])&&a.push(A)},pausa:A=>{d=A,h=0,o.pinta()}}}function ar(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new vt;o.morphTargetsRelative=l;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}o.setIndex(d)}for(let u in r){let d=gd(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;o.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][h]);let p=gd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;o.morphAttributes[u].push(p)}}}return o}function gd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?pn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),l=new mn(a,t,n),o=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=o/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let _=u.getComponent(h,p);l.setComponent(h+d,p,_)}}else a.set(u.array,o);o+=u.count*t}return s!==void 0&&(l.gpuType=s),l}var kx=new Float64Array(1),t1=new Int32Array(kx.buffer);var vd=['<path d="M3 20h4v-7H3ZM10 20h4V8h-4ZM17 20h4V3h-4Z"/>','<path d="M2 11h20c0 6-4 10-7 10H9c-3 0-7-4-7-10Z"/><path d="M8 3c2 2-2 3 0 6M13 3c2 2-2 3 0 6" fill="none" stroke-width="1.9"/>','<path fill-rule="evenodd" d="M8 3h11c3 0 3 8 0 8v10h-9V11c-5 2-6-8-2-8Zm0 2c-2 0-2 5 0 5s2-5 0-5Z"/>','<path fill-rule="evenodd" d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm4 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm4 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/>','<circle cx="5" cy="12" r="3"/><circle cx="19" cy="12" r="3"/><path d="M9 7c2 3 2 7 0 10M12 5v14M15 7c-2 3-2 7 0 10" fill="none" stroke-width="1.9"/>','<path fill-rule="evenodd" d="M2 7h20v5h-6a7 7 0 1 1-14 1Zm7 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/><path d="M17 1v4M21 2l-2 3" stroke-width="1.9"/>','<path fill-rule="evenodd" d="M14 3a5 5 0 0 1 7 7L10 21a5 5 0 0 1-7-7Zm-2 5 4 4 3-3a3 3 0 0 0-4-4Z"/>','<path d="M15 2a10 10 0 1 0 7 14A9 9 0 0 1 15 2Z"/><circle cx="19" cy="6" r="1.7"/>','<path fill-rule="evenodd" d="M4 2h14a2 2 0 0 1 2 2v18H4Zm3 4v2h9V6Zm0 5v2h9v-2Zm0 5v2h6v-2Z"/>','<path d="M12 2a7 7 0 0 1 7 7v5l2 4H3l2-4V9a7 7 0 0 1 7-7ZM9 19h6a3 3 0 0 1-6 0Z"/>'];function xd(i){let e=new rn,t=new Zt;e.add(t);{let le=new rn;le.background=new it(9414312);let me=(Me,xe,ye,C,M,j,we)=>{let de=new je(new zt(j,we),new gn({color:new it(Me).multiplyScalar(xe),side:2}));de.position.set(ye,C,M),de.lookAt(0,0,0),le.add(de)};me(16777215,7,-5,6,5,5,3),me(16773328,3,6,3,4,2,6),me(16767392,1.6,0,-6,2,10,5),me(16777215,3.5,3,5,-6,5,3),me(12577023,2,-6,0,-5,3,6);let $=new nr(i);e.environment=$.fromScene(le,.03,.1,100,{size:128}).texture,e.environmentIntensity=.5,$.dispose()}let n=new ra(16777215,1.35);n.position.set(-3,5,6),e.add(n,new na(16777215,16769712,.98));let s=(le,me={})=>new is({color:le,roughness:.34,clearcoat:.9,clearcoatRoughness:.12,...me}),r=1.5,a=1.98,l=.7,o=(le,me,$)=>{let Me=r*(1-.03*me/a);return Math.pow(Math.pow(Math.pow(Math.abs(le/Me),2.9)+Math.pow(Math.abs(me/a),2.7),3.2/2.8)+Math.pow(Math.abs($/l),3.2),1/3.2)},c=(le,me,$)=>{let Me=0;for(let xe=0;xe<$;xe++){let ye=(Me+me)/2;le(ye)<1?Me=ye:me=ye}return Me},u=(le,me)=>c($=>o(le,me,$),l,20),d=new _i(1,96,60);d.rotateX(Math.PI/2);{let le=d.attributes.position,me=d.attributes.normal,$=new H,Me=new H,xe=[],ye=new it(16742965),C=new it(15227420),M=.004;for(let Ae=0;Ae<le.count;Ae++){$.fromBufferAttribute(le,Ae).normalize(),$.multiplyScalar(c(ue=>o($.x*ue,$.y*ue,$.z*ue),4,22)),le.setXYZ(Ae,$.x,$.y,$.z>.5&&Math.abs($.x)<1.02&&Math.abs($.y-.42)<1.05?.45:$.z),Me.set(o($.x+M,$.y,$.z)-o($.x-M,$.y,$.z),o($.x,$.y+M,$.z)-o($.x,$.y-M,$.z),o($.x,$.y,$.z+M)-o($.x,$.y,$.z-M)).normalize(),me.setXYZ(Ae,Me.x,Me.y,Me.z);let Ce=$.z>0?ye:C;xe.push(Ce.r,Ce.g,Ce.b)}d.setAttribute("color",new Ke(xe,3));let j=d.index.array,we=[],de=Ae=>le.getZ(Ae)>0&&Math.abs(le.getX(Ae))<.96&&Math.abs(le.getY(Ae)-.4)<1.05;for(let Ae=0;Ae<j.length;Ae+=3)de(j[Ae])||de(j[Ae+1])||de(j[Ae+2])||we.push(j[Ae],j[Ae+1],j[Ae+2]);d.setIndex(we)}let h=new je(d,s(16777215,{vertexColors:!0}));t.add(h);{let le=[];for(let me=0;me<60;me++){let $=me/60*Math.PI*2,Me=Math.cos($),xe=Math.sin($),ye=c(C=>o(Me*C,xe*C,0),4,20);le.push(new H(Me*ye,xe*ye,0))}t.add(new je(new jr(new Ys(le,!0),110,.017,5,!0),new yi({color:9383690,roughness:.6})))}let f=(le,me,$,Me=0)=>{let xe=new Zs,ye=le/2,C=me/2,M=(j,we,de,Ae)=>Me?xe.quadraticCurveTo(j,we,de,Ae):xe.lineTo(de,Ae);return xe.moveTo(-ye+$,-C),M(0,-C-Me,ye-$,-C),xe.quadraticCurveTo(ye,-C,ye,-C+$),M(ye+Me,0,ye,C-$),xe.quadraticCurveTo(ye,C,ye-$,C),M(0,C+Me,-ye+$,C),xe.quadraticCurveTo(-ye,C,-ye,C-$),M(-ye-Me,0,-ye,-C+$),xe.quadraticCurveTo(-ye,-C,-ye+$,-C),xe},p=(le,me,$)=>new Qr(le,{depth:me,bevelEnabled:!!$,bevelSize:$,bevelThickness:$,bevelSegments:4,curveSegments:12}),_=1.78,g=_*42/38,x=.42,w=-.045,E=.79;{let le=f(2.24,2.4,.3,.05),me=f(_+.06,g+.06,.09);me.curves.forEach(Me=>["v0","v1","v2"].forEach(xe=>Me[xe]&&(Me[xe].y+=w))),le.holes.push(me);let $=p(le,.36,.05);$.translate(0,x,E-.41),t.add(new je($,s(16774108))),t.add(new je(ar([[0,g/2+.008,_+.05,.034],[0,-g/2-.008,_+.05,.034],[_/2+.008,0,.034,g],[-_/2-.008,0,.034,g]].map(([Me,xe,ye,C])=>new Vn(ye,C,.2).translate(Me,x+w+xe,E-.14))),new yi({color:2306155,roughness:.7})))}let S=760,R=840,b=20,m=120,y=60,B=()=>{let le=document.createElement("canvas");return le.width=S,le.height=R,le},P=le=>{let me=new ni(le);return me.colorSpace=sn,me.anisotropy=4,me},O=B(),q=O.getContext("2d");q.fillStyle="#e4ecd6",q.fillRect(0,0,S,R),q.strokeStyle="#cfe0ea",q.lineWidth=26;for(let le=70;le<700;le+=84)q.beginPath(),q.arc(S/2,R/2+300,le,0,7),q.stroke();q.fillStyle="#f8d3c4",q.fillRect(0,0,S,m-8),q.fillRect(0,R-m+8,S,m),q.fillStyle="#fbe3d8";for(let le=0;le<5;le++)for(let me of[56,R-56])q.beginPath(),q.arc(76+le*152,me,46,0,7),q.fill();let L=B(),U=L.getContext("2d"),W=P(L),k=[],A=(le,me)=>{let $=new je(new zt(_,g),le);return $.position.set(0,x+w,me),t.add($),$},N=(le,me,$=1)=>{let Me=new gn({transparent:!0,depthWrite:!1,...le});return Me.userData.op=$,k.push(Me),A(Me,me)};N({map:P(O)},E-.2);let I=N({map:W},E-.195,.17);I.position.x+=.012,I.position.y-=.016;let G=N({map:W},E-.15),K=new is({color:0,roughness:.06,transparent:!0,blending:rs,depthWrite:!1,specularIntensity:.55}),ie=A(K,E-.045);ie.renderOrder=5;let oe=vd.map(le=>[...le.matchAll(/<path([^>]*)>|<circle([^>]*)>/g)].map(me=>{let $=me[1]||me[2],Me=ye=>($.match(new RegExp("(?:^|\\s)"+ye+'="([^"]*)"'))||[])[1],xe;return me[1]?xe=new Path2D(Me("d")):(xe=new Path2D,xe.arc(+Me("cx"),+Me("cy"),+Me("r"),0,7)),{p:xe,even:Me("fill-rule")==="evenodd",line:+Me("stroke-width")||0,only:Me("fill")==="none"}})),Y="";function F(le,me){let $=me+le.join();if($===Y)return!1;Y=$,U.clearRect(0,0,S,R),U.fillStyle="#1c2a3308";for(let Me=0;Me<30;Me++)for(let xe=0;xe<32;xe++)U.fillRect(y+xe*b+1,m+Me*b+1,b-2,b-2);U.fillStyle="#16232cf2";for(let Me of le){let xe=Me%32,ye=Me>>5;ye<30&&U.fillRect(y+xe*b+1,m+ye*b+1,b-2,b-2)}return oe.forEach((Me,xe)=>{U.save(),U.translate(76+xe%5*152-39,(xe<5?56:R-56)-39),U.scale(3.25,3.25),U.globalAlpha=me===xe+1?.93:.09,U.fillStyle=U.strokeStyle="#16232c",U.lineCap="round";for(let ye of Me)ye.only||U.fill(ye.p,ye.even?"evenodd":"nonzero"),ye.line&&(U.lineWidth=ye.line,U.stroke(ye.p));U.restore()}),W.needsUpdate=!0,!0}let V=(le,me,$,Me="800 92px Grandstander, sans-serif")=>{let xe=document.createElement("canvas"),ye=xe.getContext("2d");return ye.font=Me,xe.width=Math.ceil(ye.measureText(le).width)+24,xe.height=128,ye.font=Me,ye.fillStyle=$,ye.textAlign="center",ye.textBaseline="middle",ye.fillText(le,xe.width/2,68),new je(new zt(me*xe.width/128,me),new gn({map:P(xe),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}))},Z={},te=[],fe=[],Te=ar([new _i(.225,28,10,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.62),new Vr(.225,.225,.14,28,1,!0).rotateX(Math.PI/2).translate(0,0,-.07)]),Pe=s(2907112,{roughness:.42,clearcoat:.55});for(let[le,me,$]of[["A",-.62,-1.24],["B",0,-1.37],["C",.62,-1.24]]){let Me=u(me,$),xe=new Zt,ye=.01,C=new H(o(me+ye,$,Me)-o(me-ye,$,Me),o(me,$+ye,Me)-o(me,$-ye,Me),o(me,$,Me+ye)-o(me,$,Me-ye)).normalize().add(new H(0,0,1.6)).normalize();xe.position.set(me,$,Me),xe.quaternion.setFromUnitVectors(new H(0,0,1),C),xe.updateMatrix(),fe.push(new $s(.248,.034,8,32).applyMatrix4(xe.matrix));let M=new je(Te,Pe);M.position.z=.035,xe.add(M);let j=new je(new _i(.34,8,6),new gn({visible:!1}));j.userData.k=le,xe.add(j),te.push(j),t.add(xe),Z[le]={b:M,t:0}}t.add(new je(ar(fe),s(12075791)));let De=new Zt;De.rotation.y=Math.PI,t.add(De);{let le=p(f(1.7,1.25,.16),.1,.03);le.translate(0,-.12,.62),De.add(new je(le,s(15755816,{roughness:.5,clearcoat:.3})));let me=[];for(let $=0;$<4;$++)me.push(new Vn(.36-.05*$,.022,.012).translate(0,-.46-.055*$,.751));De.add(new je(ar(me),new yi({color:5905412,roughness:.9})))}t.add(new je(ar([-.82,.82].map(le=>new _i(.34,28,18).scale(1,.95,.8).translate(le,1.78,0))),new is({color:2907112,roughness:.25,clearcoat:1})));let Ve=new H(1.6,.5,0);{let le=new je(new $s(.14,.045,10,28),s(15227420));le.position.copy(Ve),t.add(le)}let ee=14,pe=.115,ve=new es(new _i(.05,10,7),new yi({color:14936042,metalness:1,roughness:.2}),ee);ve.frustumCulled=!1,e.add(ve);let z=[],Q=[],ne=new gt,se=new H,_e=new H,ze=()=>t.localToWorld(se.set(Ve.x+.02,Ve.y-.13,0));function Se(le){if(t.updateMatrixWorld(),!z.length){let me=ze();for(let $=0;$<ee;$++)z[$]=new H(me.x+$*.004,me.y-$*pe,me.z),Q[$]=z[$].clone()}for(let me=0;me<le;me++){for(let $=1;$<ee;$++){let Me=z[$],xe=Q[$];_e.copy(Me).sub(xe).multiplyScalar(.965),xe.copy(Me),Me.add(_e),Me.y-=.0045}for(let $=0;$<8;$++){z[0].copy(ze());for(let Me=1;Me<ee;Me++){_e.copy(z[Me]).sub(z[Me-1]);let xe=_e.length()||1e-4,ye=(xe-pe)/xe*(Me===1?1:.5);z[Me].addScaledVector(_e,-ye),Me>1&&z[Me-1].addScaledVector(_e,ye)}for(let Me=2;Me<ee;Me++){let xe=t.worldToLocal(_e.copy(z[Me])),ye=o(xe.x*.965,xe.y*.965,xe.z*.93);ye<1&&(xe.multiplyScalar(1/Math.max(ye,.4)),z[Me].copy(t.localToWorld(xe)))}}}for(let me=0;me<ee;me++)ve.setMatrixAt(me,ne.makeTranslation(z[me].x,z[me].y,z[me].z));ve.instanceMatrix.needsUpdate=!0}let D;{let le=document.createElement("canvas");le.width=le.height=128;let me=le.getContext("2d"),$=me.createRadialGradient(64,64,4,64,64,62);$.addColorStop(0,"#0a164070"),$.addColorStop(.5,"#0a164030"),$.addColorStop(1,"#0a164000"),me.fillStyle=$,me.fillRect(0,0,128,128);let Me=new ni(le);Me.colorSpace=sn,D=new je(new zt(3.5,.6),new gn({map:Me,transparent:!0,depthWrite:!1})),D.position.set(0,-2.32,-.6),D.renderOrder=-1,e.add(D)}{let le=V("Mopalu",.17,"#23306b");le.position.set(0,x+1.075,E+.004),t.add(le);for(let $ in Z){let Me=V($,.17,"#dfe8ff");Me.position.z=.146,Z[$].b.add(Me)}let me=V("Mopalu",.3,"#a33c0b");me.position.set(0,.1,.755),De.add(me)}let He=le=>{k.forEach(me=>{me.opacity=me.userData.op*(1-le)}),De.visible=le<=0,K.opacity=.38*(1-le),ie.visible=le<.98;for(let me of k)me.visible=le<.995};return{scene:e,dev:t,K:Z,hits:te,shell:h,lcdP:G,LW:_,LH:g,CX:0,CY:x+w,FZ:E,tela:F,corrente:Se,abre:He,som:D}}function _d(i,e){let t=new je(new zt(2,2),new Mt({uniforms:{uA:{value:new be(1,1)},uC:{value:new be(.5,.36)},uT:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 vU;uniform vec2 uA,uC;uniform float uT;void main(){vec2 p=(vU-uC)*uA;float d=length(p)/min(1.,max(uA.x,.62)),px=fwidth(d);vec3 c=vec3(.498,.816,.949);for(int i=0;i<4;i++){float r=.30+float(i)*.145+.006*sin(uT*.8-float(i)*.9);c=mix(c,vec3(1.),smoothstep(px,-px,abs(d-r)-.026)*(.5-.12*float(i)));}
float x=vU.x*uA.x,y=vU.y,py=fwidth(y)*1.2,k=1.7/max(uA.x,.75);float a=.185+.028*sin(x*k*3.1+.6+uT*.25)+.014*sin(x*k*6.7-uT*.2),b=.095+.02*sin(x*k*3.6+2.6-uT*.2)+.01*sin(x*k*7.9);c=mix(c,vec3(.294,.553,.941),smoothstep(py,-py,y-a));c=mix(c,vec3(.137,.188,.42),smoothstep(py,-py,y-b));gl_FragColor=vec4(c,1.);}`}));t.frustumCulled=!1,t.renderOrder=-20;let n=xd(i),s=new rn;s.add(t),ca=new Ft(26,1,.05,60),v=new H,v2=new H;let r=(()=>{let f=document.createElement("canvas");f.width=e.W,f.height=e.H;let p=f.getContext("2d",{willReadFrequently:!0});return p.drawImage(e.arte,0,0),[[0,1],[2,3]].map(_=>_.map(g=>{let[x,w,E]=e.quem.s1[g],[S,R,b,m]=e.sp[x],y=p.getImageData(S,R,b,m).data,B=[];for(let P=0;P<m;P++)for(let O=0;O<b;O++){let q=(P*b+O)*4;y[q+3]>200&&y[q]+y[q+1]+y[q+2]<215&&B.push([O+w+16,28-E-m+P])}return B}))})(),a=[".##.##.","#######","#######",".#####.","..###..","...#..."].flatMap((f,p)=>[...f].map((_,g)=>_==="#"?[g,p]:0).filter(Boolean)),l=0,o=0,c=0,u=-9,d=()=>{let f=n.dev.localToWorld(v.set(-n.LW/2,n.CY-n.LH/2,n.FZ-.05)).project(ca),p=f.x,_=f.y,g=n.dev.localToWorld(v2.set(n.LW/2,n.CY+n.LH/2,n.FZ-.05)).project(ca);return[p,_,g.x,g.y]},h=(f,p)=>{f==="A"?c=c%9+1:(f==="C"&&(c=0),u=p+1.6),n.K[f].t=p+.15};return{ativa:f=>f<.42,toca:f=>f<.2,fundo:t,mede(f){t.material.uniforms.uA.value.set(f.W/f.H,1),t.material.uniforms.uC.value.set(f.larg?.71:.5,f.larg?.52:.36),ca.aspect=f.W/f.H,ca.updateProjectionMatrix()},anda(f){let{t:p,vivo:_,W:g,H:x}=f,w=f.P,E=St(.1,.4,w),S=St(.27,.39,w),R=1-St(.03,.16,w),b=f.larg;if(!(f.toque&&f.P<.2)){l+=o,o*=.93;let N=Math.round(l/(Math.PI*2))*Math.PI*2;Math.abs(o)<.002&&(l+=(N-l)*(_?.05:.2))}n.dev.rotation.set((.1+Math.sin(p*.9)*.03)*R,(l+(f.quieto?-.32:-.34+Math.sin(p*.7)*.2))*R,0),n.dev.position.y=Math.sin(p*1.3)*.04*R;for(let N in n.K){let I=n.K[N];I.b.position.z+=((I.t>p||I.s?-.085:.035)-I.b.position.z)*.4}let m=Math.tan(ca.fov*Math.PI/360),y=f.sec.topo||{c:0,f:1},B=b?Math.max(2.75/m,3.35/(m*ca.aspect)):Math.max(2.5/m/(y.f*.97),1.95/(m*ca.aspect)),P=Math.min(n.LH/2/m,n.LW/2/(m*ca.aspect))*.96,O=Math.exp(ft(Math.log(B),Math.log(P),E)),q=1-St(.06,.24,w),L=b?B*m*ca.aspect*.42*q:0,U=b?0:-B*m*2*y.c*q;ca.position.set(-L,ft(0,n.CY,St(0,.55,E))-U,n.FZ-.05+O),ca.lookAt(ca.position.x,ca.position.y,0),ca.updateMatrixWorld(),n.abre(S),(_||f.sujo)&&n.corrente(_?2:f.sujo>2?90:2);let W=p<u,k=Math.floor(p*(W?5:1.7))%2,A=r[W?1:0][k].map(([N,I])=>(I+(W&&k?-3:0))*32+N);if(W)for(let[N,I]of a)A.push((I+3)*32+N+21);n.tela(A,c),n.scene.updateMatrixWorld(),t.material.uniforms.uT.value=p,f.janela=d(),f.abre=S},caixa(f){let p=new Cn().setFromObject(n.shell),_=[1e9,1e9,-1e9,-1e9];for(let g=0;g<8;g++){v.set(g&1?p.max.x:p.min.x,g&2?p.max.y:p.min.y,g&4?p.max.z:p.min.z).project(ca);let x=(v.x+1)/2*f.W,w=(1-v.y)/2*f.H;_[0]=Math.min(_[0],x),_[1]=Math.min(_[1],w),_[2]=Math.max(_[2],x),_[3]=Math.max(_[3],w)}return _},fundoDe:f=>f.R.render(s,ca),desenha:f=>f.R.render(n.scene,ca),baixo(f,p){let _=p.mira(f,ca).intersectObjects([...n.hits,n.shell],!1)[0]?.object.userData.k;_&&(p.toque.k=_,n.K[_].s=1,h(_,p.t))},move(f,p,_){_.toque.k||(o=p*.009,l+=o)},toque(f,p){!p.toque&&p.mira(f,ca).intersectObject(n.lcdP)[0]&&(u=p.t+1.6)},solta(f,p){f.k&&(n.K[f.k].s=0),p.quieto&&(o=0)}}}var Gi=H,or=be,Sd=i=>i.map(([e,...t])=>[e,t.map(Pn)]),Gx=Sd([[0,"#6970ae"],[4.8,"#6970ae"],[5.8,"#a68fb6"],[6.6,"#f6c6a2"],[8,"#fff0d6"],[11,"#fffaf0"],[15,"#fff1d6"],[16.4,"#ffdca6"],[17.4,"#ffc18e"],[18.2,"#f7ac8c"],[18.9,"#c792a8"],[19.8,"#7a76b0"],[20.8,"#6970ae"],[24,"#6970ae"]]),Vx=Sd([[0,"#141b4a","#4a4c96"],[4.8,"#1a2256","#565399"],[6,"#6a7fc4","#ffc3a0"],[7.5,"#74c3ee","#ffeccf"],[10,"#6ec8f0","#d8f3fb"],[15,"#6ec8f0","#dcf4f6"],[16.8,"#7fb8e6","#ffe2b0"],[17.9,"#7a86cf","#ffb487"],[18.8,"#4f4f9f","#f78f86"],[19.8,"#262b6b","#8a62a4"],[20.8,"#141b4a","#4a4c96"],[24,"#141b4a","#4a4c96"]]),yd=(i,e)=>{let t=1;for(;t<i.length-1&&i[t][0]<e;)t++;let n=i[t-1],s=i[t],r=Math.max(0,Math.min(1,(e-n[0])/(s[0]-n[0])));return r=r*r*(3-2*r),n[1].map((a,l)=>a.map((o,c)=>o+(s[1][l][c]-o)*r))},Pt=(i,e=Vt)=>{let t=i.isTexture?i:i.getContext?new ni(i):new Jt(i);return t.colorSpace=Xn,t.generateMipmaps=!1,t.minFilter=t.magFilter=e,t.flipY=!1,t.needsUpdate=!0,t},lr=(()=>{let i=new Gn(new Uint8Array([0,0,0,255]),1,1);return i.needsUpdate=!0,i})(),Vi=()=>({uTempo:{value:0},uCor:{value:new Gi(1,1,1)},uNoite:{value:0},uSol:{value:0},uOnda:{value:99},uOrig:{value:new or(22,24.6)},uSomb:{value:new or},uForca:{value:.35},uCeu1:{value:new Gi},uCeu2:{value:new Gi},uAstro:{value:new Gi},uAsp:{value:new or(1,1)},uFim:{value:new Gi},uNev:{value:0},uPx:{value:1},uVento:{value:1},uToque:{value:new yt(0,0,-9,2.2)},uMolhado:{value:0},uCinza:{value:0},uNv:{value:new Gi(1e4,2e4,0)},uLO:{value:new or},uHor:{value:-1},uGiro:{value:new or(1,0)}}),Md=new Gi,Ql=new Gi;function cr(i,e,t={}){let[n]=yd(Gx,e),[s,r]=yd(Vx,e),a=e<5?1:e<6.5?1-(e-5)/1.5:e<17.2?0:e<19.4?(e-17.2)/2.2:1,l=Math.max(-1,Math.min(1,(e-12.5)/6)),o=t.cinza||0;i.uCor.value.set(...n),i.uCeu1.value.set(...s),i.uCeu2.value.set(...r),o&&(Md.set(...Pn(a>.6?"#4f598f":t.cor||"#a9b8cc")),i.uCor.value.lerp(Md,o*.62),Ql.set(...Pn(a>.6?"#1a2040":t.ceu||"#8fa3ba")),i.uCeu1.value.lerp(Ql,o*.8),Ql.set(...Pn(a>.6?"#343b66":t.ceu2||"#c3d0dc")),i.uCeu2.value.lerp(Ql,o*.8));let c=Math.max(a,o*(t.acende||0));i.uNoite.value=c,i.uSol.value=l,i.uFim.value.copy(i.uCeu2.value),i.uCinza.value=o;let u=Math.max(0,Math.cos(l*1.25));if(i.uSomb.value.set(l*1.25+.12,-.28-.3*(1-u)),i.uForca.value=(a>=1?.16:.4*(1-a)+.16*a)*(1-o*.75),a>.5){let p=Math.min(1,(a-.5)*2);i.uSomb.value.lerp(Hx,p*p)}let d=e>5.6&&e<18.9,h=d?(e-5.6)/13.3:((e<12?e+24:e)-18.9)/10.7,f=i.uAsp.value.x<1.1;return i.uAstro.value.set(f?.91:d?.5+.42*h:.86-.1*h,d?.42+.46*Math.sin(h*Math.PI):.76+.12*Math.sin(h*Math.PI),d?0:1),f&&(i.uAstro.value.y=Math.min(i.uAstro.value.y,.8)),a}var Hx=new or(.35,-.35),ci=`
vec4 pix(sampler2D t,vec2 u,vec2 s){vec2 p=u*s,f=fwidth(p),i=floor(p+.5);p=i+clamp((p-i)/max(f,1e-4),-.5,.5);return texture2D(t,p/s);}
vec3 visor(vec3 c){float l=dot(c,vec3(.3,.59,.11));return mix(vec3(.13,.19,.22),vec3(.894,.925,.839),smoothstep(.28,.62,l));}
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}`,Sa=`
uniform vec3 uCor,uFim;uniform float uNoite,uOnda,uSol,uNev,uTempo;uniform sampler2D uLuz;uniform vec2 uOrig,uReg,uLO;uniform vec3 uNv;
/* a n\xE9voa do horizonte: some no c\xE9u o que est\xE1 longe da c\xE2mera */
vec3 nevoa(vec3 c,vec3 w){return mix(c,uFim,uNv.z*smoothstep(uNv.x,uNv.y,1./gl_FragCoord.w));}
/* de dia n\xE3o h\xE1 luz a somar, e com a cidade montada n\xE3o h\xE1 onda: sai antes, e o quadro fica leve */
vec3 acende(vec3 c,vec3 w,float sombra,float alto){if(uNoite<=0.)return c*uCor*sombra;vec3 p=texture2D(uLuz,(w.xz-uLO)/uReg).rgb*uNoite*alto;vec3 r=max(c*uCor*sombra,c*p*vec3(1.12,1.02,.92));return r+p*p*vec3(.10,.06,.03);}
vec3 onda(vec3 c,vec3 v,vec3 w){if(uOnda>1e3)return c;float d=distance(w.xz,uOrig)-uOnda;d+=(rnd(floor(w.xz*4.))-.5)*1.2;float k=smoothstep(0.,.35,-d);c=mix(v,c,k);return c+vec3(1.,.95,.7)*.5*smoothstep(1.4,0.,abs(d+.6))*step(.05,uOnda);}`;function ur(i){let e=new je(new zt(2,2),new Mt({uniforms:i,depthTest:!0,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 vU;uniform vec3 uCeu1,uCeu2,uAstro;uniform vec2 uAsp;uniform float uNoite,uTempo,uOnda,uCinza,uHor;${ci}
void main(){vec2 p=vU*uAsp;float y=vU.y;vec3 c=uHor>-.5?mix(uCeu2,uCeu1,smoothstep(uHor,uHor+.55,y)):mix(mix(uCeu2,uCeu1,smoothstep(.3,.95,y)),mix(uCeu2,uCeu1,.72),smoothstep(.36,.0,y));
 vec2 g=floor(p*120.);float r=rnd(g);c+=step(.9965,r)*smoothstep(.35,.9,y)*uNoite*(1.-uCinza)*(.55+.45*sin(uTempo*2.+r*900.))*vec3(1.,.96,.8);
 float gr=uAsp.x<1.1?130.:90.;vec2 a=(floor(p*gr)+.5)/gr-uAstro.xy*uAsp;a*=uAsp.x<1.1?1.35:1.;float d=length(a);vec3 k=uAstro.z>.5?vec3(1.,.95,.76):vec3(1.,.93,.62);float m=step(d,.05);if(uAstro.z>.5)m*=1.-step(length(a-vec2(.02,.012)),.04);c+=(k*.22*smoothstep(.3,.04,d))*(1.-uCinza);c=mix(c,k,m*(1.-uCinza));
 gl_FragColor=vec4(mix(vec3(.894,.925,.839),c,smoothstep(2.,14.,uOnda)),1.);}`}));return e.frustumCulled=!1,e.renderOrder=5,e}function hr(i,e){let t=document.createElement("canvas");t.width=40,t.height=16;let n=t.getContext("2d"),s=(h,f,p,_,g)=>{n.fillStyle=g,n.fillRect(h,f,p,_)};s(4,8,32,6,"#fff"),s(8,5,12,4,"#fff"),s(11,2,8,4,"#fff"),s(20,4,10,5,"#fff"),s(2,10,36,3,"#fff"),s(4,13,32,1,"#c3d8f0"),s(2,12,3,1,"#c3d8f0"),s(20,8,10,1,"#e2eefa");let r=Pt(t,wt);r.flipY=!0;let a=[],l=[],o=[],c=[];e.forEach(([h,f,p,_,g=0],x)=>{let w=Math.cos(g)*_/2,E=Math.sin(g)*_/2;a.push(h-w,f,p-E,h+w,f,p+E,h+w,f+_*.4,p+E,h-w,f+_*.4,p-E),l.push(0,0,1,0,1,1,0,1),o.push(h,h,h,h),c.push(x*4,x*4+1,x*4+2,x*4,x*4+2,x*4+3)});let u=new vt;u.setAttribute("position",new Ke(a,3)),u.setAttribute("uv",new Ke(l,2)),u.setAttribute("aF",new Ke(o,1)),u.setIndex(c);let d=new je(u,new Mt({uniforms:{...i,uN:{value:r}},transparent:!0,depthWrite:!1,side:an,vertexShader:"attribute float aF;varying vec2 vU;uniform float uTempo,uVento;void main(){vU=uv;vec3 p=position;p.x+=sin(uTempo*.05+aF)*2.5;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 vU;uniform sampler2D uN;uniform vec3 uCeu2,uCor;uniform float uOnda,uNoite;void main(){vec4 t=texture2D(uN,vU);if(t.a<.5)discard;gl_FragColor=vec4(mix(t.rgb*uCor,uCeu2,.25+.45*uNoite),smoothstep(10.,24.,uOnda)*(.92-.3*uNoite));}"}));return d.frustumCulled=!1,d.renderOrder=-5,d}var cn=()=>({p:[],c:[],a:[],k:[],i:[],n:0}),Kt=(i,e,t,n,s)=>{for(let a=0;a<4;a++){i.p.push(e[a][0],e[a][1],e[a][2]);let l=t.length===4?t[a]:t;i.c.push(l[0],l[1],l[2]),i.a.push(n[0],n[1],n[2],n[3]||0),i.k.push(s[0],s[1])}let r=i.n;i.i.push(r,r+1,r+2,r,r+2,r+3),i.n+=4};function us(i,e,t,n,s,r,a,l,o,c,u){let[d,h,f,p,_]=e.sp[t],g=e.W,x=e.H,w=[[d,h+p],[d+f,h+p],[d+f,h],[d,h]].map(([S,R])=>[S/g,R/x,0]),E=S=>S.map(R=>R.map(b=>b/16));e.rgb??(e.rgb=e.cores.map(S=>Pn("#"+S))),l?Kt(i,E([[n,s+a,r],[n+f,s+a,r],[n+f,s+a,r-p],[n,s+a,r-p]]),w,c,[5,o]):(Kt(i,E([[n,s,r],[n+f,s,r],[n+f,s+p,r],[n,s+p,r]]),w,c,[0,o]),u&&Kt(i,E([[n,s,r-a],[n+f,s,r-a],[n+f,s+p,r-a],[n,s+p,r-a]]),w,c,[6,o]));for(let S=0;S<_.length;S+=5){let R=_[S],b=_[S+1],m=_[S+2],y=_[S+3],B=e.rgb[_[S+4]],P,O;if(l){let q=r-p+b,L=k=>r-p+k,U=s,W=s+a;if(R===0)continue;R===3?(P=[[n+m,U,q+1],[n+y,U,q+1],[n+y,W,q+1],[n+m,W,q+1]],O=4):R===1?(P=[[n+b,U,L(m)],[n+b,U,L(y)],[n+b,W,L(y)],[n+b,W,L(m)]],O=2):(P=[[n+b+1,U,L(y)],[n+b+1,U,L(m)],[n+b+1,W,L(m)],[n+b+1,W,L(y)]],O=3)}else{let q=s+p;if(R===3)continue;R===0?(P=[[n+m,q-b,r],[n+y,q-b,r],[n+y,q-b,r-a],[n+m,q-b,r-a]],O=1):R===1?(P=[[n+b,q-y,r-a],[n+b,q-y,r],[n+b,q-m,r],[n+b,q-m,r-a]],O=2):(P=[[n+b+1,q-y,r],[n+b+1,q-y,r-a],[n+b+1,q-m,r-a],[n+b+1,q-m,r]],O=3)}Kt(i,E(P),B,c,[O,o])}}var In=i=>{let e=new vt;return e.setAttribute("position",new Ke(i.p,3)),e.setAttribute("aC",new Ke(i.c,3)),e.setAttribute("aA",new Ke(i.a,4)),e.setAttribute("aK",new Ke(i.k,2)),e.setIndex(i.i),e},jl=`
uniform float uMonta,uFora,uVento;uniform vec4 uToque;
float mola(float k){k=clamp(k,0.,1.);return 1.-pow(2.,-8.*k)*cos(k*9.5);}
vec3 nasce(vec3 p,vec4 a,float tipo){float k=uMonta*1.25-a.z,m=mola(k/.25),q=smoothstep(0.,.02,k),s=1.-smoothstep(0.,.1,uFora*1.25-a.z);m*=s;q*=smoothstep(0.,.05,s);
 p.xz=a.xy+(p.xz-a.xy)*mix(.6,1.,m)*q;float y=p.y-a.w;y=y*(.25+.75*m)*q+(1.-m)*2.4*q*step(.5,s);
 if(tipo>.5&&tipo<1.5)p.x+=(sin(uTempo*(.9+uVento*.2)+a.x*1.7+a.y)*.05+sin(uTempo*2.3+a.y*2.)*.02+(uVento-1.)*.05)*y*.6*uVento;
 float d=distance(a.xy,uToque.xy),t=uTempo-uToque.z;if(d<uToque.w&&t>0.&&t<1.1){float h=t/1.1;y=y*(1.+.22*sin(h*18.)*exp(-h*5.))+abs(sin(h*6.28))*.5*exp(-h*3.5);}
 p.y=a.w+y;return p;}`,ba="if(abs(aK.y-1.25)<.1){vec2 o=p.xz-aA.xy;p.xz=aA.xy+vec2(o.x*uGiro.x+o.y*uGiro.y,o.y*uGiro.x-o.x*uGiro.y);}",Si=(i,{vert:e,decl:t="",defs:n={}})=>new Mt({uniforms:i,defines:n,side:an,vertexShader:`attribute vec3 aC;attribute vec4 aA;attribute vec2 aK;varying vec3 vC,vW;varying vec2 vK;varying float vH,vY;uniform float uTempo;uniform vec2 uGiro;${t}
void main(){vC=aC;vK=aK;vH=fract(aA.x*3.7+aA.y*1.3);vec3 p=position;vY=p.y-aA.w;${e}}`,fragmentShader:`varying vec3 vC,vW;varying vec2 vK;varying float vH,vY;uniform sampler2D uArte,uGlow;uniform vec2 uTam;${ci}${Sa}
void main(){vec3 c=vC,b,gl=vec3(0.);float s=1.,g=0.,k=floor(vK.x+.5),o=floor(uTempo*3.)*.6;
 if(k<.5||k>4.5){vec4 t=pix(uArte,vC.xy,uTam);if(t.a<.5)discard;c=t.rgb;if(k<.5){if(uNoite>0.){vec4 q=texture2D(uGlow,(floor(vC.xy*uTam)+.5)/uTam);g=q.a*smoothstep(.25+vH*.5,.3+vH*.5,uNoite);gl=q.rgb;}s=1.03;}else if(k>5.5)s=.72;else{s=1.05;if(c.b>.7&&c.r<.4)c+=.16*step(.93,sin(vW.x*9.+o)*sin(floor(vW.z*8.)*2.1+o*.7));}}
 else if(k<1.5){s=1.1;c=mix(c,vec3(1.),.1);}else if(k<2.5)s=mix(.86,.74,clamp(uSol*.5+.5,0.,1.));else if(k<3.5)s=mix(.7,.86,clamp(uSol*.5+.5,0.,1.));else s=.9;
 if(vK.y<.5||k>0.)s*=mix(.8,1.,smoothstep(0.,.55,vY));if(vK.y>.5&&vK.y<1.5)s*=mix(.86,1.05,smoothstep(.5,1.5,vY));
 vec3 v=visor(c),w=vW;w.z+=k<.5?.45:0.;w.x+=k>1.5&&k<2.5?-.4:k>2.5&&k<3.5?.4:0.;
#ifdef DENTRO
 b=acende(c,w,s,.8);
#else
 b=acende(c,w,s,exp(-max(0.,vY-1.2)*.42));
#endif
 if(vK.y>8.5)b=max(b,c*(k<.5?1.06:.8));
 b=mix(b,gl*1.06,g);b=mix(b,uFim,uNev*smoothstep(12.,-14.,vW.z-uReg.y*.5));gl_FragColor=vec4(onda(nevoa(b,vW),v,vW),1.);
}`}),Hu=(i,e)=>new Mt({uniforms:i,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:mu,stencilZPass:pu,side:an,vertexShader:`attribute vec3 aC;attribute vec4 aA;attribute vec2 aK;varying vec2 vU;varying vec3 vW;uniform vec2 uSomb;uniform float uTempo;${jl}
void main(){vU=aC.xy;vec3 p=nasce(position,aA,aK.y);p.xz+=uSomb*(p.y-aA.w);p.y=aA.w+.04;vW=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 vU;varying vec3 vW;uniform sampler2D uArte;uniform float uForca,uOnda;uniform vec2 uOrig,uReg;uniform vec3 uNv;void main(){if(texture2D(uArte,vU).a<.5||${e?"vW.x<0.||vW.x>uReg.x||vW.z<0.||vW.z>uReg.y||":""}distance(vW.xz,uOrig)>uOnda)discard;gl_FragColor=vec4(.10,.12,.32,uForca*(1.-uNv.z*smoothstep(uNv.x,uNv.y,1./gl_FragCoord.w)));}`}),Wx=[[[.45,.74,.36],[.27,.44,.27],[.62,.42,.27],[.5,.33,.22]],[[.95,.86,.62],[.8,.68,.44],[.86,.74,.5],[.78,.64,.42]],[[.93,.97,1],[.72,.8,.9],[.56,.56,.62],[.44,.44,.52]],[[.36,.33,.38],[.24,.21,.26],[.3,.27,.32],[.2,.18,.22]],[[.42,.3,.52],[.24,.18,.34],[.27,.22,.36],[.17,.14,.25]],[[.96,.93,.86],[.72,.66,.58],[.55,.4,.3],[.46,.33,.25]],[[.76,.71,.36],[.5,.45,.24],[.62,.42,.27],[.5,.33,.22]],[[.93,.96,.98],[.7,.78,.84],[.62,.42,.27],[.5,.33,.22]]];function bi(i,e,t,n,s={}){let r=new Zt,{w:a,h:l}=t,o={G:r,w:a,h:l},c=s.cx??a/2,u=s.cz??l/2,d=s.raio??Math.hypot(a,l)/2,h=6,f=document.createElement("canvas");f.width=a*h,f.height=l*h;let p=f.getContext("2d");p.fillStyle="#000",p.fillRect(0,0,f.width,f.height),p.globalCompositeOperation="lighten";let _=document.createElement("canvas");_.width=f.width,_.height=f.height;let g=_.getContext("2d");g.fillStyle="#fff",g.fillRect(0,0,_.width,_.height),g.filter="blur(3px)";let x=(A,N,I,G,K=1)=>{A*=h,N*=h,I*=h;let ie=p.createRadialGradient(A,N,0,A,N,I);ie.addColorStop(0,G),ie.addColorStop(.35,G+"c8"),ie.addColorStop(.7,G+"50"),ie.addColorStop(1,G+"00"),p.globalAlpha=K,p.fillStyle=ie,p.fillRect(A-I,N-I,I*2,I*2)},w=cn(),E=cn(),S=[],R=t.inst;o.postes=[];for(let A=0;A<R.length;A+=7)S.push(R.slice(A,A+7));if(s.gira){for(let A=0;A+2<S.length;A++)if(S[A][6]===1&&S[A+1][6]===1&&S[A+2][6]===1&&e.sp[S[A][0]][3]>22){let N=[(S[A][1]+e.sp[S[A][0]][2]/2-(s.dx||0)*16)/16,Math.round((S[A][3]-(s.dz||0)*16)/16)];for(let I of[0,1,2])S[A+I][7]=N}}S.sort((A,N)=>N[3]-A[3]);for(let[A,N,I,G,K,ie,oe,Y]of S){let F=N-(s.dx||0)*16,V=G-(s.dz||0)*16,Z=e.sp[A][2],te=e.sp[A][3],fe=(F+Z/2)/16,Te=oe===1?Math.round(V/16):V/16-K/32,Pe=Math.min(1,Math.hypot(fe-c,(Te-u)*1.1)/d+(s.atraso?.(fe,Te)||0)),De=(s.alto||0)+(t.degraus?Math.floor(I/48)*3:0),Ve=[fe,Te,Pe*.94+Math.abs(Math.sin(fe*12.9+Te*78.2)*43758)%1*.05,De];Y&&(Ve[0]=Y[0],Ve[1]=Y[1]);let ee=I+(s.alto||0)*16;if(us(w,e,A,F,ee,V,K,ie,Y?1.25:oe,Ve,s.verso),oe===2&&(o.postes.push([fe,ee/16+te/16-.45,V/16+.1]),x(fe,V/16+.2,4.6,"#ffcf8c")),Z>45&&!ie&&te>45&&Z<72&&!s.semPorta&&x(fe,V/16+.5,3.4,"#ffc27a",.95),g.fillStyle=Z>45?"#0009":"#0007",ie||g.fillRect(F/16*h-1,(V-K)/16*h-1,Z/16*h+2,K/16*h+3),ie)continue;let pe=Math.max(1,Math.ceil(K/9)),[ve,z]=e.sp[A],Q=[[ve,z+te],[ve+Z,z+te],[ve+Z,z],[ve,z]].map(([ne,se])=>[ne/e.W,se/e.H,0]);for(let ne=0;ne<pe;ne++){let se=V-(pe>1?K*ne/(pe-1):K/2);Kt(E,[[F,ee,se],[F+Z,ee,se],[F+Z,ee+te,se],[F,ee+te,se]].map(_e=>_e.map(ze=>ze/16)),Q,Ve,[0,oe])}}for(let A of s.pocas||[])x(...A);if(s.solta){p.globalCompositeOperation="source-over",p.globalAlpha=1,p.fillStyle="#000";for(let A of[[0,0,f.width,1],[0,f.height-1,f.width,1],[0,0,1,f.height],[f.width-1,0,1,f.height]])p.fillRect(...A)}e.tArte??(e.tArte=Pt(e.arte)),e.tLuz??(e.tLuz=e.luzImg?Pt(e.luzImg):qx());let b=o.U={...i,uMonta:{value:s.pronta?1:0},uFora:{value:0},uRaio:{value:999},uBuraco:{value:-1},uReg:{value:new be(a,l)},uLuz:{value:Pt(f)},uAO:{value:Pt(_)},uArte:{value:e.tArte},uGlow:{value:e.tLuz},uTam:{value:new be(e.W,e.H)},uGanho:{value:s.ganho||1},uChao:{value:Pt(n)},uCT:{value:new be(n.width,n.height)},uLados:{value:Wx[s.lado||0].map(A=>new H(...A))},uCen:{value:new be(c,u)}},m="vW=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);",y=o.cidade=new je(In(w),Si(b,{decl:jl,vert:"p=nasce(p,aA,aK.y);"+ba+m}));y.renderOrder=1;let B=In(E),P=o.sombra=new je(B,Hu(b,!s.inteira));P.renderOrder=3;let O=cn(),q=s.alto||0,L=s.fundo??-2.2,U=(A,N,I,G,K,ie=I,oe=G,Y=t.hq||l)=>Kt(O,[[A,K,G],[N,K,G],[N,K,I],[A,K,I]],[[A/a,oe/Y,K],[N/a,oe/Y,K],[N/a,ie/Y,K],[A/a,ie/Y,K]],[0,0,0],[0,0]),W=(A,N,I)=>Kt(O,A,[0,0,N],[0,0,0],[I,0]);if(t.degraus){let A=t.hq=t.degraus.at(-1)[1]+4,N=0,I=t.degraus;o.nivel=[],I.forEach(([G,K,ie],oe)=>{let Y=G-2*oe-2,F=K-2*oe-2;o.nivel.push([Y,F,ie]),U(1,a-1,Y,F,ie,G,K,64);let V=oe<I.length-1?I[oe+1][2]:L;oe<I.length-1?Kt(O,[[1,V,F],[a-1,V,F],[a-1,ie,F],[1,ie,F]],[[1/a,(K+2)/64,0],[(a-1)/a,(K+2)/64,0],[(a-1)/a,K/64,0],[1/a,K/64,0]],[0,0,0],[4,0]):W([[1,L,F],[a-1,L,F],[a-1,ie,F],[1,ie,F]],ie,1),W([[1,L,Y],[1,L,F],[1,ie,F],[1,ie,Y]],ie,2),W([[a-1,L,F],[a-1,L,Y],[a-1,ie,Y],[a-1,ie,F]],ie,3)}),W([[a-1,L,0],[1,L,0],[1,I[0][2],0],[a-1,I[0][2],0]],I[0][2],1)}else if(!t.q&&s.inteira)U(0,a,0,l,0);else if(!t.q)U(0,a,0,l,0),W([[0,L,l],[a,L,l],[a,0,l],[0,0,l]],0,1),W([[0,L,0],[0,L,l],[0,0,l],[0,0,0]],0,2),W([[a,L,l],[a,L,0],[a,0,0],[a,0,l]],0,3);else{let A=t.q,N=(I,G)=>{if(I<0||G<0||I>=a||G>=l)return-9;let K=A.charCodeAt(G*a+I)-48;return s.altura(K)};o.al=N;for(let I=0;I<l;I++){for(let G=0;G<a;){let K=N(G,I);if(K<-5){G++;continue}let ie=G+1;for(;ie<a&&N(ie,I)===K;)ie++;U(G,ie,I,I+1,K),G=ie}for(let G=0;G<a;){let K=N(G,I),ie=N(G,I+1);if(K<.1||ie>=K){G++;continue}let oe=G+1;for(;oe<a&&N(oe,I)===K&&N(oe,I+1)===ie;)oe++;let Y=Math.max(ie,L);W([[G,Y,I+1],[oe,Y,I+1],[oe,K,I+1],[G,K,I+1]],K,1),G=oe}}for(let I=0;I<a;I++)for(let G of[-1,1])for(let K=0;K<l;){let ie=N(I,K),oe=N(I+G,K);if(ie<.1||oe>=ie){K++;continue}let Y=K+1;for(;Y<l&&N(I,Y)===ie&&N(I+G,Y)===oe;)Y++;let F=Math.max(oe,L),V=G>0?I+1:I;W(G<0?[[V,F,K],[V,F,Y],[V,ie,Y],[V,ie,K]]:[[V,F,Y],[V,F,K],[V,ie,K],[V,ie,Y]],ie,G<0?2:3),K=Y}}let k=o.base=new je(In(O),new Mt({uniforms:b,side:s.verso?an:ii,vertexShader:"attribute vec3 aC;attribute vec2 aK;varying vec3 vW,vC;varying float vF;void main(){vW=position;vC=aC;vF=aK.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vW,vC;varying float vF;uniform sampler2D uChao,uAO;uniform float uGanho,uMonta,uRaio,uBuraco,uMolhado;uniform vec2 uCT,uCen;uniform vec3 uLados[4];${ci}${Sa}
void main(){vec3 c;float s=1.,k=floor(vF+.5),t=floor(uTempo*2.),dc=distance(vW.xz,uCen)+(rnd(floor(vW.xz*2.))-.5)*1.5;if(dc>uRaio||dc<uBuraco)discard;vec3 em=vec3(0.);
 if(k<.5||k>3.5){c=min(pix(uChao,vC.xy,uCT).rgb*uGanho,vec3(1.));if(k<.5){float ao=texture2D(uAO,vW.xz/uReg).r;s=mix(1.,ao,.55*smoothstep(.2,.7,uMonta)*(1.-smoothstep(.2,1.,uFimA())));}else s=.9;
  if(c.b>.7&&c.r<.4){vec2 q=floor(vW.xz*vec2(4.,8.));float o=sin(q.x*.7+q.y*1.9+t*.8)*sin(q.y*2.7-t*.35);c+=vec3(.2,.2,.14)*step(.82,o);}
  if(c.r>.85&&c.g<.55&&c.b<.25)em=c*(.75+.25*sin(uTempo*2.+floor(vW.x*4.)));
  if(uMolhado>0.&&k<.5){float n=rnd(floor(vW.xz*.5)+3.);c*=1.-.16*uMolhado;vec2 cel=floor(vW.xz*1.6),f=fract(vW.xz*1.6)-.5;float a=fract(uTempo*1.3+rnd(cel)*7.),r=length(floor(f*14.)/14.);c+=.22*uMolhado*step(abs(r-a*.45),.05)*(1.-a)*step(.35,rnd(cel+floor(uTempo*1.3+rnd(cel)*7.)));}}
 else{vec2 q=floor(vec2(k>1.5?vW.z:vW.x,vC.z-vW.y)*16.);float d=q.y,r=rnd(floor(q/vec2(2.,1.))),b=4.+floor(rnd(vec2(floor(q.x/3.),7.))*4.);c=d<b?uLados[0]:d<b+1.?uLados[1]:mix(uLados[2],uLados[3],step(16.+floor(sin(q.x*.09)*3.),d));if(d>b+1.&&r>.95)c*=.84;if(d>b+1.&&r<.03)c*=1.25;if(d<b&&r>.9)c*=1.1;s=k<1.5?.97:.78;s*=mix(1.,.72,smoothstep(0.,36.,d));}
 vec3 f=acende(c,vW,s,k<.5?1.:.35);f=max(f,em);f=mix(f,uFim,uNev*smoothstep(12.,-14.,vW.z-uReg.y*.5));gl_FragColor=vec4(onda(nevoa(f,vW),vec3(.894,.925,.839),vW),1.);}`.replace("void main()",`float uFimA(){return 0.;}
void main()`)}));k.renderOrder=2,r.add(y,P,k);for(let A of r.children)A.geometry.computeBoundingSphere(),A.geometry.boundingSphere.radius+=6;return o.lib=()=>{for(let A of r.children)A.geometry.dispose(),A.material.dispose();b.uLuz.value.dispose(),b.uAO.value.dispose()},o}var bd,qx=()=>bd??(bd=(()=>{let i=new Gn(new Uint8Array(4),1,1);return i.needsUpdate=!0,i})());function Hi(i,e,t,n={}){let s=t.length,r=cn(),a=t.map(()=>new yt),l=t.map(()=>new yt(0,1,1,0)),o=t.map((f,p)=>({nome:f,i:p,x:0,y:0,z:0,ry:0,q:0,sx:1,sy:1,ve:!0,sombra:1,vira:1,alto:0}));t.forEach((f,p)=>e.quem[f].forEach(([_,g,x,w],E)=>{let S=n.fino?.[f]??6;us(r,e,_,g,x,3,S,0,0,[p,E,0,0],1),w>=0&&us(r,e,w,g-1,x-1,3-S*.5,1,0,7,[p,E,0,0],1)})),e.tArte??(e.tArte=Pt(e.arte));let c={...i,uBorda:{value:1},uP:{value:a},uQ:{value:l},uArte:{value:e.tArte},uGlow:{value:lr},uTam:{value:new be(e.W,e.H)},uLuz:n.luz||{value:lr},uReg:n.reg||{value:new be(1,1)}};c.uGlow={value:(()=>{let f=new Gn(new Uint8Array(4),1,1);return f.needsUpdate=!0,f})()};let u=new je(In(r),Si(c,{decl:`uniform float uBorda;uniform vec4 uP[${s}],uQ[${s}];`,vert:"int i=int(aA.x+.5);vec4 P=uP[i],Q=uQ[i];float s=Q.w*(aK.y>6.5&&aK.y<7.5?uBorda:1.)*step(abs(aA.y-Q.x),.5);p*=vec3(Q.y,Q.z,1.)*s;float a=cos(P.w),b=sin(P.w);p=vec3(p.x*a+p.z*b,p.y,p.z*a-p.x*b)+P.xyz;vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);"}));u.frustumCulled=!1,u.renderOrder=1;let d=new es(new Gr(.5,12).rotateX(-Math.PI/2),new gn({color:1317448,transparent:!0,opacity:.3,depthWrite:!1}),s);d.frustumCulled=!1,d.renderOrder=4;let h=new gt;return{V:c,malha:u,sombra:d,atores:o,por:f=>o.filter(p=>p.nome===f),grava(){for(let f of o){a[f.i].set(f.x,f.y+f.alto,f.z,f.ry),l[f.i].set(f.q,f.sx*(f.espelha?f.vira:1),f.sy,f.ve?1:0);let p=f.ve&&f.sombra?f.sombra*(1-Math.min(.7,f.alto*.3)):0;h.makeScale(p,1,p*.55),h.setPosition(f.x,f.y+.05,f.z+.02),d.setMatrixAt(f.i,h)}d.instanceMatrix.needsUpdate=!0}}}function ec(i,e,t){let n=(r,a)=>r>=0&&a>=0&&r<e&&a<t&&i[a*e+r]===".",s=(r,a)=>{r=Math.floor(r),a=Math.floor(a);for(let l=0;l<7;l++)for(let o=-l;o<=l;o++)for(let c=-l;c<=l;c++)if(Math.max(Math.abs(c),Math.abs(o))===l&&n(r+c,a+o))return[r+c,a+o]};return{L:n,perto:s,rota(r,a,l,o){let c=s(r,a),u=s(l,o);if(!c||!u)return[];let d=new Int32Array(e*t).fill(-1),h=c[1]*e+c[0],f=u[1]*e+u[0],p=[h];d[h]=h;for(let g=0;g<p.length&&d[f]<0;g++){let x=p[g],w=x%e,E=x/e|0;for(let[S,R]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){let b=w+S,m=E+R,y=m*e+b;n(b,m)&&d[y]<0&&(!S||!R||n(w+S,E)&&n(w,E+R))&&(d[y]=x,p.push(y))}}if(d[f]<0)return[];let _=[];for(let g=f;g!==h;g=d[g])_.push([g%e+.5,(g/e|0)+.72]);return _.reverse()}}}function wa(i,e,t){let n=i.rota?.[0];if(!n)return!0;let s=n[0]-i.x,r=n[1]-i.z,a=Math.hypot(s,r),l=t*e;return a<=l?(i.x=n[0],i.z=n[1],i.rota.shift()):(i.x+=s/a*l,i.z+=r/a*l),Math.abs(s)>.08&&(i.vira=s>0?1:-1),i.anda=!0,!i.rota.length}function ui(i,e,t,n=1){i.alto=t?Math.abs(Math.sin((t-e)*7))*.55:i.anda?Math.abs(Math.sin(e*7+i.i))*.07:0,i.q=(t?2:0)+Math.floor(e*(t?6:i.anda?5:1.7)+i.i*.37)%2,i.ry=i.vira*.28*n}function Wi(i,e,t){let n=[],s=[];for(let[o,c,u,d,h]of e)n.push(o,c,u),s.push(d,h??Math.random());let r=new vt;r.setAttribute("position",new Ke(n,3)),r.setAttribute("aT",new Ke(s,2));let a={...i,uPet:{value:new H(1,.72,.82)},uPetN:{value:1},uNeve:{value:0},uFum:{value:1},uLar:{value:t||40},uPronto:{value:1},uFogo:{value:0},uFogoL:{value:new H(20,10,-5)}},l=new ts(r,new Mt({uniforms:a,transparent:!0,depthWrite:!1,blending:nl,blendSrc:il,blendDst:la,vertexShader:`attribute vec2 aT;varying vec2 vT;varying vec3 vC;varying float vA;uniform vec3 uFogoL;uniform vec2 uAsp;uniform float uFogo,uTempo,uNoite,uPx,uPetN,uNeve,uFum,uLar,uVento,uPronto;float rn(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vT=aT;vC=vec3(1.);vec3 p=position;float t=uTempo,s=.12,r=aT.y;vA=1.;
 if(aT.x<.5){s=4.2;vA=smoothstep(.2+r*.5,.3+r*.5,uNoite);}
 else if(aT.x<1.5){p+=vec3(sin(t*.5+r*40.)*1.2,sin(t*.8+r*90.)*.5,cos(t*.4+r*70.)*1.2);s=.5;vA=smoothstep(.7,1.,uNoite)*pow(max(0.,sin(t*1.6+r*60.)),2.);}
 else if(aT.x<2.5){float q=fract(p.y/9.-t*.045*(.7+r*.6)*(1.+(uVento-1.)*1.5));p.y=q*9.;p.x+=sin(t*.7+r*50.)*1.3+(1.-q)*2.5*uVento;p.z+=cos(t*.5+r*30.);s=.19;vA=(1.-.7*uNoite)*step(r,uPetN);}
 else if(aT.x<3.5){float q=fract(t*.9+r),a=r*97.;p+=vec3(cos(a)*q*1.35,.5*q*3.2-q*q*3.4,sin(a)*q*.7);s=.13;}
 else if(aT.x<4.5){float q=fract(t*.22+r);p+=vec3(q*q*1.6*uVento+sin(t+r*9.)*.1,q*2.6,0.);s=.35+q*.55;vA=(1.-q)*.8*uFum;}
 else if(aT.x<5.5){float q=fract(p.y/14.-t*.1*(.6+r*.8));p.y=q*14.;p.x+=mod(sin(t*.6+r*50.)*.9+(1.-q)*3.*(uVento-.4)*2.,uLar);s=.13+r*.12;vA=step(r,uNeve);}
 else if(aT.x>6.5){float T=t*.3+p.x*.37,n=floor(T),q=fract(T),k=max(0.,q-.22)/.78,g=1.-exp(-5.*k),R=(2.4+2.2*rn(vec2(n,p.x+4.)))*p.z*g*(uAsp.x<1.1?1.:1.35);vec3 c=vec3(uFogoL.x+(rn(vec2(n,p.x))-.5)*(uAsp.x<1.1?15.:36.),uFogoL.y+rn(vec2(p.x,n))*3.5,uFogoL.z);float h=floor(rn(vec2(n*3.,p.x))*5.);vC=h<1.?vec3(1.,.83,.36):h<2.?vec3(1.,.5,.62):h<3.?vec3(.5,.85,1.):h<4.?vec3(.6,1.,.6):vec3(.8,.62,1.);
  if(q<.22){p=c-vec3(0.,(1.-q/.22)*9.+r*1.4,0.);vA=step(p.z,9.)*step(r,.16)*.8;s=.16;}else{p=c+vec3(cos(position.y)*R,sin(position.y)*R-k*k*2.6,0.);vA=(1.-smoothstep(.45,1.,k))*(.75+.25*sin(t*14.+r*60.)*step(.4,k));s=.26;}vA*=uFogo;}
 else{float q=fract(r*7.+t*.05*(.5+r));p+=vec3(sin(t*.4+r*40.)*.8,q*6.,cos(t*.3+r*20.)*.8);s=.16+r*.14;vA=sin(q*3.14)*(.6+.4*sin(t*2.+r*50.));}
 vA*=uPronto;vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=vA<.01?0.:max(1.5,s*uPx/-v.z);}`,fragmentShader:`varying vec2 vT;varying vec3 vC;varying float vA;uniform vec3 uCor,uPet;void main(){if(vA<.01)discard;vec2 q=gl_PointCoord-.5;float d=length(q)*2.;
 if(vT.x<.5){float a=pow(max(0.,1.-d),2.4)*.62*vA;gl_FragColor=vec4(vec3(1.,.76,.4)*a,0.);}else if(vT.x<1.5){float a=(step(d,.32)+.35*pow(max(0.,1.-d),2.))*vA;gl_FragColor=vec4(vec3(.86,1.,.5)*a,0.);}
 else if(vT.x<2.5)gl_FragColor=vec4(uPet*uCor,1.)*vA;else if(vT.x<3.5)gl_FragColor=vec4(vec3(.9,.97,1.)*max(uCor,vec3(.6)),1.)*vA;else if(vT.x<4.5)gl_FragColor=vec4(vec3(1.)*uCor,1.)*vA;else if(vT.x<5.5)gl_FragColor=vec4(vec3(1.)*max(uCor,vec3(.72)),1.)*vA;else if(vT.x>6.5)gl_FragColor=vec4(vC*vA,vA*.3);
 else{float a=(step(d,.4)+.4*max(0.,1.-d))*vA;vec3 c=vT.y<.34?vec3(.5,.88,1.):vT.y<.67?vec3(.75,.6,1.):vec3(.55,1.,.78);gl_FragColor=vec4(c*a,0.);}}`}));return l.frustumCulled=!1,l.renderOrder=6,l.v=a,l}function wd(i,e,t,n=420){let s=[],r=[];for(let c=0;c<n;c++){let u=Math.random()*(e+8)-4,d=Math.random()*18,h=Math.random()*(t+8)-4,f=Math.random();s.push(u,d,h,u,d,h),r.push(0,f,1,f)}let a=new vt;a.setAttribute("position",new Ke(s,3)),a.setAttribute("aP",new Ke(r,2));let l={...i,uQ:{value:0}},o=new Or(a,new Mt({uniforms:l,transparent:!0,depthWrite:!1,vertexShader:"attribute vec2 aP;uniform float uTempo,uVento,uQ;varying float vA;void main(){vec3 p=position;float l=.9+aP.y*.7;p.y=mod(p.y-uTempo*(17.+aP.y*7.),18.)+aP.x*l;p.x+=(p.y-6.)*-.12*(uVento*uVento);vA=step(aP.y,uQ)*(.25+.5*aP.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float vA;uniform vec3 uCor;void main(){if(vA<.01)discard;gl_FragColor=vec4(mix(vec3(.75,.86,1.),uCor,.25),vA);}"}));return o.frustumCulled=!1,o.renderOrder=7,o.v=l,o}function fr(){let i=document.createElement("canvas");i.width=9,i.height=8;let e=i.getContext("2d");[".##.##.","#######","#######",".#####.","..###..","...#..."].forEach((a,l)=>[...a].forEach((o,c)=>{o==="#"&&(e.fillStyle=(c===1||c===2)&&l===1?"#ffd3dc":"#ff5f7c",e.fillRect(c+1,l+1,1,1))}));let t=new ni(i);t.magFilter=wt,t.generateMipmaps=!1,t.minFilter=Vt;let n=new Fr(new Ws({map:t,transparent:!0,depthTest:!1,toneMapped:!1}));n.visible=!1,n.renderOrder=8;let s=-9,r=null;return n.de=(a,l)=>{s=l,r=a},n.anda=(a,l=1)=>{let o=a-s;if(n.visible=!!r&&o<1.3&&o>=0,!n.visible)return;n.position.set(r.x,r.y+1.9*l+o*1.1,r.z);let c=(o<.2?o*5:1)*l;n.scale.set(.85*c,.76*c,1),n.material.opacity=o>.8?1-(o-.8)*2:1},n}var nc=["verao","outono","inverno","primavera"],tc=2,Aa=2,Ad={porto:[62,122],coqueiros:[104,114],vulcao:[138,118],flores:[166,116],gelada:[58,156],piratas:[96,158],estrelas:[132,158]},Xx=[[-3,-78,37,34],[-40,-86,33,25],[30,-98,34,21],[-24,-58,17,10],[66,-112,30,14],[-74,-78,28,16]],Nn=(i,e)=>{let t=0;for(let[n,s,r,a]of Xx){let l=Math.hypot(i-n,(e-s)*1.1)/r;l<1&&(t=Math.max(t,a*Math.pow(1-l,1.25)*(1+.16*Math.sin(i*.31+e*.17)*Math.sin(e*.27-i*.12))+(Je(i,e)-.5)*1.1))}return Math.max(0,Math.round(t/1.1)*1.1)},Td,dr=()=>Td??(Td=Promise.all([ln("entorno",1),li("entorno-chao"),li("entorno-mapa"),li("entorno-ilhas")]).then(([i,e,t,n])=>{let s=document.createElement("canvas");s.width=i.ks.length,s.height=4;let r=s.getContext("2d");return r.imageSmoothingQuality="high",r.drawImage(e,0,0,s.width,4),{D:i,chao:Pt(e,wt),mapa:Pt(t,wt),media:Pt(s,wt),ilhas:Pt(n),IW:n.width,IH:n.height}}));function pr(i,e,t="mundo",n={}){let s=e.D.ks.length,r={...i,uLuz:i.uLuz||{value:lr},uReg:i.uReg||{value:new be(1,1)},uMapa:{value:e.mapa},uAz:{value:e.chao},uMed:{value:e.media},uS:{value:new H(3,3,1e4)},uGanho:{value:1}},a=new zt(900,900).rotateX(-Math.PI/2),l=new je(a,new Mt({uniforms:r,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:`varying vec3 vW;uniform sampler2D uMapa,uAz,uMed;uniform vec3 uS;uniform float uMolhado;${ci}${Sa}
float qual(vec2 t){${t==="terra"?`float z=t.y-${Aa}.-(${n.z1.toFixed(1)});return z<0.?0.:z<14.+floor(1.6*sin(t.x*.3)+sin(t.x*.13))?6.:9.;`:t==="rua"?`float z=t.y-${n.z.toFixed(1)};return z<0.||z>3.?0.:z<1.||z>2.?11.:1.;`:`if(t.y>83.)return 3.;if(t.x>175.)t.x=175.;if(t.x>=0.&&t.y>=0.)return floor(texture2D(uMapa,(t+.5)/vec2(176.,84.)).r*255./8.+.5);
 if(t.y<46.)return 0.;if(t.y<47.)return 1.;if(t.y<49.)return 7.;float s=63.+floor(1.3*sin(t.x*.45)+.8*sin(t.x*.17+1.)+.5);return t.y<s?6.:t.y<s+1.?8.:t.y<s+6.?9.:3.;`}}
void main(){vec2 m=vW.xz+vec2(${tc}.,${Aa}.);${t==="rua"?"":t==="terra"?`float b=1.5*sin(vW.z*.4)+sin(vW.z*.9);if(vW.x>(${n.x1.toFixed(1)})+floor(b)||vW.z>(${n.z1.toFixed(1)})&&(abs(vW.x-(${n.x0.toFixed(1)}))<22.||vW.x>30.||vW.z>(${n.z1.toFixed(1)})+18.+floor(1.6*sin(floor(vW.x)*.3)+sin(floor(vW.x)*.13)+sin(floor(vW.x)*.9))))discard;`:"if(m.x>2.&&m.x<42.&&m.y>2.&&m.y<40.)discard;"}
 vec2 t=floor(m),f=fwidth(m)*16.;float k=qual(t);float r=uS.z>1e3||distance(vW.xz,vec2(20.,20.))+(rnd(t)-.5)*2.<uS.z?uS.y:uS.x,l=smoothstep(.7,2.4,max(f.x,f.y));
 vec2 q=floor(fract(m/2.)*32.);vec3 c=mix(texture2D(uAz,(vec2(k*32.,r*32.)+q+.5)/vec2(${s*32}.,128.)).rgb,texture2D(uMed,(vec2(k,r)+.5)/vec2(${s}.,4.)).rgb,l);
 /* a pedra: blocos com luz em cima e fenda entre eles, a beirada marcada e a face da frente na sombra. O contorno vem do mapa (pedras.py) */
 if(k==10.&&m.x<54.&&m.y>38.){vec2 p=floor(m*16.),b=floor(p/vec2(18.,14.)),o=vec2(0.);float d=1e3,e=1e3,g=1.-l*.6;for(int i=0;i<9;i++){vec2 h=b+vec2(mod(float(i),3.),floor(float(i)/3.))-1.,s=h*vec2(18.,14.)+vec2(3.+rnd(h)*12.,2.+rnd(h+7.)*10.),v=(p-s)*vec2(1.,1.25);float n=length(v);if(n<d){e=d;d=n;o=s;}else e=min(e,n);}
  c*=.88+.26*rnd(o);if(p.y<o.y-1.)c*=1.+.1*g;if(e-d<1.7)c*=1.-.34*g;if(qual(floor(m+vec2(0.,.35)))!=10.)c*=.7;else if(qual(floor(m-vec2(.07,0.)))!=10.||qual(floor(m+vec2(.07,0.)))!=10.||qual(floor(m-vec2(0.,.07)))!=10.)c*=1.-.36*g;}
 if(k==0.)c*=.96+.075*rnd(floor(m/5.)+3.);
 if(k==3.||k==9.){vec2 p=floor(vW.xz*vec2(1.6,3.2));float o=sin(p.x*.35+p.y*1.3+floor(uTempo*2.5)*.35)*sin(p.y*.61-floor(uTempo*2.5)*.21+p.x*.07);c+=vec3(.04,.055,.05)*step(.25,sin(vW.z*.35+sin(vW.x*.11)*2.+uTempo*.25));c+=vec3(.42,.36,.24)*step(.93,o)*step(.55,rnd(floor(p/vec2(3.,1.))));}
 c*=1.-.16*uMolhado;vec3 a=acende(c,vW,1.,1.);gl_FragColor=vec4(onda(nevoa(a,vW),vec3(.894,.925,.839),vW),1.);}`}));return l.frustumCulled=!1,l.renderOrder=2,l.V=r,l}function Ta(i,e,t,n,s,r,a,l,o){let c=e.D,u=c.tipos[n],d=u[t],[,,h,f,p]=c.sp[d],_=u[4],g=e.lon??(e.lon={W:c.W,H:c.H,cores:c.cores,sp:c.sp.map(w=>[...w.slice(0,4),[]])}),x=u[5]===1&&!(o&&p.length)?1.25:u[5];return us(i,o&&p.length?c:g,d,Math.round(s*16+u[7]),Math.round(a*16)+u[8],Math.round(r*16),_,u[6],x,l,o&&!u[6]),[h,f,u[8],_,u[6],u[5],d]}function Ed(i,e,t,n){let s=e.D,r=nc.indexOf(t),a=new Zt,l=cn(),o=cn(),c=cn(),u=cn(),d=n.D,h=3,f=[-14,-14],p=[160,106],_=document.createElement("canvas");_.width=p[0]*h,_.height=p[1]*h;let g=_.getContext("2d");g.fillRect(0,0,_.width,_.height),g.globalCompositeOperation="lighten";let x=(F,V,Z,te)=>{F=(F-f[0])*h,V=(V-f[1])*h,Z*=h;let fe=g.createRadialGradient(F,V,0,F,V,Z);fe.addColorStop(0,te),fe.addColorStop(.35,te+"c8"),fe.addColorStop(.7,te+"50"),fe.addColorStop(1,te+"00"),g.fillStyle=fe,g.fillRect(F-Z,V-Z,Z*2,Z*2)};for(let F of n.postes)x(F[0],F[2]+.1,4.6,"#ffcf8c");let w=[],E=(F,V)=>Math.hypot(Math.max(0,-F,F-40),Math.max(0,-V,V-38)),S=(F,V)=>at(.3+Math.hypot(F-20,V-20)/150,0,1),R=(F,V,Z,te,fe,Te,Pe,De,Ve)=>{let[ee,pe,ve,z]=Z.sp[V],Q=te-ve/2/16;Kt(F,[[Q,Ve,Te],[Q+ve/16,Ve,Te],[Q+ve/16,Ve+z/16,Te],[Q,Ve+z/16,Te]],[[ee,pe+z],[ee+ve,pe+z],[ee+ve,pe],[ee,pe]].map(([ne,se])=>[ne/Z.W,se/Z.H,0]),Pe,[0,De])},b=d.inst,m=null;for(let F=0;F<b.length-14&&!m;F+=7)b[F+6]===1&&b[F+13]===1&&b[F+20]===1&&d.sp[b[F]][3]>22&&(m=[0,7,14].map(V=>b.slice(F+V,F+V+7)));let y=m[0][1]+d.sp[m[0][0]][2]/2,B=m[0][3],P=(F,V)=>{if(E(F,V)>3.4){L(s.pos[0],F,V);return}let Z=[F,V,S(F,V),0],te=V>38||F<-1.6;for(let[fe,Te,Pe,De,Ve,,ee]of te?m.slice(0,1):m)us(o,d,fe,Math.round(F*16+Te-y),Pe,Math.round(V*16+De-B),Ve,0,1.25,Z);R(u,m[0][0],d,F,0,V-.25,Z,1,m[0][2]/16)},O=s.tipos.findIndex(F=>F[0]===s.tipos[s.pos[0]][0]),q=s.extra.pine,L=(F,V,Z,te=0,fe=!1)=>Ta(l,e,r,F,V,Z,te,[V,Z,S(V,Z),te],fe);for(let F=0;F<s.pos.length;F+=3){let V=s.pos[F],Z=s.pos[F+1]/2-tc,te=s.pos[F+2]/10-Aa,fe=E(Z,te);if(V===O){if(fe<5){let ve=Math.sin(Z*.36+te*.23+1.3)+.8*Math.sin(te*.41-Z*.29+.6),z=Je(Z,te*1.3),Q=(ve>.2?5.5:2.5)*Math.pow(Je(te*1.9,Z),1.4);if(z>.3+.3*ve)continue;let ne=Z+(Z<0?-Q:Z>40?Q*.7:0)+(Je(te,Z)-.5)*1.3,se=te+(te<0?-Q:0)+(Je(Z,te+4)-.5)*1.3;if(te>38&&se>41.4)continue;P(ne,se)}else Je(Z,te*1.3)<.45&&P(Z+(Je(te,Z)-.5)*1.1,te+(Je(Z,te+4)-.5)*1.1);continue}let[Te,Pe,De,Ve,ee,pe]=L(V,Z,te,0,fe<16);if(pe===2?(w.push([Z,De/16+Pe/16-.45,te+.1]),x(Z,te+.2,4.6,"#ffcf8c")):Te>42&&Pe>40&&!ee&&pe!==1&&x(Z,te+.5,3.6,"#ffc27a"),fe<16&&!ee)for(let ve=0;ve<2;ve++)R(c,s.tipos[V][r],s,Z,0,te-Ve/16*ve,[Z,te,S(Z,te),0],pe,De/16)}for(let F=0;F<2600;F++){let V=-100+Je(F,1)*250,Z=-66+Je(F,2)*110,te=E(V,Z),fe=Nn(V,Z);if(V>-3&&Z>-3||fe>16||te<1.6)continue;let Te=Math.sin(V*.11+2)*Math.sin(Z*.13+V*.05)+.35;te>7&&Te<.25+Je(F,3)*.8||te<=7&&Je(F,4)<.55||(te<7&&V>-7&&V<47?P(V,Z):L(fe>2||Z<-40&&Je(F,5)<.6?q:O,V,Z,fe))}L(s.extra.tele,-3.5,-41,Nn(-3.5,-41));for(let[F,V,Z]of[["chalm",-11,-43],["chalm",8,-42],["chale",2.5,-45]])L(s.extra[F],V,Z,Nn(V,Z));for(let F in s.ilhas){let V=s.ilhas[F],[Z,te]=Ad[F],fe=Z-V.x-V.w/2-tc,Te=te-V.y-V.h/2-Aa;for(let Pe=0;Pe<V.pos.length;Pe+=3)L(V.pos[Pe],V.pos[Pe+1]/2+fe,V.pos[Pe+2]/10+Te,.5)}s.tArte??(s.tArte=Pt(s.arte)),s.tLuz??(s.tLuz=Pt(s.luzImg));let U={value:Pt(_)},W={value:new be(...p)},k={...i,uMonta:n.U.uMonta,uFora:n.U.uFora,uLuz:U,uReg:W,uLO:{value:new be(...f)},uArte:{value:s.tArte},uGlow:{value:s.tLuz},uTam:{value:new be(s.W,s.H)}},A={...k,uArte:n.U.uArte,uGlow:n.U.uGlow,uTam:n.U.uTam},N={decl:jl,vert:"p=nasce(p,aA,aK.y);"+ba+"vW=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);"},I=(F,V,Z=1)=>{let te=new je(In(F),Si(V,N));return te.frustumCulled=!1,te.renderOrder=Z,a.add(te),te};a.conta=[l,o,c,u].map(F=>F.i.length/3|0),I(l,k),I(o,A);for(let[F,V]of[[c,k],[u,A]]){let Z=new je(In(F),Hu(V,!1));Z.frustumCulled=!1,Z.renderOrder=3,a.add(Z)}let G=cn(),K=["#7fb85f","#b8ad5a","#e4edf2","#8cc26e"][r],ie=3,oe=(F,V,Z)=>{let te=Je(V*1.7,Z*2.3),fe=r===2?3:14+2.5*Math.sin(V*.23+Z*.1);return Pn(F>fe?te<.25?"#eaf1f7":"#fafdff":F>fe-2.2&&te<.45?"#eef4f9":F>5.5+te*2?te<.5?"#8d93a8":"#969cb0":K)};for(let F=-150;F<-34;F+=ie)for(let V=-104;V<98;){let Z=Nn(V+1,F+1),te=Nn(V+1,F+1+ie);if(Z<.1){V+=ie;continue}let fe=oe(Z,V,F),Te=V+ie;for(;Te<98&&Nn(Te+1,F+1)===Z&&Nn(Te+1,F+1+ie)===te&&Je(Te,F)<.55;)Te+=ie;let Pe=[0,-60,.55,0];Kt(G,[[V,Z,F+ie],[Te,Z,F+ie],[Te,Z,F],[V,Z,F]],fe,Pe,[1,0]),te<Z&&Kt(G,[[V,te,F+ie],[Te,te,F+ie],[Te,Z,F+ie],[V,Z,F+ie]],fe.map(pe=>pe*.86),Pe,[4,0]);let De=Nn(V+1-ie,F+1),Ve=Nn(Te+1,F+1);De<Z&&Kt(G,[[V,De,F],[V,De,F+ie],[V,Z,F+ie],[V,Z,F]],fe,Pe,[2,0]),Ve<Z&&Kt(G,[[Te,Ve,F+ie],[Te,Ve,F],[Te,Z,F],[Te,Z,F+ie]],fe,Pe,[3,0]);let ee=Nn(V+1,F+1-ie);ee<Z&&Kt(G,[[Te,ee,F],[V,ee,F],[V,Z,F],[Te,Z,F]],fe.map(pe=>pe*.7),Pe,[4,0]),V=Te}I(G,k);let Y=cn();for(let F in s.ilhas){let V=s.ilhas[F],[Z,te]=Ad[F],fe=Z-V.w/2-tc,Te=te-V.h/2-Aa,Pe=[fe+V.w/2,Te+V.h/2,.9,0],De=(ee,pe)=>ee>=0&&pe>=0&&ee<V.w&&pe<V.h&&V.q[pe*V.w+ee]==="#",Ve=Pn(F==="vulcao"?"#3a3138":F==="gelada"?"#b4c8da":"#cdb07a");for(let ee=0;ee<V.h;ee++)for(let pe=0;pe<V.w;){if(!De(pe,ee)){pe++;continue}let ve=pe+1;for(;De(ve,ee)&&De(ve,ee+1)===De(pe,ee+1);)ve++;let z=ne=>(V.u+ne*4)/e.IW,Q=ne=>ne*4/e.IH;Kt(Y,[[fe+pe,.5,Te+ee+1],[fe+ve,.5,Te+ee+1],[fe+ve,.5,Te+ee],[fe+pe,.5,Te+ee]],[[z(pe),Q(ee+1),0],[z(ve),Q(ee+1),0],[z(ve),Q(ee),0],[z(pe),Q(ee),0]],Pe,[5,0]),De(pe,ee+1)||Kt(Y,[[fe+pe,0,Te+ee+1],[fe+ve,0,Te+ee+1],[fe+ve,.5,Te+ee+1],[fe+pe,.5,Te+ee+1]],Ve,Pe,[4,0]),pe=ve}}return I(Y,{...k,uArte:{value:e.ilhas},uGlow:{value:lr},uTam:{value:new be(e.IW,e.IH)}}),Object.assign(a,{postes:w,luz:U,reg:W,LO:k.uLO}),a}var hs=2,Yn=2,ic=40,sc=38,rc=[22,24.62],Cd={primavera:["#ffb8d1",1],verao:["#d8f0a0",.12],outono:["#e8923c",1],inverno:["#ffffff",0]},Wu={sol:{},chuva:{cinza:.85,chuva:.55,vento:1.25,acende:.75},neve:{cinza:.22,neve:.75,vento:.8,acende:.25,cor:"#dfe8f6",ceu:"#b4c6da",ceu2:"#eef4f9"},bravo:{cinza:1,chuva:1,vento:2.3,acende:.9,cor:"#5d6d94",ceu:"#39445f",ceu2:"#6f7f9c"}};function Rd(i){let e,t,n,s=0,r,a,l,o,c,u,d,h,f,p,_,g,x=[],w="primavera",E="primavera",S={},R=null,b=13.5,m=null,y="sol",B={cinza:0,chuva:0,neve:0,vento:1,acende:0},P=Wu.sol,O=[-1,-1,1,1],q=0,L=6,U=null,W=0,k=0,A=null,N=null,I=0,G=0,K=0,ie=-9,oe=.05,Y=new H,F=new H,V=new H,Z=new H,te=new H,fe=new H(22,0,23),Te=new H,Pe=6,De=[[22,29],[17,36.5],[6.5,28],[7,21],[13,24],[22,18.6],[22,12],[17,9.4],[22,8.2],[27,19.5],[33,21],[36.5,21],[36.5,28],[33,36.5],[22,37.5],[22,24.6]],Ve=async(z,Q)=>{let[ne,se]=await Promise.all([ln("praca-"+z,1),li("praca-"+z+"-chao")]),_e=bi(a,ne,{w:ic,h:sc,inst:ne.inst},se,{inteira:1,verso:1,gira:1,dx:hs,dz:Yn,cx:20,cz:22,raio:27,lado:{outono:6,inverno:7}[z]||0,pronta:Q,ganho:z==="inverno"?1.13:1,atraso:(ze,Se)=>Se>23.5&&!Q&&z==="primavera"&&!S.primavera?.usada?.3:0,pocas:[[20,20,5,"#a9d0ff",.6],[18.4,15.3,3,"#ffb8a0",.9],[21.6,15.3,3,"#ffb8a0",.9],[20.6,6.6,5.5,"#ffc987"],[16.5,5,3.4,"#ffb066"]]});return _e.D=ne,_e.E=Ed(a,e,z,_e),_e.G.add(_e.E),_e},ee=(z,Q)=>[z-hs,Q-Yn];return{secoes:["topo","mergulho","cidade","dia"],get cam(){return o},lugares:()=>x,medidas:()=>({pan:G,gx:K,lon:s,x:V.x,wpp:oe}),livre:z=>A=z,estado:()=>({hora:b,tempo:y,estacao:w}),async carrega(){let[z]=await Promise.all([ln("gente"),document.fonts?Promise.race([document.fonts.load("800 92px Grandstander").catch(()=>0),new Promise(se=>setTimeout(se,1500))]):0]);r=_d(i,z),this.ap=r,await new Promise(se=>setTimeout(se)),e=await dr(),a=Vi(),a.uOrig.value.set(...ee(...rc)),l=new rn,o=new Ft(30,1,.3,460),l.add(ur(a),hr(a,Array.from({length:26},(se,_e)=>{let ze=_e/26*6.283+Je(_e,1)*.2,Se=150+Je(_e,2)*60;return[20+Math.sin(ze)*Se,16+Je(_e,3)*40,15-Math.cos(ze)*Se,24+Je(_e,4)*26,ze]}))),t=pr(a,e),l.add(t),S.primavera=c=await Ve("primavera"),S.primavera.usada=1,x=[...c.D.lug,["fonte",20,24,2.6,23,0]],l.add(c.G),t.V.uLuz.value=c.E.luz.value,t.V.uReg.value=c.E.reg.value,t.V.uLO=c.E.LO,t.material.uniforms.uLO=c.E.LO;let Q=[...c.D.livre];d=ec(Array.from({length:sc},(se,_e)=>Q.slice((_e+Yn)*44+hs,(_e+Yn)*44+hs+ic).join("")).join(""),ic,sc),u=Hi(a,z,["s1","tm4","s4","f5","tv1","n2","oF","s2","t4","f3","n5","tv5","oM","bbM","gato0","gato2","cao0","cao3","pomba","pomba","pomba","pomba","gaivota","gaivota","gaivota","papagaio0","barquinho","bike","k3","balao","cabine","cabine","barca","barco2","gaivota","gaivota"],{luz:c.U.uLuz,reg:c.U.uReg,fino:{gaivota:2,pomba:3,bike:3,papagaio0:3,cabine:20,barca:15,barco2:7,balao:12}}),h=u.atores[0],u.eu=h,[h.x,h.z]=ee(...rc),u.atores.forEach((se,_e)=>{if(_e&&(se.livre=_e<18,se.livre)){let ze=d.perto(4+Je(_e,1)*32,6+Je(_e,2)*30)||[20,20];se.x=ze[0]+.5,se.z=ze[1]+.7,se.espera=Je(_e,3)*3,se.vel=_e>13?1.9:1+Je(_e,4)*.7}}),Pe=z.sp[z.quem.balao[0][0]][3]/16,f=fr();let ne=[];for(let se of[...c.postes,...c.E.postes])ne.push([...se,0]);for(let se=0;se<46;se++)ne.push([2+Math.random()*36,.6+Math.random()*2.2,2+Math.random()*34,1]);for(let se=0;se<150;se++)ne.push([Math.random()*76-18,Math.random()*9,Math.random()*66-14,2]);for(let se=0;se<36;se++)ne.push([20,2.6,19.4,3]);for(let se of x)if(/^(h\d|eu)$/.test(se[0]))for(let _e=0;_e<4;_e++)ne.push([se[2]-2.7,se[3]-.2,se[4]-3,4]);for(let se=0;se<620;se++)ne.push([Math.random()*96-26,Math.random()*14,Math.random()*92-26,5]);for(let se=0;se<5;se++)for(let _e=0;_e<64;_e++)ne.push([se,_e/32*Math.PI+_e%3*.05,[1,.74,.45][_e%3],7]);p=Wi(a,ne),_=wd(a,90,84,900),_.position.set(-25,0,-23);{let se=new H(5,3.6,38.6),_e=new H(-3.5,Nn(-3.5,-41)+3.6,-41.5);n=[se,_e],l.add(n.linha=new Di(new vt().setFromPoints([se,_e]),new Li({color:4866104,transparent:!0,opacity:.8})))}l.add(u.malha,u.sombra,f,p,_),this.G=u},mede(z){r?.mede(z),o&&(o.aspect=z.W/z.H,o.fov=o.aspect<1.1?36:28,o.updateProjectionMatrix(),a.uPx.value=z.H*z.dpr/2/Math.tan(o.fov*Math.PI/360),a.uAsp.value.set(o.aspect,1))},controle(z,Q,ne){if(z==="hora")m=Q==null||Q===""?null:+Q;else if(z==="tempo"||z==="estacao")Cd[Q]?(this.muda(Q,ne),z==="tempo"&&(y="sol")):Wu[Q]&&(y=Q,Q==="neve"?this.muda("inverno",ne):Q==="sol"&&w==="inverno"&&this.muda("primavera",ne)),P=Wu[y];else return!1;return!0},async muda(z,Q){if(z===w&&!R)return;E=w,w=z;let ne=S[z]??(S[z]=await Ve(z));w!==z||ne===c||(R&&(R.de.G.parent&&l.remove(R.de.G),pe(c)),l.add(ne.G),t.V.uS.value.set(nc.indexOf(E),nc.indexOf(z),0),t.V.uLuz.value=ne.E.luz.value,R={de:c,t:Q.vivo?0:1},c=ne,ne.U.uMonta.value=0,ne.U.uFora.value=0,ne.U.uRaio.value=0,ne.U.uBuraco.value=-1,Q.pinta(120),u.malha.material.uniforms.uLuz.value=ne.U.uLuz.value)},anda(z){let Q=z.sec,{t:ne,dt:se,vivo:_e,quieto:ze}=z,Se=Q.mergulho,D=Q.topo,He=Se?Se.m>0?.04+.66*Se.m:D?.04*at(-D.top/D.h):.04:D&&D.top+D.h>z.vh*.5?0:.7;ze&&(He=He<.3?0:.7),z.P=He;let le=St(.36,.68,He),me=Q.dia,$=me?.l||0,Me=me?St(z.vh*.7,0,me.top):0;a.uTempo.value=ne;let xe=at((He-.36)/.3);if(R){R.t+=se/1.7;let ke=at(R.t);c.U.uMonta.value=ke*1.02,c.U.uRaio.value=ke*36,t.V.uS.value.z=ke>=1?1e4:Math.max(ke*36,ke*ke*ke*260),R.de.U.uFora.value=ke*1.02,R.de.U.uBuraco.value=ke*36,ke>=1&&(l.remove(R.de.G),pe(c),R=null)}else c.U.uMonta.value=xe;a.uOnda.value=He>=.7?1e4:St(.37,.6,He)*44+Math.pow(St(.52,.7,He),2)*420,t.visible=He>.3,n.linha.visible=He>.68,t.V.uMolhado.value=B.chuva,p.v.uPronto.value=St(.6,.68,He);let ye=m??(ze?13.5:ft(13.5,20.8,me?me.curta?St(1,10,me.visto):St(.12,.72,$):0));b+=(ye-b)*(_e?Math.min(1,se*7):1),Math.abs(ye-b)<.01&&(b=ye);let C=_e?Math.min(1,se*1.8):1;for(let ke of["cinza","chuva","neve","acende"])B[ke]+=((P[ke]||0)-B[ke])*C;B.vento+=((P.vento||1)-B.vento)*C;for(let ke of["cor","ceu","ceu2"])B[ke]=P[ke]||(B.cinza>.05?B[ke]:void 0);let M=cr(a,b,B);if(y==="bravo"&&_e&&(ne>L&&(L=ne+4.5+Math.random()*5,q=1),q*=Math.pow(.02,se),q>.02&&(a.uCor.value.addScalar(q*.55),a.uCeu1.value.addScalar(q*.3),a.uCeu2.value.addScalar(q*.3))),I+=((w==="inverno")-I)*(_e?Math.min(1,se*2):1),I>.01){let ke=a.uCor.value,lt=ke.x*.3+ke.y*.59+ke.z*.11,un=.88*I*(1-M*M);ke.lerp(te.set(lt*1.02,lt*1.07,lt*1.17),un),a.uFim.value.lerp(te.set(lt*.93,lt*.96,lt*1.04),un*.6),a.uCeu2.value.copy(a.uFim.value)}a.uVento.value=B.vento,a.uMolhado.value=B.chuva,_.v.uQ.value=B.chuva,_.visible=B.chuva>.02,p.v.uNeve.value=B.neve,p.v.uFogo.value=He>=.68&&_e&&y==="sol"?St(19.5,20.3,b):0,p.v.uFogoL.value.set(z.W/z.H<1.1?fe.x*.4+12:22,z.W/z.H<1.1?5:3.5,z.W/z.H<1.1?1:-9);let j=Cd[w];p.v.uPet.value.set(...Pn(j[0])),p.v.uPetN.value=j[1]*(1-B.chuva);let we=[Math.round(b*10)/10,y,w,M>.3].join();we!==N&&(N=we,z.avisa("estado",{hora:b,tempo:y,estacao:w,noite:M>.3||B.cinza>.7,auto:m===null}));let de=He>.62&&!ze;if(h.anda=!1,h.sombra=1,!de)He<.5&&([h.x,h.z]=ee(...rc),h.rota=null,k=0,h.espera=1);else if(ne>(h.feliz||0)){if(h.rota?.length)wa(h,se,U?4:2.6)&&(U?(U.ao?.(),U=null,h.espera=7):h.espera=.7);else if((h.espera-=se)<0){let ke=ee(...De[k++%De.length]);h.rota=d.rota(h.x,h.z,...ke)}}let Ae=y==="bravo";for(let ke of u.atores)if(ke.anda&&(ke.anda=ke===h),ke!==h&&ke.livre){if(!(!_e||ne<(ke.feliz||0))){if(ke.rota?.length)wa(ke,se,ke.vel*(Ae?2.2:1));else if((ke.espera-=se)<0){ke.espera=Ae?.2:.6+Math.random()*3.5;let Ln=[ke.x+(Math.random()-.5)*18,ke.z+(Math.random()-.5)*16];ke.rota=d.rota(ke.x,ke.z,at(Ln[0],1,38),at(Ln[1],1,36)).slice(0,22)}}let lt=at((c.U.uMonta.value*1.25-.7-ke.i*.012)*6);ke.ve=(R?1:lt)>0;let un=R?1:lt<1?Math.sin(lt*2.2)*1.2:1;ke.sx=ke.sy=un*(1+.32*le),ke.i>13?(ke.espelha=1,ke.q=0,ke.ry=0,ke.alto=ne<(ke.feliz||0)?Math.abs(Math.sin((ke.feliz-ne)*7))*.5:ke.anda?Math.abs(Math.sin(ne*9+ke.i))*.1:0,ke.sombra=1.1):ui(ke,ne,ne<(ke.feliz||0)&&ke.feliz)}u.V.uBorda.value=He>.55?1:0,ui(h,ne,ne<(h.feliz||0)&&h.feliz,le),h.sx=h.sy=1.12+.36*le,ve(ne,se,le,Ae),f.anda(ne),He<.42&&r.anda(z);let Ce=o.aspect<1.1,ue=Math.tan(o.fov*Math.PI/360);z.fre=He<.42&&z.janela,z.fre&&(O=z.janela);let[ge,Ne,qe,X]=O,he=.07/((X-Ne)/42*ue),[Re,Ie]=ee(...rc);Y.set(Re-(ge+qe)/2*he*ue*o.aspect,.56-(Ne+16*(X-Ne)/42)*he*ue,Ie+he+.2);let Le=Q.cidade,Be=Q.dia,et=Ce?ft(Le?.c||0,Be?.c||0,Me)*St(.42,.7,He):0,Ee=Ce?ft(Le?.f||1,Be?.f||1,Me):1;s=Math.max(Me,St(.5,.7,He)*(Le?St(z.vh*.3,z.vh,Le.top):0));let ot=Ce?ft(16.5,34,s):ft(50,100,s),Xe=Math.max(ot/2/(ue*o.aspect),(Ce?ft(27,66,s)/ft(1,Ee,St(.42,.7,He)):ft(32,60,s))/2/ue),Oe=Ce?ft(.5,.4,s):ft(.37,.31,s),ct=Q.cidade?.l||0,Tt=(ze?.1:ft(-.3,.2,(at((He-.5)*5)+ct+$)/3)+Math.sin(ne*.15)*.02)*(Ce?.7:1)+K*(1-Me),xn=at(Math.abs(K)/.9),Ra=0;if(oe=ot/z.W,a.uNv.value.set(Xe*1.12+6,Xe*1.12+190,le),!z.toque&&(ne-ie>5||U)){let ke=Math.pow(.5,se);K-=Math.round(K/6.2832)*6.2832,G*=ke,K*=ke}z.encaixa(o,et);let ds=1-Math.pow(.25,se);He<.6&&fe.set(20,0,21.5),fe.x+=(at(h.x,9,31)-fe.x)*ds,fe.z+=(at(h.z-1,10,30)-fe.z)*ds;let Pa=(Ce?1:.12)*(1-s)*(1-xn);if(V.set(ft(20,fe.x,Pa),2.6+Ra,ft(Ce?ft(20.5,15,s):ft(19.5,12,s),fe.z+(Ce?1:0),Pa)),Ce){let ke=V.x+G*(1-Me),lt=at(ke,3,37);z.toque&&ke!==lt&&(K-=(ke-lt)*.022,G=lt-V.x),V.x=lt}F.set(V.x+Math.sin(Tt)*Math.cos(Oe)*Xe,V.y+Math.sin(Oe)*Xe,V.z+Math.cos(Tt)*Math.cos(Oe)*Xe),a.uGiro.value.set(Math.cos(Tt),Math.sin(Tt)),o.position.copy(Y).lerp(F,le*le*(le*.35+.65)),o.lookAt(te.set(Y.x,Y.y,Y.z-he).lerp(V,St(0,.7,le))),A&&(o.position.set(...A.p),o.lookAt(...A.l)),o.updateMatrixWorld(),o.getWorldDirection(Z),Z.y=0,Z.normalize().multiplyScalar(4e3).add(o.position),Z.y=o.position.y,Z.project(o),a.uHor.value=le>.5?at((Z.y+1)/2,-.4,2):-1;{let ke=u.atores,lt=ke[29],un=ft(1.5,3,s),Ln=le>.75;lt.ve=Ln&&y!=="bravo";{let Ut=(Ce?11:32)+Math.sin(ne*.03)*3,_t=Ce?-35:-29,Xt=Math.cos(Tt),wn=Math.sin(Tt);lt.x=20+Ut*Xt+_t*wn,lt.z=19-Ut*wn+_t*Xt}if(lt.y=(Ce?9:12)+un+Math.sin(ne*.4)*.4,lt.sx=lt.sy=un*.8*St(.2,.55,s),lt.ve&&(lt.ve=lt.sx>.1),lt.ry=Tt,lt.sombra=0,lt.ve){let Ut=Math.max(82,Ce?(et+.5-Ee/2)*z.vh+14:0),_t=wn=>(1-Z.set(lt.x,wn,lt.z).project(o).y)/2*z.H,Xt=_t(lt.y+Pe*lt.sy);Xt<Ut&&(lt.y-=(Ut-Xt)/Math.max(1,_t(lt.y+Pe*lt.sy-1)-Xt))}for(let Ut of[30,31]){let _t=ke[Ut],Xt=ne*.022%1,wn=Ut===30?Xt:1-Xt;Te.lerpVectors(...n,wn);let Yt=.64*St(-1,-6,Te.z)*St(-41.5,-38,Te.z);_t.ve=Ln&&Yt>.02,_t.x=Te.x,_t.y=Te.y-2.85*Yt,_t.z=Te.z+.3,_t.ry=Math.sin(ne*1.4+Ut)*.09,_t.sx=_t.sy=Yt,_t.sombra=0}for(let[Ut,_t,Xt,wn]of[[32,78,.9,1],[33,92,.6,-1]]){let Yt=ke[Ut],Ia=(ne*Xt+Ut*31)%150;Yt.ve=Ln,Yt.x=wn>0?Ia-50:100-Ia,Yt.z=_t,Yt.y=-.3+Math.sin(ne*1.5+Ut)*.1,Yt.espelha=1,Yt.vira=wn,Yt.sx=Yt.sy=Ut===32?1.5:1.3,Yt.ry=Math.sin(ne*.9+Ut)*.04,Yt.sombra=0}for(let Ut of[34,35]){let _t=ke[Ut],Xt=ne*.2+Ut*2;_t.ve=Ln,_t.x=24+Math.sin(Xt)*26,_t.z=62+Math.cos(Xt*.8)*9,_t.y=7+Math.sin(ne*.7+Ut),_t.sx=1.4,_t.sy=1.4*(.75+.35*Math.sin(ne*9+Ut)),_t.espelha=1,_t.vira=Math.cos(Xt)>0?1:-1,_t.sombra=0}u.grava();let Ai=a.uAstro.value,mr=Z.set(lt.x,lt.y+3*lt.sy,lt.z).project(o),Ti=(Ai.x-(mr.x+1)/2)*o.aspect,ps=.2;Ai.y=Math.max(Ai.y,a.uHor.value+.09),lt.ve&&Math.abs(Ti)<ps&&(Ai.y=Math.max(Ai.y,(mr.y+1)/2+Math.sqrt(ps*ps-Ti*Ti)))}},desenha(z){let Q=z.P,ne=z.fre,[se,_e,ze,Se]=z.fresta;if(Q<.42&&r.fundoDe(z),Q>.24){if(i.clearDepth(),ne){let D=(at(ne[0],-1,1)+1)/2*z.W,He=Math.max(_e,(at(ne[1],-1,1)+1)/2*z.H),le=Math.min(_e+Se,(at(ne[3],-1,1)+1)/2*z.H);i.setScissor(D,He,(at(ne[2],-1,1)+1)/2*z.W-D,Math.max(0,le-He))}i.render(l,o),i.setScissor(se,_e,ze,Se),i.clearDepth()}Q<.42&&r.desenha(z)},baixo(z,Q){Q.P<.2&&r.baixo(z,Q),W=b},move(z,Q,ne){if(ne.P<.2)return r.move(z,Q,ne);let se=z.clientX-ne.toque.x0;ne.toque.sec==="dia"&&Math.abs(se)>8?m=at(W+se/Math.min(ne.W,700)*15,6,22):ne.toque.sec!=="dia"&&ne.P>.62&&(ie=ne.t,ne.W/ne.H<1.1?G-=Q*oe:K-=Q*.0045)},solta(z,Q){r&&r.solta(z,Q)},toque(z,Q,ne){if(Q.P<.2)return r.toque(z,Q,ne);if(Q.P<.62)return;let se=Q.mira(z,o).ray,_e=se.origin,ze=se.direction,Se=null,D=1.2;for(let M of u.atores){if(!M.livre&&M!==h)continue;let j=se.distanceToPoint(Z.set(M.x,.8,M.z));j<D&&(D=j,Se=M)}if(Se===h){h.feliz=Q.t+1.3,f.de(h,Q.t);return}let He=null,le=-1;for(let M of x){let[j,we,de,Ae,Ce]=M,ue=(Ce-Yn-_e.z)/ze.z,ge=_e.x+ze.x*ue+hs,Ne=_e.y+ze.y*ue;ue>0&&ge>we-.2&&ge<de+.2&&Ne>-.2&&Ne<Ae+.3&&Ce>le&&(He=M,le=Ce)}if(Se&&(D<.75||!He||Se.z+Yn>le-.5)){Se.rota=null,Se.espera=6;let M=Q.t;U={ao(){let j=a.uTempo.value;h.feliz=Se.feliz=j+1.4,f.de(Se,j),Q.avisa("oi",{quem:Se.nome})}},h.rota=d.rota(h.x,h.z,Se.x+(h.x<Se.x?-1.2:1.2),Se.z),h.rota.length||(U.ao(),U=null);return}if(He){let M=(He[1]+He[2])/2-hs;a.uToque.value.set(M,He[4]-Yn-(He[3]>3?.94:.2),Q.t,.9),U={ao(){Q.avisa("lugar",{id:He[0],chegou:!0,...Q.naTela(M,He[3],He[4]-Yn,o)})}},h.rota=d.rota(h.x,h.z,M,He[4]-Yn+.6),Q.avisa("lugar",{id:He[0],chegou:!1,...Q.naTela(M,He[3],He[4]-Yn,o)});return}let me=null,$=-_e.y/ze.y,Me=_e.x+ze.x*$,xe=_e.z+ze.z*$,ye=Me+hs,C=xe+Yn;((ye-10)/6.8)**2+((C-8.5)/4.8)**2<1?me="lago":ye>24&&ye<41&&C>3&&C<15?me="bosque":ye>28.8&&ye<31.2&&C>31.8&&C<35.2&&(me="canteiro"),me&&Q.avisa("lugar",{id:me,chegou:!1,x:z.clientX,y:z.clientY}),!($<0||Me<0||xe<0||Me>ic||xe>sc)&&(a.uToque.value.set(Me,xe,Q.t,1.6),U={},h.rota=d.rota(h.x,h.z,Me,xe))}};function pe(z){z.U.uMonta.value=1,z.U.uFora.value=0,z.U.uRaio.value=999,z.U.uBuraco.value=-1}function ve(z,Q,ne,se){let _e=u.atores,ze=ne>.75;for(let Se=18;Se<_e.length;Se++){let D=_e[Se];D.ve=ze,D.q=0}for(let Se=18;Se<22;Se++){let D=_e[Se],He=Je(Se,5),le=(z*.06+He)%1,me=le>.8||se;if(D.x=13+Se*1.1%5+(Se-18)*3.2+Math.sin(z*.3+Se)*.4,D.z=16.4+Je(Se,6)*3,D.sx=D.sy=1.1,me){let $=se?1:(le-.8)/.2;D.y=Math.sin($*3.14)*5,D.x+=Math.sin($*6.28)*6,D.sy=.7+.5*Math.abs(Math.sin(z*16))}else D.y=0,D.alto=0,D.ry=Math.sin(z*3+Se*2)>.6?.6:0;D.sombra=.7}for(let Se=22;Se<25;Se++){let D=_e[Se],He=(z*(.028+Se*.0011)+Je(Se,1))%1,le=Se%2?1:-1;D.x=20+le*(He*76-38),D.z=8+Se%3*8+Math.sin(He*9)*3,D.y=9+Math.sin(z*.7+Se)*.7,D.sx=1.3,D.espelha=1,D.vira=le,D.sy=1.3*(.75+.35*Math.sin(z*9+Se*2)),D.sombra=0}{let Se=_e[25],D=z*.35;Se.x=26+Math.sin(D)*7,Se.z=26+Math.cos(D*.8)*5,Se.y=4.2+Math.sin(D*2.3)*.6,Se.sy=1.1*(.8+.3*Math.sin(z*14)),Se.sx=1.1,Se.espelha=1,Se.vira=Math.cos(D)>0?1:-1,Se.sombra=0}{let Se=_e[26],D=z*.12;Se.x=8+Math.cos(D)*3.4,Se.z=6.6+Math.sin(D)*1.7,Se.y=.02+Math.sin(z*1.6)*.05,Se.espelha=1,Se.vira=Math.sin(D)>0?-1:1,Se.ry=Math.sin(z*1.3)*.05,Se.sombra=0}{let Se=_e[27],D=_e[28],He=z*.05%2,le=He<1?1:-1,me=He<1?He:2-He;Se.x=D.x=3+me*34,Se.z=34.9,D.z=34.75,Se.espelha=D.espelha=1,Se.vira=D.vira=le,Se.sx=Se.sy=1.35,D.sx=D.sy=1.2,Se.y=0,D.y=.42+Math.abs(Math.sin(z*8))*.04,D.q=Math.floor(z*6)%2,D.x-=le*.15,Se.sombra=1.6,D.sombra=0}}}var It=14,Ct=7.5,Dt=6.4,Yx=[["estante",.3,1,0,12],["sofa",2,1.4,0,16],["poltrona",4.9,1.4,0,14],["rack",6.8,1.1,0,12],["abajur",9.6,1,0,8],["planta",10.8,1,0,8],["geladeira",12.4,1.2,0,16],["tapetao",4.6,5.6,0,0],["centro",5.3,4.4,0,14],["quadro",7.6,0,3.7,2],["relogio",10.2,0,3.9,2],["criado",.4,4.6,0,12],["bau",12.3,4.4,0,12]],Zx=[["plantag0",.1,1,0,10],["sofamod2",1.5,1.5,0,16],["barraled0",5.3,.9,0,5,"#ff9fd0"],["aquagig0",6.4,1.3,0,16,"#6fd0ff"],["fliper0",9,1.2,0,16,"#7fa8ff"],["fliper2",10.2,1.2,0,16,"#8fffb0"],["fliper3",11.4,1.2,0,16,"#ffd070"],["juke",12.6,1.1,0,12,"#ff8f6f"],["tapeteg4",1.6,4.5,0,0],["pista0",6.2,4.7,0,0,"#ff8fe0"],["pinball0",11.4,3.9,0,20,"#ffb0d0"],["pinball2",12.6,3.9,0,20,"#ffb0d0"],["dj0",9,3.1,0,12,"#b48fff"],["lava1",5.4,2.1,0,7,"#ff6f7f"],["lava2",5.4,3,0,7,"#7fff9f"],["abajurg3",.2,6.6,0,9,"#ffd9a0"],["planeta0",12.7,5.6,0,9,"#8fb0ff"],["tenisv0",.15,2.6,0,14,"#ffffff"],["arpufe1",3.6,6.4,0,12],["arpufe4",5,6.6,0,12],["gato0",11.4,6.6,0,8],["pipoca0",10,4.7,0,12,"#ffd0a0"],["doces0",12.7,7.1,0,12],["cauda0",.15,4.7,0,16],["guitarra0",2.7,3,0,5],["microfone0",3.9,3.4,0,4],["neonp4",5.7,0,4.2,2,"#ff7fd8",1],["neono5",8.7,0,3.9,2,"#b98fff",1],["neonr4",10,0,3.8,2,"#ff7fc8",1],["hexa0",11.2,0,4,2,"#9fd0ff",1],["skate10",.2,0,3.6,2],["skate12",.95,0,3.7,2],["skate13",1.7,0,3.6,2],["varal1",.4,.5,5.5,1,"#ffd9a0",1],["varal1",3,.5,5.6,1,"#ffd9a0",1],["varal1",8.6,.5,5.6,1,"#ffd9a0",1],["varal1",11.3,.5,5.5,1,"#ffd9a0",1],["globo0",3.1,3.4,5.6,8,"#ffffff",1]],qu=(i,e)=>{let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d");return[t,(s,r,a,l,o)=>{n.fillStyle=o,n.fillRect(s,r,a,l)},n]},Ea="#33291f";function Pd(i){let e=It*16,t=Math.round(Dt*16),[n,s]=qu(e,t),r=d=>t-d;s(0,0,e,t,i?"#3a2f7a":"#f6e2c4");for(let d=0;d<e;d+=i?12:10)s(d,0,i?1:3,t,i?"#46399a":"#f0d6b2");if(i)for(let d=0;d<60;d++)s(Je(d,1)*e|0,Je(d,2)*(t-26)|0,d%5?1:2,d%5?1:2,d%3?"#7f6fe0":"#ffe9a8");s(0,0,e,4,i?"#241d52":"#fff8ec"),s(0,r(15),e,1,Ea),s(0,r(14),e,14,i?"#241d52":"#fff8ec"),s(0,r(4),e,1,i?"#5a4bc0":"#d9c2a0");let a=36,l=22,o=52,c=44;if(s(a-3,l-3,o+6,c+6,Ea),s(a-2,l-2,o+4,c+4,i?"#8a7ae0":"#fff8ec"),s(a,l,o,c,i?"#1b2558":"#8fd6f2"),i){for(let d=0;d<14;d++)s(a+Je(d,7)*o|0,l+Je(d,8)*20|0,1,1,"#fff");for(let d=0;d<7;d++){let h=10+Je(d,3)*22|0;s(a+d*7.6|0,l+c-h,7,h,d%2?"#2f3f86":"#273474");for(let f=0;f<h-3;f+=4)for(let p=1;p<6;p+=3)Je(d*9+f,p)>.35&&s((a+d*7.6|0)+p,l+c-h+2+f,2,2,"#ffe27a")}}else{s(a+34,l+6,9,9,"#fff0a8"),s(a+5,l+12,16,5,"#fff"),s(a+9,l+9,8,4,"#fff");for(let d=0;d<7;d++){let h=8+Je(d,3)*14|0;s(a+d*7.6|0,l+c-h,7,h,d%2?"#7fb0dc":"#93bfe4")}}s(a+o/2-1,l,2,c,i?"#8a7ae0":"#fff8ec"),s(a,l+20,o,2,i?"#8a7ae0":"#fff8ec"),s(a-5,l+c+2,o+10,3,Ea);let u=i?["#d8509f","#a83a7a"]:["#7fa3c8","#5f83ac"];for(let d of[a-9,a+o-3]){s(d-1,l-5,14,c+11,Ea),s(d,l-4,12,c+9,u[0]);for(let h=2;h<12;h+=4)s(d+h,l-4,2,c+9,u[1])}return s(a-12,l-8,o+24,3,Ea),n}function Id(i){let e=It*16,t=Ct*16,[n,s]=qu(e,t);s(0,0,e,t,i?"#5b3f8a":"#d1914f");for(let r=0;r<t/10;r++){s(0,r*10,e,1,i?"#49316f":"#b97a3e");for(let a=r*37%46;a<e;a+=46)s(a,r*10,1,10,i?"#49316f":"#b97a3e");for(let a=0;a<9;a++)s(Je(a,r)*e|0,r*10+2+(Je(r,a)*6|0),6,1,i?"#664896":"#dba05f")}return n}function Nd(){let i=new H,e,t,n,s,r,a,l,o,c,u,d=0,h=null,f=0,p=0,_=null,g=null,x=w=>{let E=[],S=[],R=[];for(let[b,m,y,B,P,O,q]of w){if(!s.moveis[b])continue;let[L,U,W]=s.moveis[b];E.push(L,Math.round(m*16),Math.round(B*16),Math.round((y||.14)*16)-0,P||1,P?0:1,q?9:0),O&&(R.push([m+U/32,Math.min(Ct-.2,(y||.2)+.7),B?3.4:2.9,O,B?.75:.95]),S.push([m+U/32,B+W/32,B?3.4:2.4,O,y<1.8?1:.35]))}return{inst:E,luzes:S,pocas:R}};return{secoes:["casa"],estado:()=>({casa:h??(d>.5?"sonhos":"comum")}),livre:w=>g=w,async carrega(){let[w,E,S]=await Promise.all([ln("casa"),ln("gente"),dr()]);s=w,e=Vi(),t=new rn,n=new Ft(28,1,.3,200),e.uOrig.value.set(0,0),t.add(ur(e),hr(e,[[-30,19,-70,16],[34,23,-76,20],[7,27,-80,16]]));let R=x(Yx),b=x(Zx),m={cx:-1,cz:Ct/2,raio:It+3.2,fundo:-.9,lado:5,semPorta:1};r=bi(e,s,{w:It,h:Ct,inst:R.inst},Id(0),{...m,pronta:1}),await new Promise(oe=>setTimeout(oe)),a=bi(e,s,{w:It,h:Ct,inst:b.inst},Id(1),{...m,pocas:b.pocas});for(let oe of[r,a])oe.U.uCen.value.set(-1,Ct/2);t.add(r.G,a.G);{let Y=pr(e,S,"rua",{z:Ct+4.2});Y.position.y=-.9,t.add(Y);let F=cn(),V=S.D.tipos,Z=S.D.pos[0],te=S.D,fe=V.findIndex(De=>De[5]===2),Te=(De,Ve,ee)=>Ta(F,S,3,De,Ve,ee,-.9,[Ve,ee,0,-.9],!0);for(let De=0;De<260;De++){let Ve=-44+Je(De,1)*102,ee=-46+Je(De,2)*52;Ve>-2.4&&Ve<It+2.4&&ee>-2.6||ee>Ct-1||Je(De,3)<.5+.3*Math.sin(Ve*.3+ee*.2)&&Te(Z,Ve,ee)}for(let De of[-31,-22,-13,-4,18.5,27.5,36.5,45.5])Te(fe,De,Ct+2.1);te.tArte??(te.tArte=Pt(te.arte)),te.tLuz??(te.tLuz=Pt(te.luzImg));let Pe=new je(In(F),Si({...e,uLuz:Y.V.uLuz,uReg:Y.V.uReg,uArte:{value:te.tArte},uGlow:{value:te.tLuz},uTam:{value:new be(te.W,te.H)}},{vert:"vW=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);"}));Pe.frustumCulled=!1,Pe.renderOrder=1,t.add(Pe)}let y=8,[B,,P]=qu(It*y,Math.round(Dt*y));P.fillStyle="#000",P.fillRect(0,0,B.width,B.height),P.globalCompositeOperation="lighten";for(let[oe,Y,F,V,Z]of b.luzes){let te=oe*y,fe=(Dt-Y)*y,Te=F*y,Pe=P.createRadialGradient(te,fe,0,te,fe,Te);Pe.addColorStop(0,V),Pe.addColorStop(.4,V+"a8"),Pe.addColorStop(1,V+"00"),P.globalAlpha=Z,P.fillStyle=Pe,P.fillRect(te-Te,fe-Te,Te*2,Te*2)}let O=new vt,q=[],L=[],U=[],W=[],k=(oe,Y,F)=>{let V=q.length/3;oe.forEach(Z=>q.push(...Z)),Y.forEach(Z=>L.push(...Z));for(let Z=0;Z<4;Z++)U.push(F);W.push(V,V+1,V+2,V,V+2,V+3)},A=.32,N=-.9,I=[[0,1],[1,1],[1,0],[0,0]],G=Ct/It;k([[0,0,0],[It,0,0],[It,Dt,0],[0,Dt,0]],I,0),k([[0,0,Ct],[0,0,0],[0,Dt,0],[0,Dt,Ct]],[[G,1],[0,1],[0,0],[G,0]],1),k([[It,0,0],[It,0,Ct],[It,Dt,Ct],[It,Dt,0]],[[1,1],[1-G,1],[1-G,0],[1,0]],2);for(let[oe,Y]of[[-A,0],[It,It+A]])k([[oe,N,Ct],[Y,N,Ct],[Y,Dt,Ct],[oe,Dt,Ct]],I,3),k([[oe,Dt,Ct],[Y,Dt,Ct],[Y,Dt,-A],[oe,Dt,-A]],I,4);k([[0,Dt,0],[It,Dt,0],[It,Dt,-A],[0,Dt,-A]],I,4),k([[-A,N,-A],[-A,N,Ct],[-A,Dt,Ct],[-A,Dt,-A]],I,5),k([[It+A,N,Ct],[It+A,N,-A],[It+A,Dt,-A],[It+A,Dt,Ct]],I,5),O.setAttribute("position",new Ke(q,3)),O.setAttribute("uv",new Ke(L,2)),O.setAttribute("aF",new Ke(U,1)),O.setIndex(W),l=new je(O,new Mt({uniforms:{...e,uP0:{value:Pt(Pd(0))},uP1:{value:Pt(Pd(1))},uGl:{value:Pt(B)},uK:{value:0},uS:{value:new be(It*16,Math.round(Dt*16))}},vertexShader:"attribute float aF;varying vec2 vU;varying vec3 vW;varying float vF;void main(){vU=uv;vF=aF;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU;varying vec3 vW;varying float vF;uniform sampler2D uP0,uP1,uGl;uniform vec2 uS;uniform float uK,uNoite,uTempo;uniform vec3 uCor;${ci}
 void main(){vec3 c;float k=floor(vF+.5);if(k>2.5){c=k>4.5?vec3(.86,.5,.36):vec3(1.,.97,.92);if(k>4.5){vec2 q=floor(vec2(vW.z+floor(vW.y*3.)*.4,vW.y*3.)*vec2(1.4,1.));c*=.92+.12*rnd(q);}gl_FragColor=vec4(c*max(uCor,vec3(.42,.4,.62))*(k<3.5?1.:k<4.5?1.05:.7),1.);return;}
 float d=length(vec2(vW.x+1.,vW.z-3.75))+(rnd(floor(vW.xy*2.+vW.z*2.))-.5)*1.4;float s=k<.5?1.:k<1.5?.86:.78;s*=mix(.82,1.,smoothstep(0.,.8,vW.y));vec3 a=pix(uP0,vU,uS).rgb,b=pix(uP1,vU,uS).rgb;vec3 g=texture2D(uGl,vU).rgb*(k<.5?1.:.55)*(1.+.05*sin(uTempo*3.));
 c=d<uK?max(b*vec3(.68,.6,.95)*s,b*g*1.25)+g*g*.32:a*s*uCor;if(d<uK&&k<.5&&b.r>.95&&b.g>.8&&b.b<.7)c=max(c,b);c+=vec3(1.,.95,.75)*.5*smoothstep(.5,0.,abs(d-uK))*step(.1,uK)*step(uK,18.);gl_FragColor=vec4(c,1.);}`})),t.add(l),o=Hi(e,E,["s1","tm4","n2","f5","s4","k3","gato0","cao0","papagaio0"],{luz:a.U.uLuz,reg:a.U.uReg,fino:{papagaio0:3}});let K=[[6.6,6.1],[6,4.1],[7.45,3.6],[8.9,4],[7.6,5.1],[3.4,1.75],[2.9,5.7],[9.4,6.7],[12,6.65]];o.atores.forEach((oe,Y)=>{[oe.x,oe.z]=K[Y],oe.sx=oe.sy=1.3}),c=fr();let ie=[];for(let oe=0;oe<40;oe++)ie.push([Math.random()*It,.3+Math.random()*1.5,.5+Math.random()*(Ct-1),6]);u=Wi(e,ie),t.add(o.malha,o.sombra,c,u)},mede(w){n&&(n.aspect=w.W/w.H,n.fov=n.aspect<1.1?34:26,n.updateProjectionMatrix(),e.uPx.value=w.H*w.dpr/2/Math.tan(n.fov*Math.PI/360),e.uAsp.value.set(n.aspect,1))},controle(w,E){return w!=="casa"?!1:(this.vista&&(h=E==null?null:["sonhos","loja","montada","1","true"].includes(String(E))?"sonhos":"comum"),!0)},anda(w){let E=w.sec.casa,{t:S,dt:R,vivo:b}=w;this.vista=!0,e.uTempo.value=S;let m=h?+(h==="sonhos"):(E.curta?E.visto>1.8:E.l>.38)?1:0;d=b?d+at(m-d,-R/3.4,R/3.4):m,r.U.uFora.value=d*1.02,a.U.uMonta.value=St(0,1,d)*0+d*1.02;let y=d*20.5;r.U.uBuraco.value=d>0?y:-1,a.U.uRaio.value=d>=1?999:y,l.material.uniforms.uK.value=d>=1?99:y-.2,r.G.visible=d<1,a.G.visible=d>0,cr(e,ft(13.5,21,d)),e.uNoite.value=d,e.uCor.value.set(1,.965,.89).lerp(new H(.7,.62,.92),d),e.uForca.value=.28,e.uSomb.value.set(.25,-.3),e.uSol.value=0,u.v.uPronto.value=d;let P=[h??(d>.5?"sonhos":"comum")].join();P!==_&&(_=P,w.avisa("estado",{casa:P}));let O=o.atores,q=d>.7;O.forEach((oe,Y)=>{oe.anda=!1;let F=Y===0||Y===6?1:at((d*1.02*1.25-.35-Y*.07)*5);oe.ve=F>0;let V=(Y>0&&Y<5?1.12:1.3)*(F<1?Math.sin(F*2.2)*1.2:1);if(oe.sx=oe.sy=V,Y>5){oe.q=0,oe.alto=Y===7&&q?Math.abs(Math.sin(S*5))*.15:0,oe.ry=.15*Math.sin(S*.8+Y),Y===8&&(oe.y=2.35,oe.ve=d>.9);return}if(Y>0&&Y<5||Y===0&&q&&b&&!oe.feliz2){let Z=S*3+Y*1.3;if(Y===0){let te=S*.35%6.28;oe.x=6.9+Math.cos(te)*2.6,oe.z=5.3+Math.sin(te)*.6,oe.vira=Math.sin(te)>0?-1:1,oe.anda=!0,ui(oe,S,S<(oe.feliz||0)&&oe.feliz)}else oe.q=Math.floor(Z)%2+2,oe.alto=Math.abs(Math.sin(Z*1.57))*.38,oe.vira=Math.floor(Z/4)%2?1:-1,oe.ry=oe.vira*.35}else Y===0&&(oe.x=6.6,oe.z=6.2),ui(oe,S,S<(oe.feliz||0)&&oe.feliz),Y===5&&(oe.y=.9);oe.sx=oe.sy=V}),q||(O[0].y=0),o.grava(),c.anda(S,.9),w.toque||(f+=p,p*=.92,f*=.985),f=at(f,-.75,.75);let L=n.aspect<1.1,U=Math.tan(n.fov*Math.PI/360),W=L?E.curta?-3+6*(.5-.5*Math.cos(Math.max(0,E.visto-.8)*.42)):ft(-3,3,St(0,.38,E.l)-St(.38,.5,E.l)+St(.5,1,E.l)):0;w.encaixa(n,E.c);let k=L?8.8:26.8,A=Math.max(k/2/(U*n.aspect),(L?7.6/E.f:11.5)/2/U),N=f+Math.sin(S*.2)*.05-.06+(w.quieto?.1:0),I=L?.5:.43,G=It/2+W-(L?0:3.7),K=L?2.6:2.7,ie=Ct*.45;n.position.set(G+Math.sin(N)*Math.cos(I)*A,K+Math.sin(I)*A,ie+Math.cos(N)*Math.cos(I)*A),n.lookAt(G,K,ie),e.uNv.value.set(A*1.05,A*1.05+46,1),n.updateMatrixWorld(),n.getWorldDirection(i),i.y=0,i.normalize().multiplyScalar(2e3).add(n.position),i.y=n.position.y,i.project(n),e.uHor.value=at((i.y+1)/2,-.4,2),g&&(n.position.set(...g.p),n.lookAt(...g.l))},desenha:w=>w.R.render(t,n),move(w,E){p=-E*.005,f+=p},toque(w,E){let S=E.mira(w,n).ray,R=new H,b=null,m=.9;for(let U of o.atores){if(!U.ve)continue;let W=S.distanceToPoint(R.set(U.x,U.y+.7,U.z));W<m&&(m=W,b=U)}if(b){b.feliz=E.t+1.3,c.de(b,E.t);return}let y=S.origin,B=S.direction,P=d>.5?a:r,O=-(y.y-.8)/B.y,q=y.x+B.x*O,L=y.z+B.z*O;P.U.uToque.value.set(at(q,0,It),at(L,.3,Ct),E.t,1.3)}}}var wi=[["praia","praia",1,14,28,64],["montanha","montanha",2,10.5,31,74],["coqueiros","ilhas",1,15.4,26,41],["vulcao","ilhas",3,17.9,27,41],["flores","ilhas",0,13.5,25,39],["gelada","ilhas",2,9,27,43],["piratas","ilhas",1,17,28,43],["estrelas","ilhas",1,19.3,28,43],["ilhota","ilhas",1,16.4,19,30]],Jx=i=>i===3?-9:i===10?.04:i===11?.9:.5;function Ld(){let i=[],e=[],t,n,s,r,a=[],l=0,o=0,c=-1,u=0,d=0,h=14,f,p,_,g=-1,x,w=0,E=4,S=null,R,b=m=>[m?m*54:-18,m===1?-16:Math.sin(m*1.7)*9];return{secoes:["mundo"],estado:()=>({ilha:wi[g]?.[0]}),livre:m=>S=m,async carrega(){let[m,y,B,P,O,...q]=await Promise.all([dr(),ln("gente"),ln("praia",1),ln("montanha",1),ln("ilhas",1),...wi.map(k=>li("ilha-"+k[0]))]);t=Vi(),t.uOnda.value=1e4,n=new rn,s=new Ft(30,1,.5,420),n.add(ur(t));let L=[];for(let k=0;k<26;k++)L.push([-50+k*22,16+Je(k,1)*16,-60-Je(k,2)*30,14+Je(k,3)*14]);n.add(hr(t,L)),f=new je(new zt(1100,420).rotateX(-Math.PI/2),new Mt({uniforms:t,vertexShader:"varying vec3 vW;varying float vD;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 v=viewMatrix*w;vD=-v.z;gl_Position=projectionMatrix*v;}",fragmentShader:`varying vec3 vW;varying float vD;uniform float uTempo,uNoite;uniform vec3 uCor,uCeu2;${ci}
 void main(){vec3 c=vec3(.19,.53,.78);vec2 q=floor(vW.xz*vec2(1.6,3.2));float t=floor(uTempo*2.5);float o=sin(q.x*.35+q.y*1.3+t*.35)*sin(q.y*.61-t*.21+q.x*.07);c+=vec3(.05,.07,.07)*step(.25,sin(vW.z*.35+sin(vW.x*.11)*2.+uTempo*.25));float r=rnd(floor(q/vec2(3.,1.))+floor(t*.16+rnd(floor(q/vec2(3.,1.)))));c+=vec3(.42,.36,.24)*step(.93,o)*step(.55,r);
 vec3 f=c*mix(uCor,vec3(dot(uCor,vec3(.33)))*vec3(.95,1.,1.08),.62)*1.04;f=mix(f,uCeu2,smoothstep(75.,230.,vD)*.94);gl_FragColor=vec4(f,1.);}`})),f.position.set(216,-.02,-40),f.renderOrder=0,n.add(f);{let k=O.ilhas.flores,A=k.w;if(!k.limpa){k.limpa=1,k.q=[...k.q].map((I,G)=>G%A<2?"3":I).join("");let N=[];for(let I=0;I<k.inst.length;I+=7)k.inst[I+1]+O.sp[k.inst[I]][2]/2>34&&N.push(...k.inst.slice(I,I+7));k.inst=N}}for(let k=0;k<wi.length;k++){let[A,N,I]=wi[k],G={praia:B,montanha:P,ilhas:O}[N],K=G.ilhas[A],ie=bi(t,G,K,q[k],{lado:I,altura:Jx,alto:K.degraus?0:.5,fundo:K.degraus?-1.2:-.5,pronta:1,verso:1,pocas:A==="estrelas"?Array.from({length:26},(F,V)=>[4+Je(V,1)*26,4+Je(V,2)*16,4.4,["#7fe0ff","#b48fff","#8fffc8","#ffd9a0"][V%4],1]):A==="vulcao"?[[15,9,7,"#ff8a3c",1],[21,14,4,"#ff8a3c",1]]:[],ganho:k===1||k===5?1.1:k===7?1.5:1,semPorta:N==="ilhas"}),[oe,Y]=b(k);ie.G.position.set(oe-K.w/2,K.degraus?1:0,Y-K.h/2),ie.x=oe,ie.z=Y,ie.l=K,ie.lib,n.add(ie.G),a.push(ie),await new Promise(F=>setTimeout(F))}{let k=Math.round(a[0].z-a[0].l.h/2),A=92,N=pr(t,m,"terra",{x1:A,z1:k,x0:a[0].x});N.position.y=.5,N.V.uS.value.set(0,0,1e4),n.add(N),e=[N];let I=cn(),G=m.D,K=G.tipos,ie=(F,V,Z)=>Ta(I,m,0,F,V,Z,.5,[V,Z,0,.5],Z>k-16),oe=[];for(let F=0;F<G.pos.length;F+=3)G.pos[F+2]>=430&&G.pos[F+2]<=455&&G.sp[K[G.pos[F]][0]][2]>60&&oe.push([G.pos[F],G.pos[F+1]/2]);for(let[F,V]of oe)ie(F,a[0].x-22+V,k-.6);for(let F=0;F<900;F++){let V=-120+Je(F,1)*208,Z=k-1-Je(F,2)*110;Z>k-5&&Math.abs(V-a[0].x)<23||Math.sin(V*.12)*Math.sin(Z*.14+V*.04)+.45<Je(F,3)*.9||Math.abs(V-a[1].x)<23&&Z>a[1].z-28||ie(V>25?G.extra.pine:G.pos[0],V,Z)}{let F=K.findIndex((V,Z)=>V[5]===1&&G.sp[V[0]][3]>30&&G.sp[V[0]][3]<56&&Z!==G.pos[0]&&G.pos.some((te,fe)=>fe%3===0&&te===Z&&G.pos[fe+2]>450));if(F>=0)for(let V=0;V<34;V++){let Z=a[0].x-24-Je(V,5)*80,te=k+1+Je(V,6)*11;ie(F,V%4?Z:a[0].x+24+Je(V,7)*5,te)}}G.tArte??(G.tArte=Pt(G.arte)),G.tLuz??(G.tLuz=Pt(G.luzImg));let Y=new je(In(I),Si({...t,uLuz:N.V.uLuz,uReg:N.V.uReg,uArte:{value:G.tArte},uGlow:{value:G.tLuz},uTam:{value:new be(G.W,G.H)}},{vert:ba+"vW=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);"}));Y.frustumCulled=!1,Y.renderOrder=1,n.add(Y),e.push(Y)}for(let k=2;k<10;k++){let A=a[[6,4,7,3,2,5,2,6][k-2]],N=new Zt;for(let I of A.G.children){if(I===A.sombra)continue;let G=new je(I.geometry,I.material);G.renderOrder=I.renderOrder,N.add(G)}N.position.set(k*54+20+Je(k,4)*14-A.l.w/2,0,-92-Je(k,6)*34-A.l.h/2),i.push(N),n.add(N)}{let k=a[1],[A,N]=[k.l.marcos.find(F=>F[1]===0),k.l.marcos.find(F=>F[1]>5)],I=k.G.position,G=new H(A[0]+1.6+I.x,3.6+I.y,A[2]-1+I.z),K=new H(22+4.5+I.x,9+5.6+I.y,N[2]+3+I.z);p={A:G,B:K};let ie=new vt().setFromPoints([G,K]);n.add(new Di(ie,new Li({color:3352863})));let oe=new Vn(.3,1,.3),Y=new gn({color:5921384});for(let F of[0,.36,.68,1]){let V=G.clone().lerp(K,F),Z=V.z-I.z,te=k.nivel.find(Pe=>Z>=Pe[0]&&Z<=Pe[1])||k.nivel[0],fe=te[2]+I.y,Te=new je(oe,Y);Te.scale.y=V.y-fe+.2,Te.position.set(V.x,(V.y+fe)/2,V.z),n.add(Te)}}E=y.sp[y.quem.balao[0][0]][3]/16,r=Hi(t,y,["barca","cabine","cabine","s1","tm4","f5","s4","n2","tv1","gaivota","gaivota","gaivota","gaivota","barquinho","barco2","balao","foca","cao0","gato2"],{fino:{barca:15,cabine:20,gaivota:2,barquinho:7,barco2:7,balao:12}}),x=r.atores[0],x.x=-8,x.z=24,x.sx=x.sy=1.5,n.add(r.malha,r.sombra);let U=[],W=a[3];for(let k=0;k<14;k++)U.push([W.x-1.6+Math.random(),9.6,W.z-3.5,4]);for(let k=0;k<150;k++)U.push([a[5].x-20+Math.random()*40,Math.random()*14,a[5].z-14+Math.random()*30,5]);for(let k=0;k<150;k++)U.push([a[1].x-22+Math.random()*44,6+Math.random()*12,a[1].z-26+Math.random()*30,5]);for(let k=0;k<90;k++)U.push([a[7].x-14+Math.random()*28,1+Math.random()*3,a[7].z-10+Math.random()*20,1]);for(let k=0;k<60;k++)U.push([a[4].x-14+Math.random()*26,Math.random()*9,a[4].z-12+Math.random()*24,2]);_=Wi(t,U),_.v.uNeve.value=1,n.add(_)},mede(m){s&&(s.aspect=m.W/m.H,s.fov=s.aspect<1.1?36:28,s.updateProjectionMatrix(),t.uPx.value=m.H*m.dpr/2/Math.tan(s.fov*Math.PI/360),t.uAsp.value.set(s.aspect,1))},controle(m,y){if(m!=="ilha")return!1;let B=at(this.base+o,0,8);if(y==="girar")return this.escolheu=!0,d=.11,!0;let P=y==="proxima"?B+1:y==="anterior"?B-1:wi.findIndex(O=>O[0]===y);return P<0&&y!=="anterior"&&(P=+y),P>=-1&&(P=(P+9)%9,this.escolheu=!0,o=P-this.base),!0},base:0,anda(m){let{t:y,dt:B,vivo:P}=m,O=m.sec.mundo;t.uTempo.value=y,O.curta&&!this.escolheu&&O.visto===0&&(this.volta=0);let q=O.curta?this.escolheu?this.base:Math.floor(Math.max(0,O.visto-1)/6.5)%9:at(Math.floor(O.l*9.001),0,8);q!==this.base&&(this.base=q,o=0);let L=at(q+o,0,8);L!==g&&(g=L,w=y,u=d=0,m.avisa("estado",{ilha:wi[L][0],indice:L,total:9})),l=P&&Math.abs(L-l)<3.5?l+(L-l)*(1-Math.pow(.09,B)):P?L-Math.sign(L-l)*3:L,Math.abs(L-l)<.002&&(l=L);let U=Math.floor(l),W=Math.min(8,U+1),k=St(0,1,l-U),A=z=>ft(wi[U][z],wi[W][z],k);if(h=A(3),cr(t,h),t.uNev.value=0,!(m.toque&&m.toque.c===this)&&(u+=d,d*=.955,Math.abs(d)<.004)){let z=Math.round(u/6.283)*6.283;u+=(z-u)*(P?.03:.2)}let N=s.aspect<1.1,I=Math.tan(s.fov*Math.PI/360),G=1-Math.min(1,Math.abs(l-1)),K=A(N?4:5),ie=Math.sin((l-Math.floor(l))*Math.PI)*14,oe=Math.max(K/2/(I*s.aspect),(N?ft(15,27,G)/O.f:25)/2/I)+ie,Y=ft(a[U].x,a[W].x,k)-(N?0:K*.12),F=ft(a[U].z,a[W].z,k)+G*4+(N?0:(1-G)*4.4),V=N?ft(.62,.6,G):ft(.36,.44,G),Z=u+(m.quieto?.12:Math.sin(y*.16)*.12),te=(N?1:2.6)+G*3.5;t.uNv.value.set(oe*1.1,oe*1.1+150,.9),t.uGiro.value.set(Math.cos(Z),Math.sin(Z));for(let z of e)z.visible=l<3.4;for(let z of i)z.visible=Math.abs(z.position.x+15-Y)<150;s.position.set(Y+Math.sin(Z)*Math.cos(V)*oe,te+Math.sin(V)*oe,F+Math.cos(Z)*Math.cos(V)*oe),s.lookAt(Y,te,F),m.encaixa(s,O.c),S&&(s.position.set(...S.p),s.lookAt(...S.l));for(let z=0;z<9;z++)a[z].G.visible=Math.abs(z-l)<2.1;let fe=r.atores,Te=a[L],Pe=Te.x+(L===1?15:L===0?9:3.6),De=Te.z+(L===1?31:L===0?17:Te.l.h/2+1.2),Ve=Pe-x.x,ee=De-x.z,pe=Math.hypot(Ve,ee),ve=P?Math.min(pe,Math.max(4,pe*.9)*B):pe;pe>.05&&(x.x+=Ve/pe*ve,x.z+=ee/pe*ve+(pe>8?Math.sin(at(pe/54)*3.14)*B*6:0)),x.y=-.35+Math.sin(y*1.5)*.12,x.ry=at(Ve*.02,-.35,.35)+Math.sin(y*.9)*.04,x.sombra=0;for(let z of[1,2]){let Q=fe[z],ne=(y*.045+(z-1)*.5)%1,se=z===1?ne:1-ne;Q.x=ft(p.A.x,p.B.x,se),Q.y=ft(p.A.y,p.B.y,se)-2.85,Q.z=ft(p.A.z,p.B.z,se)+.4,Q.ry=Math.sin(y*1.4+z)*.09,Q.sombra=0,Q.sx=Q.sy=.95,Q.ve=Math.abs(l-1)<2}if(this.em!==L){this.em=L;let z=Te.l,Q=[];if(z.q)for(let ne=2;ne<z.h-2;ne++)for(let se=2;se<z.w-2;se++){let _e=z.q.charCodeAt(ne*z.w+se)-48;[1,7,8,16,42,32].includes(_e)&&Q.push([se,ne])}if(z.q&&Q.length<25)for(let ne=2;ne<z.h-2;ne++)for(let se=2;se<z.w-2;se++)[0,9].includes(z.q.charCodeAt(ne*z.w+se)-48)&&Q.push([se,ne]);for(let ne=3;ne<19;ne++){if(ne>8&&ne<16)continue;let se=fe[ne],_e;if(z.degraus){let ze=Te.nivel[[3,3,2,3,1,0][ne%6]];_e=[16+Je(ne,L)*12,ft(ze[0]+3,ze[1]-1.5,Je(ne,3)),ze[2]+1]}else{let ze=Q[Math.floor(Je(ne*7.3+L*3.1,ne)*Q.length)]||[z.w/2,z.h/2];_e=[ze[0]+.5,ze[1]+.7,.5]}se.x0=Te.x-z.w/2+_e[0],se.z0=Te.z-z.h/2+_e[1],se.y=_e[2],se.x=se.x0,se.z=se.z0,se.nasce=y+.25+ne*.05}fe[16].ve=L===5}for(let z=3;z<19;z++){if(z>8&&z<16)continue;let Q=fe[z],ne=at((y-Q.nasce)*3),se=1.5*(ne<1&&P?Math.sin(ne*2.2)*1.2:1),_e=Math.sin(y*.5+z*2);Q.x=Q.x0+_e*.8,Q.anda=Math.abs(Math.cos(y*.5+z*2))>.3,Q.vira=Math.cos(y*.5+z*2)>0?1:-1,z>8?(Q.q=0,Q.ry=0,Q.espelha=1):ui(Q,y,y<(Q.feliz||0)&&Q.feliz),Q.sx=Q.sy=se,Q.ve=(z!==16||L===5)&&ne>0}for(let z=9;z<13;z++){let Q=fe[z],ne=y*.25+z*1.7;Q.x=Te.x+Math.sin(ne)*(16+z),Q.z=Te.z+Math.cos(ne*.8)*12,Q.y=9+z%3*2+Math.sin(y+z),Q.sx=1.9,Q.sy=1.9*(.75+.35*Math.sin(y*9+z)),Q.espelha=1,Q.vira=Math.cos(ne)>0?1:-1,Q.sombra=0}{let z=fe[13],Q=fe[14],ne=fe[15],se=Te.x;z.x=se-24+y*.8%60,z.z=Te.z+19+(L===1?14:0),Q.x=se+26-(y*.6+20)%60,Q.z=Te.z-20-(L===1?14:0);for(let Se of[z,Q])Se.y=-.2+Math.sin(y*1.7+Se.i)*.1,Se.sx=Se.sy=1.4,Se.sombra=0,Se.ry=Math.sin(y+Se.i)*.06;Q.espelha=1,Q.vira=-1,s.updateMatrixWorld();let _e=oe*1.75,ze=m.ponto((N?.17:.86)+Math.sin(y*.05)*.03,(N?.5+O.c-O.f/2+.115:.25)+Math.sin(y*.5)*.006,_e,s);ne.x=ze.x,ne.y=ze.y,ne.z=ze.z,ne.sx=ne.sy=(N?.085:.12)*2*_e*I/E,ne.sombra=0}r.grava()},desenha:m=>m.R.render(n,s),move(m,y){d=-y*.008,u+=d},toque(m,y){let B=y.mira(m,s).ray,P=new H,O=null,q=1.2;for(let A of r.atores){if(!A.ve)continue;let N=B.distanceToPoint(P.set(A.x,A.y+.9,A.z));N<q&&(q=N,O=A)}if(O)return void(O.feliz=y.t+1.3);let L=B.origin,U=B.direction,W=-(L.y-1.5)/U.y,k=a[g];k.U.uToque.value.set(L.x+U.x*W-k.G.position.x,L.z+U.z*W-k.G.position.z,y.t,2.4),y.avisa("lugar",{id:wi[g][0],chegou:!0,x:m.clientX,y:m.clientY})}}}var Xu=["#7fe0ff","#b48fff","#8fffc8"],$x=i=>{let e=new je(new zt(2,2),new Mt({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 vU;uniform vec2 uAsp;uniform float uTempo;float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 p=floor(vU*uAsp*110.)/110.;float y=1.-p.y;vec3 c=mix(vec3(.03,.02,.075),vec3(.085,.055,.19),smoothstep(0.,.55,y));c+=vec3(.05,.03,.12)*smoothstep(.5,0.,distance(p,vec2(uAsp.x*.5,.45)));
for(int i=0;i<3;i++){float f=float(i),w=.16-.035*f,x=p.x/w+f*7.3,k=floor(x),d=abs(fract(x)-.5)*2.,h=(.10+.16*r(vec2(k,f)))*(1.25-f*.22)*(uAsp.x<1.1?1.75:1.);float b=h*(1.-pow(d,.75))+.045*(1.-f*.3)+.02*r(vec2(floor(p.x*36.),f));if(y<b)c=mix(vec3(.13,.09,.27),vec3(.045,.03,.10),f*.5)*(1.-.35*step(d,.0))*(.85+.3*step(.0,fract(x)-.5)*.6);}
vec2 g=floor(vU*uAsp*170.);float s=r(g);c+=step(.9975,s)*(.35+.35*sin(uTempo*1.4+s*800.))*mix(vec3(.4,.8,1.),vec3(.7,.5,1.),r(g+3.));gl_FragColor=vec4(c,1.);}`}));return e.frustumCulled=!1,e.renderOrder=-10,e};function Dd(){let i,e,t,n,s,r,a,l,o,c=0,u=0,d,h=null,f=null,p=0;return{secoes:["fundezas"],get cam(){return t},altar:()=>[o.altar[0],.9,o.altar[1]],livre:_=>h=_,async carrega(){let[_,g,x]=await Promise.all([ln("gente"),ln("fundezas",1),li("ilha-fundezas")]);o=g.ilhas.fundezas,i=Vi(),e=new rn,t=new Ft(30,1,.3,200),i.uCinza.value=1,i.uNoite.value=1,i.uOnda.value=1e4,i.uCor.value.set(.4,.33,.6),i.uCeu1.value.set(.035,.025,.08),i.uCeu2.value.set(.1,.06,.2),i.uFim.value.set(.07,.045,.15),i.uNev.value=.5,i.uForca.value=0,i.uOrig.value.set(13,10),e.add($x(i));let[w,E]=o.altar,S=o.brilho.map(([W,k,A,N])=>[W,k+(A==="cogumL"?.3:0),{cogumL:4.6,cogG:6,cristalE:3,cristalG:2.6,cogumL1:2.4,luzinha:1.3}[A]||2,A==="cristalE"?["#7fd3ff","#ff9fe0","#8fffc0"][N]:Xu[N||0],A==="luzinha"?.6:1]);S.push([w,E+.4,5,"#ffd98a",1]);let R=o.inst.slice(),b=[];for(let W=0;W<o.inst.length;W+=7){let k=g.sp[o.inst[W]];k[3]>10&&k[3]<40&&k[2]<30&&b.push(o.inst.slice(W,W+7))}let m=[];for(let W=0;W<230;W++){let k=-26+Je(W,1)*(o.w+52),A=-26+Je(W,2)*(o.h+40);if(k>-1&&k<o.w+1&&A>-1&&A<o.h+1)continue;let N=b[Je(W,3)*b.length|0].slice();N[1]=Math.round(k*16),N[2]=0,N[3]=Math.round(A*16),R.push(...N),W%2&&m.push([k+g.sp[N[0]][2]/32,g.sp[N[0]][3]/32,A,W%3])}n=bi(i,g,{...o,inst:R},x,{lado:4,altura:W=>W===27||W===29?0:-9,fundo:-.05,pronta:1,solta:1,verso:1,ganho:1.5,pocas:S,semPorta:1}),e.add(n.G);{let W=new je(new zt(200,200).rotateX(-Math.PI/2),new Mt({uniforms:i,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:"varying vec3 vW;uniform vec3 uFim;float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 t=floor(vW.xz),q=floor(vW.xz*16.);float l=smoothstep(.9,2.,max(fwidth(vW.x),fwidth(vW.z))*16.),d=1./gl_FragCoord.w;vec3 c=vec3(.125,.085,.225)*(1.+.22*(r(t)-.5)+.2*(r(floor(vW.xz/3.))-.5));c*=1.+(1.-l)*(.5*step(.965,r(floor(q/vec2(3.,1.))))-.3*step(r(floor(q/vec2(2.,1.))+7.),.03));gl_FragColor=vec4(mix(c,uFim*.62,smoothstep(26.,62.,d)),1.);}"}));W.position.set(o.w/2,-.06,o.h/2),W.renderOrder=2,e.add(W)}r=ec(Array.from({length:o.h*o.w},(W,k)=>{let A=o.q.charCodeAt(k)-48,N=k%o.w,I=k/o.w|0;return(A===27||A===29)&&!o.brilho.some(G=>G[2]!=="luzinha"&&Math.abs(G[0]-.5-N)<1&&Math.abs(G[1]-1-I)<1)&&!(Math.abs(N+.5-w)<1&&Math.abs(I+1-E)<1.1)?".":"#"}).join(""),o.w,o.h),s=Hi(i,_,["s1","f3","tm4","bbM"],{luz:n.U.uLuz,reg:n.U.uReg}),a=s.atores[0],s.V.uCor={value:new H(.8,.74,.98)},s.atores.forEach((W,k)=>{let A=r.perto(w+[1.6,-5,6,3][k],E+[2.4,2,-1,5][k])||[w,E];W.x=A[0]+.5,W.z=A[1]+.7,W.sx=W.sy=1.35,W.espera=1+k}),l=fr();let y=[];for(let W=0;W<120;W++)y.push([Math.random()*o.w,Math.random()*2,Math.random()*o.h,6]);let B=Wi(i,y),P=[],O=[],q=[];for(let[W,k,A,N]of o.brilho){if(A==="luzinha")continue;P.push(W,{cogumL:1.7,cogG:2.6,cristalE:.7,cristalG:.7}[A]||.6,k+.2);let I=new it(A==="cristalE"?["#7fd3ff","#ff9fe0","#8fffc0"][N]:Xu[N||0]);O.push(I.r,I.g,I.b),q.push({cogumL:4,cogG:6}[A]||2.4)}for(let[W,k,A,N]of m){P.push(W,k,A+.2);let I=new it(Xu[N]);O.push(I.r*.8,I.g*.8,I.b*.8),q.push(2.6)}P.push(w,1.7,E+.1),O.push(1,.72,.35),q.push(4.5);let L=new vt;L.setAttribute("position",new Ke(P,3)),L.setAttribute("aC",new Ke(O,3)),L.setAttribute("aS",new Ke(q,1));let U=new ts(L,new Mt({uniforms:i,transparent:!0,depthWrite:!1,blending:rs,vertexShader:"attribute vec3 aC;attribute float aS;varying vec3 vC;uniform float uTempo,uPx;uniform vec4 uToque;void main(){vC=aC*(.42+.1*sin(uTempo*1.3+position.x*2.+position.z));float d=distance(position.xz,uToque.xy),t=uTempo-uToque.z;vC*=1.+2.2*smoothstep(1.2,0.,abs(d-t*7.))*step(0.,t)*step(t,3.);vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=aS*uPx/-v.z;}",fragmentShader:"varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*pow(max(0.,1.-d),2.2),1.);}"}));U.frustumCulled=!1,U.renderOrder=7,e.add(s.malha,s.sombra,l,B,U),d=new H(a.x,0,a.z)},mede(_){t&&(t.aspect=_.W/_.H,t.fov=t.aspect<1.1?36:28,t.updateProjectionMatrix(),i.uPx.value=_.H*_.dpr/2/Math.tan(t.fov*Math.PI/360),i.uAsp.value.set(t.aspect,1))},anda(_){let{t:g,dt:x,vivo:w}=_,E=_.sec.fundezas;i.uTempo.value=g;for(let U of s.atores){if(U.anda=!1,w&&!(g<(U.feliz||0))){if(U.rota?.length)wa(U,x,U===a&&f?3.4:1.5)&&U===a&&f&&(f.ao?.(),f=null,U.espera=5);else if((U.espera-=x)<0){U.espera=1.5+Math.random()*3;let[W,k]=o.altar;U.rota=U===a?r.rota(U.x,U.z,W-4+Math.random()*9,k+1.8+Math.random()*4):r.rota(U.x,U.z,at(U.x+(Math.random()-.5)*12,1,o.w-1),at(U.z+(Math.random()-.5)*10,1,o.h-1)).slice(0,14)}}ui(U,g,g<(U.feliz||0)&&U.feliz)}s.grava(),l.anda(g),_.toque&&_.toque.c===this||(c+=u,u*=.93,c*=.985),c=at(c,-.7,.7);let S=t.aspect<1.1,R=Math.tan(t.fov*Math.PI/360),b=1-Math.pow(.3,x);d.x+=(at(a.x,8,o.w-8)-d.x)*b,d.z+=(at(a.z,7,o.h-6)-d.z)*b;let m=S?15.5:31,y=Math.max(m/2/(R*t.aspect),(S?13/E.f:20)/2/R)*ft(1.12,1,St(0,.4,E.l)),B=S?.6:.2,P=ft(o.w/2,d.x,B)-(S?0:4),O=ft(o.h/2,d.z,B),q=c+ft(-.2,.2,E.l)+Math.sin(g*.13)*.03,L=S?.62:.56;t.position.set(P+Math.sin(q)*Math.cos(L)*y,1.4+Math.sin(L)*y,O+Math.cos(q)*Math.cos(L)*y),t.lookAt(P,1.4,O),_.encaixa(t,E.c),h&&(t.position.set(...h.p),t.lookAt(...h.l))},desenha:_=>_.R.render(e,t),move(_,g){u=-g*.005,c+=u},toque(_,g){let x=g.mira(_,t).ray,w=new H,E=x.origin,S=x.direction,[R,b]=o.altar;for(let O of s.atores)if(x.distanceToPoint(w.set(O.x,.8,O.z))<.9){O.feliz=g.t+1.3,l.de(O,g.t);return}let m=-E.y/S.y,y=E.x+S.x*m,B=E.z+S.z*m;if(m<0)return;i.uToque.value.set(y,B,g.t,1.4),n.U.uToque.value.set(y,B,g.t,1.4);let P=x.distanceToPoint(w.set(R,.8,b))<1.3;f=P?{ao(){i.uToque.value.set(R,b,i.uTempo.value,1.4),g.avisa("lugar",{id:"altar",chegou:!0,...g.naTela(R,1.8,b,t)})}}:{},P&&g.avisa("lugar",{id:"altar",chegou:!1,...g.naTela(R,1.8,b,t)}),a.rota=r.rota(a.x,a.z,P?R:y,P?b+1.2:B)}}}var Qt=null,fs=[],Yu=[],ac=document.documentElement,Ju=(i,e={})=>{let t=i==="lugar";document.dispatchEvent(new CustomEvent(t?"mopalu:lugar":"mopalu:cena",{detail:t?e:{tipo:i,...e}}))},Zu=()=>(ac.classList.remove("cenas-vivas"),ac.classList.add("cenas-fixas"),Ju("fixa"),!1),Ca=window.MopaluCenas={vivo:!1,ILHAS:["praia","montanha","coqueiros","vulcao","flores","gelada","piratas","estrelas","ilhota"],async iniciar(i={}){if(Qt)return!0;let e=typeof i.canvas=="object"&&i.canvas||document.querySelector(i.canvas||"#palco"),t=i.quieto??matchMedia("(prefers-reduced-motion:reduce)").matches;if(!e||!i.forcar&&(t||navigator.connection?.saveData))return Zu();dd(i.base||"assets/cenas/");try{Qt=md({cv:e,quieto:t,guarda:!!window.__foto,avisa:Ju,caiu(){Ca.vivo=!1,Zu()}})}catch{return Qt=null,Zu()}fs=[Rd(Qt.R),Nd(Qt.R),Ld(Qt.R),Dd(Qt.R)];for(let n of fs)Qt.poe(n);return Ca.cenas=fs,Ca.S=Qt,new Promise(n=>{let s=r=>{r.detail.tipo==="pronta"&&(document.removeEventListener("mopalu:cena",s),requestAnimationFrame(()=>{ac.classList.remove("cenas-fixas"),ac.classList.add("cenas-vivas"),Qt.e.reencaixa(),Ca.vivo=!0;for(let a of Yu)Ca.controle(...a);Yu=[],Ju("viva"),n(!0)}))};document.addEventListener("mopalu:cena",s),Qt.e.pinta(60)})},controle(i,e){if(!Qt)return void Yu.push([i,e]);for(let t of fs)if(t.controle){let n=()=>{t.controle(i,e,Qt.e),Qt.e.pinta(60)};t.pronta?n():(t.fila??(t.fila=[])).push(n)}},aparelho:()=>fs[0]?.ap?.caixa(Qt.e),estado:()=>Object.assign({},...fs.filter(i=>i.pronta).map(i=>i.estado?.())),pausar(){Qt?.pausa(!0)},continuar(){Qt?.pausa(!1)}};document.addEventListener("mopalu:cena",i=>{if(i.detail.tipo==="pronta"){for(let e of fs)if(e.pronta&&e.fila){let t=e.fila;e.fila=null,t.forEach(n=>n())}}});document.dispatchEvent(new CustomEvent("mopalu:cena",{detail:{tipo:"carregada"}}));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
//# cenas 5b34f5680491f32b
