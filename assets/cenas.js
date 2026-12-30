(()=>{var Gh=0,Wc=1,Vh=2;var ra=1,Hh=2,Qs=3,ii=0,hn=1,nn=2,ss=0,js=1,rs=2,qc=3,Xc=4,Qo=5;var as=100,Wh=101,qh=102,Xh=103,Yh=104,Zh=200,jo=201,Jh=202,$h=203,Yc=204,aa=205,Kh=206,Qh=207,jh=208,ef=209,tf=210,nf=211,sf=212,rf=213,af=214,fo=0,po=1,mo=2,Ds=3,go=4,vo=5,xo=6,_o=7,Zc=0,of=1,lf=2,si=0,Jc=1,$c=2,Kc=3,Qc=4,jc=5,eu=6,tu=7;var nu=300,Mi=301,Oi=302,oa=303,la=304,yo=1e3,Kn=1001,Mo=1002,Mt=1003,el=1004;var iu=1005;var Vt=1006,cf=1007;var os=1008;var vn=1009,su=1010,ru=1011,er=1012,tl=1013,Gn=1014,fn=1015,Vn=1016,nl=1017,il=1018,ls=1020,au=35902,ou=35899,lu=1021,cu=1022,Hn=1023,Qn=1026,ri=1027,sl=1028,rl=1029,Bi=1030,al=1031;var ol=1033,ua=33776,ha=33777,fa=33778,da=33779,ll=35840,cl=35841,ul=35842,hl=35843,fl=36196,dl=37492,pl=37496,ml=37488,gl=37489,pa=37490,vl=37491,xl=37808,_l=37809,yl=37810,Ml=37811,Sl=37812,bl=37813,wl=37814,Al=37815,Tl=37816,El=37817,Cl=37818,Rl=37819,Pl=37820,Il=37821,Nl=36492,Ll=36494,Dl=36495,Ul=36283,Fl=36284,ma=36285,Ol=36286;var Er=2300,So=2301,uo=2302,Nc=2303,Lc=2400,Dc=2401,Uc=2402;var uf=3200;var Bl=0,hf=1,Wn="",un="srgb",Cr="srgb-linear",Rr="linear",St="srgb";var ho=7680,uu=7681;var hu=517;var ff=519,df=512,pf=513,mf=514,fu=515,gf=516,vf=517,du=518,pu=519,mu=35044;var gu="300 es",An=2e3,Us=2001;function Ud(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Fd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fd.Float16Array=Float16Array);function Od(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){let i=Pr("canvas");return i.style.display="block",i}var $u={},Fs=null;function Ir(...i){let e="THREE."+i.shift();Fs?Fs("log",e,...i):console.log(e,...i)}function _f(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=_f(i);let e="THREE."+i.shift();if(Fs)Fs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=_f(i);let e="THREE."+i.shift();if(Fs)Fs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Tn(...i){let e=i.join(" ");e in $u||($u[e]=!0,tt(...i))}function yf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Mf={[fo]:fo,[mo]:xo,[go]:go,[Ds]:vo,[po]:po,[xo]:mo,[_o]:_o,[vo]:Ds},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,bo=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Bd(i,e){return(i%e+e)%e}function sc(i,e,t){return(1-t)*i+t*e}function zl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function bf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Su=class Su{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Su.prototype.isVector2=!0;var Se=Su,ei=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||o!==h||c!==d||u!==p){let g=o*h+c*d+u*p+f*_;g<0&&(h=-h,d=-d,p=-p,_=-_,g=-g);let x=1-l;if(g<.9995){let w=Math.acos(g),T=Math.sin(w);x=Math.sin(x*w)/T,l=Math.sin(l*w)/T,o=o*x+h*l,c=c*x+d*l,u=u*x+p*l,f=f*x+_*l}else{o=o*x+h*l,c=c*x+d*l,u=u*x+p*l,f=f*x+_*l;let w=1/Math.sqrt(o*o+c*c+u*u+f*f);o*=w,c*=w,u*=w,f*=w}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return e[t]=l*p+u*f+o*d-c*h,e[t+1]=o*p+u*h+c*f-l*d,e[t+2]=c*p+u*d+l*h-o*f,e[t+3]=u*p-l*f-o*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(s/2),f=l(r/2),h=o(n/2),d=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],u=t[6],f=t[10],h=n+l+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-o)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>l&&n>f){let d=2*Math.sqrt(1+n-l-f);this._w=(u-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(l>f){let d=2*Math.sqrt(1+l-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+u)/d}else{let d=2*Math.sqrt(1+f-n-l);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(o+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=n*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-n*c,this._z=r*u+a*c+n*o-s*l,this._w=a*u-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bu=class bu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ku.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),u=2*(l*t-r*s),f=2*(r*n-a*t);return this.x=t+o*c+a*f-l*u,this.y=n+o*u+l*c-r*f,this.z=s+o*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rc.copy(this).projectOnVector(e),this.sub(rc)}reflect(e){return this.sub(rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bu.prototype.isVector3=!0;var k=bu,rc=new k,Ku=new ei,wu=class wu{constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],_=s[0],g=s[3],x=s[6],w=s[1],T=s[4],M=s[7],R=s[2],S=s[5],m=s[8];return r[0]=a*_+l*w+o*R,r[3]=a*g+l*T+o*S,r[6]=a*x+l*M+o*m,r[1]=c*_+u*w+f*R,r[4]=c*g+u*T+f*S,r[7]=c*x+u*M+f*m,r[2]=h*_+d*w+p*R,r[5]=h*g+d*T+p*S,r[8]=h*x+d*M+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-n*r*u+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],f=u*a-l*c,h=l*o-u*r,d=c*r-a*o,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(s*c-u*n)*_,e[2]=(l*n-s*a)*_,e[3]=h*_,e[4]=(u*t-s*o)*_,e[5]=(s*r-l*t)*_,e[6]=d*_,e[7]=(n*o-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(e,t)),this}rotate(e){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wu.prototype.isMatrix3=!0;var st=wu,ac=new st,Qu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zd(){let i={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cr]:{primaries:e,whitePoint:n,transfer:Rr,toXYZ:Qu,fromXYZ:ju,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Qu,fromXYZ:ju,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var dt=zd();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ms,wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=Pr("canvas")),ms.width=e.width,ms.height=e.height;let s=ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kd=0,Os=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var Gd=0,lc=new k,Yt=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=Vt,a=os,l=Hn,o=vn,c=i.DEFAULT_ANISOTROPY,u=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=zi(),this.name="",this.source=new Os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yo:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yo:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=nu;Yt.DEFAULT_ANISOTROPY=1;var Au=class Au{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],u=o[4],f=o[8],h=o[1],d=o[5],p=o[9],_=o[2],g=o[6],x=o[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(d+1)/2,R=(x+1)/2,S=(u+h)/4,m=(f+_)/4,y=(p+g)/4;return T>M&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=m/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=m/r,s=y/r),this.set(n,s,r,t),this}let w=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(g-p)/w,this.y=(f-_)/w,this.z=(h-u)/w,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Au.prototype.isVector4=!0;var xt=Au,Ao=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Os(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nr=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ko=class Ko{constructor(e,t,n,s,r,a,l,o,c,u,f,h,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,u,f,h,d,p,_,g)}set(e,t,n,s,r,a,l,o,c,u,f,h,d,p,_,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=o,x[2]=c,x[6]=u,x[10]=f,x[14]=h,x[3]=d,x[7]=p,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ko().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),a=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,p=l*u,_=l*f;t[0]=o*u,t[4]=-o*f,t[8]=c,t[1]=d+p*c,t[5]=h-_*c,t[9]=-l*o,t[2]=_-h*c,t[6]=p+d*c,t[10]=a*o}else if(e.order==="YXZ"){let h=o*u,d=o*f,p=c*u,_=c*f;t[0]=h+_*l,t[4]=p*l-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-l,t[2]=d*l-p,t[6]=_+h*l,t[10]=a*o}else if(e.order==="ZXY"){let h=o*u,d=o*f,p=c*u,_=c*f;t[0]=h-_*l,t[4]=-a*f,t[8]=p+d*l,t[1]=d+p*l,t[5]=a*u,t[9]=_-h*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let h=a*u,d=a*f,p=l*u,_=l*f;t[0]=o*u,t[4]=p*c-d,t[8]=h*c+_,t[1]=o*f,t[5]=_*c+h,t[9]=d*c-p,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let h=a*o,d=a*c,p=l*o,_=l*c;t[0]=o*u,t[4]=_-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-_*f}else if(e.order==="XZY"){let h=a*o,d=a*c,p=l*o,_=l*c;t[0]=o*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=l*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vd,e,Hd)}lookAt(e,t,n){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ei.crossVectors(n,xn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ei.crossVectors(n,xn)),Ei.normalize(),Ra.crossVectors(xn,Ei),s[0]=Ei.x,s[4]=Ra.x,s[8]=xn.x,s[1]=Ei.y,s[5]=Ra.y,s[9]=xn.y,s[2]=Ei.z,s[6]=Ra.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],_=n[6],g=n[10],x=n[14],w=n[3],T=n[7],M=n[11],R=n[15],S=s[0],m=s[4],y=s[8],O=s[12],P=s[1],B=s[5],G=s[9],N=s[13],F=s[2],V=s[6],z=s[10],L=s[14],X=s[3],U=s[7],W=s[11],re=s[15];return r[0]=a*S+l*P+o*F+c*X,r[4]=a*m+l*B+o*V+c*U,r[8]=a*y+l*G+o*z+c*W,r[12]=a*O+l*N+o*L+c*re,r[1]=u*S+f*P+h*F+d*X,r[5]=u*m+f*B+h*V+d*U,r[9]=u*y+f*G+h*z+d*W,r[13]=u*O+f*N+h*L+d*re,r[2]=p*S+_*P+g*F+x*X,r[6]=p*m+_*B+g*V+x*U,r[10]=p*y+_*G+g*z+x*W,r[14]=p*O+_*N+g*L+x*re,r[3]=w*S+T*P+M*F+R*X,r[7]=w*m+T*B+M*V+R*U,r[11]=w*y+T*G+M*z+R*W,r[15]=w*O+T*N+M*L+R*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],_=e[7],g=e[11],x=e[15],w=o*d-c*h,T=l*d-c*f,M=l*h-o*f,R=a*d-c*u,S=a*h-o*u,m=a*f-l*u;return t*(_*w-g*T+x*M)-n*(p*w-g*R+x*S)+s*(p*T-_*R+x*m)-r*(p*M-_*S+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(a*u-l*c)-n*(r*u-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],_=e[13],g=e[14],x=e[15],w=t*l-n*a,T=t*o-s*a,M=t*c-r*a,R=n*o-s*l,S=n*c-r*l,m=s*c-r*o,y=u*_-f*p,O=u*g-h*p,P=u*x-d*p,B=f*g-h*_,G=f*x-d*_,N=h*x-d*g,F=w*N-T*G+M*B+R*P-S*O+m*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return e[0]=(l*N-o*G+c*B)*V,e[1]=(s*G-n*N-r*B)*V,e[2]=(_*m-g*S+x*R)*V,e[3]=(h*S-f*m-d*R)*V,e[4]=(o*P-a*N-c*O)*V,e[5]=(t*N-s*P+r*O)*V,e[6]=(g*M-p*m-x*T)*V,e[7]=(u*m-h*M+d*T)*V,e[8]=(a*G-l*P+c*y)*V,e[9]=(n*P-t*G-r*y)*V,e[10]=(p*S-_*M+x*w)*V,e[11]=(f*M-u*S-d*w)*V,e[12]=(l*O-a*B-o*y)*V,e[13]=(t*B-n*O+s*y)*V,e[14]=(_*T-p*R-g*w)*V,e[15]=(u*R-f*T+h*w)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,u=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+n,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,u=a+a,f=l+l,h=r*c,d=r*u,p=r*f,_=a*u,g=a*f,x=l*f,w=o*c,T=o*u,M=o*f,R=n.x,S=n.y,m=n.z;return s[0]=(1-(_+x))*R,s[1]=(d+M)*R,s[2]=(p-T)*R,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(h+x))*S,s[6]=(g+w)*S,s[7]=0,s[8]=(p+T)*m,s[9]=(g-w)*m,s[10]=(1-(h+_))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=gs.set(s[0],s[1],s[2]).length(),l=gs.set(s[4],s[5],s[6]).length(),o=gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,u=1/l,f=1/o;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=f,Ln.elements[9]*=f,Ln.elements[10]*=f,t.setFromRotationMatrix(Ln),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=An,o=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(o)p=r/(a-r),_=a*r/(a-r);else if(l===An)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===Us)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=An,o=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(o)p=1/(a-r),_=a/(a-r);else if(l===An)p=-2/(a-r),_=-(a+r)/(a-r);else if(l===Us)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ko.prototype.isMatrix4=!0;var pt=Ko,gs=new k,Ln=new pt,Vd=new k(0,0,0),Hd=new k(1,1,1),Ei=new k,Ra=new k,xn=new k,eh=new pt,th=new ei,vi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return th.setFromEuler(this),this.setFromQuaternion(th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wd=0,nh=new k,vs=new ei,hi=new pt,Pa=new k,pr=new k,qd=new k,Xd=new ei,ih=new k(1,0,0),sh=new k(0,1,0),rh=new k(0,0,1),ah={type:"added"},Yd={type:"removed"},xs={type:"childadded",child:null},cc={type:"childremoved",child:null},uc=!0,hc=!0,Zt=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new vi,n=new ei,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new st}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=uc,this.matrixWorldAutoUpdate=hc,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(ih,e)}rotateY(e){return this.rotateOnAxis(sh,e)}rotateZ(e){return this.rotateOnAxis(rh,e)}translateOnAxis(e,t){return nh.copy(e).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ih,e)}translateY(e){return this.translateOnAxis(sh,e)}translateZ(e){return this.translateOnAxis(rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(pr,Pa,this.up):hi.lookAt(Pa,pr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(hi),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ah),xs.child=e,this.dispatchEvent(xs),xs.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yd),cc.child=e,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ah),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let f=o[c];r(e.shapes,f)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc=e}};Zt.DEFAULT_UP=new k(0,1,0);var Xt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zd={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),x=this._getHandJoint(c,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Zd)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function fc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Bd(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fc(a,r,e+1/3),this.g=fc(a,r,e),this.b=fc(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return dt.workingToColorSpace(en.copy(this),e),Math.round(ut(en.r*255,0,255))*65536+Math.round(ut(en.g*255,0,255))*256+Math.round(ut(en.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=u<=.5?f/(a+l):f/(2-a-l),a){case n:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-n)/f+2;break;case r:o=(n-s)/f+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=un){dt.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(Yi),Dn.s===0&&(Dn.h=Yi.h),Yi.s===0&&(Yi.h=Dn.h);let n=sc(Dn.h,Yi.h,t),s=sc(Dn.s,Yi.s,t),r=sc(Dn.l,Yi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new nt;nt.NAMES=wf;var tn=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new k,fi=new k,dc=new k,di=new k,_s=new k,ys=new k,oh=new k,pc=new k,mc=new k,gc=new k,vc=new xt,xc=new xt,_c=new xt,ks=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Un.subVectors(s,t),fi.subVectors(n,t),dc.subVectors(e,t);let a=Un.dot(Un),l=Un.dot(fi),o=Un.dot(dc),c=fi.dot(fi),u=fi.dot(dc),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*o-l*u)*h,p=(a*u-l*o)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,di)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,di.x),o.addScaledVector(a,di.y),o.addScaledVector(l,di.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return vc.setScalar(0),xc.setScalar(0),_c.setScalar(0),vc.fromBufferAttribute(e,t),xc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vc,r.x),a.addScaledVector(xc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(e,t,n,s){return Un.subVectors(n,t),fi.subVectors(e,t),Un.cross(fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Un.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;_s.subVectors(s,n),ys.subVectors(r,n),pc.subVectors(e,n);let o=_s.dot(pc),c=ys.dot(pc);if(o<=0&&c<=0)return t.copy(n);mc.subVectors(e,s);let u=_s.dot(mc),f=ys.dot(mc);if(u>=0&&f<=u)return t.copy(s);let h=o*f-u*c;if(h<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(_s,a);gc.subVectors(e,r);let d=_s.dot(gc),p=ys.dot(gc);if(p>=0&&d<=p)return t.copy(r);let _=d*c-o*p;if(_<=0&&c>=0&&p<=0)return l=c/(c-p),t.copy(n).addScaledVector(ys,l);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return oh.subVectors(r,s),l=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(oh,l);let x=1/(g+_+h);return a=_*x,l=h*x,t.copy(n).addScaledVector(_s,a).addScaledVector(ys,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},En=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(mr),Na.subVectors(this.max,mr),Ms.subVectors(e.a,mr),Ss.subVectors(e.b,mr),bs.subVectors(e.c,mr),!yc(Jd,Ms,Ss,bs,Na)))return!1;Ci.subVectors(Ss,Ms),Ri.subVectors(bs,Ss),Zi.subVectors(Ms,bs);let t=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Zi.z,Zi.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Zi.z,0,-Zi.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Zi.y,Zi.x,0];return yc(t,Ms,Ss,bs,Na)?(La.crossVectors(Ci,Ri),t=[La.x,La.y,La.z],yc(t,Ms,Ss,bs,Na)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new k,new k,new k,new k,new k,new k,new k,new k],Fn=new k,Ia=new En,Ms=new k,Ss=new k,bs=new k,Ci=new k,Ri=new k,Zi=new k,mr=new k,Na=new k,La=new k,Ji=new k,Jd=[1,0,0,0,1,0,0,0,1];function yc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let l=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),o=e.dot(Ji),c=t.dot(Ji),u=n.dot(Ji);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var kt=new k,Da=new Se,$d=0,mn=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$d++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mu,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Da.fromBufferAttribute(this,t),Da.applyMatrix3(e),this.setXY(t,Da.x,Da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bf(e,this.array)}};var Gs=class extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vs=class extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kd=new En,gr=new k,Mc=new k,ti=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);let t=gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(Mc)),this.expandByPoint(gr.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qd=0,wn=new pt,Sc=new Zt,ws=new k,_n=new En,vr=new En,Jn=new k,Ua=new k,Fa=new k,mt=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ud(e)?Vs:Gs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Sc.lookAt(e),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ua.addVectors(this.boundingBox.min,_n.min),Fa.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ua),this.boundingBox.expandByPoint(Fa)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];vr.setFromBufferAttribute(l),this.morphTargetsRelative?(Ua.addVectors(_n.min,vr.min),Fa.addVectors(_n.max,vr.max),_n.expandByPoint(Ua),_n.expandByPoint(Fa)):(_n.expandByPoint(vr.min),_n.expandByPoint(vr.max))}_n.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Jn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Jn.fromBufferAttribute(l,c),o&&(ws.fromBufferAttribute(e,c),Jn.add(ws)),s=Math.max(s,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)l[O]=new k,o[O]=new k;let u=new k,f=new k,h=new k,d=new Se,p=new Se,_=new Se,g=new k,x=new k;function w(O,P,B){c[O]=c[P]=c[B]=1,u.fromBufferAttribute(n,O),f.fromBufferAttribute(n,P),h.fromBufferAttribute(n,B),d.fromBufferAttribute(r,O),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,B),f.sub(u),h.sub(u),p.sub(d),_.sub(d);let G=1/(p.x*_.y-_.x*p.y);isFinite(G)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(G),x.copy(h).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(G),l[O].add(g),l[P].add(g),l[B].add(g),o[O].add(x),o[P].add(x),o[B].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let O=0,P=T.length;O<P;++O){let B=T[O],G=B.start,N=B.count;for(let F=G,V=Math.min(e.count,G+N);F<V;F+=3)w(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new k,R=new k,S=new k,m=new k;function y(O){S.fromBufferAttribute(s,O),m.copy(S);let P=l[O];M.copy(P),M.sub(S.multiplyScalar(S.dot(P))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),R.crossVectors(m,P);let G=R.dot(o[O])<0?-1:1;a.setXYZW(O,M.x,M.y,M.z,G)}for(let O=0,P=n.count;O<P;++O)c[O]&&y(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,l=new k,o=new k,c=new k,u=new k,f=new k;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.add(u),o.add(u),c.add(u),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jn.fromBufferAttribute(e,t),Jn.normalize(),e.setXYZ(t,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,f=l.normalized,h=new c.constructor(o.length*u),d=0,p=0;for(let _=0,g=o.length;_<g;_++){l.isInterleavedBufferAttribute?d=o[_]*l.data.stride+l.offset:d=o[_]*u;for(let x=0;x<u;x++)h[p++]=c[d++]}return new mn(h,u,f)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);o.push(d)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mu,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=lh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=lh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function lh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var cn=new k,Hs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?kl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ir("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ir("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bf(e,this.data.array)}},bc=new k,jd=new k,ep=new st,On=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bc.subVectors(n,t).cross(jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ep.getNormalMatrix(e),s=this.coplanarPoint(bc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tp=0,Bn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=js,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=aa,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new On().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ws=class extends Bn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},As,xr=new k,Ts=new k,Es=new k,Cs=new Se,_r=new Se,Af=new pt,Oa=new k,yr=new k,Ba=new k,ch=new Se,wc=new Se,uh=new Se,Dr=class extends Zt{constructor(e=new Ws){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lr(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Hs(n,3,0,!1)),As.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=As,this.material=e,this.center=new Se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),Af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-Es.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;za(Oa.set(-.5,-.5,0),Es,a,Ts,s,r),za(yr.set(.5,-.5,0),Es,a,Ts,s,r),za(Ba.set(.5,.5,0),Es,a,Ts,s,r),ch.set(0,0),wc.set(1,0),uh.set(1,1);let l=e.ray.intersectTriangle(Oa,yr,Ba,!1,xr);if(l===null&&(za(yr.set(-.5,.5,0),Es,a,Ts,s,r),wc.set(0,1),l=e.ray.intersectTriangle(Oa,Ba,yr,!1,xr),l===null))return;let o=e.ray.origin.distanceTo(xr);o<e.near||o>e.far||t.push({distance:o,point:xr.clone(),uv:ks.getInterpolation(xr,Oa,yr,Ba,ch,wc,uh,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function za(i,e,t,n,s,r){Cs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(_r.x=r*Cs.x-s*Cs.y,_r.y=s*Cs.x+r*Cs.y):_r.copy(Cs),i.copy(e),i.x+=_r.x,i.y+=_r.y,i.applyMatrix4(Af)}var mi=new k,Ac=new k,ka=new k,Ga=new k,ji=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ac.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),Ga.copy(this.origin).sub(Ac);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ka),l=Ga.dot(this.direction),o=-Ga.dot(ka),c=Ga.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*o-l,h=a*l-o,p=r*u,f>=0)if(h>=-p)if(h<=p){let _=1/u;f*=_,h*=_,d=f*(f+a*h+2*l)+h*(a*f+h+2*o)+c}else h=r,f=Math.max(0,-(a*h+l)),d=-f*f+h*(h+2*o)+c;else h=-r,f=Math.max(0,-(a*h+l)),d=-f*f+h*(h+2*o)+c;else h<=-p?(f=Math.max(0,-(-a*r+l)),h=f>0?-r:Math.min(Math.max(-r,-o),r),d=-f*f+h*(h+2*o)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-o),r),d=h*(h+2*o)+c):(f=Math.max(0,-(a*r+l)),h=f>0?r:Math.min(Math.max(-r,-o),r),d=-f*f+h*(h+2*o)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+l)),d=-f*f+h*(h+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ac).addScaledVector(ka,h),d}intersectSphere(e,t){if(e.radius<0)return null;mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(e.min.z-h.z)*f,o=(e.max.z-h.z)*f):(l=(e.max.z-h.z)*f,o=(e.min.z-h.z)*f),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,_=t.y-a.y,g=t.z-a.z,x=n.x-a.x,w=n.y-a.y,T=n.z-a.z,M=Math.abs(o),R=Math.abs(c),S=Math.abs(u),m,y,O,P,B,G,N,F,V,z,L,X;if(M>=R&&M>=S?(O=o,G=f,V=p,X=x,o>=0?(m=c,y=u,P=h,B=d,N=_,F=g,z=w,L=T):(m=u,y=c,P=d,B=h,N=g,F=_,z=T,L=w)):R>=S?(O=c,G=h,V=_,X=w,c>=0?(m=u,y=o,P=d,B=f,N=g,F=p,z=T,L=x):(m=o,y=u,P=f,B=d,N=p,F=g,z=x,L=T)):(O=u,G=d,V=g,X=T,u>=0?(m=o,y=c,P=f,B=h,N=p,F=_,z=x,L=w):(m=c,y=o,P=h,B=f,N=_,F=p,z=w,L=x)),O===0)return null;let U=m/O,W=y/O,re=1/O,ie=P-U*G,ce=B-W*G,Y=N-U*V,E=F-W*V,C=z-U*X,Z=L-W*X,$=C*E-Z*Y,oe=ie*Z-ce*C,Ae=Y*ce-E*ie;if(s){if($<0||oe<0||Ae<0)return null}else if(($<0||oe<0||Ae<0)&&($>0||oe>0||Ae>0))return null;let Te=$+oe+Ae;if(Te===0)return null;let Pe=re*($*G+oe*V+Ae*X);return(Te>0?Pe<0:Pe>0)?null:this.at(Pe/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hh=new pt,$i=new ji,Va=new ti,fh=new k,Ha=new k,Wa=new k,qa=new k,dh=new k,ph=new k,mh=new k,Xa=new Se,Ya=new Se,Za=new Se,Tc=new xt,Ja=new xt,gh=new k,$a=new k,je=class extends Zt{constructor(e=new mt,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Ja.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=o[c];f!==0&&(Tc.fromBufferAttribute(a[c],t),l?Ja.addScaledVector(Tc,f):Ja.addScaledVector(Tc.sub(n),f))}n.add(Ja)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(Va.containsPoint($i.origin)===!1&&($i.intersectSphere(Va,fh)===null||$i.origin.distanceToSquared(fh)>(e.far-e.near)**2))&&(hh.copy(r).invert(),$i.copy(e.ray).applyMatrix4(hh),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){let g=h[p],x=a[g.materialIndex],w=Math.max(g.start,d.start),T=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=w,R=T;M<R;M+=3){let S=l.getX(M),m=l.getX(M+1),y=l.getX(M+2);s=Ka(this,x,e,n,c,u,f,S,m,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,x=_;g<x;g+=3){let w=l.getX(g),T=l.getX(g+1),M=l.getX(g+2);s=Ka(this,a,e,n,c,u,f,w,T,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){let g=h[p],x=a[g.materialIndex],w=Math.max(g.start,d.start),T=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=w,R=T;M<R;M+=3){let S=M,m=M+1,y=M+2;s=Ka(this,x,e,n,c,u,f,S,m,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=p,x=_;g<x;g+=3){let w=g,T=g+1,M=g+2;s=Ka(this,a,e,n,c,u,f,w,T,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function np(i,e,t,n,s,r,a,l){let o;if(e.side===hn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===ii,l),o===null)return null;$a.copy(l),$a.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($a);return c<t.near||c>t.far?null:{distance:c,point:$a.clone(),object:i}}function Ka(i,e,t,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Ha),i.getVertexAttribute("position",o,Wa),i.getVertexAttribute("position",c,qa);let u=np(i,e,t,n,Ha,Wa,qa,gh);if(u){let f=new k;ks.getBarycoord(gh,Ha,Wa,qa,f),s&&(i.getVertexAttribute("uv",l,Xa),i.getVertexAttribute("uv",o,Ya),i.getVertexAttribute("uv",c,Za),u.uv=new Se().addScaledVector(Xa,f.x).addScaledVector(Ya,f.y).addScaledVector(Za,f.z)),r&&(i.getVertexAttribute("uv1",l,Xa),i.getVertexAttribute("uv1",o,Ya),i.getVertexAttribute("uv1",c,Za),u.uv1=new Se().addScaledVector(Xa,f.x).addScaledVector(Ya,f.y).addScaledVector(Za,f.z)),a&&(i.getVertexAttribute("normal",l,dh),i.getVertexAttribute("normal",o,ph),i.getVertexAttribute("normal",c,mh),u.normal=new k().addScaledVector(dh,f.x).addScaledVector(ph,f.y).addScaledVector(mh,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:l,b:o,c,normal:new k,materialIndex:0};ks.getNormal(Ha,Wa,qa,h.normal),u.face=h,u.barycoord=f}return u}var zn=class extends Yt{constructor(e=null,t=1,n=1,s,r,a,l,o,c=Mt,u=Mt,f,h){super(null,a,l,o,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qs=class extends mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rs=new pt,vh=new pt,Qa=[],xh=new En,ip=new pt,Mr=new je,Sr=new ti,es=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ip)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),xh.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(xh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),Sr.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(Sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),e.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),vh.multiplyMatrices(n,Rs),Mr.matrixWorld=vh,Mr.raycast(e,Qa);for(let a=0,l=Qa.length;a<l;a++){let o=Qa[a];o.instanceId=r,o.object=this,t.push(o)}Qa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zn(new Float32Array(s*this.count),s,this.count,sl,fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ki=new ti,sp=new Se(.5,.5),ja=new k,Ii=class{constructor(e=new On,t=new On,n=new On,s=new On,r=new On,a=new On){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],_=r[9],g=r[10],x=r[11],w=r[12],T=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,d-u,x-p,R-w).normalize(),s[1].setComponents(c+a,d+u,x+p,R+w).normalize(),s[2].setComponents(c+l,d+f,x+_,R+T).normalize(),s[3].setComponents(c-l,d-f,x-_,R-T).normalize(),n)s[4].setComponents(o,h,g,M).normalize(),s[5].setComponents(c-o,d-h,x-g,R-M).normalize();else if(s[4].setComponents(c-o,d-h,x-g,R-M).normalize(),t===An)s[5].setComponents(c+o,d+h,x+g,R+M).normalize();else if(t===Us)s[5].setComponents(o,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=sp.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ja.x=s.normal.x>0?e.max.x:e.min.x,ja.y=s.normal.y>0?e.max.y:e.min.y,ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_h=new pt,Eo=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ii),n[s].setFromProjectionMatrix(_h,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ii),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ni=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Co=new k,Ro=new k,yh=new pt,br=new ji,eo=new ti,Ec=new k,Mh=new k,Li=class extends Zt{constructor(e=new mt,t=new Ni){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Co.fromBufferAttribute(t,s-1),Ro.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Co.distanceTo(Ro);e.setAttribute("lineDistance",new $e(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;yh.copy(s).invert(),br.copy(e.ray).applyMatrix4(yh);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=d,g=p-1;_<g;_+=c){let x=u.getX(_),w=u.getX(_+1),T=to(this,e,br,o,x,w,_);T&&t.push(T)}if(this.isLineLoop){let _=u.getX(p-1),g=u.getX(d),x=to(this,e,br,o,_,g,p-1);x&&t.push(x)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,g=p-1;_<g;_+=c){let x=to(this,e,br,o,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=to(this,e,br,o,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function to(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(Co.fromBufferAttribute(l,s),Ro.fromBufferAttribute(l,r),t.distanceSqToSegment(Co,Ro,Ec,Mh)>n)return;Ec.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ec);if(!(c<e.near||c>e.far))return{distance:c,point:Mh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Sh=new k,bh=new k,Ur=class extends Li{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Sh.fromBufferAttribute(t,s),bh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sh.distanceTo(bh);e.setAttribute("lineDistance",new $e(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Po=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wh=new pt,Fc=new ji,no=new ti,io=new k,ts=class extends Zt{constructor(e=new mt,t=new Po){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,e.ray.intersectsSphere(no)===!1)return;wh.copy(s).invert(),Fc.copy(e.ray).applyMatrix4(wh);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,_=d;p<_;p++){let g=c.getX(p);io.fromBufferAttribute(f,g),Ah(io,g,o,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,_=d;p<_;p++)io.fromBufferAttribute(f,p),Ah(io,p,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Ah(i,e,t,n,s,r,a){let l=Fc.distanceSqToPoint(i);if(l<t){let o=new k;Fc.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Fr=class extends Yt{constructor(e=[],t=Mi,n,s,r,a,l,o,c,u){super(e,t,n,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ni=class extends Yt{constructor(e,t,n,s,r,a,l,o,c){super(e,t,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends Yt{constructor(e,t,n=Gn,s,r,a,l=Mt,o=Mt,c,u=Qn,f=1){if(u!==Qn&&u!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Or=class extends xi{constructor(e,t=Gn,n=Mi,s,r,a=Mt,l=Mt,o,c=Qn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Br=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},kn=class i extends mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2));function p(_,g,x,w,T,M,R,S,m,y,O){let P=M/m,B=R/y,G=M/2,N=R/2,F=S/2,V=m+1,z=y+1,L=0,X=0,U=new k;for(let W=0;W<z;W++){let re=W*B-N;for(let ie=0;ie<V;ie++){let ce=ie*P-G;U[_]=ce*w,U[g]=re*T,U[x]=F,c.push(U.x,U.y,U.z),U[_]=0,U[g]=0,U[x]=S>0?1:-1,u.push(U.x,U.y,U.z),f.push(ie/m),f.push(1-W/y),L+=1}}for(let W=0;W<y;W++)for(let re=0;re<m;re++){let ie=h+re+V*W,ce=h+re+V*(W+1),Y=h+(re+1)+V*(W+1),E=h+(re+1)+V*W;o.push(ie,ce,E),o.push(ce,Y,E),X+=6}l.addGroup(d,X,O),d+=X,h+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var zr=class i extends mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],o=[],c=new k,u=new Se;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,o.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kr=class i extends mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,_=[],g=n/2,x=0;w(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(d,2));function w(){let M=new k,R=new k,S=0,m=(t-e)/n;for(let y=0;y<=r;y++){let O=[],P=y/r,B=P*(t-e)+e;for(let G=0;G<=s;G++){let N=G/s,F=N*o+l,V=Math.sin(F),z=Math.cos(F);R.x=B*V,R.y=-P*n+g,R.z=B*z,f.push(R.x,R.y,R.z),M.set(V,m,z).normalize(),h.push(M.x,M.y,M.z),d.push(N,1-P),O.push(p++)}_.push(O)}for(let y=0;y<s;y++)for(let O=0;O<r;O++){let P=_[O][y],B=_[O+1][y],G=_[O+1][y+1],N=_[O][y+1];(e>0||O!==0)&&(u.push(P,B,N),S+=3),(t>0||O!==r-1)&&(u.push(B,G,N),S+=3)}c.addGroup(x,S,0),x+=S}function T(M){let R=p,S=new Se,m=new k,y=0,O=M===!0?e:t,P=M===!0?1:-1;for(let G=1;G<=s;G++)f.push(0,g*P,0),h.push(0,P,0),d.push(.5,.5),p++;let B=p;for(let G=0;G<=s;G++){let F=G/s*o+l,V=Math.cos(F),z=Math.sin(F);m.x=O*z,m.y=g*P,m.z=O*V,f.push(m.x,m.y,m.z),h.push(0,P,0),S.x=V*.5+.5,S.y=z*.5*P+.5,d.push(S.x,S.y),p++}for(let G=0;G<s;G++){let N=R+G,F=B+G;M===!0?u.push(F,F+1,N):u.push(F+1,F,N),y+=3}c.addGroup(x,y,M===!0?1:2),x+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new Se:new k);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],a=[],l=new k,o=new pt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xs=class extends Mn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=o-this.aX,d=c-this.aY;o=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Io=class extends Xs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vu(){let i=0,e=0,t=0,n=0;function s(r,a,l,o){i=r,e=l,t=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,u,f){let h=(a-r)/c-(l-r)/(c+u)+(l-a)/u,d=(l-a)/u-(o-a)/(u+f)+(o-l)/f;h*=u,d*=u,s(a,l,h,d)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var Th=new k,Eh=new k,Cc=new vu,Rc=new vu,Pc=new vu,Ys=class extends Mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(Eh.subVectors(s[0],s[1]).add(s[0]),c=Eh);let f=s[l%r],h=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(Th.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Th),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Cc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,_,g),Rc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,_,g),Pc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Rc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Pc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Cc.calc(o),Rc.calc(o),Pc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ch(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,o=i*l;return(2*t-2*n+r+a)*o+(-3*t+3*n-2*r-a)*l+r*i+t}function rp(i,e){let t=1-i;return t*t*e}function ap(i,e){return 2*(1-i)*i*e}function op(i,e){return i*i*e}function Ar(i,e,t,n){return rp(i,e)+ap(i,t)+op(i,n)}function lp(i,e){let t=1-i;return t*t*t*e}function cp(i,e){let t=1-i;return 3*t*t*i*e}function up(i,e){return 3*(1-i)*i*i*e}function hp(i,e){return i*i*i*e}function Tr(i,e,t,n,s){return lp(i,e)+cp(i,t)+up(i,n)+hp(i,s)}var Gr=class extends Mn{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Tr(e,s.x,r.x,a.x,l.x),Tr(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},No=class extends Mn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Tr(e,s.x,r.x,a.x,l.x),Tr(e,s.y,r.y,a.y,l.y),Tr(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vr=class extends Mn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends Mn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hr=class extends Mn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ar(e,s.x,r.x,a.x),Ar(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends Mn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ar(e,s.x,r.x,a.x),Ar(e,s.y,r.y,a.y),Ar(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Ch(l,o.x,c.x,u.x,f.x),Ch(l,o.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Do=Object.freeze({__proto__:null,ArcCurve:Io,CatmullRomCurve3:Ys,CubicBezierCurve:Gr,CubicBezierCurve3:No,EllipseCurve:Xs,LineCurve:Vr,LineCurve3:Lo,QuadraticBezierCurve:Hr,QuadraticBezierCurve3:Wr,SplineCurve:qr}),Uo=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Do[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let u=o[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Do[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xr=class extends Uo{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vr(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Hr(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new Gr(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,o){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,l,o),this}absellipse(e,t,n,s,r,a,l,o){let c=new Xs(e,t,n,s,r,a,l,o);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zs=class extends Xr{constructor(e){super(e),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xr().fromJSON(s))}return this}};function fp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Tf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=vp(i,e,r,t)),i.length>80*t){l=i[0],o=i[1];let u=l,f=o;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<l&&(l=d),p<o&&(o=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-l,f-o),c=c!==0?32767/c:0}return Yr(r,a,t,l,o,c,0),a}function Tf(i,e,t,n,s){let r;if(s===Cp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Rh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Rh(a/n|0,i[a],i[a+1],r);return r&&Js(r,r.next)&&(Jr(r),r=r.next),r}function ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Js(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Sp(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?pp(i,n,s,r):dp(i)){e.push(o.i,i.i,c.i),Jr(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=mp(ns(i),e),Yr(i,e,t,n,s,r,2)):a===2&&gp(i,e,t,n,s,r):Yr(ns(i),e,t,n,s,r,1);break}}}function dp(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,o=t.y,c=n.y,u=Math.min(s,r,a),f=Math.min(l,o,c),h=Math.max(s,r,a),d=Math.max(l,o,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&wr(s,l,r,o,a,c,p.x,p.y)&&Ft(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function pp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ft(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(l,o,c),p=Math.min(u,f,h),_=Math.max(l,o,c),g=Math.max(u,f,h),x=Oc(d,p,e,t,n),w=Oc(_,g,e,t,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=x&&M&&M.z<=w;){if(T.x>=d&&T.x<=_&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&wr(l,u,o,f,c,h,T.x,T.y)&&Ft(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&wr(l,u,o,f,c,h,M.x,M.y)&&Ft(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=x;){if(T.x>=d&&T.x<=_&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&wr(l,u,o,f,c,h,T.x,T.y)&&Ft(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=w;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&wr(l,u,o,f,c,h,M.x,M.y)&&Ft(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function mp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Js(n,s)&&Cf(n,t,t.next,s)&&Zr(n,s)&&Zr(s,n)&&(e.push(n.i,t.i,s.i),Jr(t),Jr(t.next),t=i=s),t=t.next}while(t!==i);return ns(t)}function gp(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Ap(a,l)){let o=Rf(a,l);a=ns(a,a.next),o=ns(o,o.next),Yr(a,e,t,n,s,r,0),Yr(o,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function vp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,o=r<a-1?e[r+1]*n:i.length,c=Tf(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(wp(c))}s.sort(xp);for(let r=0;r<s.length;r++)t=_p(s[r],t);return t}function xp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function _p(i,e){let t=yp(i,e);if(!t)return e;let n=Rf(t,i);return ns(n,n.next),ns(t,t.next)}function yp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Js(i,t))return t;do{if(Js(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&Ef(s<c?n:r,s,o,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Zr(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&Mp(a,t)))&&(a=t,u=f)}t=t.next}while(t!==l);return a}function Mp(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function Sp(i,e,t,n){let s=i;do s.z===0&&(s.z=Oc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,bp(s)}function bp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Oc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function wp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ef(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function wr(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&Ef(i,e,t,n,s,r,a,l)}function Ap(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Tp(i,e)&&(Zr(i,e)&&Zr(e,i)&&Ep(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||Js(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Js(i,e){return i.x===e.x&&i.y===e.y}function Cf(i,e,t,n){let s=ro(Ft(i,e,t)),r=ro(Ft(i,e,n)),a=ro(Ft(t,n,i)),l=ro(Ft(t,n,e));return!!(s!==r&&a!==l||s===0&&so(i,t,e)||r===0&&so(i,n,e)||a===0&&so(t,i,n)||l===0&&so(t,e,n))}function so(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ro(i){return i>0?1:i<0?-1:0}function Tp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Zr(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function Ep(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Rf(i,e){let t=Bc(i.i,i.x,i.y),n=Bc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Rh(i,e,t,n){let s=Bc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zc=class{static triangulate(e,t,n=2){return fp(e,t,n)}},Qi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ph(e),Ih(n,e);let a=e.length;t.forEach(Ph);for(let o=0;o<t.length;o++)s.push(a),a+=t[o].length,Ih(n,t[o]);let l=zc.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function Ph(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ih(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var $r=class i extends mt{constructor(e=new Zs([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:Rp,T,M=!1,R,S,m,y;if(x){T=x.getSpacedPoints(u),M=!0,h=!1;let D=x.isCatmullRomCurve3?x.closed:!1;R=x.computeFrenetFrames(u,D),S=new k,m=new k,y=new k}h||(g=0,d=0,p=0,_=0);let O=l.extractPoints(c),P=O.shape,B=O.holes;!Qi.isClockWise(P)&&(P=P.reverse());for(let D=0,te=B.length;D<te;D++){let ee=B[D];Qi.isClockWise(ee)&&(B[D]=ee.reverse())}function N(D){let ee=10000000000000001e-36,J=D[0];for(let K=1;K<=D.length;K++){let xe=K%D.length,se=D[xe],ye=se.x-J.x,Re=se.y-J.y,He=ye*ye+Re*Re,q=Math.max(Math.abs(se.x),Math.abs(se.y),Math.abs(J.x),Math.abs(J.y)),vt=ee*q*q;if(He<=vt){D.splice(xe,1),K--;continue}J=se}}N(P),B.forEach(N);let F=B.length,V=P;for(let D=0;D<F;D++){let te=B[D];P=P.concat(te)}function z(D,te,ee){return te||et("ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(te,ee)}let L=P.length;function X(D,te,ee){let J,K,xe,se=D.x-te.x,ye=D.y-te.y,Re=ee.x-D.x,He=ee.y-D.y,q=se*se+ye*ye,vt=se*He-ye*Re;if(Math.abs(vt)>Number.EPSILON){let me=Math.sqrt(q),_e=Math.sqrt(Re*Re+He*He),j=te.x-ye/me,be=te.y+se/me,fe=ee.x-He/_e,Me=ee.y+Re/_e,I=((fe-j)*He-(Me-be)*Re)/(se*He-ye*Re);J=j+se*I-D.x,K=be+ye*I-D.y;let b=J*J+K*K;if(b<=2)return new Se(J,K);xe=Math.sqrt(b/2)}else{let me=!1;se>Number.EPSILON?Re>Number.EPSILON&&(me=!0):se<-Number.EPSILON?Re<-Number.EPSILON&&(me=!0):Math.sign(ye)===Math.sign(He)&&(me=!0),me?(J=-ye,K=se,xe=Math.sqrt(q)):(J=se,K=ye,xe=Math.sqrt(q/2))}return new Se(J/xe,K/xe)}let U=[];for(let D=0,te=V.length,ee=te-1,J=D+1;D<te;D++,ee++,J++)ee===te&&(ee=0),J===te&&(J=0),U[D]=X(V[D],V[ee],V[J]);let W=[],re,ie=U.concat();for(let D=0,te=F;D<te;D++){let ee=B[D];re=[];for(let J=0,K=ee.length,xe=K-1,se=J+1;J<K;J++,xe++,se++)xe===K&&(xe=0),se===K&&(se=0),re[J]=X(ee[J],ee[xe],ee[se]);W.push(re),ie=ie.concat(re)}let ce;if(g===0)ce=Qi.triangulateShape(V,B);else{let D=[],te=[];for(let ee=0;ee<g;ee++){let J=ee/g,K=d*Math.cos(J*Math.PI/2),xe=p*Math.sin(J*Math.PI/2)+_;for(let se=0,ye=V.length;se<ye;se++){let Re=z(V[se],U[se],xe);oe(Re.x,Re.y,-K),J===0&&D.push(Re)}for(let se=0,ye=F;se<ye;se++){let Re=B[se];re=W[se];let He=[];for(let q=0,vt=Re.length;q<vt;q++){let me=z(Re[q],re[q],xe);oe(me.x,me.y,-K),J===0&&He.push(me)}J===0&&te.push(He)}}ce=Qi.triangulateShape(D,te)}let Y=ce.length,E=p+_;for(let D=0;D<L;D++){let te=h?z(P[D],ie[D],E):P[D];M?(m.copy(R.normals[0]).multiplyScalar(te.x),S.copy(R.binormals[0]).multiplyScalar(te.y),y.copy(T[0]).add(m).add(S),oe(y.x,y.y,y.z)):oe(te.x,te.y,0)}for(let D=1;D<=u;D++)for(let te=0;te<L;te++){let ee=h?z(P[te],ie[te],E):P[te];M?(m.copy(R.normals[D]).multiplyScalar(ee.x),S.copy(R.binormals[D]).multiplyScalar(ee.y),y.copy(T[D]).add(m).add(S),oe(y.x,y.y,y.z)):oe(ee.x,ee.y,f/u*D)}for(let D=g-1;D>=0;D--){let te=D/g,ee=d*Math.cos(te*Math.PI/2),J=p*Math.sin(te*Math.PI/2)+_;for(let K=0,xe=V.length;K<xe;K++){let se=z(V[K],U[K],J);oe(se.x,se.y,f+ee)}for(let K=0,xe=B.length;K<xe;K++){let se=B[K];re=W[K];for(let ye=0,Re=se.length;ye<Re;ye++){let He=z(se[ye],re[ye],J);M?oe(He.x,He.y+T[u-1].y,T[u-1].x+ee):oe(He.x,He.y,f+ee)}}}C(),Z();function C(){let D=s.length/3;if(h){let te=0,ee=L*te;for(let J=0;J<Y;J++){let K=ce[J];Ae(K[2]+ee,K[1]+ee,K[0]+ee)}te=u+g*2,ee=L*te;for(let J=0;J<Y;J++){let K=ce[J];Ae(K[0]+ee,K[1]+ee,K[2]+ee)}}else{for(let te=0;te<Y;te++){let ee=ce[te];Ae(ee[2],ee[1],ee[0])}for(let te=0;te<Y;te++){let ee=ce[te];Ae(ee[0]+L*u,ee[1]+L*u,ee[2]+L*u)}}n.addGroup(D,s.length/3-D,0)}function Z(){let D=s.length/3,te=0;$(V,te),te+=V.length;for(let ee=0,J=B.length;ee<J;ee++){let K=B[ee];$(K,te),te+=K.length}n.addGroup(D,s.length/3-D,1)}function $(D,te){let ee=D.length;for(;--ee>=0;){let J=ee,K=ee-1;K<0&&(K=D.length-1);for(let xe=0,se=u+g*2;xe<se;xe++){let ye=L*xe,Re=L*(xe+1),He=te+J+ye,q=te+K+ye,vt=te+K+Re,me=te+J+Re;Te(He,q,vt,me)}}}function oe(D,te,ee){o.push(D),o.push(te),o.push(ee)}function Ae(D,te,ee){Pe(D),Pe(te),Pe(ee);let J=s.length/3,K=w.generateTopUV(n,s,J-3,J-2,J-1);De(K[0]),De(K[1]),De(K[2])}function Te(D,te,ee,J){Pe(D),Pe(te),Pe(J),Pe(te),Pe(ee),Pe(J);let K=s.length/3,xe=w.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);De(xe[0]),De(xe[1]),De(xe[3]),De(xe[1]),De(xe[2]),De(xe[3])}function Pe(D){s.push(o[D*3+0]),s.push(o[D*3+1]),s.push(o[D*3+2])}function De(D){r.push(D.x),r.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Pp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Do[s.type]().fromJSON(s)),new i(n,e.options)}},Rp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],o=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Se(r,a),new Se(l,o),new Se(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],x=e[r*3+2];return Math.abs(l-u)<Math.abs(a-c)?[new Se(a,1-o),new Se(c,1-f),new Se(h,1-p),new Se(_,1-x)]:[new Se(l,1-o),new Se(u,1-f),new Se(d,1-p),new Se(g,1-x)]}};function Pp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zt=class i extends mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,u=o+1,f=e/l,h=t/o,d=[],p=[],_=[],g=[];for(let x=0;x<u;x++){let w=x*h-a;for(let T=0;T<c;T++){let M=T*f-r;p.push(M,-w,0),_.push(0,0,1),g.push(T/l),g.push(1-x/o)}}for(let x=0;x<o;x++)for(let w=0;w<l;w++){let T=w+c*x,M=w+c*(x+1),R=w+1+c*(x+1),S=w+1+c*x;d.push(T,M,S),d.push(M,R,S)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _i=class i extends mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,u=[],f=new k,h=new k,d=[],p=[],_=[],g=[];for(let x=0;x<=n;x++){let w=[],T=x/n,M=a+T*l,R=e*Math.cos(M),S=Math.sqrt(e*e-R*R),m=0;x===0&&a===0?m=.5/t:x===n&&o===Math.PI&&(m=-.5/t);for(let y=0;y<=t;y++){let O=y/t,P=s+O*r;f.x=-S*Math.cos(P),f.y=R,f.z=S*Math.sin(P),p.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),g.push(O+m,1-T),w.push(c++)}u.push(w)}for(let x=0;x<n;x++)for(let w=0;w<t;w++){let T=u[x][w+1],M=u[x][w],R=u[x+1][w],S=u[x+1][w+1];(x!==0||a>0)&&d.push(T,M,S),(x!==n-1||o<Math.PI)&&d.push(M,R,S)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $s=class i extends mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],u=[],f=[],h=new k,d=new k,p=new k;for(let _=0;_<=n;_++){let g=a+_/n*l;for(let x=0;x<=s;x++){let w=x/s*r;d.x=(e+t*Math.cos(g))*Math.cos(w),d.y=(e+t*Math.cos(g))*Math.sin(w),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),h.x=e*Math.cos(w),h.y=e*Math.sin(w),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(x/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let x=(s+1)*_+g-1,w=(s+1)*(_-1)+g-1,T=(s+1)*(_-1)+g,M=(s+1)*_+g;o.push(x,w,M),o.push(w,T,M)}this.setIndex(o),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Kr=class i extends mt{constructor(e=new Wr(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new k,o=new k,c=new Se,u=new k,f=[],h=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(d,2));function _(){for(let T=0;T<t;T++)g(T);g(r===!1?t:0),w(),x()}function g(T){u=e.getPointAt(T/t,u);let M=a.normals[T],R=a.binormals[T];for(let S=0;S<=s;S++){let m=S/s*Math.PI*2,y=Math.sin(m),O=-Math.cos(m);o.x=O*M.x+y*R.x,o.y=O*M.y+y*R.y,o.z=O*M.z+y*R.z,o.normalize(),h.push(o.x,o.y,o.z),l.x=u.x+n*o.x,l.y=u.y+n*o.y,l.z=u.z+n*o.z,f.push(l.x,l.y,l.z)}}function x(){for(let T=1;T<=t;T++)for(let M=1;M<=s;M++){let R=(s+1)*(T-1)+(M-1),S=(s+1)*T+(M-1),m=(s+1)*T+M,y=(s+1)*(T-1)+M;p.push(R,S,y),p.push(S,m,y)}}function w(){for(let T=0;T<=t;T++)for(let M=0;M<=s;M++)c.x=T/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Do[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Nh(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Nh(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=cs(i[t]);for(let s in n)e[s]=n[s]}return e}function Nh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ip(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Pf={clone:cs,merge:sn},Np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Np,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=Ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fo=class extends _t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yi=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},is=class extends yi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Oo=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ao(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zo=class extends Di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Dc:r=e,l=2*t-n;break;case Uc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Dc:a=e,o=2*n-t;break;case Uc:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,g=_*p,x=-h*g+2*h*_-h*p,w=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*p+1,T=(-1-d)*g+(1.5+d)*_+.5*p,M=d*g-d*_;for(let R=0;R!==l;++R)r[R]=x*a[u+R]+w*a[c+R]+T*a[o+R]+M*a[f+R];return r}},ko=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==l;++h)r[h]=a[c+h]*f+a[o+h]*u;return r}},Go=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vo=class extends Di{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),_=1-p;for(let g=0;g!==l;++g)r[g]=a[c+g]*_+a[o+g]*p;return r}let h=l*2,d=e-1;for(let p=0;p!==l;++p){let _=a[c+p],g=a[o+p],x=d*h+p*2,w=f[x],T=f[x+1],M=e*h+p*2,R=u[M],S=u[M+1],m=Up(n,t,w,R,s);r[p]=If(m,_,T,S,g)}return r}};function If(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Dp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Up(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=If(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Dp(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ps(t,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ps(e.times,Array),values:Ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ao(e.settings)&&(n.settings={inTangents:Ps(e.settings.inTangents,Array),outTangents:Ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Er:t=this.InterpolantFactoryMethodDiscrete;break;case So:t=this.InterpolantFactoryMethodLinear;break;case uo:t=this.InterpolantFactoryMethodSmooth;break;case Nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return uo;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ao(this.settings)&&(Lh(this.settings.inTangents,e),Lh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ao(this.settings)&&(Dh(this.settings.inTangents,e),Dh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){et("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){et("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&Od(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uo,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)o=!0;else{let f=l*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let _=t[f+p];if(_!==t[h+p]||_!==t[d+p]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let f=l*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Dh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=So;var Ui=class extends Sn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Er;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Ho.prototype.ValueTypeName="color";var Wo=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Wo.prototype.ValueTypeName="number";var qo=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)ei.slerpFlat(r,0,a,c-l,a,c,o);return r}},Qr=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Er;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Xo.prototype.ValueTypeName="vector";var Yo=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new Yo,Zo=class{constructor(e){this.manager=e!==void 0?e:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ea=class extends jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ic=new pt,Uh=new k,Fh=new k,Jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uh),Fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ic,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Us||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},oo=new k,lo=new ei,$n=new k,ta=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(oo,lo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(oo,lo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,$n.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new k,Oh=new Se,Bh=new Se,Ut=class extends ta{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Oh,Bh),t.subVectors(Bh,Oh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ic*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var na=class extends ta{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kc=class extends Jo{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Is=-90,Ns=1,Ks=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(Is,Ns,e,t);s.layers=this.layers,this.add(s);let r=new Ut(Is,Ns,e,t);r.layers=this.layers,this.add(r);let a=new Ut(Is,Ns,e,t);a.layers=this.layers,this.add(a);let l=new Ut(Is,Ns,e,t);l.layers=this.layers,this.add(l);let o=new Ut(Is,Ns,e,t);o.layers=this.layers,this.add(o);let c=new Ut(Is,Ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},$o=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _u="\\[\\]\\.:\\/",Fp=new RegExp("["+_u+"]","g"),yu="[^"+_u+"]",Op="[^"+_u.replace("\\.","")+"]",Bp=/((?:WC+[\/:])*)/.source.replace("WC",yu),zp=/(WCOD+)?/.source.replace("WCOD",Op),kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),Gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),Vp=new RegExp("^"+Bp+zp+kp+Gp+"$"),Hp=["material","materials","bones","map"],co=["__proto__","constructor","prototype"],Gc=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fp,"")}static parseTrackName(e){let t=Vp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(co.includes(n)||co.includes(t.objectIndex)||co.includes(s)||co.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Gc;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jx=new Float32Array(1);var zh=new pt,sa=class{constructor(e,t,n=0,s=1/0){this.ray=new ji(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zh),this}intersectObject(e,t=!0,n=[]){return Vc(e,this,n,t),n.sort(kh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Vc(e[s],this,n,t);return n.sort(kh),n}};function kh(i,e){return i.distance-e.distance}function Vc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Vc(r[a],e,t,!0)}}var Tu=class Tu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Tu.prototype.isMatrix2=!0;var Hc=Tu;function Mu(i,e,t,n){let s=Wp(n);switch(t){case lu:return i*e;case sl:return i*e/s.components*s.byteLength;case rl:return i*e/s.components*s.byteLength;case Bi:return i*e*2/s.components*s.byteLength;case al:return i*e*2/s.components*s.byteLength;case cu:return i*e*3/s.components*s.byteLength;case Hn:return i*e*4/s.components*s.byteLength;case ol:return i*e*4/s.components*s.byteLength;case ua:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fa:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:case hl:return Math.max(i,16)*Math.max(e,8)/4;case ll:case ul:return Math.max(i,8)*Math.max(e,8)/2;case fl:case dl:case ml:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pl:case pa:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nl:case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ul:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ma:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wp(i){switch(i){case vn:case su:return{byteLength:1,components:1};case er:case ru:case Vn:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case Gn:case tl:case fn:return{byteLength:4,components:1};case au:case ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ed(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $p(i){let e=new WeakMap;function t(o,c){let u=o.array,f=o.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),o.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,o),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let _=h[d],g=h[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){let g=h[p];i.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qp=`#ifdef USE_ALPHAHASH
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
#endif`,em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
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
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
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
#endif`,zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gm=`uniform bool receiveShadow;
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
#endif`,Hm=`ToonMaterial material;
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
#endif`,Zm=`uniform sampler2D dfgLUT;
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
}`,Jm=`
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ag=`#if defined( USE_POINTS_UV )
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
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ug=`#if defined( USE_MORPHCOLORS )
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
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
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
#endif`,dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_g=`#ifdef USE_NORMALMAP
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
#endif`,yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ug=`float getShadowMask() {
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
}`,Fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform float backgroundBlurriness;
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
}`,t0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`#include <common>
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
}`,i0=`#if DEPTH_PACKING == 3200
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
}`,s0=`#define DISTANCE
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
}`,r0=`#define DISTANCE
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`uniform float scale;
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`uniform vec3 diffuse;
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
}`,d0=`#define LAMBERT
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
}`,p0=`#define MATCAP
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
}`,m0=`#define MATCAP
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
}`,g0=`#define NORMAL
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
}`,v0=`#define NORMAL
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
}`,x0=`#define PHONG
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
}`,_0=`#define PHONG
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
}`,M0=`#define STANDARD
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
}`,A0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,C0=`uniform float rotation;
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
}`,ct={alphahash_fragment:Kp,alphahash_pars_fragment:Qp,alphamap_fragment:jp,alphamap_pars_fragment:em,alphatest_fragment:tm,alphatest_pars_fragment:nm,aomap_fragment:im,aomap_pars_fragment:sm,batching_pars_vertex:rm,batching_vertex:am,begin_vertex:om,beginnormal_vertex:lm,bsdfs:cm,iridescence_fragment:um,bumpmap_pars_fragment:hm,clipping_planes_fragment:fm,clipping_planes_pars_fragment:dm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:vm,color_pars_vertex:xm,color_vertex:_m,common:ym,defaultnormal_vertex:Mm,displacementmap_pars_vertex:Sm,displacementmap_vertex:bm,emissivemap_fragment:wm,emissivemap_pars_fragment:Am,colorspace_fragment:Tm,colorspace_pars_fragment:Em,envmap_fragment:Cm,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Pm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Vm,envmap_vertex:Nm,fog_vertex:Lm,fog_pars_vertex:Dm,fog_fragment:Um,fog_pars_fragment:Fm,gradientmap_pars_fragment:Om,lightmap_pars_fragment:Bm,lights_lambert_fragment:zm,lights_lambert_pars_fragment:km,lights_pars_begin:Gm,lights_toon_fragment:Hm,lights_toon_pars_fragment:Wm,lights_phong_fragment:qm,lights_phong_pars_fragment:Xm,lights_physical_fragment:Ym,lights_physical_pars_fragment:Zm,lights_fragment_begin:Jm,lights_fragment_maps:$m,lights_fragment_end:Km,lightprobes_pars_fragment:Qm,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:eg,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:ng,map_fragment:ig,map_pars_fragment:sg,map_particle_fragment:rg,map_particle_pars_fragment:ag,metalnessmap_fragment:og,metalnessmap_pars_fragment:lg,morphinstance_vertex:cg,morphcolor_vertex:ug,morphnormal_vertex:hg,morphtarget_pars_vertex:fg,morphtarget_vertex:dg,normal_fragment_begin:pg,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:vg,normal_vertex:xg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:yg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:Sg,iridescence_pars_fragment:bg,opaque_fragment:wg,packing:Ag,premultiplied_alpha_fragment:Tg,project_vertex:Eg,dithering_fragment:Cg,dithering_pars_fragment:Rg,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Ig,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:Lg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ug,skinbase_vertex:Fg,skinning_pars_vertex:Og,skinning_vertex:Bg,skinnormal_vertex:zg,specularmap_fragment:kg,specularmap_pars_fragment:Gg,tonemapping_fragment:Vg,tonemapping_pars_fragment:Hg,transmission_fragment:Wg,transmission_pars_fragment:qg,uv_pars_fragment:Xg,uv_pars_vertex:Yg,uv_vertex:Zg,worldpos_vertex:Jg,background_vert:$g,background_frag:Kg,backgroundCube_vert:Qg,backgroundCube_frag:jg,cube_vert:e0,cube_frag:t0,depth_vert:n0,depth_frag:i0,distance_vert:s0,distance_frag:r0,equirect_vert:a0,equirect_frag:o0,linedashed_vert:l0,linedashed_frag:c0,meshbasic_vert:u0,meshbasic_frag:h0,meshlambert_vert:f0,meshlambert_frag:d0,meshmatcap_vert:p0,meshmatcap_frag:m0,meshnormal_vert:g0,meshnormal_frag:v0,meshphong_vert:x0,meshphong_frag:_0,meshphysical_vert:y0,meshphysical_frag:M0,meshtoon_vert:S0,meshtoon_frag:b0,points_vert:w0,points_frag:A0,shadow_vert:T0,shadow_frag:E0,sprite_vert:C0,sprite_frag:R0},xa=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:ss});r.uniforms.tEquirect.value=t;let a=new je(s,r),l=t.minFilter;return t.minFilter===os&&(t.minFilter=Vt),new Ks(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Hl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new je(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mi||e.mapping===Oi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wl(i,e,t){return new xa(i,{minFilter:os,generateMipmaps:e,type:Vn,colorSpace:Cr,depthBuffer:t})}function ir(i,e,t){return new _t({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:hn,blending:ss,depthTest:!1,depthWrite:!1})}function Lf(i){return ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Df(i){return ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var P0=256,Uf=256,I0=512,Ru=class{constructor(e){this._cubeMapGenerator=new Hl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(zl(6/r),16),P0),l=Math.min(2*a,Uf),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wl(a,!1,!1),n.texture.minFilter=Vt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=N0());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/l),h.sourceSize.value=l,h.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Mi||e.mapping===Oi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(zl(s),Uf),I0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function N0(){return ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ke={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},oi={basic:{uniforms:sn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:sn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:sn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:sn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:sn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new nt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:sn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:sn([ke.points,ke.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:sn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:sn([ke.common,ke.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:sn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:sn([ke.sprite,ke.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:sn([ke.common,ke.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:sn([ke.lights,ke.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};oi.physical={uniforms:sn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Gl={r:0,b:0,g:0},L0=new pt,td=new st;td.set(-1,0,0,0,1,0,0,0,1);function D0(i,e,t,n,s,r){let a=new nt(0),l=s===!0?0:1,o,c,u=null,f=0,h=null,d=new WeakMap,p=null;function _(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let m=S.mapping;(m===Mi||m===Oi||m===oa||m===la)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(R):S=e.get(S)}return S}function g(R){let S=R.background,m=d.get(R);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(R,m));let y=R.backgroundBlurriness;if(m.texture!==S||m.version!==S.pmremVersion||m.blurriness!==y){let O=S.image;if(!(O&&(S.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;p===null&&(p=new Ru(i)),m.renderTarget=p.fromTexture(S,y,m.renderTarget),m.texture!==S&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),S.addEventListener("dispose",m.onTextureDispose),m.texture=S),m.version=S.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function x(R){let S=!1,m=_(R);m===null?T(a,l):m&&m.isColor&&(T(m,1),S=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(R,S){let m=_(S);m&&m.isCubeTexture?(c===void 0&&(c=new je(new kn(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:cs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,O,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(S.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(td),c.material.toneMapped=dt.getTransfer(m.colorSpace)!==St,(u!==m||f!==m.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=m,f=m.version,h=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new je(new zt(2,2),new _t({name:"BackgroundMaterial",uniforms:cs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=dt.getTransfer(m.colorSpace)!==St,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||f!==m.version||h!==i.toneMapping)&&(o.material.needsUpdate=!0,u=m,f=m.version,h=i.toneMapping),o.layers.enableAll(),R.unshift(o,o.geometry,o.material,0,0,null))}function T(R,S){R.getRGB(Gl,xu(i)),t.buffers.color.setClear(Gl.r,Gl.g,Gl.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),l=S,T(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,T(a,l)},render:x,addToRenderList:w,dispose:M}}function U0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function l(B,G,N,F,V){let z=!1,L=f(B,F,N,G);r!==L&&(r=L,c(r.object)),z=d(B,F,N,V),z&&p(B,F,N,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(B,G,N,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function o(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function f(B,G,N,F){let V=F.wireframe===!0,z=n[G.id];z===void 0&&(z={},n[G.id]=z);let L=B.isInstancedMesh===!0?B.id:0,X=z[L];X===void 0&&(X={},z[L]=X);let U=X[N.id];U===void 0&&(U={},X[N.id]=U);let W=U[V];return W===void 0&&(W=h(o()),U[V]=W),W}function h(B){let G=[],N=[],F=[];for(let V=0;V<t;V++)G[V]=0,N[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:N,attributeDivisors:F,object:B,attributes:{},index:null}}function d(B,G,N,F){let V=r.attributes,z=G.attributes,L=0,X=N.getAttributes();for(let U in X)if(X[U].location>=0){let re=V[U],ie=z[U];if(ie===void 0&&(U==="instanceMatrix"&&B.instanceMatrix&&(ie=B.instanceMatrix),U==="instanceColor"&&B.instanceColor&&(ie=B.instanceColor)),re===void 0||re.attribute!==ie||ie&&re.data!==ie.data)return!0;L++}return r.attributesNum!==L||r.index!==F}function p(B,G,N,F){let V={},z=G.attributes,L=0,X=N.getAttributes();for(let U in X)if(X[U].location>=0){let re=z[U];re===void 0&&(U==="instanceMatrix"&&B.instanceMatrix&&(re=B.instanceMatrix),U==="instanceColor"&&B.instanceColor&&(re=B.instanceColor));let ie={};ie.attribute=re,re&&re.data&&(ie.data=re.data),V[U]=ie,L++}r.attributes=V,r.attributesNum=L,r.index=F}function _(){let B=r.newAttributes;for(let G=0,N=B.length;G<N;G++)B[G]=0}function g(B){x(B,0)}function x(B,G){let N=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;N[B]=1,F[B]===0&&(i.enableVertexAttribArray(B),F[B]=1),V[B]!==G&&(i.vertexAttribDivisor(B,G),V[B]=G)}function w(){let B=r.newAttributes,G=r.enabledAttributes;for(let N=0,F=G.length;N<F;N++)G[N]!==B[N]&&(i.disableVertexAttribArray(N),G[N]=0)}function T(B,G,N,F,V,z,L){L===!0?i.vertexAttribIPointer(B,G,N,V,z):i.vertexAttribPointer(B,G,N,F,V,z)}function M(B,G,N,F){_();let V=F.attributes,z=N.getAttributes(),L=G.defaultAttributeValues;for(let X in z){let U=z[X];if(U.location>=0){let W=V[X];if(W===void 0&&(X==="instanceMatrix"&&B.instanceMatrix&&(W=B.instanceMatrix),X==="instanceColor"&&B.instanceColor&&(W=B.instanceColor)),W!==void 0){let re=W.normalized,ie=W.itemSize,ce=e.get(W);if(ce===void 0)continue;let Y=ce.buffer,E=ce.type,C=ce.bytesPerElement,Z=E===i.INT||E===i.UNSIGNED_INT||W.gpuType===tl;if(W.isInterleavedBufferAttribute){let $=W.data,oe=$.isInterleavedBuffer===!0?$.stride:$.itemSize,Ae=W.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let Te=0;Te<U.locationSize;Te++)x(U.location+Te,$.meshPerAttribute);B.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Te=0;Te<U.locationSize;Te++)g(U.location+Te);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Te=0;Te<U.locationSize;Te++)T(U.location+Te,ie/U.locationSize,E,re,oe*C,(Ae+ie/U.locationSize*Te)*C,Z)}else{if(W.isInstancedBufferAttribute){for(let $=0;$<U.locationSize;$++)x(U.location+$,W.meshPerAttribute);B.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let $=0;$<U.locationSize;$++)g(U.location+$);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let $=0;$<U.locationSize;$++)T(U.location+$,ie/U.locationSize,E,re,ie*C,ie/U.locationSize*$*C,Z)}}else if(L!==void 0){let re=L[X];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(U.location,re);break;case 3:i.vertexAttrib3fv(U.location,re);break;case 4:i.vertexAttrib4fv(U.location,re);break;default:i.vertexAttrib1fv(U.location,re)}}}}w()}function R(){O();for(let B in n){let G=n[B];for(let N in G){let F=G[N];for(let V in F){let z=F[V];for(let L in z)u(z[L].object),delete z[L];delete F[V]}}delete n[B]}}function S(B){if(n[B.id]===void 0)return;let G=n[B.id];for(let N in G){let F=G[N];for(let V in F){let z=F[V];for(let L in z)u(z[L].object),delete z[L];delete F[V]}}delete n[B.id]}function m(B){for(let G in n){let N=n[G];for(let F in N){let V=N[F];if(V[B.id]===void 0)continue;let z=V[B.id];for(let L in z)u(z[L].object),delete z[L];delete V[B.id]}}}function y(B){for(let G in n){let N=n[G],F=B.isInstancedMesh===!0?B.id:0,V=N[F];if(V!==void 0){for(let z in V){let L=V[z];for(let X in L)u(L[X].object),delete L[X];delete V[z]}delete N[F],Object.keys(N).length===0&&delete n[G]}}}function O(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:O,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:w}}function F0(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,u){u!==0&&(i.drawArraysInstanced(n,o,c,u),t.update(c,n,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function O0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Hn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let y=m===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==vn&&m!==fn&&!y&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=o(c);u!==c&&(tt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:M,maxSamples:R,samples:S}}function B0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new On,l=new st,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let w=r?0:n,T=w*4,M=x.clippingState||null;o.value=M,M=u(p,h,T,d);for(let R=0;R!==T;++R)M[R]=t[R];x.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=o.value,p!==!0||g===null){let x=d+_*4,w=h.matrixWorldInverse;l.getNormalMatrix(w),(g===null||g.length<x)&&(g=new Float32Array(x));for(let T=0,M=d;T!==_;++T,M+=4)a.copy(f[T]).applyMatrix4(w,l),a.normal.toArray(g,M),g[M+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Ff=256,z0=3,k0=20,nd=256,id=16,G0=3,V0=new k,H0=new nt,nr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=V0}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,h=o.autoClearColor,d=o.autoClearDepth,p=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(H0));let g=new Ks(n,s,u);return g.position.copy(l),g.update(o,e),o.autoClear=f,o.autoClearColor=h,o.autoClearDepth=d,o.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ff,zl(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===Oi?this._setSize(e.image.length===0?Ff:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wl(e,!1,!1),n=Math.log2(e)-z0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=W0(),this._integrationMaterial=q0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/id);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-G0)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(nd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=X0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function W0(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nd}u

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
	`)}function q0(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:id}},`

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
	`)}function X0(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Y0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===oa||d===la)if(e.has(h)){let p=e.get(h).texture;return l(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new xa(p.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),l(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===oa||d===la,_=d===Mi||d===Oi;if(p||_){let g=t.get(h),x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new nr(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let w=h.image;return p&&w&&w.height>0||_&&w&&o(w)?(n===null&&(n=new nr(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function l(h,d){return d===oa?h.mapping=Mi:d===la&&(h.mapping=Oi),h}function o(h){let d=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Z0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Tn("WebGLRenderer: "+n+" extension not supported."),s}}}function J0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function f(p){let _=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let w=_!==null?_.count:g.count-1,T=g.count>=65535?Vs:Gs,M=new T(Math.ceil(w/3)*6,1),R=M.array;if(_!==null){let m=_.array;x=_.version;for(let y=0,O=0;y<w;y+=3){let P=m[y+0],B=m[y+1],G=m[y+2];R[O++]=P,R[O++]=B,R[O++]=B,R[O++]=G,R[O++]=G,R[O++]=P}}else{x=g.version;for(let m=0,y=0;m<w;m+=3){let O=m+0,P=m+1,B=m+2;R[y++]=O,R[y++]=P,R[y++]=P,R[y++]=B,R[y++]=B,R[y++]=O}}M.version=x;let S=r.get(p);S&&e.remove(S),r.set(p,M)}function h(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&o(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function $0(i,e,t){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let _=0;for(let g=0;g<d;g++)_+=h[g];t.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function K0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Q0(i,e,t){let n=new WeakMap,s=new xt;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(l);if(h===void 0||h.count!==f){let O=function(){m.dispose(),n.delete(l),l.removeEventListener("dispose",O)};h!==void 0&&h.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],w=l.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let M=l.attributes.position.count*T,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*R*4*f),m=new Nr(S,M,R,f);m.type=fn,m.needsUpdate=!0;let y=T*4;for(let P=0;P<f;P++){let B=g[P],G=x[P],N=w[P],F=M*R*4*P;for(let V=0;V<B.count;V++){let z=V*y;d===!0&&(s.fromBufferAttribute(B,V),S[F+z+0]=s.x,S[F+z+1]=s.y,S[F+z+2]=s.z,S[F+z+3]=0),p===!0&&(s.fromBufferAttribute(G,V),S[F+z+4]=s.x,S[F+z+5]=s.y,S[F+z+6]=s.z,S[F+z+7]=0),_===!0&&(s.fromBufferAttribute(N,V),S[F+z+8]=s.x,S[F+z+9]=s.y,S[F+z+10]=s.z,S[F+z+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:m,size:new Se(M,R)},n.set(l,h),l.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function j0(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}var ev={[Jc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[Kc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[eu]:"AGX_TONE_MAPPING",[tu]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function tv(i,e,t,n,s,r){let a=new yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new mt;u.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new $e([0,2,0,0,2,0],2));let f=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new je(u,f),d=new na(-1,1,1,-1,0,1),p=null,_=null,g=!1,x,w=null,T=[],M=!1,R=performance.now();this.setSize=function(S,m){a.setSize(S,m),l!==null&&l.setSize(S,m),o!==null&&o.setSize(S,m);for(let y=0;y<T.length;y++){let O=T[y];O.setSize&&O.setSize(S,m)}},this.setEffects=function(S){T=S,M=T.length>0&&T[0].isRenderPass===!0;let m=a.width,y=a.height;T.length>0&&l===null&&(l=new yn(m,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),o=new yn(m,y,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&T.some(P=>P.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new xi(m,y),r===!0&&(c.format=ri,c.type=ls)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let P=0;P<T.length;P++){let B=T[P];B.setSize&&B.setSize(m,y),O&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(S,m){if(g||S.toneMapping===si&&T.length===0)return!1;if(w=m,m!==null){let y=m.width,O=m.height;(a.width!==y||a.height!==O)&&this.setSize(y,O)}return M===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=si,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=x,g=!0;let m=performance.now(),y=(m-R)/1e3;R=m;let O=a,P=l;for(let B=0;B<T.length;B++){let G=T[B];G.enabled!==!1&&(G.render(S,P,O,y),G.needsSwap!==!1&&(O=P,P=P===l?o:l))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,f.defines={},dt.getTransfer(p)===St&&(f.defines.SRGB_TRANSFER="");let B=ev[_];B&&(f.defines[B]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=O.texture,S.setRenderTarget(w),S.render(h,d),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var sd=new Yt,rd=new xi(1,1),ad=new Or(1),od=new Nr,ld=new To,cd=new Fr,Of=[],Bf=[],zf=new Float32Array(16),kf=new Float32Array(9),Gf=new Float32Array(4);function sr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Of[s];if(r===void 0&&(r=new Float32Array(s),Of[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xl(i,e){let t=Bf[e];t===void 0&&(t=new Int32Array(e),Bf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Gf.set(n),i.uniformMatrix2fv(this.addr,!1,Gf),Wt(t,n)}}function ov(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),Wt(t,n)}}function lv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;zf.set(n),i.uniformMatrix4fv(this.addr,!1,zf),Wt(t,n)}}function cv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function dv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Yl(i){return i.version===0&&(i.compareFunction=pu,i.needsUpdate=!0),i}function vv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yl(rd):r=sd,t.setTexture2D(e||r,s)}function xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ld,s)}function _v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yl(ad):r=cd,t.setTextureCube(e||r,s)}function yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||od,s)}function Mv(i){switch(i){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return av;case 35675:return ov;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return uv;case 35668:case 35672:return hv;case 35669:case 35673:return fv;case 5125:return dv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return yv}}function Sv(i,e){i.uniform1fv(this.addr,e)}function bv(i,e){let t=sr(e,this.size,2);i.uniform2fv(this.addr,t)}function wv(i,e){let t=sr(e,this.size,3);i.uniform3fv(this.addr,t)}function Av(i,e){let t=sr(e,this.size,4);i.uniform4fv(this.addr,t)}function Tv(i,e){let t=sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ev(i,e){let t=sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cv(i,e){let t=sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Rv(i,e){i.uniform1iv(this.addr,e)}function Pv(i,e){i.uniform2iv(this.addr,e)}function Iv(i,e){i.uniform3iv(this.addr,e)}function Nv(i,e){i.uniform4iv(this.addr,e)}function Lv(i,e){i.uniform1uiv(this.addr,e)}function Dv(i,e){i.uniform2uiv(this.addr,e)}function Uv(i,e){i.uniform3uiv(this.addr,e)}function Fv(i,e){i.uniform4uiv(this.addr,e)}function Ov(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yl(rd):a=sd;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Bv(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ld,r[a])}function zv(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yl(ad):a=cd;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function kv(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||od,r[a])}function Gv(i){switch(i){case 5126:return Sv;case 35664:return bv;case 35665:return wv;case 35666:return Av;case 35674:return Tv;case 35675:return Ev;case 35676:return Cv;case 5124:case 35670:return Rv;case 35667:case 35671:return Pv;case 35668:case 35672:return Iv;case 35669:case 35673:return Nv;case 5125:return Lv;case 36294:return Dv;case 36295:return Uv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return kv}}var Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mv(t.type)}},Iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gv(t.type)}},Nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function Vf(i,e){i.seq.push(e),i.map[e.id]=e}function Vv(i,e,t){let n=i.name,s=n.length;for(Eu.lastIndex=0;;){let r=Eu.exec(n),a=Eu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Vf(t,c===void 0?new Pu(l,i,e):new Iu(l,i,e));break}else{let f=t.map[l];f===void 0&&(f=new Nu(l),Vf(t,f)),t=f}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);Vv(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Hf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Hv=37297,Wv=0;function qv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Wf=new st;function Xv(i){dt._getMatrix(Wf,dt.workingColorSpace,i);let e=`mat3( ${Wf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Rr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+qv(i.getShaderSource(e),l)}else return r}function Yv(i,e){let t=Xv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zv={[Jc]:"Linear",[$c]:"Reinhard",[Kc]:"Cineon",[Qc]:"ACESFilmic",[eu]:"AgX",[tu]:"Neutral",[jc]:"Custom"};function Jv(i,e){let t=Zv[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vl=new k;function $v(){dt.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),e=Vl.y.toFixed(4),t=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function Qv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function va(i){return i!==""}function Xf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(i){return i.replace(ex,tx)}function tx(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lu(t)}var nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(i){return i.replace(nx,ix)}function ix(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var sx={[ra]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function rx(i){return sx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ax={[Oi]:"ENVMAP_MODE_REFRACTION"};function ox(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ax[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lx={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[of]:"ENVMAP_BLENDING_MIX",[lf]:"ENVMAP_BLENDING_ADD"};function cx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lx[i.combine]||"ENVMAP_BLENDING_NONE"}function ux(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=rx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ox(t),f=cx(t),h=Kv(t),d=Qv(r),p=s.createProgram(),_,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(va).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(va).join(`
`),g.length>0&&(g+=`
`)):(_=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),g=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?ct.tonemapping_pars_fragment:"",t.toneMapping!==si?Jv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Yv("linearToOutputTexel",t.outputColorSpace),$v(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(va).join(`
`)),a=Lu(a),a=Xf(a,t),a=Yf(a,t),l=Lu(l),l=Xf(l,t),l=Yf(l,t),a=Zf(a),l=Zf(l),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=x+_+a,T=x+g+l,M=Hf(s,s.VERTEX_SHADER,w),R=Hf(s,s.FRAGMENT_SHADER,T);s.attachShader(p,M),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(P){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(R)||"",F=B.trim(),V=G.trim(),z=N.trim(),L=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,R);else{let U=qf(s,M,"vertex"),W=qf(s,R,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+U+`
`+W)}else F!==""?tt("WebGLProgram: Program Info Log:",F):(V===""||z==="")&&(X=!1);X&&(P.diagnostics={runnable:L,programLog:F,vertexShader:{log:V,prefix:_},fragmentShader:{log:z,prefix:g}})}s.deleteShader(M),s.deleteShader(R),m=new tr(s,p),y=jv(s,p)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(p,Hv)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=R,this}var hx=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uu(e),t.set(e,n)),n}},Uu=class{constructor(e){this.id=hx++,this.code=e,this.usedTimes=0}};function fx(i){return i===Bi||i===pa||i===ma}function dx(i,e,t,n,s,r){let a=new Bs,l=new Du,o=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return o.add(m),m===0?"uv":`uv${m}`}function p(m,y,O,P,B,G){let N=P.fog,F=B.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,L=e.get(m.envMap||V,z),X=h[m.type],U=n.precision;m.precision!==null&&(U=n.getMaxPrecision(m.precision),U!==m.precision&&tt("WebGLProgram.getParameters:",m.precision,"not supported, using",U,"instead."));let W=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,re=W!==void 0?W.length:0,ie=0;F.morphAttributes.position!==void 0&&(ie=1),F.morphAttributes.normal!==void 0&&(ie=2),F.morphAttributes.color!==void 0&&(ie=3);let ce,Y,E,C;if(X){let ze=oi[X];ce=ze.vertexShader,Y=ze.fragmentShader}else{ce=m.vertexShader,Y=m.fragmentShader;let ze=l.getVertexShaderStage(m),ot=l.getFragmentShaderStage(m);l.update(m,ze,ot),E=ze.id,C=ot.id}let Z=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),oe=B.isInstancedMesh===!0,Ae=B.isBatchedMesh===!0,Te=!!m.map,Pe=!!m.matcap,De=!!L,D=De&&L.isPMREMTexture===!0,te=!!m.aoMap,ee=!!m.lightMap,J=!!m.bumpMap&&m.wireframe===!1,K=!!m.normalMap,xe=!!m.displacementMap,se=!!m.emissiveMap,ye=!!m.metalnessMap,Re=!!m.roughnessMap,He=m.anisotropy>0,q=m.clearcoat>0,vt=m.diffuseRoughness>0,me=m.dispersion>0,_e=m.retroreflectivity>0,j=m.iridescence>0,be=m.sheen>0,fe=m.transmission>0,Me=He&&!!m.anisotropyMap,I=q&&!!m.clearcoatMap,b=q&&!!m.clearcoatNormalMap,ne=q&&!!m.clearcoatRoughnessMap,ve=vt&&!!m.diffuseRoughnessMap,he=j&&!!m.iridescenceMap,we=j&&!!m.iridescenceThicknessMap,Ie=be&&!!m.sheenColorMap,pe=be&&!!m.sheenRoughnessMap,ge=!!m.specularMap,Le=!!m.specularColorMap,We=!!m.specularIntensityMap,H=fe&&!!m.transmissionMap,de=fe&&!!m.thicknessMap,Ce=!!m.gradientMap,Ne=!!m.alphaMap,Ue=m.alphaTest>0,Be=!!m.alphaHash,Ke=!!m.extensions,Ee=si;m.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let at=D?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,qe={shaderID:X,shaderType:m.type,shaderName:m.name,vertexShader:ce,fragmentShader:Y,defines:m.defines,customVertexShaderID:E,customFragmentShaderID:C,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:U,batching:Ae,batchingColor:Ae&&B._colorsTexture!==null,instancing:oe,instancingColor:oe&&B.instanceColor!==null,instancingMorph:oe&&B.morphTexture!==null,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Te,matcap:Pe,envMap:De,envMapMode:De&&L.mapping,envMapPMREM:D,envMapMaxLod:D?at.length-1:null,envMapSize:D?at[0].width:null,aoMap:te,lightMap:ee,bumpMap:J,normalMap:K,displacementMap:xe,emissiveMap:se,normalMapObjectSpace:K&&m.normalMapType===hf,normalMapTangentSpace:K&&m.normalMapType===Bl,packedNormalMap:K&&m.normalMapType===Bl&&fx(m.normalMap.format),metalnessMap:ye,roughnessMap:Re,anisotropy:He,anisotropyMap:Me,clearcoat:q,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:ne,diffuseRoughness:vt,diffuseRoughnessMap:ve,dispersion:me,retroreflection:_e,iridescence:j,iridescenceMap:he,iridescenceThicknessMap:we,sheen:be,sheenColorMap:Ie,sheenRoughnessMap:pe,specularMap:ge,specularColorMap:Le,specularIntensityMap:We,transmission:fe,transmissionMap:H,thicknessMap:de,gradientMap:Ce,opaque:m.transparent===!1&&m.blending===js&&m.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Ue,alphaHash:Be,combine:m.combine,mapUv:Te&&d(m.map.channel),aoMapUv:te&&d(m.aoMap.channel),lightMapUv:ee&&d(m.lightMap.channel),bumpMapUv:J&&d(m.bumpMap.channel),normalMapUv:K&&d(m.normalMap.channel),displacementMapUv:xe&&d(m.displacementMap.channel),emissiveMapUv:se&&d(m.emissiveMap.channel),metalnessMapUv:ye&&d(m.metalnessMap.channel),roughnessMapUv:Re&&d(m.roughnessMap.channel),anisotropyMapUv:Me&&d(m.anisotropyMap.channel),clearcoatMapUv:I&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:he&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:we&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:pe&&d(m.sheenRoughnessMap.channel),specularMapUv:ge&&d(m.specularMap.channel),specularColorMapUv:Le&&d(m.specularColorMap.channel),specularIntensityMapUv:We&&d(m.specularIntensityMap.channel),transmissionMapUv:H&&d(m.transmissionMap.channel),thicknessMapUv:de&&d(m.thicknessMap.channel),alphaMapUv:Ne&&d(m.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(K||He),vertexNormals:!!F.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(Te||Ne),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||F.attributes.normal===void 0&&K===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ie,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Te&&m.map.isVideoTexture===!0&&dt.getTransfer(m.map.colorSpace)===St,decodeVideoTextureEmissive:se&&m.emissiveMap.isVideoTexture===!0&&dt.getTransfer(m.emissiveMap.colorSpace)===St,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===nn,flipSided:m.side===hn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ke&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&m.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return qe.vertexUv1s=o.has(1),qe.vertexUv2s=o.has(2),qe.vertexUv3s=o.has(3),o.clear(),qe}function _(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let O in m.defines)y.push(O),y.push(m.defines[O]);return m.isRawShaderMaterial===!1&&(g(y,m),x(y,m)),y.push(m.customProgramCacheKey),y.join()}function g(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function x(m,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function w(m){let y=h[m.type],O;if(y){let P=oi[y];O=Pf.clone(P.uniforms)}else O=m.uniforms;return O}function T(m,y){let O=u.get(y);return O!==void 0?++O.usedTimes:(O=new ux(i,y,m,s),c.push(O),u.set(y,O)),O}function M(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function R(m){l.remove(m)}function S(){l.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:w,acquireProgram:T,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:S}}function px(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function mx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $f(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function l(h,d,p,_,g,x){let w=i[e];return w===void 0?(w={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:x},i[e]=w):(w.id=h.id,w.object=h,w.geometry=d,w.material=p,w.materialVariant=a(h),w.groupOrder=_,w.renderOrder=h.renderOrder,w.z=g,w.group=x),e++,w}function o(h,d,p,_,g,x,w){w.reversedDepth===!0&&(g=-g);let T=l(h,d,p,_,g,x);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(h,d,p,_,g,x){let w=l(h,d,p,_,g,x);p.transmission>0?n.unshift(w):p.transparent===!0?s.unshift(w):t.unshift(w)}function u(h,d){t.length>1&&t.sort(h||mx),n.length>1&&n.sort(d||$f),s.length>1&&s.sort(d||$f)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:u}}function gx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Kf,i.set(n,[a])):s>=r.length?(a=new Kf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function vx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new nt};break;case"SpotLight":t={position:new k,direction:new k,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function xx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _x=0;function yx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Mx(i){let e=new vx,t=xx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new pt,a=new pt;function l(c){let u=0,f=0,h=0,d=0,p=0,_=0,g=0,x=0,w=0,T=0,M=0,R=0,S=0,m=0,y=0,O=0;c.sort(yx);for(let B=0,G=c.length;B<G;B++){let N=c[B],F=N.color,V=N.intensity,z=N.distance,L=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Bi?L=N.shadow.map.texture:L=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=F.r*V,f+=F.g*V,h+=F.b*V;else if(N.isSunLight){let X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let U=N.shadow,W=t.get(N);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=L;let re=U.getViewportCount();for(let ie=0;ie<re;ie++)n.sunShadowMatrix[_+ie]=U.getMatrix(ie),n.sunShadowCascade[_+ie]=U._cascadeData[ie];_+=re,p++}n.sun[d]=X,d++}else if(N.isDirectionalLight){let X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let U=N.shadow,W=t.get(N);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=L,n.directionalShadowMatrix[g]=N.shadow.matrix,R++}n.directional[g]=X,g++}else if(N.isSpotLight){let X=e.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(F).multiplyScalar(V),X.distance=z,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,n.spot[w]=X;let U=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,U.updateMatrices(N),N.castShadow&&O++),n.spotLightMatrix[w]=U.matrix,N.castShadow){let W=t.get(N);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,n.spotShadow[w]=W,n.spotShadowMap[w]=L,m++}w++}else if(N.isRectAreaLight){let X=e.get(N);X.color.copy(F).multiplyScalar(V),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=X,T++}else if(N.isPointLight){let X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){let U=N.shadow,W=t.get(N);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,W.shadowCameraNear=U.camera.near,W.shadowCameraFar=U.camera.far,n.pointShadow[x]=W,n.pointShadowMap[x]=L,n.pointShadowMatrix[x]=N.shadow.matrix,S++}n.point[x]=X,x++}else if(N.isHemisphereLight){let X=e.get(N);X.skyColor.copy(N.color).multiplyScalar(V),X.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[M]=X,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==x||P.spotLength!==w||P.rectAreaLength!==T||P.hemiLength!==M||P.numSunShadows!==p||P.numDirectionalShadows!==R||P.numPointShadows!==S||P.numSpotShadows!==m||P.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=g,n.spot.length=w,n.rectArea.length=T,n.point.length=x,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-O,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=O,P.sunLength=d,P.directionalLength=g,P.pointLength=x,P.spotLength=w,P.rectAreaLength=T,P.hemiLength=M,P.numSunShadows=p,P.numDirectionalShadows=R,P.numPointShadows=S,P.numSpotShadows=m,P.numSpotMaps=y,n.version=_x++)}function o(c,u){let f=0,h=0,d=0,p=0,_=0,g=0,x=u.matrixWorldInverse;for(let w=0,T=c.length;w<T;w++){let M=c[w];if(M.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),f++}else if(M.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),h++}else if(M.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),g++}}}return{setup:l,setupView:o,state:n}}function Qf(i){let e=new Mx(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){n.push(f)}function o(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function Sx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Qf(i),e.set(s,[l])):r>=a.length?(l=new Qf(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`,Ax=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Tx=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],jf=new pt,ga=new k,Cu=new k;function Ex(i,e,t){let n=new Ii,s=new Se,r=new Se,a=new xt,l=new Oo,o=new Bo,c={},u=t.maxTextureSize,f={[ii]:hn,[hn]:ii,[nn]:nn},h=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:bx,fragmentShader:wx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new mt;p.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new je(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ra;let x=this.type;this.render=function(S,m,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Hh&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ra);let O=i.getRenderTarget(),P=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),G=i.state;G.setBlending(ss),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let N=x!==this.type;N&&m.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=S.length;F<V;F++){let z=S[F],L=z.shadow;if(L===void 0){tt("WebGLShadowMap:",z,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let X=L.getFrameExtents();s.multiply(X),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,L.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=U,L.map===null||N===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Qs){if(z.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new yn(s.x,s.y,{format:Bi,type:Vn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),L.map.texture.name=z.name+".shadowMap",L.map.depthTexture=new xi(s.x,s.y,fn),L.map.depthTexture.name=z.name+".shadowMapDepth",L.map.depthTexture.format=Qn,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Mt,L.map.depthTexture.magFilter=Mt}else z.isPointLight?(L.map=new xa(s.x),L.map.depthTexture=new Or(s.x,Gn)):(L.map=new yn(s.x,s.y),L.map.depthTexture=new xi(s.x,s.y,Gn)),L.map.depthTexture.name=z.name+".shadowMap",L.map.depthTexture.format=Qn,this.type===ra?(L.map.depthTexture.compareFunction=U?du:fu,L.map.depthTexture.minFilter=Vt,L.map.depthTexture.magFilter=Vt):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Mt,L.map.depthTexture.magFilter=Mt);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let W=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();z.isPointLight!==!0&&L.updateMatrices(z,y);let re=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:y.layers;for(let ie=0;ie<W;ie++){let ce=L.getCamera(ie);if(z.isPointLight){let Y=L.camera,E=L.matrix,C=z.distance||Y.far;C!==Y.far&&(Y.far=C,Y.updateProjectionMatrix()),ga.setFromMatrixPosition(z.matrixWorld),Y.position.copy(ga),Cu.copy(Y.position),Cu.add(Ax[ie]),Y.up.copy(Tx[ie]),Y.lookAt(Cu),Y.updateMatrixWorld(),E.makeTranslation(-ga.x,-ga.y,-ga.z),jf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),L._frustum.setFromProjectionMatrix(jf,Y.coordinateSystem,Y.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(L.map),i.clear());let Y=L.getViewport(ie);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),G.viewport(a)}n=L.getFrustum(ie),M(m,y,ce,z,re,this.type)}L.isPointLightShadow!==!0&&this.type===Qs&&w(L,y),L.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(O,P,B)};function w(S,m){let y=e.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new yn(s.x,s.y,{format:Bi,type:Vn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(m,null,y,h,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(m,null,y,d,_,null)}function T(S,m,y,O){let P=null,B=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(B!==void 0)P=B;else if(P=y.isPointLight===!0?o:l,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let G=P.uuid,N=m.uuid,F=c[G];F===void 0&&(F={},c[G]=F);let V=F[N];V===void 0&&(V=P.clone(),F[N]=V,m.addEventListener("dispose",R)),P=V}if(P.visible=m.visible,P.wireframe=m.wireframe,O===Qs?P.side=m.shadowSide!==null?m.shadowSide:m.side:P.side=m.shadowSide!==null?m.shadowSide:f[m.side],P.alphaMap=m.alphaMap,P.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,P.map=m.map,P.clipShadows=m.clipShadows,P.clippingPlanes=m.clippingPlanes,P.clipIntersection=m.clipIntersection,P.displacementMap=m.displacementMap,P.displacementScale=m.displacementScale,P.displacementBias=m.displacementBias,P.wireframeLinewidth=m.wireframeLinewidth,P.linewidth=m.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let G=i.properties.get(P);G.light=y}return P}function M(S,m,y,O,P,B){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===Qs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let F=e.update(S),V=S.material;if(Array.isArray(V)){let z=F.groups;for(let L=0,X=z.length;L<X;L++){let U=z[L],W=V[U.materialIndex];if(W&&W.visible){let re=T(S,W,O,B);S.onBeforeShadow(i,S,m,y,F,re,U),i.renderBufferDirect(y,null,F,re,S,U),S.onAfterShadow(i,S,m,y,F,re,U)}}}else if(V.visible){let z=T(S,V,O,B);S.onBeforeShadow(i,S,m,y,F,z,null),i.renderBufferDirect(y,null,F,z,S,null),S.onAfterShadow(i,S,m,y,F,z,null)}}let N=S.children;for(let F=0,V=N.length;F<V;F++)M(N[F],m,y,O,P,B)}function R(S){S.target.removeEventListener("dispose",R);for(let y in c){let O=c[y],P=S.target.uuid;P in O&&(O[P].dispose(),delete O[P])}}}function Cx(i,e){function t(){let H=!1,de=new xt,Ce=null,Ne=new xt(0,0,0,0);return{setMask:function(Ue){Ce!==Ue&&!H&&(i.colorMask(Ue,Ue,Ue,Ue),Ce=Ue)},setLocked:function(Ue){H=Ue},setClear:function(Ue,Be,Ke,Ee,at){at===!0&&(Ue*=Ee,Be*=Ee,Ke*=Ee),de.set(Ue,Be,Ke,Ee),Ne.equals(de)===!1&&(i.clearColor(Ue,Be,Ke,Ee),Ne.copy(de))},reset:function(){H=!1,Ce=null,Ne.set(-1,0,0,0)}}}function n(){let H=!1,de=!1,Ce=null,Ne=null,Ue=null;return{setReversed:function(Be){if(de!==Be){let Ke=e.get("EXT_clip_control");Be?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),de=Be;let Ee=Ue;Ue=null,this.setClear(Ee)}},getReversed:function(){return de},setTest:function(Be){Be?$(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(Be){Ce!==Be&&!H&&(i.depthMask(Be),Ce=Be)},setFunc:function(Be){if(de&&(Be=Mf[Be]),Ne!==Be){switch(Be){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case vo:i.depthFunc(i.GEQUAL);break;case xo:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=Be}},setLocked:function(Be){H=Be},setClear:function(Be){Ue!==Be&&(Ue=Be,de&&(Be=1-Be),i.clearDepth(Be))},reset:function(){H=!1,Ce=null,Ne=null,Ue=null,de=!1}}}function s(){let H=!1,de=null,Ce=null,Ne=null,Ue=null,Be=null,Ke=null,Ee=null,at=null;return{setTest:function(qe){H||(qe?$(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(qe){de!==qe&&!H&&(i.stencilMask(qe),de=qe)},setFunc:function(qe,ze,ot){(Ce!==qe||Ne!==ze||Ue!==ot)&&(i.stencilFunc(qe,ze,ot),Ce=qe,Ne=ze,Ue=ot)},setOp:function(qe,ze,ot){(Be!==qe||Ke!==ze||Ee!==ot)&&(i.stencilOp(qe,ze,ot),Be=qe,Ke=ze,Ee=ot)},setLocked:function(qe){H=qe},setClear:function(qe){at!==qe&&(i.clearStencil(qe),at=qe)},reset:function(){H=!1,de=null,Ce=null,Ne=null,Ue=null,Be=null,Ke=null,Ee=null,at=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],_=null,g=!1,x=null,w=null,T=null,M=null,R=null,S=null,m=null,y=new nt(0,0,0),O=0,P=!1,B=null,G=null,N=null,F=null,V=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,X=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=X>=1):U.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=X>=2);let W=null,re={},ie=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),Y=new xt().fromArray(ie),E=new xt().fromArray(ce);function C(H,de,Ce,Ne){let Ue=new Uint8Array(4),Be=i.createTexture();i.bindTexture(H,Be),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<Ce;Ke++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(de+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return Be}let Z={};Z[i.TEXTURE_2D]=C(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=C(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=C(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=C(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),$(i.DEPTH_TEST),a.setFunc(Ds),K(!1),xe(Wc),$(i.CULL_FACE),ee(ss);function $(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function oe(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function Ae(H,de){return H===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===de&&h[i.READ_FRAMEBUFFER]===de?!1:(i.bindFramebuffer(i.FRAMEBUFFER,de),h[i.DRAW_FRAMEBUFFER]=de,h[i.READ_FRAMEBUFFER]=de,!0):h[H]===de?!1:(i.bindFramebuffer(H,de),h[H]=de,!0)}function Te(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),h[H]||null}function Pe(H,de){let Ce=p,Ne=!1;if(H){Ce=d.get(de),Ce===void 0&&(Ce=[],d.set(de,Ce));let Ue=H.textures;if(Ce.length!==Ue.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let Be=0,Ke=Ue.length;Be<Ke;Be++)Ce[Be]=i.COLOR_ATTACHMENT0+Be;Ce.length=Ue.length,Ne=!0}}else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(Ce)}function De(H){return _!==H?(i.useProgram(H),_=H,!0):!1}let D={[as]:i.FUNC_ADD,[Wh]:i.FUNC_SUBTRACT,[qh]:i.FUNC_REVERSE_SUBTRACT};D[Xh]=i.MIN,D[Yh]=i.MAX;let te={[Zh]:i.ZERO,[jo]:i.ONE,[Jh]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[jh]:i.DST_COLOR,[Kh]:i.DST_ALPHA,[$h]:i.ONE_MINUS_SRC_COLOR,[aa]:i.ONE_MINUS_SRC_ALPHA,[ef]:i.ONE_MINUS_DST_COLOR,[Qh]:i.ONE_MINUS_DST_ALPHA,[nf]:i.CONSTANT_COLOR,[sf]:i.ONE_MINUS_CONSTANT_COLOR,[rf]:i.CONSTANT_ALPHA,[af]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(H,de,Ce,Ne,Ue,Be,Ke,Ee,at,qe){if(H===ss){g===!0&&(oe(i.BLEND),g=!1);return}if(g===!1&&($(i.BLEND),g=!0),H!==Qo){if(H!==x||qe!==P){if((w!==as||R!==as)&&(i.blendEquation(i.FUNC_ADD),w=as,R=as),qe)switch(H){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFunc(i.ONE,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",H);break}else switch(H){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qc:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",H);break}T=null,M=null,S=null,m=null,y.set(0,0,0),O=0,x=H,P=qe}return}Ue=Ue||de,Be=Be||Ce,Ke=Ke||Ne,(de!==w||Ue!==R)&&(i.blendEquationSeparate(D[de],D[Ue]),w=de,R=Ue),(Ce!==T||Ne!==M||Be!==S||Ke!==m)&&(i.blendFuncSeparate(te[Ce],te[Ne],te[Be],te[Ke]),T=Ce,M=Ne,S=Be,m=Ke),(Ee.equals(y)===!1||at!==O)&&(i.blendColor(Ee.r,Ee.g,Ee.b,at),y.copy(Ee),O=at),x=H,P=!1}function J(H,de){H.side===nn?oe(i.CULL_FACE):$(i.CULL_FACE);let Ce=H.side===hn;de&&(Ce=!Ce),K(Ce),H.blending===js&&H.transparent===!1?ee(ss):ee(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ne=H.stencilWrite;l.setTest(Ne),Ne&&(l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ye(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(H){B!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),B=H)}function xe(H){H!==Gh?($(i.CULL_FACE),H!==G&&(H===Wc?i.cullFace(i.BACK):H===Vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),G=H}function se(H){H!==N&&(L&&i.lineWidth(H),N=H)}function ye(H,de,Ce){H?($(i.POLYGON_OFFSET_FILL),(F!==de||V!==Ce)&&(F=de,V=Ce,a.getReversed()&&(de=-de,Ce=-Ce),i.polygonOffset(de,Ce))):oe(i.POLYGON_OFFSET_FILL)}function Re(H){H?$(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function He(H){H===void 0&&(H=i.TEXTURE0+z-1),W!==H&&(i.activeTexture(H),W=H)}function q(H,de,Ce){Ce===void 0&&(W===null?Ce=i.TEXTURE0+z-1:Ce=W);let Ne=re[Ce];Ne===void 0&&(Ne={type:void 0,texture:void 0},re[Ce]=Ne),(Ne.type!==H||Ne.texture!==de)&&(W!==Ce&&(i.activeTexture(Ce),W=Ce),i.bindTexture(H,de||Z[H]),Ne.type=H,Ne.texture=de)}function vt(){let H=re[W];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(H){et("WebGLState:",H)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(H){et("WebGLState:",H)}}function j(){try{i.texSubImage2D(...arguments)}catch(H){et("WebGLState:",H)}}function be(){try{i.texSubImage3D(...arguments)}catch(H){et("WebGLState:",H)}}function fe(){try{i.compressedTexSubImage2D(...arguments)}catch(H){et("WebGLState:",H)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(H){et("WebGLState:",H)}}function I(){try{i.texStorage2D(...arguments)}catch(H){et("WebGLState:",H)}}function b(){try{i.texStorage3D(...arguments)}catch(H){et("WebGLState:",H)}}function ne(){try{i.texImage2D(...arguments)}catch(H){et("WebGLState:",H)}}function ve(){try{i.texImage3D(...arguments)}catch(H){et("WebGLState:",H)}}function he(H){return f[H]!==void 0?f[H]:i.getParameter(H)}function we(H,de){f[H]!==de&&(i.pixelStorei(H,de),f[H]=de)}function Ie(H){Y.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Y.copy(H))}function pe(H){E.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),E.copy(H))}function ge(H,de){let Ce=c.get(de);Ce===void 0&&(Ce=new WeakMap,c.set(de,Ce));let Ne=Ce.get(H);Ne===void 0&&(Ne=i.getUniformBlockIndex(de,H.name),i.uniformBlockBinding(de,Ne,Ne),Ce.set(H,Ne))}function Le(H,de,Ce){let Ue=c.get(de).get(H);o[Ue]!==Ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ue,Ce),o[Ue]=Ce)}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},W=null,re={},h={},o={},d=new WeakMap,p=[],_=null,g=!1,x=null,w=null,T=null,M=null,R=null,S=null,m=null,y=new nt(0,0,0),O=0,P=!1,B=null,G=null,N=null,F=null,V=null,Y.set(0,0,i.canvas.width,i.canvas.height),E.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:$,disable:oe,bindFramebuffer:Ae,getBoundFramebuffer:Te,drawBuffers:Pe,useProgram:De,setBlending:ee,setMaterial:J,setFlipSided:K,setCullFace:xe,setLineWidth:se,setPolygonOffset:ye,setScissorTest:Re,activeTexture:He,bindTexture:q,unbindTexture:vt,compressedTexImage2D:me,compressedTexImage3D:_e,texImage2D:ne,texImage3D:ve,pixelStorei:we,getParameter:he,updateUBOMapping:ge,uniformBlockBinding:Le,texStorage2D:I,texStorage3D:b,texSubImage2D:j,texSubImage3D:be,compressedTexSubImage2D:fe,compressedTexSubImage3D:Me,scissor:Ie,viewport:pe,reset:We}}function Rx(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,b){return g?new OffscreenCanvas(I,b):Pr("canvas")}function w(I,b,ne){let ve=1,he=Me(I);if((he.width>ne||he.height>ne)&&(ve=ne/Math.max(he.width,he.height)),ve<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let we=Math.floor(ve*he.width),Ie=Math.floor(ve*he.height);h===void 0&&(h=x(we,Ie));let pe=b?x(we,Ie):h;return pe.width=we,pe.height=Ie,pe.getContext("2d").drawImage(I,0,0,we,Ie),tt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+we+"x"+Ie+")."),pe}else return"data"in I&&tt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function T(I){return I.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,b,ne,ve,he,we=!1){if(I!==null){if(i[I]!==void 0)return i[I];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ie;ve&&(Ie=e.get("EXT_texture_norm16"),Ie||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=b;if(b===i.RED&&(ne===i.FLOAT&&(pe=i.R32F),ne===i.HALF_FLOAT&&(pe=i.R16F),ne===i.UNSIGNED_BYTE&&(pe=i.R8),ne===i.UNSIGNED_SHORT&&Ie&&(pe=Ie.R16_EXT),ne===i.SHORT&&Ie&&(pe=Ie.R16_SNORM_EXT)),b===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(pe=i.R8UI),ne===i.UNSIGNED_SHORT&&(pe=i.R16UI),ne===i.UNSIGNED_INT&&(pe=i.R32UI),ne===i.BYTE&&(pe=i.R8I),ne===i.SHORT&&(pe=i.R16I),ne===i.INT&&(pe=i.R32I)),b===i.RG&&(ne===i.FLOAT&&(pe=i.RG32F),ne===i.HALF_FLOAT&&(pe=i.RG16F),ne===i.UNSIGNED_BYTE&&(pe=i.RG8),ne===i.UNSIGNED_SHORT&&Ie&&(pe=Ie.RG16_EXT),ne===i.SHORT&&Ie&&(pe=Ie.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(pe=i.RG8UI),ne===i.UNSIGNED_SHORT&&(pe=i.RG16UI),ne===i.UNSIGNED_INT&&(pe=i.RG32UI),ne===i.BYTE&&(pe=i.RG8I),ne===i.SHORT&&(pe=i.RG16I),ne===i.INT&&(pe=i.RG32I)),b===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),ne===i.UNSIGNED_INT&&(pe=i.RGB32UI),ne===i.BYTE&&(pe=i.RGB8I),ne===i.SHORT&&(pe=i.RGB16I),ne===i.INT&&(pe=i.RGB32I)),b===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),ne===i.UNSIGNED_INT&&(pe=i.RGBA32UI),ne===i.BYTE&&(pe=i.RGBA8I),ne===i.SHORT&&(pe=i.RGBA16I),ne===i.INT&&(pe=i.RGBA32I)),b===i.RGB&&(ne===i.UNSIGNED_SHORT&&Ie&&(pe=Ie.RGB16_EXT),ne===i.SHORT&&Ie&&(pe=Ie.RGB16_SNORM_EXT),ne===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(pe=i.R11F_G11F_B10F)),b===i.RGBA){let ge=we?Rr:dt.getTransfer(he);ne===i.FLOAT&&(pe=i.RGBA32F),ne===i.HALF_FLOAT&&(pe=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(pe=ge===St?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT&&Ie&&(pe=Ie.RGBA16_EXT),ne===i.SHORT&&Ie&&(pe=Ie.RGBA16_SNORM_EXT),ne===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function m(I,b){let ne;return I?b===null||b===Gn||b===ls?ne=i.DEPTH24_STENCIL8:b===fn?ne=i.DEPTH32F_STENCIL8:b===er&&(ne=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Gn||b===ls?ne=i.DEPTH_COMPONENT24:b===fn?ne=i.DEPTH_COMPONENT32F:b===er&&(ne=i.DEPTH_COMPONENT16),ne}function y(I,b){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mt&&I.minFilter!==Vt?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function O(I){let b=new WeakRef(I);n.get(I).__ref=b,p.add(b),_.register(I,b,b)}function P(I){let b=n.get(I).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function B(I){N(I.target)}function G(I){F(I.target)}function N(I){I.removeEventListener("dispose",B),P(I),z(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&f.delete(I)}function F(I){I.removeEventListener("dispose",G),P(I),X(I)}function V(){for(let I of p){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):N(b))}p.clear(),f.clear()}function z(I){let b=n.get(I);if(b.__webglInit===void 0)return;let ne=I.source,ve=d.get(ne);if(ve){let he=ve[b.__cacheKey];he.usedTimes--,he.usedTimes===0&&L(I),Object.keys(ve).length===0&&d.delete(ne)}n.remove(I)}function L(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let ne=I.source,ve=d.get(ne);delete ve[b.__cacheKey],a.memory.textures--}function X(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let ne=I.depthTexture;if(ne&&ne.renderTarget===I&&N(ne),I.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(b.__webglFramebuffer[he]))for(let we=0;we<b.__webglFramebuffer[he].length;we++)i.deleteFramebuffer(b.__webglFramebuffer[he][we]);else i.deleteFramebuffer(b.__webglFramebuffer[he]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[he])}else{if(Array.isArray(b.__webglFramebuffer))for(let he=0;he<b.__webglFramebuffer.length;he++)i.deleteFramebuffer(b.__webglFramebuffer[he]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let he=0;he<b.__webglColorRenderbuffer.length;he++)b.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[he]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ve=I.textures;for(let he=0,we=ve.length;he<we;he++){let Ie=n.get(ve[he]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(ve[he])}n.remove(I)}let U=0;function W(){U=0}function re(){return U}function ie(I){U=I}function ce(){let I=U;return I>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,I}function Y(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function E(I,b){let ne=n.get(I);if(I.isVideoTexture&&be(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ne.__version!==I.version){let ve=I.image;if(ve===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(ne,I,b);return}}else I.isExternalTexture&&(ne.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+b)}function C(I,b){let ne=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ne.__version!==I.version){ee(ne,I,b);return}else I.isExternalTexture&&(ne.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+b)}function Z(I,b){let ne=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ne.__version!==I.version){ee(ne,I,b);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+b)}function $(I,b){let ne=n.get(I);if(I.version>0&&ne.__version!==I.version){J(ne,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+b)}let oe={[yo]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Mo]:i.MIRRORED_REPEAT},Ae={[Mt]:i.NEAREST,[el]:i.NEAREST_MIPMAP_NEAREST,[iu]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[cf]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},Te={[df]:i.NEVER,[pu]:i.ALWAYS,[pf]:i.LESS,[fu]:i.LEQUAL,[mf]:i.EQUAL,[du]:i.GEQUAL,[gf]:i.GREATER,[vf]:i.NOTEQUAL};function Pe(I,b){let ne=b.magFilter,ve=b.minFilter;if(b.type===fn&&b.format!==Qn&&b.format!==ri&&e.has("OES_texture_float_linear")===!1&&((ne!==Mt||ve!==Mt&&ve!==el)&&Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=Mt,ve=ve!==Mt&&ve!==Vt&&b.mipmaps.length>0?el:Mt),i.texParameteri(I,i.TEXTURE_WRAP_S,oe[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,oe[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,oe[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ae[ne]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ae[ve]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Te[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Mt||b.minFilter!==iu&&b.minFilter!==os||b.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function De(I,b){let ne=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",B),O(b));let ve=b.source,he=d.get(ve);he===void 0&&(he={},d.set(ve,he));let we=Y(b);if(we!==I.__cacheKey){he[we]===void 0&&(he[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),he[we].usedTimes++;let Ie=he[I.__cacheKey];Ie!==void 0&&(he[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&L(b)),I.__cacheKey=we,I.__webglTexture=he[we].texture}return ne}function D(I,b,ne){return Math.floor(Math.floor(I/ne)/b)}function te(I,b,ne,ve){let we=I.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,ne,ve,b.data);else{we.sort((We,H)=>We.start-H.start);let Ie=0;for(let We=1;We<we.length;We++){let H=we[Ie],de=we[We],Ce=H.start+H.count,Ne=D(de.start,b.width,4),Ue=D(H.start,b.width,4);de.start<=Ce+1&&Ne===Ue&&D(de.start+de.count-1,b.width,4)===Ne?H.count=Math.max(H.count,de.start+de.count-H.start):(++Ie,we[Ie]=de)}we.length=Ie+1;let pe=t.getParameter(i.UNPACK_ROW_LENGTH),ge=t.getParameter(i.UNPACK_SKIP_PIXELS),Le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let We=0,H=we.length;We<H;We++){let de=we[We],Ce=Math.floor(de.start/4),Ne=Math.ceil(de.count/4),Ue=Ce%b.width,Be=Math.floor(Ce/b.width),Ke=Ne,Ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,Ue,Be,Ke,Ee,ne,ve,b.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,pe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function ee(I,b,ne){let ve=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ve=i.TEXTURE_3D);let he=De(I,b),we=b.source;t.bindTexture(ve,I.__webglTexture,i.TEXTURE0+ne);let Ie=n.get(we);if(we.version!==Ie.__version||he===!0){if(t.activeTexture(i.TEXTURE0+ne),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Ee=dt.getPrimaries(dt.workingColorSpace),at=b.colorSpace===Wn?null:dt.getPrimaries(b.colorSpace),qe=b.colorSpace===Wn||Ee===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ge=w(b.image,!1,s.maxTextureSize);ge=fe(b,ge);let Le=r.convert(b.format,b.colorSpace),We=r.convert(b.type),H=S(b.internalFormat,Le,We,b.normalized,b.colorSpace,b.isVideoTexture);Pe(ve,b);let de,Ce=b.mipmaps,Ne=b.isVideoTexture!==!0,Ue=Ie.__version===void 0||he===!0,Be=we.dataReady,Ke=y(b,ge);if(b.isDepthTexture)H=m(b.format===ri,b.type),Ue&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,H,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,H,ge.width,ge.height,0,Le,We,null));else if(b.isDataTexture)if(Ce.length>0){Ne&&Ue&&t.texStorage2D(i.TEXTURE_2D,Ke,H,Ce[0].width,Ce[0].height);for(let Ee=0,at=Ce.length;Ee<at;Ee++)de=Ce[Ee],Ne?Be&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Le,We,de.data):t.texImage2D(i.TEXTURE_2D,Ee,H,de.width,de.height,0,Le,We,de.data);b.generateMipmaps=!1}else Ne?(Ue&&t.texStorage2D(i.TEXTURE_2D,Ke,H,ge.width,ge.height),Be&&te(b,ge,Le,We)):t.texImage2D(i.TEXTURE_2D,0,H,ge.width,ge.height,0,Le,We,ge.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ne&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,H,Ce[0].width,Ce[0].height,ge.depth);for(let Ee=0,at=Ce.length;Ee<at;Ee++)if(de=Ce[Ee],b.format!==Hn)if(Le!==null)if(Ne){if(Be)if(b.layerUpdates.size>0){let qe=Mu(de.width,de.height,b.format,b.type);for(let ze of b.layerUpdates){let ot=de.data.subarray(ze*qe/de.data.BYTES_PER_ELEMENT,(ze+1)*qe/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,ze,de.width,de.height,1,Le,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,ge.depth,Le,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,H,de.width,de.height,ge.depth,0,de.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,de.width,de.height,ge.depth,Le,We,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,H,de.width,de.height,ge.depth,0,Le,We,de.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ne&&Ue&&t.texStorage2D(i.TEXTURE_2D,Ke,H,Ce[0].width,Ce[0].height);for(let Ee=0,at=Ce.length;Ee<at;Ee++)de=Ce[Ee],b.format!==Hn?Le!==null?Ne?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Le,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,H,de.width,de.height,0,de.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?Be&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,de.width,de.height,Le,We,de.data):t.texImage2D(i.TEXTURE_2D,Ee,H,de.width,de.height,0,Le,We,de.data)}else if(b.isDataArrayTexture)if(Ne){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,H,ge.width,ge.height,ge.depth),Be)if(b.layerUpdates.size>0){let Ee=Mu(ge.width,ge.height,b.format,b.type);for(let at of b.layerUpdates){let qe=ge.data.subarray(at*Ee/ge.data.BYTES_PER_ELEMENT,(at+1)*Ee/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,ge.width,ge.height,1,Le,We,qe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Le,We,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,H,ge.width,ge.height,ge.depth,0,Le,We,ge.data);else if(b.isData3DTexture)Ne?(Ue&&t.texStorage3D(i.TEXTURE_3D,Ke,H,ge.width,ge.height,ge.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Le,We,ge.data)):t.texImage3D(i.TEXTURE_3D,0,H,ge.width,ge.height,ge.depth,0,Le,We,ge.data);else if(b.isFramebufferTexture){if(Ue)if(Ne)t.texStorage2D(i.TEXTURE_2D,Ke,H,ge.width,ge.height);else{let Ee=ge.width,at=ge.height;for(let qe=0;qe<Ke;qe++)t.texImage2D(i.TEXTURE_2D,qe,H,Ee,at,0,Le,We,null),Ee>>=1,at>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ee=i.canvas;if(Ee.getAttribute("content")!=="drawable"&&Ee.setAttribute("content","drawable"),ge.hasAttribute("drawable")||ge.setAttribute("drawable",""),ge.parentNode!==Ee){Ee.appendChild(ge),f.add(b),Ee.onpaint=ot=>{let Dt=ot.changedElements;for(let dn of f)Dt.includes(dn.image)&&(dn.needsUpdate=!0)},Ee.requestPaint();return}let at;try{at=Ee.getElementImageDefaultSize(ge)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;Ee.requestPaint();return}let qe=Math.ceil(at.width),ze=Math.ceil(at.height);if(qe===0||ze===0)return;(Ue||I.__width!==qe||I.__height!==ze)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qe,ze,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=qe,I.__height=ze),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ge,{width:qe,height:ze}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Ne&&Ue){let Ee=Me(Ce[0]);t.texStorage2D(i.TEXTURE_2D,Ke,H,Ee.width,Ee.height)}for(let Ee=0,at=Ce.length;Ee<at;Ee++)de=Ce[Ee],Ne?Be&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Le,We,de):t.texImage2D(i.TEXTURE_2D,Ee,H,Le,We,de);b.generateMipmaps=!1}else if(Ne){if(Ue){let Ee=Me(ge);t.texStorage2D(i.TEXTURE_2D,Ke,H,Ee.width,Ee.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,We,ge)}else t.texImage2D(i.TEXTURE_2D,0,H,Le,We,ge);T(b)&&b.mipmapsAutoUpdate===!0&&M(ve),Ie.__version=we.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function J(I,b,ne){if(b.image.length!==6)return;let ve=De(I,b),he=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+ne);let we=n.get(he);if(he.version!==we.__version||ve===!0){t.activeTexture(i.TEXTURE0+ne);let Ie=dt.getPrimaries(dt.workingColorSpace),pe=b.colorSpace===Wn?null:dt.getPrimaries(b.colorSpace),ge=b.colorSpace===Wn||Ie===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Le=b.isCompressedTexture||b.image[0].isCompressedTexture,We=b.image[0]&&b.image[0].isDataTexture,H=[];for(let ze=0;ze<6;ze++)!Le&&!We?H[ze]=w(b.image[ze],!0,s.maxCubemapSize):H[ze]=We?b.image[ze].image:b.image[ze],H[ze]=fe(b,H[ze]);let de=H[0],Ce=r.convert(b.format,b.colorSpace),Ne=r.convert(b.type),Ue=S(b.internalFormat,Ce,Ne,b.normalized,b.colorSpace),Be=b.isVideoTexture!==!0,Ke=we.__version===void 0||ve===!0,Ee=he.dataReady,at=y(b,de);Pe(i.TEXTURE_CUBE_MAP,b);let qe;if(b.isDepthTexture){if(Ue=m(b.format===ri,b.type),Ke)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ue,de.width,de.height);else for(let ze=0;ze<6;ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ue,de.width,de.height,0,Ce,Ne,null)}else if(Le){Be&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ue,de.width,de.height);for(let ze=0;ze<6;ze++){qe=H[ze].mipmaps;for(let ot=0;ot<qe.length;ot++){let Dt=qe[ot];b.format!==Hn?Ce!==null?Be?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ot,0,0,Dt.width,Dt.height,Ce,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ot,Ue,Dt.width,Dt.height,0,Dt.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ot,0,0,Dt.width,Dt.height,Ce,Ne,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ot,Ue,Dt.width,Dt.height,0,Ce,Ne,Dt.data)}}}else{if(qe=b.mipmaps,Be&&Ke){qe.length>0&&at++;let ze=Me(H[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ue,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(We){Be?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,H[ze].width,H[ze].height,Ce,Ne,H[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ue,H[ze].width,H[ze].height,0,Ce,Ne,H[ze].data);for(let ot=0;ot<qe.length;ot++){let dn=qe[ot].image[ze].image;Be?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ot+1,0,0,dn.width,dn.height,Ce,Ne,dn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ot+1,Ue,dn.width,dn.height,0,Ce,Ne,dn.data)}}else{Be?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Ce,Ne,H[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Ue,Ce,Ne,H[ze]);for(let ot=0;ot<qe.length;ot++){let Dt=qe[ot];Be?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ot+1,0,0,Ce,Ne,Dt.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ot+1,Ue,Ce,Ne,Dt.image[ze])}}}T(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),we.__version=he.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function K(I,b,ne,ve,he,we){let Ie=r.convert(ne.format,ne.colorSpace),pe=r.convert(ne.type),ge=S(ne.internalFormat,Ie,pe,ne.normalized,ne.colorSpace),Le=n.get(b),We=n.get(ne);if(We.__renderTarget=b,!Le.__hasExternalTextures){let H=Math.max(1,b.width>>we),de=Math.max(1,b.height>>we);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,we,ge,H,de,b.depth,0,Ie,pe,null):t.texImage2D(he,we,ge,H,de,0,Ie,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),j(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,he,We.__webglTexture,0,_e(b)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,he,We.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(I,b,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let ve=b.depthTexture,he=ve&&ve.isDepthTexture?ve.type:null,we=m(b.stencilBuffer,he),Ie=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;j(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(b),we,b.width,b.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(b),we,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,we,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,I)}else{let ve=b.textures;for(let he=0;he<ve.length;he++){let we=ve[he],Ie=r.convert(we.format,we.colorSpace),pe=r.convert(we.type),ge=S(we.internalFormat,Ie,pe,we.normalized,we.colorSpace);j(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(b),ge,b.width,b.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(b),ge,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ge,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(I,b,ne){let ve=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(b.depthTexture);he.__renderTarget=b;let we=ve?b.depthTexture.image[0]:b.depthTexture.image;(!he.__webglTexture||we.width!==b.width||we.height!==b.height)&&(we.width=b.width,we.height=b.height,b.depthTexture.needsUpdate=!0),ve?$(b.depthTexture,0):E(b.depthTexture,0);let Ie=he.__webglTexture,pe=_e(b),ge=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+ne:i.TEXTURE_2D,Le=b.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Qn)j(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,ge,Ie,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Le,ge,Ie,0);else if(b.depthTexture.format===ri)j(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,ge,Ie,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Le,ge,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(I){let b=n.get(I),ne=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let ve=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ve){let he=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ve.removeEventListener("dispose",he)};ve.addEventListener("dispose",he),b.__depthDisposeCallback=he}b.__boundDepthTexture=ve}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(ne)for(let ve=0;ve<6;ve++)se(b.__webglFramebuffer[ve],I,ve);else I.texture.mipmaps.length>0?se(b.__webglFramebuffer[0],I,0):se(b.__webglFramebuffer,I,0);else if(ne){b.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ve]),b.__webglDepthbuffer[ve]===void 0)b.__webglDepthbuffer[ve]=i.createRenderbuffer(),xe(b.__webglDepthbuffer[ve],I,!1);else{let he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=b.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,we)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),xe(b.__webglDepthbuffer,I,!1);else{let he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(I,b,ne){let ve=n.get(I);b!==void 0&&K(ve.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&ye(I)}function He(I){let b=I.texture,ne=n.get(I),ve=n.get(b);I.addEventListener("dispose",G),O(I);let he=I.textures,we=I.isWebGLCubeRenderTarget===!0,Ie=he.length>1;if(Ie||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=b.version,a.memory.textures++),we){ne.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps.length>0){ne.__webglFramebuffer[pe]=[];for(let ge=0;ge<b.mipmaps.length;ge++)ne.__webglFramebuffer[pe][ge]=i.createFramebuffer()}else ne.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(b.mipmaps.length>0){ne.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)ne.__webglFramebuffer[pe]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let pe=0,ge=he.length;pe<ge;pe++){let Le=n.get(he[pe]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&j(I)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let pe=0;pe<he.length;pe++){let ge=he[pe];ne.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[pe]);let Le=r.convert(ge.format,ge.colorSpace),We=r.convert(ge.type),H=S(ge.internalFormat,Le,We,ge.normalized,ge.colorSpace,I.isXRRenderTarget===!0),de=_e(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,H,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ne.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(ne.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)K(ne.__webglFramebuffer[pe][ge],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ge);else K(ne.__webglFramebuffer[pe],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);T(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let pe=0,ge=he.length;pe<ge;pe++){let Le=he[pe],We=n.get(Le),H=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(H=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,We.__webglTexture),Pe(H,Le),K(ne.__webglFramebuffer,I,Le,i.COLOR_ATTACHMENT0+pe,H,0),T(Le)&&M(H)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,ve.__webglTexture),Pe(pe,b),b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)K(ne.__webglFramebuffer[ge],I,b,i.COLOR_ATTACHMENT0,pe,ge);else K(ne.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,pe,0);T(b)?M(pe):b.mipmaps.length>0&&i.texParameteri(pe,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&ye(I)}function q(I){let b=I.textures;for(let ne=0,ve=b.length;ne<ve;ne++){let he=b[ne];if(T(he)&&he.mipmapsAutoUpdate===!0){let we=R(I),Ie=n.get(he).__webglTexture;t.bindTexture(we,Ie),M(we),t.unbindTexture()}}}let vt=[];function me(I){if(I.samples>0){if(j(I)===!1){let b=I.textures,ne=I.width,ve=I.height,he=i.COLOR_BUFFER_BIT,we=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(I),pe=b.length>1;if(pe)for(let Le=0;Le<b.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Le=0;Le<b.length;Le++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Le]);let We=n.get(b[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,ne,ve,0,0,ne,ve,he,i.NEAREST),o===!0&&(vt.length=0,vt.push(i.COLOR_ATTACHMENT0+Le),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&vt.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Le=0;Le<b.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Le]);let We=n.get(b[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&o){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function _e(I){return Math.min(s.maxSamples,I.samples)}function j(I){let b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function be(I){let b=a.render.frame;u.get(I)!==b&&(u.set(I,b),I.update())}function fe(I,b){let ne=I.colorSpace,ve=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ne!==Cr&&ne!==Wn&&(dt.getTransfer(ne)===St?(ve!==Hn||he!==vn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",ne)),b}function Me(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=W,this.getTextureUnits=re,this.setTextureUnits=ie,this.setTexture2D=E,this.setTexture2DArray=C,this.setTexture3D=Z,this.setTextureCube=$,this.rebindTextures=Re,this.setupRenderTarget=He,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=K,this.useMultisampledRTT=j,this.dispose=V}function Px(i,e){function t(n,s=Wn){let r,a=dt.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return i.BYTE;if(n===ru)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===lu)return i.ALPHA;if(n===cu)return i.RGB;if(n===Hn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ol)return i.RGBA_INTEGER;if(n===ua||n===ha||n===fa||n===da)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ll||n===cl||n===ul||n===hl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===dl||n===pl||n===ml||n===gl||n===pa||n===vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===dl)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ml)return r.COMPRESSED_R11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pa)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===_l||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===Al||n===Tl||n===El||n===Cl||n===Rl||n===Pl||n===Il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Ll||n===Dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ul||n===Fl||n===ma||n===Ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nx=`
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

}`,Fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:Ix,fragmentShader:Nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,f=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new Fu,x={},w=t.getContextAttributes(),T=null,M=null,R=[],S=[],m=new Se,y=null,O=null,P=new Ut;P.viewport=new xt;let B=new Ut;B.viewport=new xt;let G=[P,B],N=new $o,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let E=R[Y];return E===void 0&&(E=new zs,R[Y]=E),E.getTargetRaySpace()},this.getControllerGrip=function(Y){let E=R[Y];return E===void 0&&(E=new zs,R[Y]=E),E.getGripSpace()},this.getHand=function(Y){let E=R[Y];return E===void 0&&(E=new zs,R[Y]=E),E.getHandSpace()};function z(Y){let E=S.indexOf(Y.inputSource);if(E===-1)return;let C=R[E];C!==void 0&&(C.update(Y.inputSource,Y.frame,c||a),C.dispatchEvent({type:Y.type,data:Y.inputSource}))}function L(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<R.length;Y++){let E=S[Y];E!==null&&(S[Y]=null,R[Y].disconnect(E))}F=null,V=null,g.reset();for(let Y in x)delete x[Y];if(e.setRenderTarget(T),d=null,h=null,f=null,s=null,M=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(m.width,m.height,!1),O!==null){let Y=O.camera;Y.fov=O.fov,Y.zoom=O.zoom,Y.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",L),s.addEventListener("inputsourceschange",X),w.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let C=null,Z=null,$=null;w.depth&&($=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,C=w.stencil?ri:Qn,Z=w.stencil?ls:Gn);let oe={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(oe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new yn(h.textureWidth,h.textureHeight,{format:Hn,type:vn,depthTexture:new xi(h.textureWidth,h.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,C),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let C={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,C),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new yn(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(Y){for(let E=0;E<Y.removed.length;E++){let C=Y.removed[E],Z=S.indexOf(C);Z>=0&&(S[Z]=null,R[Z].disconnect(C))}for(let E=0;E<Y.added.length;E++){let C=Y.added[E],Z=S.indexOf(C);if(Z===-1){for(let oe=0;oe<R.length;oe++)if(oe>=S.length){S.push(C),Z=oe;break}else if(S[oe]===null){S[oe]=C,Z=oe;break}if(Z===-1)break}let $=R[Z];$&&$.connect(C)}}function U(Y,E){E===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(E.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let E=Y.near,C=Y.far;g.texture!==null&&(g.depthNear>0&&(E=g.depthNear),g.depthFar>0&&(C=g.depthFar)),N.near=B.near=P.near=E,N.far=B.far=P.far=C,(F!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,V=N.far),N.layers.mask=Y.layers.mask|6,P.layers.mask=N.layers.mask&-5,B.layers.mask=N.layers.mask&-3;let Z=Y.parent,$=N.cameras;U(N,Z);for(let oe=0;oe<$.length;oe++)U($[oe],Z);N.projectionMatrix.copy(P.projectionMatrix),N.projectionMatrixInverse.copy(P.projectionMatrixInverse),O===null&&Y.isPerspectiveCamera&&(O={camera:Y,fov:Y.fov,zoom:Y.zoom}),W(Y,N,Z)};function W(Y,E,C){C===null?Y.matrix.copy(E.matrixWorld):(Y.matrix.copy(C.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(E.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(E.projectionMatrix),Y.projectionMatrixInverse.copy(E.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=bo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return o},this.setFoveation=function(Y){o=Y,h!==null&&(h.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Y){return x[Y]};let re=null;function ie(Y,E){if(u=E.getViewerPose(c||a),p=E,u!==null){let C=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Z=!1;C.length!==N.cameras.length&&(N.cameras.length=0,Z=!0);for(let Te=0;Te<C.length;Te++){let Pe=C[Te],De=null;if(d!==null)De=d.getViewport(Pe);else{let te=f.getViewSubImage(h,Pe);De=te.viewport,Te===0&&(e.setRenderTargetTextures(M,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(M))}let D=G[Te];D===void 0&&(D=new Ut,D.layers.enable(Te),D.viewport=new xt,G[Te]=D),D.matrix.fromArray(Pe.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(Pe.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(De.x,De.y,De.width,De.height),Te===0&&(N.matrix.copy(D.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Z===!0&&N.cameras.push(D)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Te=f.getDepthInformation(C[0]);Te&&Te.isValid&&Te.texture&&g.init(Te,s.renderState)}if($&&$.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Te=0;Te<C.length;Te++){let Pe=C[Te].camera;if(Pe){let De=x[Pe];De||(De=new Br,x[Pe]=De);let D=f.getCameraImage(Pe);De.sourceTexture=D}}}}for(let C=0;C<R.length;C++){let Z=S[C],$=R[C];Z!==null&&$!==void 0&&$.update(Z,E,c||a)}re&&re(Y,E),E.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:E}),p=null}let ce=new ed;ce.setAnimationLoop(ie),this.setAnimationLoop=function(Y){re=Y},this.dispose=function(){}}},Lx=new pt,ud=new st;ud.set(-1,0,0,0,1,0,0,0,1);function Dx(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,xu(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,w,T,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),h(g,x),x.isMeshPhysicalMaterial&&d(g,x,M)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),_(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&l(g,x)):x.isPointsMaterial?o(g,x,w,T):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===hn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===hn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let w=e.get(x),T=w.envMap,M=w.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ud),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function l(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function o(g,x,w,T){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*w,g.scale.value=T*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function h(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,w){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===hn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let w=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ux(i,e,t,n){let s={},r={};function a(w,T){let M=T.program;n.uniformBlockBinding(w,M,s[w.id])}function l(w,T){let M=s[w.id];M===void 0&&(p(w),M=o(w),s[w.id]=M,w.addEventListener("dispose",g));let R=T.program;n.updateUBOMapping(w,R);let S=e.render.frame;r[w.id]!==S&&(c(w),r[w.id]=S)}function o(w){let T=i.createBuffer(),M=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(w){let T=s[w.id],M=w.uniforms,R=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,m=M.length;S<m;S++){let y=M[S];if(Array.isArray(y))for(let O=0,P=y.length;O<P;O++)u(y[O],S,O,R);else u(y,S,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,T,M,R){if(h(w,T,M,R)===!0){let S=w.__offset,m=w.value;if(Array.isArray(m)){let y=0;for(let O=0;O<m.length;O++){let P=m[O],B=_(P,!0);f(P,w.__data,y),y+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,w.__data)}}function f(w,T,M){typeof w=="number"||typeof w=="boolean"?T[M]=w:w.isMatrix3?(T[M]=w.elements[0],T[M+1]=w.elements[1],T[M+2]=w.elements[2],T[M+3]=0,T[M+4]=w.elements[3],T[M+5]=w.elements[4],T[M+6]=w.elements[5],T[M+7]=0,T[M+8]=w.elements[6],T[M+9]=w.elements[7],T[M+10]=w.elements[8],T[M+11]=0):ArrayBuffer.isView(w)?T.set(w.subarray(0,T.length-M),M):w.toArray(T,M)}function h(w,T,M,R){let S=w.value,m=T+"_"+M;if(Array.isArray(S)){R[m]===void 0&&(R[m]=[]);let y=R[m],O=!1;for(let P=0;P<S.length;P++)d(S[P],y,P)===!0&&(O=!0);return O}return d(S,R,m)}function d(w,T,M){if(T[M]===void 0)return typeof w=="number"||typeof w=="boolean"?T[M]=w:ArrayBuffer.isView(w)?T[M]=w.slice():T[M]=w.clone(),!0;{let R=T[M];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[M]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(R.equals(w)===!1)return R.copy(w),!0}}return!1}function p(w){let T=w.uniforms,M=0,R=16;for(let m=0,y=T.length;m<y;m++){let O=Array.isArray(T[m])?T[m]:[T[m]];for(let P=0,B=O.length;P<B;P++){let G=O[P],N=Array.isArray(G.value)?G.value:[G.value],F=Array.isArray(T[m])||Array.isArray(G.value),V=M;for(let L=0,X=N.length;L<X;L++){let U=N[L],W=_(U,F),re=M%R,ie=re%W.boundary,ce=re+ie;M+=ie,ce!==0&&R-ce<W.storage&&(M+=R-ce),L===0&&(V=M),M+=W.storage}let z=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new z((M-V)/Float32Array.BYTES_PER_ELEMENT),G.__offset=V}}let S=M%R;return S>0&&(M+=R-S),w.__size=M,w.__cache={},this}function _(w,T){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=16,M.storage=48):w.isMatrix4?(M.boundary=16,M.storage=64):w.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(M.boundary=16,M.storage=w.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",w),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(w){let T=w.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function x(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:l,dispose:x}}var Fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function Ox(){return ai===null&&(ai=new zn(Fx,16,16,Bi,Vn),ai.name="DFG_LUT",ai.minFilter=Vt,ai.magFilter=Vt,ai.wrapS=Kn,ai.wrapT=Kn,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var ql=class{constructor(e={}){let{canvas:t=xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=vn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,g=new Set([ol,al,rl]),x=new Set([vn,Gn,er,ls,nl,il]),w=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,m=[],y=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,B=!1,G=null,N=null,F=null,V=null;this._outputColorSpace=un;let z=0,L=0,X=null,U=-1,W=null,re=new xt,ie=new xt,ce=null,Y=new nt(0),E=0,C=t.width,Z=t.height,$=1,oe=null,Ae=null,Te=new xt(0,0,C,Z),Pe=new xt(0,0,C,Z),De=!1,D=new Ii,te=new Eo,ee=!1,J=!1,K=new pt,xe=new k,se=new xt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function He(){return X===null?$:1}let q=n;function vt(A,Q){return t.getContext(A,Q)}let me,_e,j,be,fe,Me,I,b,ne,ve,he,we,Ie,pe,ge,Le,We,H,de,Ce,Ne,Ue,Be;try{let A={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",ze,!1),q===null){let Q="webgl2";if(q=vt(Q,A),q===null)throw vt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(A){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),et("WebGLRenderer: "+A.message),A}function Ke(){me=new Z0(q),me.init(),Ne=new Px(q,me),_e=new O0(q,me,e,Ne),j=new Cx(q,me),_e.reversedDepthBuffer&&h&&j.buffers.depth.setReversed(!0),N=q.createFramebuffer(),F=q.createFramebuffer(),V=q.createFramebuffer(),be=new K0(q),fe=new px,Me=new Rx(q,me,j,fe,_e,Ne,be),I=new Y0(P),b=new $p(q),Ue=new U0(q,b),ne=new J0(q,b,be,Ue),ve=new j0(q,ne,b,Ue,be),H=new Q0(q,_e,Me),ge=new B0(fe),he=new dx(P,I,me,_e,Ue,ge),we=new Dx(P,fe),Ie=new gx,pe=new Sx(me),We=new D0(P,I,j,ve,p,o),Le=new Ex(P,ve,_e),Be=new Ux(q,be,_e,j),de=new F0(q,me,be),Ce=new $0(q,me,be),be.programs=he.programs,P.capabilities=_e,P.extensions=me,P.properties=fe,P.renderLists=Ie,P.shadowMap=Le,P.state=j,P.info=be}_!==vn&&(O=new tv(_,t.width,t.height,l,s,r));let Ee=new Ou(P,q);this.xr=Ee,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let A=me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(A){A===void 0||A===$||($=A,this.setSize(C,Z,!1))},this.getSize=function(A){return A.set(C,Z)},this.setSize=function(A,Q,ue=!0){if(Ee.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}C=A,Z=Q,t.width=Math.floor(A*$),t.height=Math.floor(Q*$),ue===!0&&(t.style.width=A+"px",t.style.height=Q+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,A,Q)},this.getDrawingBufferSize=function(A){return A.set(C*$,Z*$).floor()},this.setDrawingBufferSize=function(A,Q,ue){C=A,Z=Q,$=ue,t.width=Math.floor(A*ue),t.height=Math.floor(Q*ue),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,A,Q)},this.setEffects=function(A){if(_===vn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let Q=0;Q<A.length;Q++)if(A[Q].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(re)},this.getViewport=function(A){return A.copy(Te)},this.setViewport=function(A,Q,ue,ae){A.isVector4?Te.set(A.x,A.y,A.z,A.w):Te.set(A,Q,ue,ae),j.viewport(re.copy(Te).multiplyScalar(He()).round())},this.getScissor=function(A){return A.copy(Pe)},this.setScissor=function(A,Q,ue,ae){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,Q,ue,ae),j.scissor(ie.copy(Pe).multiplyScalar(He()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(A){j.setScissorTest(De=A)},this.setOpaqueSort=function(A){oe=A},this.setTransparentSort=function(A){Ae=A},this.getClearColor=function(A){return A.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(A=!0,Q=!0,ue=!0){let ae=0;if(A){let le=!1;if(X!==null){let Fe=X.texture.format;le=g.has(Fe)}if(le){let Fe=X.texture.type,Xe=x.has(Fe),Oe=We.getClearColor(),Ge=We.getClearAlpha(),Qe=Oe.r,it=Oe.g,ft=Oe.b;Xe?(w[0]=Qe,w[1]=it,w[2]=ft,w[3]=Ge,q.clearBufferuiv(q.COLOR,0,w)):(T[0]=Qe,T[1]=it,T[2]=ft,T[3]=Ge,q.clearBufferiv(q.COLOR,0,T))}else ae|=q.COLOR_BUFFER_BIT}Q&&(ae|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(ae|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&q.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),G=A},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),O!==null&&O.dispose(),We.dispose(),Ie.dispose(),pe.dispose(),Me.dispose(),fe.dispose(),I.dispose(),ve.dispose(),ne.dispose(),Ue.dispose(),Be.dispose(),he.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Xn),Ee.removeEventListener("sessionend",Ai),Yn.stop()};function at(A){A.preventDefault(),Ir("WebGLRenderer: Context Lost."),B=!0}function qe(){Ir("WebGLRenderer: Context Restored."),B=!1;let A=be.autoReset,Q=Le.enabled,ue=Le.autoUpdate,ae=Le.needsUpdate,le=Le.type;Ke(),be.autoReset=A,Le.enabled=Q,Le.autoUpdate=ue,Le.needsUpdate=ae,Le.type=le}function ze(A){et("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ot(A){let Q=A.target;Q.removeEventListener("dispose",ot),Dt(Q)}function Dt(A){dn(A),fe.remove(A)}function dn(A){let Q=fe.get(A).programs;Q!==void 0&&(Q.forEach(function(ue){he.releaseProgram(ue)}),(A.isShaderMaterial||A.isNodeMaterial)&&he.releaseShaderCache(A))}this.renderBufferDirect=function(A,Q,ue,ae,le,Fe){Q===null&&(Q=ye);let Xe=le.isMesh&&le.matrixWorld.determinantAffine()<0,Oe=Nd(A,Q,ue,ae,le);j.setMaterial(ae,Xe);let Ge=ue.index,Qe=1;if(ae.wireframe===!0){if(Ge=ne.getWireframeAttribute(ue),Ge===void 0)return;Qe=2}let it=ue.drawRange,ft=ue.attributes.position,Ze=it.start*Qe,ht=(it.start+it.count)*Qe;Fe!==null&&(Ze=Math.max(Ze,Fe.start*Qe),ht=Math.min(ht,(Fe.start+Fe.count)*Qe)),Ge!==null?(Ze=Math.max(Ze,0),ht=Math.min(ht,Ge.count)):ft!=null&&(Ze=Math.max(Ze,0),ht=Math.min(ht,ft.count));let Ot=ht-Ze;if(Ot<0||Ot===1/0)return;Ue.setup(le,ae,Oe,ue,Ge);let Ct,At=de;if(Ge!==null&&(Ct=b.get(Ge),At=Ce,At.setIndex(Ct)),le.isMesh)ae.wireframe===!0?(j.setLineWidth(ae.wireframeLinewidth*He()),At.setMode(q.LINES)):At.setMode(q.TRIANGLES);else if(le.isLine){let Kt=ae.linewidth;Kt===void 0&&(Kt=1),j.setLineWidth(Kt*He()),le.isLineSegments?At.setMode(q.LINES):le.isLineLoop?At.setMode(q.LINE_LOOP):At.setMode(q.LINE_STRIP)}else le.isPoints?At.setMode(q.POINTS):le.isSprite&&At.setMode(q.TRIANGLES);if(le.isBatchedMesh)if(me.get("WEBGL_multi_draw"))At.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Kt=le._multiDrawStarts,Ye=le._multiDrawCounts,ln=le._multiDrawCount,yt=Ge?b.get(Ge).bytesPerElement:1,qi=fe.get(ae).currentProgram.getUniforms();for(let Qt=0;Qt<ln;Qt++)qi.setValue(q,"_gl_DrawID",Qt),At.render(Kt[Qt]/yt,Ye[Qt])}else if(le.isInstancedMesh)At.renderInstances(Ze,Ot,le.count);else if(ue.isInstancedBufferGeometry){let Kt=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Ye=Math.min(ue.instanceCount,Kt);At.renderInstances(Ze,Ot,Ye)}else At.render(Ze,Ot)};function Ve(A,Q,ue,ae){G!==null&&A.isNodeMaterial&&G.setObject(ae,A),ee===!0&&ge.setState(A,ue,!1),A.transparent===!0&&A.side===nn&&A.forceSinglePass===!1?(A.side=hn,A.needsUpdate=!0,$t(A,Q,ae),A.side=ii,A.needsUpdate=!0,$t(A,Q,ae),A.side=nn):$t(A,Q,ae)}this.compile=function(A,Q,ue=null){ue===null&&(ue=A),G!==null&&G.renderStart(A,Q,ue),S=pe.get(ue),S.init(Q),y.push(S),ue.traverseVisible(function(le){le.isLight&&le.layers.test(Q.layers)&&(S.pushLight(le),le.castShadow&&S.pushShadow(le))}),A!==ue&&A.traverseVisible(function(le){le.isLight&&le.layers.test(Q.layers)&&(S.pushLight(le),le.castShadow&&S.pushShadow(le))}),S.setupLights(),G!==null&&G.updateLights(S.state.lightsArray),J=this.localClippingEnabled,ee=ge.init(this.clippingPlanes,J),ee===!0&&ge.setGlobalState(this.clippingPlanes,Q),G!==null&&Le.render(S.state.shadowsArray,ue,Q);let ae=new Set;return A.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Fe=le.material;if(Fe)if(Array.isArray(Fe))for(let Xe=0;Xe<Fe.length;Xe++){let Oe=Fe[Xe];Ve(Oe,ue,Q,le),ae.add(Oe)}else Ve(Fe,ue,Q,le),ae.add(Fe)}),S=y.pop(),G!==null&&G.renderEnd(),ae},this.compileAsync=function(A,Q,ue=null){let ae=this.compile(A,Q,ue);return new Promise(le=>{function Fe(){if(ae.forEach(function(Xe){let Ge=fe.get(Xe).currentProgram;(Ge===void 0||Ge.isReady())&&ae.delete(Xe)}),ae.size===0){le(A);return}setTimeout(Fe,10)}me.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Et=null;function ds(A){Et&&Et(A)}function Xn(){Yn.stop()}function Ai(){Yn.start()}let Yn=new ed;Yn.setAnimationLoop(ds),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(A){Et=A,Ee.setAnimationLoop(A),A===null?Yn.stop():Yn.start()},Ee.addEventListener("sessionstart",Xn),Ee.addEventListener("sessionend",Ai),this.render=function(A,Q){if(Q!==void 0&&Q.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;G!==null&&G.renderStart(A,Q);let ue=Ee.enabled===!0&&Ee.isPresenting===!0,ae=O!==null&&(X===null||ue)&&O.begin(P,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(Q),Q=Ee.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,Q,X),S=pe.get(A,y.length),S.init(Q),S.state.textureUnits=Me.getTextureUnits(),y.push(S),K.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?te.setFromArrayCamera(Q):D.setFromProjectionMatrix(K,An,Q.reversedDepth),J=this.localClippingEnabled,ee=ge.init(this.clippingPlanes,J),R=Ie.get(A,m.length),R.init(),m.push(R),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let Xe=P.xr.getDepthSensingMesh();Xe!==null&&Wi(Xe,Q,-1/0,P.sortObjects)}Wi(A,Q,0,P.sortObjects),R.finish(),G!==null&&G.updateLights(S.state.lightsArray),P.sortObjects===!0&&R.sort(oe,Ae),Re=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Re&&We.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),ee===!0&&ge.beginShadows();let le=S.state.shadowsArray;if(Le.render(le,A,Q),ee===!0&&ge.endShadows(),(ae&&O.hasRenderPass())===!1){let Xe=R.opaque,Oe=R.transmissive;if(S.setupLights(),Q.isArrayCamera){let Ge=Q.cameras;if(Oe.length>0)for(let Qe=0,it=Ge.length;Qe<it;Qe++){let ft=Ge[Qe];Bt(Xe,Oe,A,ft)}Re&&We.render(A);for(let Qe=0,it=Ge.length;Qe<it;Qe++){let ft=Ge[Qe];ps(R,A,ft,ft.viewport)}}else Oe.length>0&&Bt(Xe,Oe,A,Q),Re&&We.render(A),ps(R,A,Q)}X!==null&&L===0&&(Me.updateMultisampleRenderTarget(X),Me.updateRenderTargetMipmap(X)),ae&&O.end(P),A.isScene===!0&&A.onAfterRender(P,A,Q),Ue.resetDefaultState(),U=-1,W=null,y.pop(),y.length>0?(S=y[y.length-1],Me.setTextureUnits(S.state.textureUnits),ee===!0&&ge.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?R=m[m.length-1]:R=null,G!==null&&G.renderEnd()};function Wi(A,Q,ue,ae){if(A.visible===!1)return;if(A.layers.test(Q.layers)){if(A.isGroup)ue=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Q);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Xe=Q.isArrayCamera?te:D;if(!A.frustumCulled||A.intersectsFrustum(Xe)){ae&&se.setFromMatrixPosition(A.matrixWorld).applyMatrix4(K);let Oe=ve.update(A),Ge=A.material;Ge.visible&&R.push(A,Oe,Ge,ue,se.z,null,Q)}}else if(A.isMesh||A.isLine||A.isPoints){let Xe=Q.isArrayCamera?te:D;if(!A.frustumCulled||A.intersectsFrustum(Xe)){let Oe=ve.update(A),Ge=A.material;if(ae&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),se.copy(A.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),se.copy(Oe.boundingSphere.center)),se.applyMatrix4(A.matrixWorld).applyMatrix4(K)),Array.isArray(Ge)){let Qe=Oe.groups;for(let it=0,ft=Qe.length;it<ft;it++){let Ze=Qe[it],ht=Ge[Ze.materialIndex];ht&&ht.visible&&R.push(A,Oe,ht,ue,se.z,Ze,Q)}}else Ge.visible&&R.push(A,Oe,Ge,ue,se.z,null,Q)}}}let Fe=A.children;for(let Xe=0,Oe=Fe.length;Xe<Oe;Xe++)Wi(Fe[Xe],Q,ue,ae)}function ps(A,Q,ue,ae){let{opaque:le,transmissive:Fe,transparent:Xe}=A;S.setupLightsView(ue),ee===!0&&ge.setGlobalState(P.clippingPlanes,ue),ae&&j.viewport(re.copy(ae)),le.length>0&&wt(le,Q,ue),Fe.length>0&&wt(Fe,Q,ue),Xe.length>0&&wt(Xe,Q,ue),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Bt(A,Q,ue,ae){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ae.id]===void 0){let Ze=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ae.id]=new yn(1,1,{generateMipmaps:!0,type:Ze?Vn:vn,minFilter:os,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Fe=S.state.transmissionRenderTarget[ae.id],Xe=ae.viewport||re;Fe.setSize(Xe.z*P.transmissionResolutionScale,Xe.w*P.transmissionResolutionScale);let Oe=P.getRenderTarget(),Ge=P.getActiveCubeFace(),Qe=P.getActiveMipmapLevel();P.setRenderTarget(Fe),P.getClearColor(Y),E=P.getClearAlpha(),E<1&&P.setClearColor(16777215,.5),P.clear(),Re&&We.render(ue);let it=P.toneMapping;P.toneMapping=si;let ft=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),S.setupLightsView(ae),ee===!0&&ge.setGlobalState(P.clippingPlanes,ae),wt(A,ue,ae),Me.updateMultisampleRenderTarget(Fe),Me.updateRenderTargetMipmap(Fe),me.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ht=0,Ot=Q.length;ht<Ot;ht++){let Ct=Q[ht],{object:At,geometry:Kt,material:Ye,group:ln}=Ct;if(Ye.side===nn&&At.layers.test(ae.layers)){let yt=Ye.side;Ye.side=hn,Ye.needsUpdate=!0,pn(At,ue,ae,Kt,Ye,ln),Ye.side=yt,Ye.needsUpdate=!0,Ze=!0}}Ze===!0&&(Me.updateMultisampleRenderTarget(Fe),Me.updateRenderTargetMipmap(Fe))}P.setRenderTarget(Oe,Ge,Qe),P.setClearColor(Y,E),ft!==void 0&&(ae.viewport=ft),P.toneMapping=it}function wt(A,Q,ue){let ae=Q.isScene===!0?Q.overrideMaterial:null;for(let le=0,Fe=A.length;le<Fe;le++){let Xe=A[le],{object:Oe,geometry:Ge,group:Qe}=Xe,it=Xe.material;it.allowOverride===!0&&ae!==null&&(it=ae),Oe.layers.test(ue.layers)&&pn(Oe,Q,ue,Ge,it,Qe)}}function pn(A,Q,ue,ae,le,Fe){G!==null&&le.isNodeMaterial&&G.setObject(A,le),A.onBeforeRender(P,Q,ue,ae,le,Fe),A.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),le.onBeforeRender(P,Q,ue,ae,A,Fe),le.transparent===!0&&le.side===nn&&le.forceSinglePass===!1?(le.side=hn,le.needsUpdate=!0,P.renderBufferDirect(ue,Q,ae,le,A,Fe),le.side=ii,le.needsUpdate=!0,P.renderBufferDirect(ue,Q,ae,le,A,Fe),le.side=nn):P.renderBufferDirect(ue,Q,ae,le,A,Fe),A.onAfterRender(P,Q,ue,ae,le,Fe)}function bn(A){let Q=0;for(let ue of A)ue.texture!==null&&Q++;return Q}function $t(A,Q,ue){Q.isScene!==!0&&(Q=ye);let ae=fe.get(A),le=S.state.lights,Fe=S.state.shadowsArray,Xe=le.state.version,Oe=he.getParameters(A,le.state,Fe,Q,ue,S.state.lightProbeGridArray),Ge=he.getProgramCacheKey(Oe),Qe=ae.programs;ae.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?Q.environment:null,ae.fog=Q.fog;let it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ae.envMap=I.get(A.envMap||ae.environment,it),ae.envMapRotation=ae.environment!==null&&A.envMap===null?Q.environmentRotation:A.envMapRotation,Qe===void 0&&(A.addEventListener("dispose",ot),Qe=new Map,ae.programs=Qe,ae.programVariants=new Map);let ft=Qe.get(Ge);if(ft!==void 0){if(ae.currentProgram===ft&&ae.lightsStateVersion===Xe)return Yu(A,Oe),ft}else Oe.uniforms=he.getUniforms(A),G!==null&&A.isNodeMaterial&&G.build(A,ue,Oe),A.onBeforeCompile(Oe,P),ft=he.acquireProgram(Oe,Ge),Qe.set(Ge,ft),ae.uniforms=Oe.uniforms;let Ze=ae.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ze.clippingPlanes=ge.uniform),Yu(A,Oe),ae.needsLights=Dd(A),ae.lightsStateVersion=Xe,ae.needsLights&&(Ze.ambientLightColor.value=le.state.ambient,Ze.sunLights.value=le.state.sun,Ze.sunLightShadows.value=le.state.sunShadow,Ze.directionalLights.value=le.state.directional,Ze.directionalLightShadows.value=le.state.directionalShadow,Ze.spotLights.value=le.state.spot,Ze.spotLightShadows.value=le.state.spotShadow,Ze.rectAreaLights.value=le.state.rectArea,Ze.ltc_1.value=le.state.rectAreaLTC1,Ze.ltc_2.value=le.state.rectAreaLTC2,Ze.pointLights.value=le.state.point,Ze.pointLightShadows.value=le.state.pointShadow,Ze.hemisphereLights.value=le.state.hemi,Ze.sunShadowMatrix.value=le.state.sunShadowMatrix,Ze.sunShadowCascade.value=le.state.sunShadowCascade,Ze.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Ze.spotLightMatrix.value=le.state.spotLightMatrix,Ze.spotLightMap.value=le.state.spotLightMap,Ze.pointShadowMatrix.value=le.state.pointShadowMatrix),ae.numLightProbeGrids=bn(S.state.lightProbeGridArray),ae.currentProgram=ft,ae.uniformsList=null,ft}function Ea(A,Q,ue,ae,le){let Fe=fe.get(A),Xe=Fe.currentProgram.id+","+ae+","+le,Oe=Fe.programVariants.get(Xe);return Oe===void 0?(Oe=$t(A,Q,ue),Fe.programVariants.set(Xe,Oe)):(Fe.currentProgram=Oe,Fe.uniformsList=null,Fe.outputColorSpace=ae,Fe.toneMapping=le),Oe}function Xu(A){if(A.uniformsList===null){let Q=A.currentProgram.getUniforms();A.uniformsList=tr.seqWithValue(Q.seq,A.uniforms)}return A.uniformsList}function Yu(A,Q){let ue=fe.get(A);ue.outputColorSpace=Q.outputColorSpace,ue.batching=Q.batching,ue.batchingColor=Q.batchingColor,ue.instancing=Q.instancing,ue.instancingColor=Q.instancingColor,ue.instancingMorph=Q.instancingMorph,ue.skinning=Q.skinning,ue.morphTargets=Q.morphTargets,ue.morphNormals=Q.morphNormals,ue.morphColors=Q.morphColors,ue.morphTargetsCount=Q.morphTargetsCount,ue.numClippingPlanes=Q.numClippingPlanes,ue.numIntersection=Q.numClipIntersection,ue.vertexAlphas=Q.vertexAlphas,ue.vertexTangents=Q.vertexTangents,ue.toneMapping=Q.toneMapping}function Nd(A,Q,ue,ae,le){Q.isScene!==!0&&(Q=ye),Me.resetTextureUnits();let Fe=Q.fog,Xe=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?Q.environment:null,Oe=X===null?P.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:dt.workingColorSpace,Ge=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Qe=I.get(ae.envMap||Xe,Ge),it=ae.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,ft=!!ue.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ze=!!ue.morphAttributes.position,ht=!!ue.morphAttributes.normal,Ot=!!ue.morphAttributes.color,Ct=si;ae.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ct=P.toneMapping);let At=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Kt=At!==void 0?At.length:0,Ye=fe.get(ae),ln=S.state.lights;if(ee===!0&&(J===!0||A!==W)){let It=A===W&&ae.id===U;ge.setState(ae,A,It)}let yt=!1,qi=!1;ae.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==ln.state.version||le.isBatchedMesh&&Ye.batching===!1||!le.isBatchedMesh&&Ye.batching===!0||le.isBatchedMesh&&Ye.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Ye.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Ye.instancing===!1||!le.isInstancedMesh&&Ye.instancing===!0||le.isSkinnedMesh&&Ye.skinning===!1||!le.isSkinnedMesh&&Ye.skinning===!0||le.isInstancedMesh&&Ye.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Ye.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Ye.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Ye.instancingMorph===!1&&le.morphTexture!==null||Ye.envMap!==Qe||ae.fog===!0&&Ye.fog!==Fe||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ge.numPlanes||Ye.numIntersection!==ge.numIntersection)||Ye.vertexAlphas!==it||Ye.vertexTangents!==ft||Ye.morphTargets!==Ze||Ye.morphNormals!==ht||Ye.morphColors!==Ot||Ye.morphTargetsCount!==Kt||Ye.numLightProbeGrids!==bn(S.state.lightProbeGridArray)?yt=!0:(Ye.outputColorSpace!==Oe||Ye.toneMapping!==Ct)&&(qi=!0):(yt=!0,Ye.__version=ae.version);let Qt=Ye.currentProgram;(yt===!0||qi===!0)&&(Qt=qi===!0?Ea(ae,Q,le,Oe,Ct):$t(ae,Q,le),G&&ae.isNodeMaterial&&G.onUpdateProgram(ae,Qt,Ye));let Ca=!1,Ti=!1,Xi=!1,gt=Qt.getUniforms(),qt=Ye.uniforms;if(j.useProgram(Qt.program)&&(Ca=!0,Ti=!0,Xi=!0),ae.id!==U&&(U=ae.id,Ti=!0),Ca||W!==A){j.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),gt.setValue(q,"projectionMatrix",A.projectionMatrix),gt.setValue(q,"viewMatrix",A.matrixWorldInverse);let Gt=gt.map.cameraPosition;Gt!==void 0&&Gt.setValue(q,xe.setFromMatrixPosition(A.matrixWorld)),_e.logarithmicDepthBuffer&&gt.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&gt.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,Ti=!0,Xi=!0)}if(Ye.needsLights&&(ln.state.sunShadowMap.length>0&&gt.setValue(q,"sunShadowMap",ln.state.sunShadowMap,Me),ln.state.directionalShadowMap.length>0&&gt.setValue(q,"directionalShadowMap",ln.state.directionalShadowMap,Me),ln.state.spotShadowMap.length>0&&gt.setValue(q,"spotShadowMap",ln.state.spotShadowMap,Me),ln.state.pointShadowMap.length>0&&gt.setValue(q,"pointShadowMap",ln.state.pointShadowMap,Me)),le.isSkinnedMesh){gt.setOptional(q,le,"bindMatrix"),gt.setOptional(q,le,"bindMatrixInverse");let It=le.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),gt.setValue(q,"boneTexture",It.boneTexture,Me))}le.isBatchedMesh&&(gt.setOptional(q,le,"batchingTexture"),gt.setValue(q,"batchingTexture",le._matricesTexture,Me),gt.setOptional(q,le,"batchingIdTexture"),gt.setValue(q,"batchingIdTexture",le._indirectTexture,Me),gt.setOptional(q,le,"batchingColorTexture"),le._colorsTexture!==null&&gt.setValue(q,"batchingColorTexture",le._colorsTexture,Me));let Nn=ue.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&H.update(le,ue,Qt),(Ti||Ye.receiveShadow!==le.receiveShadow)&&(Ye.receiveShadow=le.receiveShadow,gt.setValue(q,"receiveShadow",le.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&Q.environment!==null&&(qt.envMapIntensity.value=Q.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=Ox()),Ti){if(gt.setValue(q,"toneMappingExposure",P.toneMappingExposure),Ye.needsLights&&Ld(qt,Xi),Fe&&ae.fog===!0&&we.refreshFogUniforms(qt,Fe),we.refreshMaterialUniforms(qt,ae,$,Z,S.state.transmissionRenderTarget[A.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let It=M,Gt=0;for(let Zn of S.state.lightProbeGridArray)Zn.texture!==null&&(It.textures[Gt]=Zn.texture,It.min[Gt]=Zn.boundingBox.min,It.max[Gt]=Zn.boundingBox.max,It.resolution[Gt]=Zn.resolution,It.intensity[Gt]=Zn.intensity,Gt++);for(let Zn in It)It[Zn].length=Gt;qt.probesSH.value=It.textures,qt.probesMin.value=It.min,qt.probesMax.value=It.max,qt.probesResolution.value=It.resolution,qt.probesIntensity.value=It.intensity}tr.upload(q,Xu(Ye),qt,Me)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(tr.upload(q,Xu(Ye),qt,Me),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&gt.setValue(q,"center",le.center),gt.setValue(q,"modelViewMatrix",le.modelViewMatrix),gt.setValue(q,"normalMatrix",le.normalMatrix),gt.setValue(q,"modelMatrix",le.matrixWorld),ae.uniformsGroups!==void 0){let It=ae.uniformsGroups;for(let Gt=0,Zn=It.length;Gt<Zn;Gt++){let Ju=It[Gt];Be.update(Ju,Qt),Be.bind(Ju,Qt)}}return Qt}function Ld(A,Q){A.ambientLightColor.needsUpdate=Q,A.sunLights.needsUpdate=Q,A.sunLightShadows.needsUpdate=Q,A.directionalLights.needsUpdate=Q,A.directionalLightShadows.needsUpdate=Q,A.pointLights.needsUpdate=Q,A.pointLightShadows.needsUpdate=Q,A.spotLights.needsUpdate=Q,A.spotLightShadows.needsUpdate=Q,A.rectAreaLights.needsUpdate=Q,A.hemisphereLights.needsUpdate=Q}function Dd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,Q,ue){let ae=fe.get(A);ae.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),fe.get(A.texture).__webglTexture=Q,fe.get(A.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:ue,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Q){let ue=fe.get(A);ue.__webglFramebuffer=Q,ue.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(A,Q=0,ue=0){X=A,z=Q,L=ue;let ae=null,le=!1,Fe=!1;if(A){let Oe=fe.get(A);if(Oe.__useDefaultFramebuffer!==void 0){j.bindFramebuffer(q.FRAMEBUFFER,Oe.__webglFramebuffer),re.copy(A.viewport),ie.copy(A.scissor),ce=A.scissorTest,j.viewport(re),j.scissor(ie),j.setScissorTest(ce),U=-1;return}else if(Oe.__webglFramebuffer===void 0)Me.setupRenderTarget(A);else if(Oe.__hasExternalTextures)Me.rebindTextures(A,fe.get(A.texture).__webglTexture,fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let it=A.depthTexture;if(Oe.__boundDepthTexture!==it){if(it!==null&&fe.has(it)&&(A.width!==it.image.width||A.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(A)}}let Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Fe=!0);let Qe=fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qe[Q])?ae=Qe[Q][ue]:ae=Qe[Q],le=!0):A.samples>0&&Me.useMultisampledRTT(A)===!1?ae=fe.get(A).__webglMultisampledFramebuffer:Array.isArray(Qe)?ae=Qe[ue]:ae=Qe,re.copy(A.viewport),ie.copy(A.scissor),ce=A.scissorTest}else re.copy(Te).multiplyScalar($).round(),ie.copy(Pe).multiplyScalar($).round(),ce=De;if(ue!==0&&(ae=N),j.bindFramebuffer(q.FRAMEBUFFER,ae)&&j.drawBuffers(A,ae),j.viewport(re),j.scissor(ie),j.setScissorTest(ce),le){let Oe=fe.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Oe.__webglTexture,ue)}else if(Fe){let Oe=Q;for(let Ge=0;Ge<A.textures.length;Ge++){let Qe=fe.get(A.textures[Ge]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ge,Qe.__webglTexture,ue,Oe)}}else if(A!==null&&ue!==0){let Oe=fe.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Oe.__webglTexture,ue)}U=-1};function Zu(A){let Q=fe.get(A);return(Q.__readFormat!==A.format||Q.__readType!==A.type)&&(Q.__readFormat=A.format,Q.__readType=A.type,Q.__formatReadable=_e.textureFormatReadable(A.format),Q.__typeReadable=_e.textureTypeReadable(A.type)),Q}this.readRenderTargetPixels=function(A,Q,ue,ae,le,Fe,Xe,Oe=0){if(!(A&&A.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ge=Ge[Xe]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge){let Qe=j.getBoundFramebuffer(q.READ_FRAMEBUFFER);j.bindFramebuffer(q.READ_FRAMEBUFFER,Ge);try{let it=A.textures[Oe],ft=it.format,Ze=it.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Oe);let ht=Zu(it);if(ht.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=A.width-ae&&ue>=0&&ue<=A.height-le&&q.readPixels(Q,ue,ae,le,Ne.convert(ft),Ne.convert(Ze),Fe)}finally{j.bindFramebuffer(q.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(A,Q,ue,ae,le,Fe,Xe,Oe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ge=Ge[Xe]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge)if(Q>=0&&Q<=A.width-ae&&ue>=0&&ue<=A.height-le){let Qe=j.getBoundFramebuffer(q.READ_FRAMEBUFFER);j.bindFramebuffer(q.READ_FRAMEBUFFER,Ge);let it=A.textures[Oe],ft=it.format,Ze=it.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Oe);let ht=Zu(it);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ot),q.bufferData(q.PIXEL_PACK_BUFFER,Fe.byteLength,q.STREAM_READ),q.readPixels(Q,ue,ae,le,Ne.convert(ft),Ne.convert(Ze),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),j.bindFramebuffer(q.READ_FRAMEBUFFER,Qe);let Ct=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await yf(q,Ct,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ot),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Fe),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ot),q.deleteSync(Ct),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Q=null,ue=0){let ae=Math.pow(2,-ue),le=Math.floor(A.image.width*ae),Fe=Math.floor(A.image.height*ae),Xe=Q!==null?Q.x:0,Oe=Q!==null?Q.y:0;Me.setTexture2D(A,0),j.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ue,0,0,Xe,Oe,le,Fe),j.unbindTexture()},this.copyTextureToTexture=function(A,Q,ue=null,ae=null,le=0,Fe=0){let Xe,Oe,Ge,Qe,it,ft,Ze,ht,Ot,Ct=A.isCompressedTexture?A.mipmaps[Fe]:A.image;if(ue!==null)Xe=ue.max.x-ue.min.x,Oe=ue.max.y-ue.min.y,Ge=ue.isBox3?ue.max.z-ue.min.z:1,Qe=ue.min.x,it=ue.min.y,ft=ue.isBox3?ue.min.z:0;else{let gt=Math.pow(2,-le);Xe=Math.floor(A.width*gt),Oe=Math.floor(A.height*gt),A.isDataArrayTexture?Ge=Ct.depth:A.isData3DTexture?Ge=Math.floor(Ct.depth*gt):Ge=1,Qe=0,it=0,ft=0}ae!==null?(Ze=ae.x,ht=ae.y,Ot=ae.z):(Ze=0,ht=0,Ot=0);let At=Ne.convert(Q.format),Kt=Ne.convert(Q.type),Ye;Q.isData3DTexture?(Me.setTexture3D(Q,0),Ye=q.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Me.setTexture2DArray(Q,0),Ye=q.TEXTURE_2D_ARRAY):(Me.setTexture2D(Q,0),Ye=q.TEXTURE_2D),j.activeTexture(q.TEXTURE0),j.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Q.flipY),j.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),j.pixelStorei(q.UNPACK_ALIGNMENT,Q.unpackAlignment);let ln=j.getParameter(q.UNPACK_ROW_LENGTH),yt=j.getParameter(q.UNPACK_IMAGE_HEIGHT),qi=j.getParameter(q.UNPACK_SKIP_PIXELS),Qt=j.getParameter(q.UNPACK_SKIP_ROWS),Ca=j.getParameter(q.UNPACK_SKIP_IMAGES);j.pixelStorei(q.UNPACK_ROW_LENGTH,Ct.width),j.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ct.height),j.pixelStorei(q.UNPACK_SKIP_PIXELS,Qe),j.pixelStorei(q.UNPACK_SKIP_ROWS,it),j.pixelStorei(q.UNPACK_SKIP_IMAGES,ft);let Ti=A.isDataArrayTexture||A.isData3DTexture,Xi=Q.isDataArrayTexture||Q.isData3DTexture;if(A.isDepthTexture){let gt=fe.get(A),qt=fe.get(Q),Nn=fe.get(gt.__renderTarget),It=fe.get(qt.__renderTarget);j.bindFramebuffer(q.READ_FRAMEBUFFER,Nn.__webglFramebuffer),j.bindFramebuffer(q.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Gt=0;Gt<Ge;Gt++)Ti&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,fe.get(A).__webglTexture,le,ft+Gt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,fe.get(Q).__webglTexture,Fe,Ot+Gt)),q.blitFramebuffer(Qe,it,Qe+Xe,it+Oe,Ze,ht,Ze+Xe,ht+Oe,q.DEPTH_BUFFER_BIT,q.NEAREST);j.bindFramebuffer(q.READ_FRAMEBUFFER,null),j.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(le!==0||A.isRenderTargetTexture||fe.has(A)){let gt=fe.get(A),qt=fe.get(Q);j.bindFramebuffer(q.READ_FRAMEBUFFER,F),j.bindFramebuffer(q.DRAW_FRAMEBUFFER,V);for(let Nn=0;Nn<Ge;Nn++)Ti?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,gt.__webglTexture,le,ft+Nn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,gt.__webglTexture,le),Xi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qt.__webglTexture,Fe,Ot+Nn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,qt.__webglTexture,Fe),le!==0?q.blitFramebuffer(Qe,it,Qe+Xe,it+Oe,Ze,ht,Ze+Xe,ht+Oe,q.COLOR_BUFFER_BIT,q.NEAREST):Xi?q.copyTexSubImage3D(Ye,Fe,Ze,ht,Ot+Nn,Qe,it,Xe,Oe):q.copyTexSubImage2D(Ye,Fe,Ze,ht,Qe,it,Xe,Oe);j.bindFramebuffer(q.READ_FRAMEBUFFER,null),j.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Xi?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(Ye,Fe,Ze,ht,Ot,Xe,Oe,Ge,At,Kt,Ct.data):Q.isCompressedArrayTexture?q.compressedTexSubImage3D(Ye,Fe,Ze,ht,Ot,Ct.width,Ct.height,Ge,At,Ct.data):q.texSubImage3D(Ye,Fe,Ze,ht,Ot,Xe,Oe,Ge,At,Kt,Ct):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Fe,Ze,ht,Xe,Oe,At,Kt,Ct.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Fe,Ze,ht,Ct.width,Ct.height,At,Ct.data):q.texSubImage2D(q.TEXTURE_2D,Fe,Ze,ht,Xe,Oe,At,Kt,Ct);j.pixelStorei(q.UNPACK_ROW_LENGTH,ln),j.pixelStorei(q.UNPACK_IMAGE_HEIGHT,yt),j.pixelStorei(q.UNPACK_SKIP_PIXELS,qi),j.pixelStorei(q.UNPACK_SKIP_ROWS,Qt),j.pixelStorei(q.UNPACK_SKIP_IMAGES,Ca),Fe===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&q.generateMipmap(Ye),j.unbindTexture()},this.initRenderTarget=function(A){fe.get(A).__webglFramebuffer===void 0&&Me.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Me.setTextureCube(A,0):A.isData3DTexture?Me.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Me.setTexture2DArray(A,0):Me.setTexture2D(A,0),j.unbindTexture()},this.resetState=function(){z=0,L=0,X=null,j.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var rt=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),bt=(i,e,t)=>(t=rt((t-i)/(e-i)),t*t*(3-2*t)),lt=(i,e,t)=>i+(e-i)*t,Bu=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=i}),Rn=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255),_a="assets/cenas/",hd=i=>{_a=i},rr={},rn=(i,e)=>rr[i]??(rr[i]=Promise.all([fetch(_a+i+".json").then(t=>{if(!t.ok)throw Error(i);return t.json()}),Bu(_a+i+".png"),e?Bu(_a+i+"-luz.png"):null]).then(([t,n,s])=>({...t,arte:n,luzImg:s}))),li=i=>{var e;return rr[e="f"+i]??(rr[e]=Bu(_a+i+".png"))},Je=(i,e=0)=>{let t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)};function fd({cv:i,quieto:e,guarda:t,caiu:n,avisa:s}){let r=new ql({canvas:i,antialias:!0,alpha:!0,stencil:!0,powerPreference:"low-power",preserveDrawingBuffer:t});r.setClearColor(0,0),r.autoClear=!1,r.info.autoReset=!1;let a=[],l=[...document.querySelectorAll("[data-cena]")].map(E=>({el:E,nome:E.dataset.cena,l:0,top:0,h:1}));for(let E of l)E.el.style.touchAction||(E.el.style.touchAction="pan-y");let o={R:r,W:0,H:0,vh:0,dpr:0,t:0,dt:0,vivo:!e,quieto:e,toque:null,sec:Object.fromEntries(l.map(E=>[E.nome,E])),avisa:s,sujo:0,pinta:(E=40)=>{u=Math.max(u,E),U()}},c=innerWidth<800?1.5:2,u=3,f=!1,h=0,d=0,p=0,_=0,g=null,x=scrollY,w=!1,T=()=>{let E=i.clientWidth,C=i.clientHeight,Z=Math.min(devicePixelRatio||1,c);if(o.vh=innerHeight,o.larg=matchMedia("(min-width:600px) and (min-aspect-ratio:11/10)").matches,!E||E===o.W&&C===o.H&&Z===o.dpr)return!1;Object.assign(o,{W:E,H:C,dpr:Z}),r.setPixelRatio(Z),r.setSize(E,C,!1);for(let $ of l)$.c=$.f=null;for(let $ of a)$.mede?.(o);return u=Math.max(u,3),!0},M=0,R=()=>{let E=o.W/o.H<1.1||!o.larg;for(let C of l){let Z=0,$=Math.min(1,C.h/o.vh);if(E&&C.h<o.vh*1.45){let Te=C.el.getBoundingClientRect().top;for(let Pe of C.el.querySelectorAll(".texto,.mesa,[data-ocupa]")){let De=Pe.getBoundingClientRect();if(!De.height||De.bottom-Te>o.vh*1.45)continue;let D=(De.top-Te)/o.vh,te=(De.bottom-Te)/o.vh;Pe.matches(".texto")?Z=Math.max(Z,te):$=Math.min($,D)}if($-Z<.28){let Pe=(Z+$)/2;Z=Pe-.14,$=Pe+.14}}else Z=0,$=1;let oe=(Z+$)/2-.5,Ae=$-Z;C.c=C.c==null?oe:C.c+(oe-C.c)*.15,C.f=C.f==null?Ae:C.f+(Ae-C.f)*.15,Math.abs(oe-C.c)<.002&&(C.c=oe)}};o.encaixa=(E,C)=>{let Z=Math.round(C*o.vh+(o.vh-o.H)/2);E.setViewOffset(o.W,o.H,0,-Z,o.W,o.H)};let S=()=>{(u>30||++M%6===0||l[0]?.c==null)&&R();let E=e?0:x-scrollY;for(let C of l){let Z=C.el.getBoundingClientRect();C.top=Z.top,C.h=Z.height;let $=Z.top-E,oe=o.vh;C.l=C.h>oe*1.2?rt(-$/(C.h-oe)):rt((oe-$)/(oe+C.h)),C.curta=C.h<=oe*1.45;let Ae=$<oe*.35&&$+C.h>oe*.65;C.visto=Ae?(C.visto||0)+o.dt:$>oe||$+C.h<0?0:C.visto||0,C.m=rt((oe*.6-$)/Math.max(1,C.h-oe*.4))}};function m(E){o.dt=Math.max(0,Math.min(.05,h?(E-h)/1e3:.016)),h=E,o.vivo=!(f||e),o.vivo&&(o.t+=o.dt),x+=(scrollY-x)*(t?1:1-Math.pow(8e-4,o.dt)),Math.abs(x-scrollY)<.5&&(x=scrollY),S(),o.sujo=u,r.info.reset(),r.setScissorTest(!1),r.clear();let C=null,Z=0;for(let oe of a){let Ae=1e9,Te=-1e9;for(let D of oe.secoes){let te=o.sec[D];te&&(Ae=Math.min(Ae,te.top),Te=Math.max(Te,te.top+te.h))}if(Ae>o.vh*2.2||Te<-o.vh*1.2)continue;oe.perto??(oe.perto=oe.carrega().then(()=>{oe.pronta=!0,oe.mede?.(o),s("pronta",{cena:oe.secoes[0]}),o.pinta()},D=>{console.error(D)}));let Pe=Math.max(0,Ae),De=Math.min(o.H,Te);if(!(!oe.pronta||De-Pe<1)){Ae<o.vh/2&&Te>o.vh/2&&(C=oe),o.fresta=[0,o.H-De,o.W,De-Pe],Z++&&r.clearDepth();try{oe.anda(o),r.setScissorTest(!0),r.setScissor(...o.fresta),r.clear(!1,!0,!0),oe.desenha(o)}catch(D){console.error(D),oe.pronta=!1}}}r.setScissorTest(!1),o.meio=C;let $=null;for(let oe of l)oe.top<=o.vh/2&&oe.top+oe.h>o.vh/2&&($=oe.nome);$!==g&&(g=$,s("cena",{cena:$})),window.__cenas={tri:r.info.render.triangles,cham:r.info.render.calls,dpr:o.dpr,cena:g,quadros:(window.__cenas?.quadros||0)+1},u>0&&u--}let y=0,O=0,P=0,B=!1,G=0,N=0,F=()=>{w||(w=!0,r.setScissorTest(!1),r.clear(),n())},V=E=>{if(_||(_=N=E,p=G=0),G=Math.max(G,E-N),N=E,p++,E-_<=1500)return;let C=p*1e3/(E-_),Z=!t&&o.vivo&&G<900&&!a.some($=>$.perto&&!$.pronta);if(_=E,p=G=0,!Z)return void(y=O=P=0);if(y=C<26?y+1:0,O=C>50?O+1:0,P=c<.8&&C<20?P+1:0,P>3)return F();y>1&&c>.8?(c=c>1.2?1:.75,y=0,B=!0,T()):O>2&&!B&&c<2&&(c=2,T())},z=()=>l.some(E=>{let C=E.el.getBoundingClientRect();return C.bottom>-innerHeight*1.2&&C.top<innerHeight*2.2}),L=()=>l.some(E=>{let C=E.el.getBoundingClientRect();return C.bottom>0&&C.top<innerHeight});function X(E){if(d=0,w)return;if(document.hidden||!z()){u&&(u=0,r.setScissorTest(!1),r.clear()),h=_=0,y=P=0;return}let C=L();C?V(E):_=0,!w&&((C?o.vivo&&!f||u||x!==scrollY:u||a.some(Z=>!Z.perto))&&m(E),(C||u)&&U())}function U(){d||(d=requestAnimationFrame(X))}let W=E=>E.closest?.("a,button,input,select,textarea,summary,label,[data-controle],[data-livre]");addEventListener("pointerdown",E=>{if(w)return;let C=E.target.closest?.("[data-cena]");if(!C||W(E.target)||E.button>0)return;let Z=a.find($=>$.pronta&&$.secoes.includes(C.dataset.cena));Z?.toque&&(o.toque={c:Z,x:E.clientX,x0:E.clientX,y0:E.clientY,s:performance.now(),sec:C.dataset.cena},Z.baixo?.(E,o),o.pinta())}),addEventListener("pointermove",E=>{let C=o.toque;if(!C)return;let Z=E.clientX-C.x;C.x=E.clientX,C.c.move?.(E,Z,o),o.pinta()});let re=E=>{let C=o.toque;C&&(o.toque=null,E.type==="pointerup"&&Math.hypot(E.clientX-C.x0,E.clientY-C.y0)<9&&performance.now()-C.s<600&&C.c.toque(E,o,C),C.c.solta?.(C,o),o.pinta())};addEventListener("pointerup",re),addEventListener("pointercancel",re);let ie=new sa,ce=new Se;o.mira=(E,C)=>{let Z=i.getBoundingClientRect();return ce.set((E.clientX-Z.left)/Z.width*2-1,1-(E.clientY-Z.top)/Z.height*2),ie.setFromCamera(ce,C),ie};let Y=new k;return o.naTela=(E,C,Z,$)=>(Y.set(E,C,Z).project($),{x:(Y.x+1)/2*o.W,y:(1-Y.y)/2*o.H}),o.ponto=(E,C,Z,$)=>Y.set(E*2-1,1-C*o.vh/o.H*2,.5).unproject($).sub($.position).normalize().multiplyScalar(Z).add($.position),addEventListener("scroll",()=>o.pinta(3),{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden||o.pinta(3)}),new ResizeObserver(()=>{T()&&!w&&!document.hidden&&m(performance.now()),o.pinta(3)}).observe(i),addEventListener("resize",()=>{T(),o.pinta(3)}),i.addEventListener("webglcontextlost",E=>{E.preventDefault(),F()}),T(),{e:o,R:r,poe:E=>{E.secoes.some(C=>o.sec[C])&&a.push(E)},pausa:E=>{f=E,h=0,o.pinta()}}}function ar(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new mt;o.morphTargetsRelative=l;let c=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=i[h].attributes.position.count}o.setIndex(f)}for(let u in r){let f=dd(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;o.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let _=0;_<a[u].length;++_)d.push(a[u][_][h]);let p=dd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;o.morphAttributes[u].push(p)}}}return o}function dd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?fn:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),l=new mn(a,t,n),o=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=o/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let _=u.getComponent(h,p);l.setComponent(h+f,p,_)}}else a.set(u.array,o);o+=u.count*t}return s!==void 0&&(l.gpuType=s),l}var Bx=new Float64Array(1),KM=new Int32Array(Bx.buffer);var pd=['<path d="M3 20h4v-7H3ZM10 20h4V8h-4ZM17 20h4V3h-4Z"/>','<path d="M2 11h20c0 6-4 10-7 10H9c-3 0-7-4-7-10Z"/><path d="M8 3c2 2-2 3 0 6M13 3c2 2-2 3 0 6" fill="none" stroke-width="1.9"/>','<path fill-rule="evenodd" d="M8 3h11c3 0 3 8 0 8v10h-9V11c-5 2-6-8-2-8Zm0 2c-2 0-2 5 0 5s2-5 0-5Z"/>','<path fill-rule="evenodd" d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm4 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm4 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/>','<circle cx="5" cy="12" r="3"/><circle cx="19" cy="12" r="3"/><path d="M9 7c2 3 2 7 0 10M12 5v14M15 7c-2 3-2 7 0 10" fill="none" stroke-width="1.9"/>','<path fill-rule="evenodd" d="M2 7h20v5h-6a7 7 0 1 1-14 1Zm7 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/><path d="M17 1v4M21 2l-2 3" stroke-width="1.9"/>','<path fill-rule="evenodd" d="M14 3a5 5 0 0 1 7 7L10 21a5 5 0 0 1-7-7Zm-2 5 4 4 3-3a3 3 0 0 0-4-4Z"/>','<path d="M15 2a10 10 0 1 0 7 14A9 9 0 0 1 15 2Z"/><circle cx="19" cy="6" r="1.7"/>','<path fill-rule="evenodd" d="M4 2h14a2 2 0 0 1 2 2v18H4Zm3 4v2h9V6Zm0 5v2h9v-2Zm0 5v2h6v-2Z"/>','<path d="M12 2a7 7 0 0 1 7 7v5l2 4H3l2-4V9a7 7 0 0 1 7-7ZM9 19h6a3 3 0 0 1-6 0Z"/>'];function md(i){let e=new tn,t=new Xt;e.add(t);{let me=new tn;me.background=new nt(9414312);let _e=(be,fe,Me,I,b,ne,ve)=>{let he=new je(new zt(ne,ve),new gn({color:new nt(be).multiplyScalar(fe),side:2}));he.position.set(Me,I,b),he.lookAt(0,0,0),me.add(he)};_e(16777215,7,-5,6,5,5,3),_e(16773328,3,6,3,4,2,6),_e(16767392,1.6,0,-6,2,10,5),_e(16777215,3.5,3,5,-6,5,3),_e(12577023,2,-6,0,-5,3,6);let j=new nr(i);e.environment=j.fromScene(me,.03,.1,100,{size:128}).texture,e.environmentIntensity=.5,j.dispose()}let n=new ia(16777215,1.35);n.position.set(-3,5,6),e.add(n,new ea(16777215,16769712,.98));let s=(me,_e={})=>new is({color:me,roughness:.34,clearcoat:.9,clearcoatRoughness:.12,..._e}),r=1.5,a=1.98,l=.7,o=(me,_e,j)=>{let be=r*(1-.03*_e/a);return Math.pow(Math.pow(Math.pow(Math.abs(me/be),2.9)+Math.pow(Math.abs(_e/a),2.7),3.2/2.8)+Math.pow(Math.abs(j/l),3.2),1/3.2)},c=(me,_e,j)=>{let be=0;for(let fe=0;fe<j;fe++){let Me=(be+_e)/2;me(Me)<1?be=Me:_e=Me}return be},u=(me,_e)=>c(j=>o(me,_e,j),l,20),f=new _i(1,96,60);f.rotateX(Math.PI/2);{let me=f.attributes.position,_e=f.attributes.normal,j=new k,be=new k,fe=[],Me=new nt(16742965),I=new nt(15227420),b=.004;for(let we=0;we<me.count;we++){j.fromBufferAttribute(me,we).normalize(),j.multiplyScalar(c(pe=>o(j.x*pe,j.y*pe,j.z*pe),4,22)),me.setXYZ(we,j.x,j.y,j.z>.5&&Math.abs(j.x)<1.02&&Math.abs(j.y-.42)<1.05?.45:j.z),be.set(o(j.x+b,j.y,j.z)-o(j.x-b,j.y,j.z),o(j.x,j.y+b,j.z)-o(j.x,j.y-b,j.z),o(j.x,j.y,j.z+b)-o(j.x,j.y,j.z-b)).normalize(),_e.setXYZ(we,be.x,be.y,be.z);let Ie=j.z>0?Me:I;fe.push(Ie.r,Ie.g,Ie.b)}f.setAttribute("color",new $e(fe,3));let ne=f.index.array,ve=[],he=we=>me.getZ(we)>0&&Math.abs(me.getX(we))<.96&&Math.abs(me.getY(we)-.4)<1.05;for(let we=0;we<ne.length;we+=3)he(ne[we])||he(ne[we+1])||he(ne[we+2])||ve.push(ne[we],ne[we+1],ne[we+2]);f.setIndex(ve)}let h=new je(f,s(16777215,{vertexColors:!0}));t.add(h);{let me=[];for(let _e=0;_e<60;_e++){let j=_e/60*Math.PI*2,be=Math.cos(j),fe=Math.sin(j),Me=c(I=>o(be*I,fe*I,0),4,20);me.push(new k(be*Me,fe*Me,0))}t.add(new je(new Kr(new Ys(me,!0),110,.017,5,!0),new yi({color:9383690,roughness:.6})))}let d=(me,_e,j,be=0)=>{let fe=new Zs,Me=me/2,I=_e/2,b=(ne,ve,he,we)=>be?fe.quadraticCurveTo(ne,ve,he,we):fe.lineTo(he,we);return fe.moveTo(-Me+j,-I),b(0,-I-be,Me-j,-I),fe.quadraticCurveTo(Me,-I,Me,-I+j),b(Me+be,0,Me,I-j),fe.quadraticCurveTo(Me,I,Me-j,I),b(0,I+be,-Me+j,I),fe.quadraticCurveTo(-Me,I,-Me,I-j),b(-Me-be,0,-Me,-I+j),fe.quadraticCurveTo(-Me,-I,-Me+j,-I),fe},p=(me,_e,j)=>new $r(me,{depth:_e,bevelEnabled:!!j,bevelSize:j,bevelThickness:j,bevelSegments:4,curveSegments:12}),_=1.78,g=_*42/38,x=.42,w=-.045,T=.79;{let me=d(2.24,2.4,.3,.05),_e=d(_+.06,g+.06,.09);_e.curves.forEach(be=>["v0","v1","v2"].forEach(fe=>be[fe]&&(be[fe].y+=w))),me.holes.push(_e);let j=p(me,.36,.05);j.translate(0,x,T-.41),t.add(new je(j,s(16774108))),t.add(new je(ar([[0,g/2+.008,_+.05,.034],[0,-g/2-.008,_+.05,.034],[_/2+.008,0,.034,g],[-_/2-.008,0,.034,g]].map(([be,fe,Me,I])=>new kn(Me,I,.2).translate(be,x+w+fe,T-.14))),new yi({color:2306155,roughness:.7})))}let M=760,R=840,S=20,m=120,y=60,O=()=>{let me=document.createElement("canvas");return me.width=M,me.height=R,me},P=me=>{let _e=new ni(me);return _e.colorSpace=un,_e.anisotropy=4,_e},B=O(),G=B.getContext("2d");G.fillStyle="#e4ecd6",G.fillRect(0,0,M,R),G.strokeStyle="#cfe0ea",G.lineWidth=26;for(let me=70;me<700;me+=84)G.beginPath(),G.arc(M/2,R/2+300,me,0,7),G.stroke();G.fillStyle="#f8d3c4",G.fillRect(0,0,M,m-8),G.fillRect(0,R-m+8,M,m),G.fillStyle="#fbe3d8";for(let me=0;me<5;me++)for(let _e of[56,R-56])G.beginPath(),G.arc(76+me*152,_e,46,0,7),G.fill();let N=O(),F=N.getContext("2d"),V=P(N),z=[],L=(me,_e)=>{let j=new je(new zt(_,g),me);return j.position.set(0,x+w,_e),t.add(j),j},X=(me,_e,j=1)=>{let be=new gn({transparent:!0,depthWrite:!1,...me});return be.userData.op=j,z.push(be),L(be,_e)};X({map:P(B)},T-.2);let U=X({map:V},T-.195,.17);U.position.x+=.012,U.position.y-=.016;let W=X({map:V},T-.15),re=new is({color:0,roughness:.06,transparent:!0,blending:rs,depthWrite:!1,specularIntensity:.55}),ie=L(re,T-.045);ie.renderOrder=5;let ce=pd.map(me=>[...me.matchAll(/<path([^>]*)>|<circle([^>]*)>/g)].map(_e=>{let j=_e[1]||_e[2],be=Me=>(j.match(new RegExp("(?:^|\\s)"+Me+'="([^"]*)"'))||[])[1],fe;return _e[1]?fe=new Path2D(be("d")):(fe=new Path2D,fe.arc(+be("cx"),+be("cy"),+be("r"),0,7)),{p:fe,even:be("fill-rule")==="evenodd",line:+be("stroke-width")||0,only:be("fill")==="none"}})),Y="";function E(me,_e){let j=_e+me.join();if(j===Y)return!1;Y=j,F.clearRect(0,0,M,R),F.fillStyle="#1c2a3308";for(let be=0;be<30;be++)for(let fe=0;fe<32;fe++)F.fillRect(y+fe*S+1,m+be*S+1,S-2,S-2);F.fillStyle="#16232cf2";for(let be of me){let fe=be%32,Me=be>>5;Me<30&&F.fillRect(y+fe*S+1,m+Me*S+1,S-2,S-2)}return ce.forEach((be,fe)=>{F.save(),F.translate(76+fe%5*152-39,(fe<5?56:R-56)-39),F.scale(3.25,3.25),F.globalAlpha=_e===fe+1?.93:.09,F.fillStyle=F.strokeStyle="#16232c",F.lineCap="round";for(let Me of be)Me.only||F.fill(Me.p,Me.even?"evenodd":"nonzero"),Me.line&&(F.lineWidth=Me.line,F.stroke(Me.p));F.restore()}),V.needsUpdate=!0,!0}let C=(me,_e,j,be="800 92px Grandstander, sans-serif")=>{let fe=document.createElement("canvas"),Me=fe.getContext("2d");return Me.font=be,fe.width=Math.ceil(Me.measureText(me).width)+24,fe.height=128,Me.font=be,Me.fillStyle=j,Me.textAlign="center",Me.textBaseline="middle",Me.fillText(me,fe.width/2,68),new je(new zt(_e*fe.width/128,_e),new gn({map:P(fe),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}))},Z={},$=[],oe=[],Ae=ar([new _i(.225,28,10,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.62),new kr(.225,.225,.14,28,1,!0).rotateX(Math.PI/2).translate(0,0,-.07)]),Te=s(2907112,{roughness:.42,clearcoat:.55});for(let[me,_e,j]of[["A",-.62,-1.24],["B",0,-1.37],["C",.62,-1.24]]){let be=u(_e,j),fe=new Xt,Me=.01,I=new k(o(_e+Me,j,be)-o(_e-Me,j,be),o(_e,j+Me,be)-o(_e,j-Me,be),o(_e,j,be+Me)-o(_e,j,be-Me)).normalize().add(new k(0,0,1.6)).normalize();fe.position.set(_e,j,be),fe.quaternion.setFromUnitVectors(new k(0,0,1),I),fe.updateMatrix(),oe.push(new $s(.248,.034,8,32).applyMatrix4(fe.matrix));let b=new je(Ae,Te);b.position.z=.035,fe.add(b);let ne=new je(new _i(.34,8,6),new gn({visible:!1}));ne.userData.k=me,fe.add(ne),$.push(ne),t.add(fe),Z[me]={b,t:0}}t.add(new je(ar(oe),s(12075791)));let Pe=new Xt;Pe.rotation.y=Math.PI,t.add(Pe);{let me=p(d(1.7,1.25,.16),.1,.03);me.translate(0,-.12,.62),Pe.add(new je(me,s(15755816,{roughness:.5,clearcoat:.3})));let _e=[];for(let j=0;j<4;j++)_e.push(new kn(.36-.05*j,.022,.012).translate(0,-.46-.055*j,.751));Pe.add(new je(ar(_e),new yi({color:5905412,roughness:.9})))}t.add(new je(ar([-.82,.82].map(me=>new _i(.34,28,18).scale(1,.95,.8).translate(me,1.78,0))),new is({color:2907112,roughness:.25,clearcoat:1})));let De=new k(1.6,.5,0);{let me=new je(new $s(.14,.045,10,28),s(15227420));me.position.copy(De),t.add(me)}let D=14,te=.115,ee=new es(new _i(.05,10,7),new yi({color:14936042,metalness:1,roughness:.2}),D);ee.frustumCulled=!1,e.add(ee);let J=[],K=[],xe=new pt,se=new k,ye=new k,Re=()=>t.localToWorld(se.set(De.x+.02,De.y-.13,0));function He(me){if(t.updateMatrixWorld(),!J.length){let _e=Re();for(let j=0;j<D;j++)J[j]=new k(_e.x+j*.004,_e.y-j*te,_e.z),K[j]=J[j].clone()}for(let _e=0;_e<me;_e++){for(let j=1;j<D;j++){let be=J[j],fe=K[j];ye.copy(be).sub(fe).multiplyScalar(.965),fe.copy(be),be.add(ye),be.y-=.0045}for(let j=0;j<8;j++){J[0].copy(Re());for(let be=1;be<D;be++){ye.copy(J[be]).sub(J[be-1]);let fe=ye.length()||1e-4,Me=(fe-te)/fe*(be===1?1:.5);J[be].addScaledVector(ye,-Me),be>1&&J[be-1].addScaledVector(ye,Me)}for(let be=2;be<D;be++){let fe=t.worldToLocal(ye.copy(J[be])),Me=o(fe.x*.965,fe.y*.965,fe.z*.93);Me<1&&(fe.multiplyScalar(1/Math.max(Me,.4)),J[be].copy(t.localToWorld(fe)))}}}for(let _e=0;_e<D;_e++)ee.setMatrixAt(_e,xe.makeTranslation(J[_e].x,J[_e].y,J[_e].z));ee.instanceMatrix.needsUpdate=!0}let q;{let me=document.createElement("canvas");me.width=me.height=128;let _e=me.getContext("2d"),j=_e.createRadialGradient(64,64,4,64,64,62);j.addColorStop(0,"#0a164099"),j.addColorStop(.5,"#0a164044"),j.addColorStop(1,"#0a164000"),_e.fillStyle=j,_e.fillRect(0,0,128,128),q=new je(new zt(3.5,.6),new gn({map:new ni(me),transparent:!0,depthWrite:!1})),q.position.set(0,-2.32,-.6),q.renderOrder=-1,e.add(q)}{let me=C("Mopalu",.17,"#23306b");me.position.set(0,x+1.075,T+.004),t.add(me);for(let j in Z){let be=C(j,.17,"#dfe8ff");be.position.z=.146,Z[j].b.add(be)}let _e=C("Mopalu",.3,"#a33c0b");_e.position.set(0,.1,.755),Pe.add(_e)}let vt=me=>{z.forEach(_e=>{_e.opacity=_e.userData.op*(1-me)}),Pe.visible=me<=0,re.opacity=.38*(1-me),ie.visible=me<.98;for(let _e of z)_e.visible=me<.995};return{scene:e,dev:t,K:Z,hits:$,shell:h,lcdP:W,LW:_,LH:g,CX:0,CY:x+w,FZ:T,tela:E,corrente:He,abre:vt,som:q}}function gd(i,e){let t=new je(new zt(2,2),new _t({uniforms:{uA:{value:new Se(1,1)},uC:{value:new Se(.5,.36)},uT:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 vU;uniform vec2 uA,uC;uniform float uT;void main(){vec2 p=(vU-uC)*uA;float d=length(p)/min(1.,max(uA.x,.62)),px=fwidth(d);vec3 c=vec3(.498,.816,.949);for(int i=0;i<4;i++){float r=.30+float(i)*.145+.006*sin(uT*.8-float(i)*.9);c=mix(c,vec3(1.),smoothstep(px,-px,abs(d-r)-.026)*(.5-.12*float(i)));}
float x=vU.x*uA.x,y=vU.y,py=fwidth(y)*1.2,k=1.7/max(uA.x,.75);float a=.185+.028*sin(x*k*3.1+.6+uT*.25)+.014*sin(x*k*6.7-uT*.2),b=.095+.02*sin(x*k*3.6+2.6-uT*.2)+.01*sin(x*k*7.9);c=mix(c,vec3(.294,.553,.941),smoothstep(py,-py,y-a));c=mix(c,vec3(.137,.188,.42),smoothstep(py,-py,y-b));gl_FragColor=vec4(c,1.);}`}));t.frustumCulled=!1,t.renderOrder=-20;let n=md(i),s=new tn;s.add(t),ca=new Ut(26,1,.05,60),v=new k,v2=new k;let r=(()=>{let d=document.createElement("canvas");d.width=e.W,d.height=e.H;let p=d.getContext("2d",{willReadFrequently:!0});return p.drawImage(e.arte,0,0),[[0,1],[2,3]].map(_=>_.map(g=>{let[x,w,T]=e.quem.s1[g],[M,R,S,m]=e.sp[x],y=p.getImageData(M,R,S,m).data,O=[];for(let P=0;P<m;P++)for(let B=0;B<S;B++){let G=(P*S+B)*4;y[G+3]>200&&y[G]+y[G+1]+y[G+2]<215&&O.push([B+w+16,28-T-m+P])}return O}))})(),a=[".##.##.","#######","#######",".#####.","..###..","...#..."].flatMap((d,p)=>[...d].map((_,g)=>_==="#"?[g,p]:0).filter(Boolean)),l=0,o=0,c=0,u=-9,f=()=>{let d=n.dev.localToWorld(v.set(-n.LW/2,n.CY-n.LH/2,n.FZ-.05)).project(ca),p=d.x,_=d.y,g=n.dev.localToWorld(v2.set(n.LW/2,n.CY+n.LH/2,n.FZ-.05)).project(ca);return[p,_,g.x,g.y]},h=(d,p)=>{d==="A"?c=c%9+1:(d==="C"&&(c=0),u=p+1.6),n.K[d].t=p+.15};return{ativa:d=>d<.42,toca:d=>d<.2,fundo:t,mede(d){t.material.uniforms.uA.value.set(d.W/d.H,1),t.material.uniforms.uC.value.set(d.larg?.71:.5,d.larg?.52:.36),ca.aspect=d.W/d.H,ca.updateProjectionMatrix()},anda(d){let{t:p,vivo:_,W:g,H:x}=d,w=d.P,T=bt(.1,.4,w),M=bt(.27,.39,w),R=1-bt(.03,.16,w),S=d.larg;if(!(d.toque&&d.P<.2)){l+=o,o*=.93;let X=Math.round(l/(Math.PI*2))*Math.PI*2;Math.abs(o)<.002&&(l+=(X-l)*(_?.05:.2))}n.dev.rotation.set((.1+Math.sin(p*.9)*.03)*R,(l+(d.quieto?-.32:-.34+Math.sin(p*.7)*.2))*R,0),n.dev.position.y=Math.sin(p*1.3)*.04*R;for(let X in n.K){let U=n.K[X];U.b.position.z+=((U.t>p||U.s?-.085:.035)-U.b.position.z)*.4}let m=Math.tan(ca.fov*Math.PI/360),y=d.sec.topo||{c:0,f:1},O=S?Math.max(2.75/m,3.35/(m*ca.aspect)):Math.max(2.5/m/(y.f*.97),1.95/(m*ca.aspect)),P=Math.min(n.LH/2/m,n.LW/2/(m*ca.aspect))*.96,B=Math.exp(lt(Math.log(O),Math.log(P),T)),G=1-bt(.06,.24,w),N=S?O*m*ca.aspect*.42*G:0,F=S?0:-O*m*2*y.c*G;ca.position.set(-N,lt(0,n.CY,bt(0,.55,T))-F,n.FZ-.05+B),ca.lookAt(ca.position.x,ca.position.y,0),ca.updateMatrixWorld(),n.abre(M),(_||d.sujo)&&n.corrente(_?2:d.sujo>2?90:2);let V=p<u,z=Math.floor(p*(V?5:1.7))%2,L=r[V?1:0][z].map(([X,U])=>(U+(V&&z?-3:0))*32+X);if(V)for(let[X,U]of a)L.push((U+3)*32+X+21);n.tela(L,c),n.scene.updateMatrixWorld(),t.material.uniforms.uT.value=p,d.janela=f(),d.abre=M},caixa(d){let p=new En().setFromObject(n.shell),_=[1e9,1e9,-1e9,-1e9];for(let g=0;g<8;g++){v.set(g&1?p.max.x:p.min.x,g&2?p.max.y:p.min.y,g&4?p.max.z:p.min.z).project(ca);let x=(v.x+1)/2*d.W,w=(1-v.y)/2*d.H;_[0]=Math.min(_[0],x),_[1]=Math.min(_[1],w),_[2]=Math.max(_[2],x),_[3]=Math.max(_[3],w)}return _},fundoDe:d=>d.R.render(s,ca),desenha:d=>d.R.render(n.scene,ca),baixo(d,p){let _=p.mira(d,ca).intersectObjects([...n.hits,n.shell],!1)[0]?.object.userData.k;_&&(p.toque.k=_,n.K[_].s=1,h(_,p.t))},move(d,p,_){_.toque.k||(o=p*.009,l+=o)},toque(d,p){!p.toque&&p.mira(d,ca).intersectObject(n.lcdP)[0]&&(u=p.t+1.6)},solta(d,p){d.k&&(n.K[d.k].s=0),p.quieto&&(o=0)}}}var ki=k,ya=Se,_d=i=>i.map(([e,...t])=>[e,t.map(Rn)]),zx=_d([[0,"#6970ae"],[4.8,"#6970ae"],[5.8,"#a68fb6"],[6.6,"#f6c6a2"],[8,"#fff0d6"],[11,"#fffaf0"],[15,"#fff1d6"],[16.4,"#ffdca6"],[17.4,"#ffc18e"],[18.2,"#f7ac8c"],[18.9,"#c792a8"],[19.8,"#7a76b0"],[20.8,"#6970ae"],[24,"#6970ae"]]),kx=_d([[0,"#141b4a","#4a4c96"],[4.8,"#1a2256","#565399"],[6,"#6a7fc4","#ffc3a0"],[7.5,"#74c3ee","#ffeccf"],[10,"#6ec8f0","#d8f3fb"],[15,"#6ec8f0","#dcf4f6"],[16.8,"#7fb8e6","#ffe2b0"],[17.9,"#7a86cf","#ffb487"],[18.8,"#4f4f9f","#f78f86"],[19.8,"#262b6b","#8a62a4"],[20.8,"#141b4a","#4a4c96"],[24,"#141b4a","#4a4c96"]]),vd=(i,e)=>{let t=1;for(;t<i.length-1&&i[t][0]<e;)t++;let n=i[t-1],s=i[t],r=Math.max(0,Math.min(1,(e-n[0])/(s[0]-n[0])));return r=r*r*(3-2*r),n[1].map((a,l)=>a.map((o,c)=>o+(s[1][l][c]-o)*r))},Rt=(i,e=Vt)=>{let t=i.isTexture?i:i.getContext?new ni(i):new Yt(i);return t.colorSpace=Wn,t.generateMipmaps=!1,t.minFilter=t.magFilter=e,t.flipY=!1,t.needsUpdate=!0,t},or=(()=>{let i=new zn(new Uint8Array([0,0,0,255]),1,1);return i.needsUpdate=!0,i})(),Gi=()=>({uTempo:{value:0},uCor:{value:new ki(1,1,1)},uNoite:{value:0},uSol:{value:0},uOnda:{value:99},uOrig:{value:new ya(22,24.6)},uSomb:{value:new ya},uForca:{value:.35},uCeu1:{value:new ki},uCeu2:{value:new ki},uAstro:{value:new ki},uAsp:{value:new ya(1,1)},uFim:{value:new ki},uNev:{value:0},uPx:{value:1},uVento:{value:1},uToque:{value:new xt(0,0,-9,2.2)},uMolhado:{value:0},uCinza:{value:0},uNv:{value:new ki(1e4,2e4,0)},uLO:{value:new ya},uHor:{value:-1}}),xd=new ki,Zl=new ki;function lr(i,e,t={}){let[n]=vd(zx,e),[s,r]=vd(kx,e),a=e<5?1:e<6.5?1-(e-5)/1.5:e<17.2?0:e<19.4?(e-17.2)/2.2:1,l=Math.max(-1,Math.min(1,(e-12.5)/6)),o=t.cinza||0;i.uCor.value.set(...n),i.uCeu1.value.set(...s),i.uCeu2.value.set(...r),o&&(xd.set(...Rn(a>.6?"#4f598f":t.cor||"#a9b8cc")),i.uCor.value.lerp(xd,o*.62),Zl.set(...Rn(a>.6?"#1a2040":t.ceu||"#8fa3ba")),i.uCeu1.value.lerp(Zl,o*.8),Zl.set(...Rn(a>.6?"#343b66":t.ceu2||"#c3d0dc")),i.uCeu2.value.lerp(Zl,o*.8));let c=Math.max(a,o*(t.acende||0));i.uNoite.value=c,i.uSol.value=l,i.uFim.value.copy(i.uCeu2.value),i.uCinza.value=o;let u=Math.max(0,Math.cos(l*1.25));if(i.uSomb.value.set(l*1.25+.12,-.28-.3*(1-u)),i.uForca.value=(a>=1?.16:.4*(1-a)+.16*a)*(1-o*.75),a>.5){let p=Math.min(1,(a-.5)*2);i.uSomb.value.lerp(Gx,p*p)}let f=e>5.6&&e<18.9,h=f?(e-5.6)/13.3:((e<12?e+24:e)-18.9)/10.7,d=i.uAsp.value.x<1.1;return i.uAstro.value.set(d?.91:f?.5+.42*h:.86-.1*h,f?.42+.46*Math.sin(h*Math.PI):.76+.12*Math.sin(h*Math.PI),f?0:1),d&&(i.uAstro.value.y=Math.min(i.uAstro.value.y,.8)),a}var Gx=new ya(.35,-.35),ci=`
vec4 pix(sampler2D t,vec2 u,vec2 s){vec2 p=u*s,f=fwidth(p),i=floor(p+.5);p=i+clamp((p-i)/max(f,1e-4),-.5,.5);return texture2D(t,p/s);}
vec3 visor(vec3 c){float l=dot(c,vec3(.3,.59,.11));return mix(vec3(.13,.19,.22),vec3(.894,.925,.839),smoothstep(.28,.62,l));}
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}`,Ma=`
uniform vec3 uCor,uFim;uniform float uNoite,uOnda,uSol,uNev,uTempo;uniform sampler2D uLuz;uniform vec2 uOrig,uReg,uLO;uniform vec3 uNv;
/* a n\xE9voa do horizonte: some no c\xE9u o que est\xE1 longe da c\xE2mera */
vec3 nevoa(vec3 c,vec3 w){return mix(c,uFim,uNv.z*smoothstep(uNv.x,uNv.y,1./gl_FragCoord.w));}
/* de dia n\xE3o h\xE1 luz a somar, e com a cidade montada n\xE3o h\xE1 onda: sai antes, e o quadro fica leve */
vec3 acende(vec3 c,vec3 w,float sombra,float alto){if(uNoite<=0.)return c*uCor*sombra;vec3 p=texture2D(uLuz,(w.xz-uLO)/uReg).rgb*uNoite*alto;vec3 r=max(c*uCor*sombra,c*p*vec3(1.12,1.02,.92));return r+p*p*vec3(.10,.06,.03);}
vec3 onda(vec3 c,vec3 v,vec3 w){if(uOnda>1e3)return c;float d=distance(w.xz,uOrig)-uOnda;d+=(rnd(floor(w.xz*4.))-.5)*1.2;float k=smoothstep(0.,.35,-d);c=mix(v,c,k);return c+vec3(1.,.95,.7)*.5*smoothstep(1.4,0.,abs(d+.6))*step(.05,uOnda);}`;function cr(i){let e=new je(new zt(2,2),new _t({uniforms:i,depthTest:!0,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 vU;uniform vec3 uCeu1,uCeu2,uAstro;uniform vec2 uAsp;uniform float uNoite,uTempo,uOnda,uCinza,uHor;${ci}
void main(){vec2 p=vU*uAsp;float y=vU.y;vec3 c=uHor>-.5?mix(uCeu2,uCeu1,smoothstep(uHor,uHor+.55,y)):mix(mix(uCeu2,uCeu1,smoothstep(.3,.95,y)),mix(uCeu2,uCeu1,.72),smoothstep(.36,.0,y));
 vec2 g=floor(p*120.);float r=rnd(g);c+=step(.9965,r)*smoothstep(.35,.9,y)*uNoite*(1.-uCinza)*(.55+.45*sin(uTempo*2.+r*900.))*vec3(1.,.96,.8);
 float gr=uAsp.x<1.1?130.:90.;vec2 a=(floor(p*gr)+.5)/gr-uAstro.xy*uAsp;a*=uAsp.x<1.1?1.35:1.;float d=length(a);vec3 k=uAstro.z>.5?vec3(1.,.95,.76):vec3(1.,.93,.62);float m=step(d,.05);if(uAstro.z>.5)m*=1.-step(length(a-vec2(.02,.012)),.04);c+=(k*.22*smoothstep(.3,.04,d))*(1.-uCinza);c=mix(c,k,m*(1.-uCinza));
 gl_FragColor=vec4(mix(vec3(.894,.925,.839),c,smoothstep(2.,14.,uOnda)),1.);}`}));return e.frustumCulled=!1,e.renderOrder=5,e}function ur(i,e){let t=document.createElement("canvas");t.width=40,t.height=16;let n=t.getContext("2d"),s=(h,d,p,_,g)=>{n.fillStyle=g,n.fillRect(h,d,p,_)};s(4,8,32,6,"#fff"),s(8,5,12,4,"#fff"),s(11,2,8,4,"#fff"),s(20,4,10,5,"#fff"),s(2,10,36,3,"#fff"),s(4,13,32,1,"#c3d8f0"),s(2,12,3,1,"#c3d8f0"),s(20,8,10,1,"#e2eefa");let r=Rt(t,Mt);r.flipY=!0;let a=[],l=[],o=[],c=[];e.forEach(([h,d,p,_,g=0],x)=>{let w=Math.cos(g)*_/2,T=Math.sin(g)*_/2;a.push(h-w,d,p-T,h+w,d,p+T,h+w,d+_*.4,p+T,h-w,d+_*.4,p-T),l.push(0,0,1,0,1,1,0,1),o.push(h,h,h,h),c.push(x*4,x*4+1,x*4+2,x*4,x*4+2,x*4+3)});let u=new mt;u.setAttribute("position",new $e(a,3)),u.setAttribute("uv",new $e(l,2)),u.setAttribute("aF",new $e(o,1)),u.setIndex(c);let f=new je(u,new _t({uniforms:{...i,uN:{value:r}},transparent:!0,depthWrite:!1,side:nn,vertexShader:"attribute float aF;varying vec2 vU;uniform float uTempo,uVento;void main(){vU=uv;vec3 p=position;p.x+=sin(uTempo*.05+aF)*2.5;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 vU;uniform sampler2D uN;uniform vec3 uCeu2,uCor;uniform float uOnda,uNoite;void main(){vec4 t=texture2D(uN,vU);if(t.a<.5)discard;gl_FragColor=vec4(mix(t.rgb*uCor,uCeu2,.25+.45*uNoite),smoothstep(10.,24.,uOnda)*(.92-.3*uNoite));}"}));return f.frustumCulled=!1,f.renderOrder=-5,f}var an=()=>({p:[],c:[],a:[],k:[],i:[],n:0}),Jt=(i,e,t,n,s)=>{for(let a=0;a<4;a++){i.p.push(e[a][0],e[a][1],e[a][2]);let l=t.length===4?t[a]:t;i.c.push(l[0],l[1],l[2]),i.a.push(n[0],n[1],n[2],n[3]||0),i.k.push(s[0],s[1])}let r=i.n;i.i.push(r,r+1,r+2,r,r+2,r+3),i.n+=4};function us(i,e,t,n,s,r,a,l,o,c,u){let[f,h,d,p,_]=e.sp[t],g=e.W,x=e.H,w=[[f,h+p],[f+d,h+p],[f+d,h],[f,h]].map(([M,R])=>[M/g,R/x,0]),T=M=>M.map(R=>R.map(S=>S/16));e.rgb??(e.rgb=e.cores.map(M=>Rn("#"+M))),l?Jt(i,T([[n,s+a,r],[n+d,s+a,r],[n+d,s+a,r-p],[n,s+a,r-p]]),w,c,[5,o]):(Jt(i,T([[n,s,r],[n+d,s,r],[n+d,s+p,r],[n,s+p,r]]),w,c,[0,o]),u&&Jt(i,T([[n,s,r-a],[n+d,s,r-a],[n+d,s+p,r-a],[n,s+p,r-a]]),w,c,[6,o]));for(let M=0;M<_.length;M+=5){let R=_[M],S=_[M+1],m=_[M+2],y=_[M+3],O=e.rgb[_[M+4]],P,B;if(l){let G=r-p+S,N=z=>r-p+z,F=s,V=s+a;if(R===0)continue;R===3?(P=[[n+m,F,G+1],[n+y,F,G+1],[n+y,V,G+1],[n+m,V,G+1]],B=4):R===1?(P=[[n+S,F,N(m)],[n+S,F,N(y)],[n+S,V,N(y)],[n+S,V,N(m)]],B=2):(P=[[n+S+1,F,N(y)],[n+S+1,F,N(m)],[n+S+1,V,N(m)],[n+S+1,V,N(y)]],B=3)}else{let G=s+p;if(R===3)continue;R===0?(P=[[n+m,G-S,r],[n+y,G-S,r],[n+y,G-S,r-a],[n+m,G-S,r-a]],B=1):R===1?(P=[[n+S,G-y,r-a],[n+S,G-y,r],[n+S,G-m,r],[n+S,G-m,r-a]],B=2):(P=[[n+S+1,G-y,r],[n+S+1,G-y,r-a],[n+S+1,G-m,r-a],[n+S+1,G-m,r]],B=3)}Jt(i,T(P),O,c,[B,o])}}var Pn=i=>{let e=new mt;return e.setAttribute("position",new $e(i.p,3)),e.setAttribute("aC",new $e(i.c,3)),e.setAttribute("aA",new $e(i.a,4)),e.setAttribute("aK",new $e(i.k,2)),e.setIndex(i.i),e},Jl=`
uniform float uMonta,uFora,uVento;uniform vec4 uToque;
float mola(float k){k=clamp(k,0.,1.);return 1.-pow(2.,-8.*k)*cos(k*9.5);}
vec3 nasce(vec3 p,vec4 a,float tipo){float k=uMonta*1.25-a.z,m=mola(k/.25),q=smoothstep(0.,.02,k),s=1.-smoothstep(0.,.1,uFora*1.25-a.z);m*=s;q*=smoothstep(0.,.05,s);
 p.xz=a.xy+(p.xz-a.xy)*mix(.6,1.,m)*q;float y=p.y-a.w;y=y*(.25+.75*m)*q+(1.-m)*2.4*q*step(.5,s);
 if(tipo>.5&&tipo<1.5)p.x+=(sin(uTempo*(.9+uVento*.2)+a.x*1.7+a.y)*.05+sin(uTempo*2.3+a.y*2.)*.02+(uVento-1.)*.05)*y*.6*uVento;
 float d=distance(a.xy,uToque.xy),t=uTempo-uToque.z;if(d<uToque.w&&t>0.&&t<1.1){float h=t/1.1;y=y*(1.+.22*sin(h*18.)*exp(-h*5.))+abs(sin(h*6.28))*.5*exp(-h*3.5);}
 p.y=a.w+y;return p;}`,Si=(i,{vert:e,decl:t="",defs:n={}})=>new _t({uniforms:i,defines:n,side:nn,vertexShader:`attribute vec3 aC;attribute vec4 aA;attribute vec2 aK;varying vec3 vC,vW;varying vec2 vK;varying float vH,vY;uniform float uTempo;${t}
void main(){vC=aC;vK=aK;vH=fract(aA.x*3.7+aA.y*1.3);vec3 p=position;vY=p.y-aA.w;${e}}`,fragmentShader:`varying vec3 vC,vW;varying vec2 vK;varying float vH,vY;uniform sampler2D uArte,uGlow;uniform vec2 uTam;${ci}${Ma}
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
}`}),zu=(i,e)=>new _t({uniforms:i,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:hu,stencilZPass:uu,side:nn,vertexShader:`attribute vec3 aC;attribute vec4 aA;attribute vec2 aK;varying vec2 vU;varying vec3 vW;uniform vec2 uSomb;uniform float uTempo;${Jl}
void main(){vU=aC.xy;vec3 p=nasce(position,aA,aK.y);p.xz+=uSomb*(p.y-aA.w);p.y=aA.w+.04;vW=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 vU;varying vec3 vW;uniform sampler2D uArte;uniform float uForca,uOnda;uniform vec2 uOrig,uReg;uniform vec3 uNv;void main(){if(texture2D(uArte,vU).a<.5||${e?"vW.x<0.||vW.x>uReg.x||vW.z<0.||vW.z>uReg.y||":""}distance(vW.xz,uOrig)>uOnda)discard;gl_FragColor=vec4(.10,.12,.32,uForca*(1.-uNv.z*smoothstep(uNv.x,uNv.y,1./gl_FragCoord.w)));}`}),Vx=[[[.45,.74,.36],[.27,.44,.27],[.62,.42,.27],[.5,.33,.22]],[[.95,.86,.62],[.8,.68,.44],[.86,.74,.5],[.78,.64,.42]],[[.93,.97,1],[.72,.8,.9],[.56,.56,.62],[.44,.44,.52]],[[.36,.33,.38],[.24,.21,.26],[.3,.27,.32],[.2,.18,.22]],[[.42,.3,.52],[.24,.18,.34],[.27,.22,.36],[.17,.14,.25]],[[.96,.93,.86],[.72,.66,.58],[.55,.4,.3],[.46,.33,.25]],[[.76,.71,.36],[.5,.45,.24],[.62,.42,.27],[.5,.33,.22]],[[.93,.96,.98],[.7,.78,.84],[.62,.42,.27],[.5,.33,.22]]];function bi(i,e,t,n,s={}){let r=new Xt,{w:a,h:l}=t,o={G:r,w:a,h:l},c=s.cx??a/2,u=s.cz??l/2,f=s.raio??Math.hypot(a,l)/2,h=6,d=document.createElement("canvas");d.width=a*h,d.height=l*h;let p=d.getContext("2d");p.fillStyle="#000",p.fillRect(0,0,d.width,d.height),p.globalCompositeOperation="lighten";let _=document.createElement("canvas");_.width=d.width,_.height=d.height;let g=_.getContext("2d");g.fillStyle="#fff",g.fillRect(0,0,_.width,_.height),g.filter="blur(3px)";let x=(L,X,U,W,re=1)=>{L*=h,X*=h,U*=h;let ie=p.createRadialGradient(L,X,0,L,X,U);ie.addColorStop(0,W),ie.addColorStop(.35,W+"c8"),ie.addColorStop(.7,W+"50"),ie.addColorStop(1,W+"00"),p.globalAlpha=re,p.fillStyle=ie,p.fillRect(L-U,X-U,U*2,U*2)},w=an(),T=an(),M=[],R=t.inst;o.postes=[];for(let L=0;L<R.length;L+=7)M.push(R.slice(L,L+7));M.sort((L,X)=>X[3]-L[3]);for(let[L,X,U,W,re,ie,ce]of M){let Y=X-(s.dx||0)*16,E=W-(s.dz||0)*16,C=e.sp[L][2],Z=e.sp[L][3],$=(Y+C/2)/16,oe=ce===1?Math.round(E/16):E/16-re/32,Ae=Math.min(1,Math.hypot($-c,(oe-u)*1.1)/f+(s.atraso?.($,oe)||0)),Te=(s.alto||0)+(t.degraus?Math.floor(U/48)*3:0),Pe=[$,oe,Ae*.94+Math.abs(Math.sin($*12.9+oe*78.2)*43758)%1*.05,Te],De=U+(s.alto||0)*16;if(us(w,e,L,Y,De,E,re,ie,ce,Pe,s.verso),ce===2&&(o.postes.push([$,De/16+Z/16-.45,E/16+.1]),x($,E/16+.2,4.6,"#ffcf8c")),C>45&&!ie&&Z>45&&C<72&&!s.semPorta&&x($,E/16+.5,3.4,"#ffc27a",.95),g.fillStyle=C>45?"#0009":"#0007",ie||g.fillRect(Y/16*h-1,(E-re)/16*h-1,C/16*h+2,re/16*h+3),ie)continue;let D=Math.max(1,Math.ceil(re/9)),[te,ee]=e.sp[L],J=[[te,ee+Z],[te+C,ee+Z],[te+C,ee],[te,ee]].map(([K,xe])=>[K/e.W,xe/e.H,0]);for(let K=0;K<D;K++){let xe=E-(D>1?re*K/(D-1):re/2);Jt(T,[[Y,De,xe],[Y+C,De,xe],[Y+C,De+Z,xe],[Y,De+Z,xe]].map(se=>se.map(ye=>ye/16)),J,Pe,[0,ce])}}for(let L of s.pocas||[])x(...L);if(s.solta){p.globalCompositeOperation="source-over",p.globalAlpha=1,p.fillStyle="#000";for(let L of[[0,0,d.width,1],[0,d.height-1,d.width,1],[0,0,1,d.height],[d.width-1,0,1,d.height]])p.fillRect(...L)}e.tArte??(e.tArte=Rt(e.arte)),e.tLuz??(e.tLuz=e.luzImg?Rt(e.luzImg):Hx());let S=o.U={...i,uMonta:{value:s.pronta?1:0},uFora:{value:0},uRaio:{value:999},uBuraco:{value:-1},uReg:{value:new Se(a,l)},uLuz:{value:Rt(d)},uAO:{value:Rt(_)},uArte:{value:e.tArte},uGlow:{value:e.tLuz},uTam:{value:new Se(e.W,e.H)},uGanho:{value:s.ganho||1},uChao:{value:Rt(n)},uCT:{value:new Se(n.width,n.height)},uLados:{value:Vx[s.lado||0].map(L=>new k(...L))},uCen:{value:new Se(c,u)}},m="vW=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);",y=o.cidade=new je(Pn(w),Si(S,{decl:Jl,vert:"p=nasce(p,aA,aK.y);"+m}));y.renderOrder=1;let O=Pn(T),P=o.sombra=new je(O,zu(S,!s.inteira));P.renderOrder=3;let B=an(),G=s.alto||0,N=s.fundo??-2.2,F=(L,X,U,W,re,ie=U,ce=W,Y=t.hq||l)=>Jt(B,[[L,re,W],[X,re,W],[X,re,U],[L,re,U]],[[L/a,ce/Y,re],[X/a,ce/Y,re],[X/a,ie/Y,re],[L/a,ie/Y,re]],[0,0,0],[0,0]),V=(L,X,U)=>Jt(B,L,[0,0,X],[0,0,0],[U,0]);if(t.degraus){let L=t.hq=t.degraus.at(-1)[1]+4,X=0,U=t.degraus;o.nivel=[],U.forEach(([W,re,ie],ce)=>{let Y=W-2*ce-2,E=re-2*ce-2;o.nivel.push([Y,E,ie]),F(1,a-1,Y,E,ie,W,re,64);let C=ce<U.length-1?U[ce+1][2]:N;ce<U.length-1?Jt(B,[[1,C,E],[a-1,C,E],[a-1,ie,E],[1,ie,E]],[[1/a,(re+2)/64,0],[(a-1)/a,(re+2)/64,0],[(a-1)/a,re/64,0],[1/a,re/64,0]],[0,0,0],[4,0]):V([[1,N,E],[a-1,N,E],[a-1,ie,E],[1,ie,E]],ie,1),V([[1,N,Y],[1,N,E],[1,ie,E],[1,ie,Y]],ie,2),V([[a-1,N,E],[a-1,N,Y],[a-1,ie,Y],[a-1,ie,E]],ie,3)}),V([[a-1,N,0],[1,N,0],[1,U[0][2],0],[a-1,U[0][2],0]],U[0][2],1)}else if(!t.q&&s.inteira)F(0,a,0,l,0);else if(!t.q)F(0,a,0,l,0),V([[0,N,l],[a,N,l],[a,0,l],[0,0,l]],0,1),V([[0,N,0],[0,N,l],[0,0,l],[0,0,0]],0,2),V([[a,N,l],[a,N,0],[a,0,0],[a,0,l]],0,3);else{let L=t.q,X=(U,W)=>{if(U<0||W<0||U>=a||W>=l)return-9;let re=L.charCodeAt(W*a+U)-48;return s.altura(re)};o.al=X;for(let U=0;U<l;U++){for(let W=0;W<a;){let re=X(W,U);if(re<-5){W++;continue}let ie=W+1;for(;ie<a&&X(ie,U)===re;)ie++;F(W,ie,U,U+1,re),W=ie}for(let W=0;W<a;){let re=X(W,U),ie=X(W,U+1);if(re<.1||ie>=re){W++;continue}let ce=W+1;for(;ce<a&&X(ce,U)===re&&X(ce,U+1)===ie;)ce++;let Y=Math.max(ie,N);V([[W,Y,U+1],[ce,Y,U+1],[ce,re,U+1],[W,re,U+1]],re,1),W=ce}}for(let U=0;U<a;U++)for(let W of[-1,1])for(let re=0;re<l;){let ie=X(U,re),ce=X(U+W,re);if(ie<.1||ce>=ie){re++;continue}let Y=re+1;for(;Y<l&&X(U,Y)===ie&&X(U+W,Y)===ce;)Y++;let E=Math.max(ce,N),C=W>0?U+1:U;V(W<0?[[C,E,re],[C,E,Y],[C,ie,Y],[C,ie,re]]:[[C,E,Y],[C,E,re],[C,ie,re],[C,ie,Y]],ie,W<0?2:3),re=Y}}let z=o.base=new je(Pn(B),new _t({uniforms:S,side:s.verso?nn:ii,vertexShader:"attribute vec3 aC;attribute vec2 aK;varying vec3 vW,vC;varying float vF;void main(){vW=position;vC=aC;vF=aK.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vW,vC;varying float vF;uniform sampler2D uChao,uAO;uniform float uGanho,uMonta,uRaio,uBuraco,uMolhado;uniform vec2 uCT,uCen;uniform vec3 uLados[4];${ci}${Ma}
void main(){vec3 c;float s=1.,k=floor(vF+.5),t=floor(uTempo*2.),dc=distance(vW.xz,uCen)+(rnd(floor(vW.xz*2.))-.5)*1.5;if(dc>uRaio||dc<uBuraco)discard;vec3 em=vec3(0.);
 if(k<.5||k>3.5){c=min(pix(uChao,vC.xy,uCT).rgb*uGanho,vec3(1.));if(k<.5){float ao=texture2D(uAO,vW.xz/uReg).r;s=mix(1.,ao,.55*smoothstep(.2,.7,uMonta)*(1.-smoothstep(.2,1.,uFimA())));}else s=.9;
  if(c.b>.7&&c.r<.4){vec2 q=floor(vW.xz*vec2(4.,8.));float o=sin(q.x*.7+q.y*1.9+t*.8)*sin(q.y*2.7-t*.35);c+=vec3(.2,.2,.14)*step(.82,o);}
  if(c.r>.85&&c.g<.55&&c.b<.25)em=c*(.75+.25*sin(uTempo*2.+floor(vW.x*4.)));
  if(uMolhado>0.&&k<.5){float n=rnd(floor(vW.xz*.5)+3.);c*=1.-.16*uMolhado;vec2 cel=floor(vW.xz*1.6),f=fract(vW.xz*1.6)-.5;float a=fract(uTempo*1.3+rnd(cel)*7.),r=length(floor(f*14.)/14.);c+=.22*uMolhado*step(abs(r-a*.45),.05)*(1.-a)*step(.35,rnd(cel+floor(uTempo*1.3+rnd(cel)*7.)));}}
 else{vec2 q=floor(vec2(k>1.5?vW.z:vW.x,vC.z-vW.y)*16.);float d=q.y,r=rnd(floor(q/vec2(2.,1.))),b=4.+floor(rnd(vec2(floor(q.x/3.),7.))*4.);c=d<b?uLados[0]:d<b+1.?uLados[1]:mix(uLados[2],uLados[3],step(16.+floor(sin(q.x*.09)*3.),d));if(d>b+1.&&r>.95)c*=.84;if(d>b+1.&&r<.03)c*=1.25;if(d<b&&r>.9)c*=1.1;s=k<1.5?.97:.78;s*=mix(1.,.72,smoothstep(0.,36.,d));}
 vec3 f=acende(c,vW,s,k<.5?1.:.35);f=max(f,em);f=mix(f,uFim,uNev*smoothstep(12.,-14.,vW.z-uReg.y*.5));gl_FragColor=vec4(onda(nevoa(f,vW),vec3(.894,.925,.839),vW),1.);}`.replace("void main()",`float uFimA(){return 0.;}
void main()`)}));z.renderOrder=2,r.add(y,P,z);for(let L of r.children)L.geometry.computeBoundingSphere(),L.geometry.boundingSphere.radius+=6;return o.lib=()=>{for(let L of r.children)L.geometry.dispose(),L.material.dispose();S.uLuz.value.dispose(),S.uAO.value.dispose()},o}var yd,Hx=()=>yd??(yd=(()=>{let i=new zn(new Uint8Array(4),1,1);return i.needsUpdate=!0,i})());function Vi(i,e,t,n={}){let s=t.length,r=an(),a=t.map(()=>new xt),l=t.map(()=>new xt(0,1,1,0)),o=t.map((d,p)=>({nome:d,i:p,x:0,y:0,z:0,ry:0,q:0,sx:1,sy:1,ve:!0,sombra:1,vira:1,alto:0}));t.forEach((d,p)=>e.quem[d].forEach(([_,g,x,w],T)=>{let M=n.fino?.[d]??6;us(r,e,_,g,x,3,M,0,0,[p,T,0,0],1),w>=0&&us(r,e,w,g-1,x-1,3-M*.5,1,0,7,[p,T,0,0],1)})),e.tArte??(e.tArte=Rt(e.arte));let c={...i,uBorda:{value:1},uP:{value:a},uQ:{value:l},uArte:{value:e.tArte},uGlow:{value:or},uTam:{value:new Se(e.W,e.H)},uLuz:n.luz||{value:or},uReg:n.reg||{value:new Se(1,1)}};c.uGlow={value:(()=>{let d=new zn(new Uint8Array(4),1,1);return d.needsUpdate=!0,d})()};let u=new je(Pn(r),Si(c,{decl:`uniform float uBorda;uniform vec4 uP[${s}],uQ[${s}];`,vert:"int i=int(aA.x+.5);vec4 P=uP[i],Q=uQ[i];float s=Q.w*(aK.y>6.5&&aK.y<7.5?uBorda:1.)*step(abs(aA.y-Q.x),.5);p*=vec3(Q.y,Q.z,1.)*s;float a=cos(P.w),b=sin(P.w);p=vec3(p.x*a+p.z*b,p.y,p.z*a-p.x*b)+P.xyz;vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);"}));u.frustumCulled=!1,u.renderOrder=1;let f=new es(new zr(.5,12).rotateX(-Math.PI/2),new gn({color:1317448,transparent:!0,opacity:.3,depthWrite:!1}),s);f.frustumCulled=!1,f.renderOrder=4;let h=new pt;return{V:c,malha:u,sombra:f,atores:o,por:d=>o.filter(p=>p.nome===d),grava(){for(let d of o){a[d.i].set(d.x,d.y+d.alto,d.z,d.ry),l[d.i].set(d.q,d.sx*(d.espelha?d.vira:1),d.sy,d.ve?1:0);let p=d.ve&&d.sombra?d.sombra*(1-Math.min(.7,d.alto*.3)):0;h.makeScale(p,1,p*.55),h.setPosition(d.x,d.y+.05,d.z+.02),f.setMatrixAt(d.i,h)}f.instanceMatrix.needsUpdate=!0}}}function $l(i,e,t){let n=(r,a)=>r>=0&&a>=0&&r<e&&a<t&&i[a*e+r]===".",s=(r,a)=>{r=Math.floor(r),a=Math.floor(a);for(let l=0;l<7;l++)for(let o=-l;o<=l;o++)for(let c=-l;c<=l;c++)if(Math.max(Math.abs(c),Math.abs(o))===l&&n(r+c,a+o))return[r+c,a+o]};return{L:n,perto:s,rota(r,a,l,o){let c=s(r,a),u=s(l,o);if(!c||!u)return[];let f=new Int32Array(e*t).fill(-1),h=c[1]*e+c[0],d=u[1]*e+u[0],p=[h];f[h]=h;for(let g=0;g<p.length&&f[d]<0;g++){let x=p[g],w=x%e,T=x/e|0;for(let[M,R]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){let S=w+M,m=T+R,y=m*e+S;n(S,m)&&f[y]<0&&(!M||!R||n(w+M,T)&&n(w,T+R))&&(f[y]=x,p.push(y))}}if(f[d]<0)return[];let _=[];for(let g=d;g!==h;g=f[g])_.push([g%e+.5,(g/e|0)+.72]);return _.reverse()}}}function Sa(i,e,t){let n=i.rota?.[0];if(!n)return!0;let s=n[0]-i.x,r=n[1]-i.z,a=Math.hypot(s,r),l=t*e;return a<=l?(i.x=n[0],i.z=n[1],i.rota.shift()):(i.x+=s/a*l,i.z+=r/a*l),Math.abs(s)>.08&&(i.vira=s>0?1:-1),i.anda=!0,!i.rota.length}function ui(i,e,t,n=1){i.alto=t?Math.abs(Math.sin((t-e)*7))*.55:i.anda?Math.abs(Math.sin(e*7+i.i))*.07:0,i.q=(t?2:0)+Math.floor(e*(t?6:i.anda?5:1.7)+i.i*.37)%2,i.ry=i.vira*.28*n}function Hi(i,e,t){let n=[],s=[];for(let[o,c,u,f,h]of e)n.push(o,c,u),s.push(f,h??Math.random());let r=new mt;r.setAttribute("position",new $e(n,3)),r.setAttribute("aT",new $e(s,2));let a={...i,uPet:{value:new k(1,.72,.82)},uPetN:{value:1},uNeve:{value:0},uFum:{value:1},uLar:{value:t||40},uPronto:{value:1},uFogo:{value:0},uFogoL:{value:new k(20,10,-5)}},l=new ts(r,new _t({uniforms:a,transparent:!0,depthWrite:!1,blending:Qo,blendSrc:jo,blendDst:aa,vertexShader:`attribute vec2 aT;varying vec2 vT;varying vec3 vC;varying float vA;uniform vec3 uFogoL;uniform vec2 uAsp;uniform float uFogo,uTempo,uNoite,uPx,uPetN,uNeve,uFum,uLar,uVento,uPronto;float rn(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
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
 else{float a=(step(d,.4)+.4*max(0.,1.-d))*vA;vec3 c=vT.y<.34?vec3(.5,.88,1.):vT.y<.67?vec3(.75,.6,1.):vec3(.55,1.,.78);gl_FragColor=vec4(c*a,0.);}}`}));return l.frustumCulled=!1,l.renderOrder=6,l.v=a,l}function Md(i,e,t,n=420){let s=[],r=[];for(let c=0;c<n;c++){let u=Math.random()*(e+8)-4,f=Math.random()*18,h=Math.random()*(t+8)-4,d=Math.random();s.push(u,f,h,u,f,h),r.push(0,d,1,d)}let a=new mt;a.setAttribute("position",new $e(s,3)),a.setAttribute("aP",new $e(r,2));let l={...i,uQ:{value:0}},o=new Ur(a,new _t({uniforms:l,transparent:!0,depthWrite:!1,vertexShader:"attribute vec2 aP;uniform float uTempo,uVento,uQ;varying float vA;void main(){vec3 p=position;float l=.9+aP.y*.7;p.y=mod(p.y-uTempo*(17.+aP.y*7.),18.)+aP.x*l;p.x+=(p.y-6.)*-.12*(uVento*uVento);vA=step(aP.y,uQ)*(.25+.5*aP.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float vA;uniform vec3 uCor;void main(){if(vA<.01)discard;gl_FragColor=vec4(mix(vec3(.75,.86,1.),uCor,.25),vA);}"}));return o.frustumCulled=!1,o.renderOrder=7,o.v=l,o}function hr(){let i=document.createElement("canvas");i.width=9,i.height=8;let e=i.getContext("2d");[".##.##.","#######","#######",".#####.","..###..","...#..."].forEach((a,l)=>[...a].forEach((o,c)=>{o==="#"&&(e.fillStyle=(c===1||c===2)&&l===1?"#ffd3dc":"#ff5f7c",e.fillRect(c+1,l+1,1,1))}));let t=new ni(i);t.magFilter=Mt,t.generateMipmaps=!1,t.minFilter=Vt;let n=new Dr(new Ws({map:t,transparent:!0,depthTest:!1,toneMapped:!1}));n.visible=!1,n.renderOrder=8;let s=-9,r=null;return n.de=(a,l)=>{s=l,r=a},n.anda=(a,l=1)=>{let o=a-s;if(n.visible=!!r&&o<1.3&&o>=0,!n.visible)return;n.position.set(r.x,r.y+1.9*l+o*1.1,r.z);let c=(o<.2?o*5:1)*l;n.scale.set(.85*c,.76*c,1),n.material.opacity=o>.8?1-(o-.8)*2:1},n}var Ql=["verao","outono","inverno","primavera"],Kl=2,ba=2,Sd={porto:[62,122],coqueiros:[104,114],vulcao:[138,118],flores:[166,116],gelada:[58,156],piratas:[96,158],estrelas:[132,158]},Wx=[[-3,-78,37,34],[-40,-86,33,25],[30,-98,34,21],[-24,-58,17,10],[66,-112,30,14],[-74,-78,28,16]],In=(i,e)=>{let t=0;for(let[n,s,r,a]of Wx){let l=Math.hypot(i-n,(e-s)*1.1)/r;l<1&&(t=Math.max(t,a*Math.pow(1-l,1.25)*(1+.16*Math.sin(i*.31+e*.17)*Math.sin(e*.27-i*.12))+(Je(i,e)-.5)*1.1))}return Math.max(0,Math.round(t/1.1)*1.1)},bd,fr=()=>bd??(bd=Promise.all([rn("entorno",1),li("entorno-chao"),li("entorno-mapa"),li("entorno-ilhas")]).then(([i,e,t,n])=>{let s=document.createElement("canvas");s.width=i.ks.length,s.height=4;let r=s.getContext("2d");return r.imageSmoothingQuality="high",r.drawImage(e,0,0,s.width,4),{D:i,chao:Rt(e,Mt),mapa:Rt(t,Mt),media:Rt(s,Mt),ilhas:Rt(n),IW:n.width,IH:n.height}}));function dr(i,e,t="mundo",n={}){let s=e.D.ks.length,r={...i,uLuz:i.uLuz||{value:or},uReg:i.uReg||{value:new Se(1,1)},uMapa:{value:e.mapa},uAz:{value:e.chao},uMed:{value:e.media},uS:{value:new k(3,3,1e4)},uGanho:{value:1}},a=new zt(900,900).rotateX(-Math.PI/2),l=new je(a,new _t({uniforms:r,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:`varying vec3 vW;uniform sampler2D uMapa,uAz,uMed;uniform vec3 uS;uniform float uMolhado;${ci}${Ma}
float qual(vec2 t){${t==="terra"?`float z=t.y-${ba}.-(${n.z1.toFixed(1)});return z<0.?0.:z<14.+floor(1.6*sin(t.x*.3)+sin(t.x*.13))?6.:9.;`:t==="rua"?`float z=t.y-${n.z.toFixed(1)};return z<0.||z>3.?0.:z<1.||z>2.?11.:1.;`:`if(t.y>83.)return 3.;if(t.x>175.)t.x=175.;if(t.x>=0.&&t.y>=0.)return floor(texture2D(uMapa,(t+.5)/vec2(176.,84.)).r*255./8.+.5);
 if(t.y<46.)return 0.;if(t.y<47.)return 1.;if(t.y<49.)return 7.;float s=63.+floor(1.3*sin(t.x*.45)+.8*sin(t.x*.17+1.)+.5);return t.y<s?6.:t.y<s+1.?8.:t.y<s+6.?9.:3.;`}}
void main(){vec2 m=vW.xz+vec2(${Kl}.,${ba}.);${t==="rua"?"":t==="terra"?`float b=1.5*sin(vW.z*.4)+sin(vW.z*.9);if(vW.x>(${n.x1.toFixed(1)})+floor(b)||vW.z>(${n.z1.toFixed(1)})&&(abs(vW.x-(${n.x0.toFixed(1)}))<22.||vW.x>30.||vW.z>(${n.z1.toFixed(1)})+18.+floor(1.6*sin(floor(vW.x)*.3)+sin(floor(vW.x)*.13)+sin(floor(vW.x)*.9))))discard;`:"if(m.x>2.&&m.x<42.&&m.y>2.&&m.y<40.)discard;"}
 vec2 t=floor(m),f=fwidth(m)*16.;float k=qual(t),r=uS.z>1e3||distance(vW.xz,vec2(20.,20.))+(rnd(t)-.5)*2.<uS.z?uS.y:uS.x,l=smoothstep(.7,2.4,max(f.x,f.y));
 vec2 q=floor(fract(m/2.)*32.);vec3 c=mix(texture2D(uAz,(vec2(k*32.,r*32.)+q+.5)/vec2(${s*32}.,128.)).rgb,texture2D(uMed,(vec2(k,r)+.5)/vec2(${s}.,4.)).rgb,l);
 if(k==0.)c*=.96+.075*rnd(floor(m/5.)+3.);
 if(k==3.||k==9.){vec2 p=floor(vW.xz*vec2(1.6,3.2));float o=sin(p.x*.35+p.y*1.3+floor(uTempo*2.5)*.35)*sin(p.y*.61-floor(uTempo*2.5)*.21+p.x*.07);c+=vec3(.04,.055,.05)*step(.25,sin(vW.z*.35+sin(vW.x*.11)*2.+uTempo*.25));c+=vec3(.42,.36,.24)*step(.93,o)*step(.55,rnd(floor(p/vec2(3.,1.))));}
 c*=1.-.16*uMolhado;vec3 a=acende(c,vW,1.,1.);gl_FragColor=vec4(onda(nevoa(a,vW),vec3(.894,.925,.839),vW),1.);}`}));return l.frustumCulled=!1,l.renderOrder=2,l.V=r,l}function wa(i,e,t,n,s,r,a,l,o){let c=e.D,u=c.tipos[n],f=u[t],[,,h,d,p]=c.sp[f],_=u[4],g=e.lon??(e.lon={W:c.W,H:c.H,cores:c.cores,sp:c.sp.map(x=>[...x.slice(0,4),[]])});return us(i,o&&p.length?c:g,f,Math.round(s*16+u[7]),Math.round(a*16)+u[8],Math.round(r*16),_,u[6],u[5],l,o&&!u[6]),[h,d,u[8],_,u[6],u[5],f]}function wd(i,e,t,n){let s=e.D,r=Ql.indexOf(t),a=new Xt,l=an(),o=an(),c=an(),u=an(),f=n.D,h=3,d=[-14,-14],p=[160,106],_=document.createElement("canvas");_.width=p[0]*h,_.height=p[1]*h;let g=_.getContext("2d");g.fillRect(0,0,_.width,_.height),g.globalCompositeOperation="lighten";let x=(E,C,Z,$)=>{E=(E-d[0])*h,C=(C-d[1])*h,Z*=h;let oe=g.createRadialGradient(E,C,0,E,C,Z);oe.addColorStop(0,$),oe.addColorStop(.35,$+"c8"),oe.addColorStop(.7,$+"50"),oe.addColorStop(1,$+"00"),g.fillStyle=oe,g.fillRect(E-Z,C-Z,Z*2,Z*2)};for(let E of n.postes)x(E[0],E[2]+.1,4.6,"#ffcf8c");let w=[],T=(E,C)=>Math.hypot(Math.max(0,-E,E-40),Math.max(0,-C,C-38)),M=(E,C)=>rt(.3+Math.hypot(E-20,C-20)/150,0,1),R=(E,C,Z,$,oe,Ae,Te,Pe,De)=>{let[D,te,ee,J]=Z.sp[C],K=$-ee/2/16;Jt(E,[[K,De,Ae],[K+ee/16,De,Ae],[K+ee/16,De+J/16,Ae],[K,De+J/16,Ae]],[[D,te+J],[D+ee,te+J],[D+ee,te],[D,te]].map(([xe,se])=>[xe/Z.W,se/Z.H,0]),Te,[0,Pe])},S=f.inst,m=null;for(let E=0;E<S.length-14&&!m;E+=7)S[E+6]===1&&S[E+13]===1&&S[E+20]===1&&f.sp[S[E]][3]>22&&(m=[0,7,14].map(C=>S.slice(E+C,E+C+7)));let y=m[0][1]+f.sp[m[0][0]][2]/2,O=m[0][3],P=(E,C)=>{if(T(E,C)>3.4){N(s.pos[0],E,C);return}let Z=[E,C,M(E,C),0];for(let[$,oe,Ae,Te,Pe,,De]of C>38||E<-1.6?m.slice(0,1):m)us(o,f,$,Math.round(E*16+oe-y),Ae,Math.round(C*16+Te-O),Pe,0,De,Z);R(u,m[0][0],f,E,0,C-.25,Z,1,m[0][2]/16)},B=s.tipos.findIndex(E=>E[0]===s.tipos[s.pos[0]][0]),G=s.extra.pine,N=(E,C,Z,$=0,oe=!1)=>wa(l,e,r,E,C,Z,$,[C,Z,M(C,Z),$],oe);for(let E=0;E<s.pos.length;E+=3){let C=s.pos[E],Z=s.pos[E+1]/2-Kl,$=s.pos[E+2]/10-ba,oe=T(Z,$);if(C===B){if(Je(Z,$*1.3)>($>38?.3:Z>40?.42:.62))continue;P(Z+(Je($,Z)-.5)*.7,$+(Je(Z,$+4)-.5)*.5);continue}let[Ae,Te,Pe,De,D,te]=N(C,Z,$,0,oe<16);if(te===2?(w.push([Z,Pe/16+Te/16-.45,$+.1]),x(Z,$+.2,4.6,"#ffcf8c")):Ae>42&&Te>40&&!D&&te!==1&&x(Z,$+.5,3.6,"#ffc27a"),oe<16&&!D)for(let ee=0;ee<2;ee++)R(c,s.tipos[C][r],s,Z,0,$-De/16*ee,[Z,$,M(Z,$),0],te,Pe/16)}for(let E=0;E<2600;E++){let C=-100+Je(E,1)*250,Z=-66+Je(E,2)*110,$=T(C,Z),oe=In(C,Z);if(C>-3&&Z>-3||oe>16||$<1.6)continue;let Ae=Math.sin(C*.11+2)*Math.sin(Z*.13+C*.05)+.35;$>7&&Ae<.25+Je(E,3)*.8||$<=7&&Je(E,4)<.55||($<7&&C>-7&&C<47?P(C,Z):N(oe>2||Z<-40&&Je(E,5)<.6?G:B,C,Z,oe))}N(s.extra.tele,-3.5,-41,In(-3.5,-41));for(let[E,C,Z]of[["chalm",-11,-43],["chalm",8,-42],["chale",2.5,-45]])N(s.extra[E],C,Z,In(C,Z));for(let E in s.ilhas){let C=s.ilhas[E],[Z,$]=Sd[E],oe=Z-C.x-C.w/2-Kl,Ae=$-C.y-C.h/2-ba;for(let Te=0;Te<C.pos.length;Te+=3)N(C.pos[Te],C.pos[Te+1]/2+oe,C.pos[Te+2]/10+Ae,.5)}s.tArte??(s.tArte=Rt(s.arte)),s.tLuz??(s.tLuz=Rt(s.luzImg));let F={value:Rt(_)},V={value:new Se(...p)},z={...i,uMonta:n.U.uMonta,uFora:n.U.uFora,uLuz:F,uReg:V,uLO:{value:new Se(...d)},uArte:{value:s.tArte},uGlow:{value:s.tLuz},uTam:{value:new Se(s.W,s.H)}},L={...z,uArte:n.U.uArte,uGlow:n.U.uGlow,uTam:n.U.uTam},X={decl:Jl,vert:"p=nasce(p,aA,aK.y);vW=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);"},U=(E,C,Z=1)=>{let $=new je(Pn(E),Si(C,X));return $.frustumCulled=!1,$.renderOrder=Z,a.add($),$};a.conta=[l,o,c,u].map(E=>E.i.length/3|0),U(l,z),U(o,L);for(let[E,C]of[[c,z],[u,L]]){let Z=new je(Pn(E),zu(C,!1));Z.frustumCulled=!1,Z.renderOrder=3,a.add(Z)}let W=an(),re=["#7fb85f","#b8ad5a","#e4edf2","#8cc26e"][r],ie=3,ce=(E,C,Z)=>{let $=Je(C*1.7,Z*2.3),oe=r===2?3:14+2.5*Math.sin(C*.23+Z*.1);return Rn(E>oe?$<.25?"#eaf1f7":"#fafdff":E>oe-2.2&&$<.45?"#eef4f9":E>5.5+$*2?$<.5?"#8d93a8":"#969cb0":re)};for(let E=-150;E<-34;E+=ie)for(let C=-104;C<98;){let Z=In(C+1,E+1),$=In(C+1,E+1+ie);if(Z<.1){C+=ie;continue}let oe=ce(Z,C,E),Ae=C+ie;for(;Ae<98&&In(Ae+1,E+1)===Z&&In(Ae+1,E+1+ie)===$&&Je(Ae,E)<.55;)Ae+=ie;let Te=[0,-60,.55,0];Jt(W,[[C,Z,E+ie],[Ae,Z,E+ie],[Ae,Z,E],[C,Z,E]],oe,Te,[1,0]),$<Z&&Jt(W,[[C,$,E+ie],[Ae,$,E+ie],[Ae,Z,E+ie],[C,Z,E+ie]],oe.map(te=>te*.86),Te,[4,0]);let Pe=In(C+1-ie,E+1),De=In(Ae+1,E+1);Pe<Z&&Jt(W,[[C,Pe,E],[C,Pe,E+ie],[C,Z,E+ie],[C,Z,E]],oe,Te,[2,0]),De<Z&&Jt(W,[[Ae,De,E+ie],[Ae,De,E],[Ae,Z,E],[Ae,Z,E+ie]],oe,Te,[3,0]);let D=In(C+1,E+1-ie);D<Z&&Jt(W,[[Ae,D,E],[C,D,E],[C,Z,E],[Ae,Z,E]],oe.map(te=>te*.7),Te,[4,0]),C=Ae}U(W,z);let Y=an();for(let E in s.ilhas){let C=s.ilhas[E],[Z,$]=Sd[E],oe=Z-C.w/2-Kl,Ae=$-C.h/2-ba,Te=[oe+C.w/2,Ae+C.h/2,.9,0],Pe=(D,te)=>D>=0&&te>=0&&D<C.w&&te<C.h&&C.q[te*C.w+D]==="#",De=Rn(E==="vulcao"?"#3a3138":E==="gelada"?"#b4c8da":"#cdb07a");for(let D=0;D<C.h;D++)for(let te=0;te<C.w;){if(!Pe(te,D)){te++;continue}let ee=te+1;for(;Pe(ee,D)&&Pe(ee,D+1)===Pe(te,D+1);)ee++;let J=xe=>(C.u+xe*4)/e.IW,K=xe=>xe*4/e.IH;Jt(Y,[[oe+te,.5,Ae+D+1],[oe+ee,.5,Ae+D+1],[oe+ee,.5,Ae+D],[oe+te,.5,Ae+D]],[[J(te),K(D+1),0],[J(ee),K(D+1),0],[J(ee),K(D),0],[J(te),K(D),0]],Te,[5,0]),Pe(te,D+1)||Jt(Y,[[oe+te,0,Ae+D+1],[oe+ee,0,Ae+D+1],[oe+ee,.5,Ae+D+1],[oe+te,.5,Ae+D+1]],De,Te,[4,0]),te=ee}}return U(Y,{...z,uArte:{value:e.ilhas},uGlow:{value:or},uTam:{value:new Se(e.IW,e.IH)}}),Object.assign(a,{postes:w,luz:F,reg:V,LO:z.uLO}),a}var hs=2,qn=2,jl=40,ec=38,tc=[22,24.62],Ad={primavera:["#ffb8d1",1],verao:["#d8f0a0",.12],outono:["#e8923c",1],inverno:["#ffffff",0]},ku={sol:{},chuva:{cinza:.85,chuva:.55,vento:1.25,acende:.75},neve:{cinza:.22,neve:.75,vento:.8,acende:.25,cor:"#dfe8f6",ceu:"#b4c6da",ceu2:"#eef4f9"},bravo:{cinza:1,chuva:1,vento:2.3,acende:.9,cor:"#5d6d94",ceu:"#39445f",ceu2:"#6f7f9c"}};function Td(i){let e,t,n,s=0,r,a,l,o,c,u,f,h,d,p,_,g,x=[],w="primavera",T="primavera",M={},R=null,S=13.5,m=null,y="sol",O={cinza:0,chuva:0,neve:0,vento:1,acende:0},P=ku.sol,B=[-1,-1,1,1],G=0,N=6,F=null,V=0,z=0,L=null,X=null,U=0,W=0,re=-9,ie=.05,ce=new k,Y=new k,E=new k,C=new k,Z=new k,$=new k(22,0,23),oe=[[22,29],[17,36.5],[6.5,28],[7,21],[13,24],[22,18.6],[22,12],[17,9.4],[22,8.2],[27,19.5],[33,21],[36.5,21],[36.5,28],[33,36.5],[22,37.5],[22,24.6]],Ae=async(D,te)=>{let[ee,J]=await Promise.all([rn("praca-"+D,1),li("praca-"+D+"-chao")]),K=bi(a,ee,{w:jl,h:ec,inst:ee.inst},J,{inteira:1,verso:1,dx:hs,dz:qn,cx:20,cz:22,raio:27,lado:{outono:6,inverno:7}[D]||0,pronta:te,ganho:D==="inverno"?1.13:1,atraso:(xe,se)=>se>23.5&&!te&&D==="primavera"&&!M.primavera?.usada?.3:0,pocas:[[20,20,5,"#a9d0ff",.6],[18.4,15.3,3,"#ffb8a0",.9],[21.6,15.3,3,"#ffb8a0",.9],[20.6,6.6,5.5,"#ffc987"],[16.5,5,3.4,"#ffb066"]]});return K.D=ee,K.E=wd(a,e,D,K),K.G.add(K.E),K},Te=(D,te)=>[D-hs,te-qn];return{secoes:["topo","mergulho","cidade","dia"],get cam(){return o},lugares:()=>x,medidas:()=>({pan:U,gx:W,lon:s,x:E.x,wpp:ie}),livre:D=>L=D,estado:()=>({hora:S,tempo:y,estacao:w}),async carrega(){let[D]=await Promise.all([rn("gente"),document.fonts?Promise.race([document.fonts.load("800 92px Grandstander").catch(()=>0),new Promise(J=>setTimeout(J,1500))]):0]);r=gd(i,D),this.ap=r,await new Promise(J=>setTimeout(J)),e=await fr(),a=Gi(),a.uOrig.value.set(...Te(...tc)),l=new tn,o=new Ut(30,1,.3,460),l.add(cr(a),ur(a,Array.from({length:26},(J,K)=>{let xe=K/26*6.283+Je(K,1)*.2,se=150+Je(K,2)*60;return[20+Math.sin(xe)*se,16+Je(K,3)*40,15-Math.cos(xe)*se,24+Je(K,4)*26,xe]}))),t=dr(a,e),l.add(t),M.primavera=c=await Ae("primavera"),M.primavera.usada=1,x=[...c.D.lug,["fonte",20,24,2.6,23,0]],l.add(c.G),t.V.uLuz.value=c.E.luz.value,t.V.uReg.value=c.E.reg.value,t.V.uLO=c.E.LO,t.material.uniforms.uLO=c.E.LO;let te=[...c.D.livre];f=$l(Array.from({length:ec},(J,K)=>te.slice((K+qn)*44+hs,(K+qn)*44+hs+jl).join("")).join(""),jl,ec),u=Vi(a,D,["s1","tm4","s4","f5","tv1","n2","oF","s2","t4","f3","n5","tv5","oM","bbM","gato0","gato2","cao0","cao3","pomba","pomba","pomba","pomba","gaivota","gaivota","gaivota","papagaio0","barquinho","bike","k3","balao","cabine","cabine","barca","barco2","gaivota","gaivota"],{luz:c.U.uLuz,reg:c.U.uReg,fino:{gaivota:2,pomba:3,bike:3,papagaio0:3,cabine:20,barca:15,barco2:7,balao:12}}),h=u.atores[0],u.eu=h,[h.x,h.z]=Te(...tc),u.atores.forEach((J,K)=>{if(K&&(J.livre=K<18,J.livre)){let xe=f.perto(4+Je(K,1)*32,6+Je(K,2)*30)||[20,20];J.x=xe[0]+.5,J.z=xe[1]+.7,J.espera=Je(K,3)*3,J.vel=K>13?1.9:1+Je(K,4)*.7}}),d=hr();let ee=[];for(let J of[...c.postes,...c.E.postes])ee.push([...J,0]);for(let J=0;J<46;J++)ee.push([2+Math.random()*36,.6+Math.random()*2.2,2+Math.random()*34,1]);for(let J=0;J<150;J++)ee.push([Math.random()*76-18,Math.random()*9,Math.random()*66-14,2]);for(let J=0;J<36;J++)ee.push([20,2.6,19.4,3]);for(let J of x)if(/^(h\d|eu)$/.test(J[0]))for(let K=0;K<4;K++)ee.push([J[2]-2.7,J[3]-.2,J[4]-3,4]);for(let J=0;J<620;J++)ee.push([Math.random()*96-26,Math.random()*14,Math.random()*92-26,5]);for(let J=0;J<5;J++)for(let K=0;K<64;K++)ee.push([J,K/32*Math.PI+K%3*.05,[1,.74,.45][K%3],7]);p=Hi(a,ee),_=Md(a,90,84,900),_.position.set(-25,0,-23);{let J=new k(5,3.6,38.6),K=new k(-3.5,In(-3.5,-41)+3.6,-41.5);n=[J,K],l.add(new Li(new mt().setFromPoints([J,K]),new Ni({color:4866104,transparent:!0,opacity:.8}))),n.linha=l.children.at(-1)}l.add(u.malha,u.sombra,d,p,_),this.G=u},mede(D){r?.mede(D),o&&(o.aspect=D.W/D.H,o.fov=o.aspect<1.1?36:28,o.updateProjectionMatrix(),a.uPx.value=D.H*D.dpr/2/Math.tan(o.fov*Math.PI/360),a.uAsp.value.set(o.aspect,1))},controle(D,te,ee){if(D==="hora")m=te==null||te===""?null:+te;else if(D==="tempo"||D==="estacao")Ad[te]?(this.muda(te,ee),D==="tempo"&&(y="sol")):ku[te]&&(y=te,te==="neve"?this.muda("inverno",ee):te==="sol"&&w==="inverno"&&this.muda("primavera",ee)),P=ku[y];else return!1;return!0},async muda(D,te){if(D===w&&!R)return;T=w,w=D;let ee=M[D]??(M[D]=await Ae(D));w!==D||ee===c||(R&&(R.de.G.parent&&l.remove(R.de.G),Pe(c)),l.add(ee.G),t.V.uS.value.set(Ql.indexOf(T),Ql.indexOf(D),0),t.V.uLuz.value=ee.E.luz.value,R={de:c,t:te.vivo?0:1},c=ee,ee.U.uMonta.value=0,ee.U.uFora.value=0,ee.U.uRaio.value=0,ee.U.uBuraco.value=-1,te.pinta(120),u.malha.material.uniforms.uLuz.value=ee.U.uLuz.value)},anda(D){let te=D.sec,{t:ee,dt:J,vivo:K,quieto:xe}=D,se=te.mergulho,ye=te.topo,Re=se?se.m>0?.04+.66*se.m:ye?.04*rt(-ye.top/ye.h):.04:ye&&ye.top+ye.h>D.vh*.5?0:.7;xe&&(Re=Re<.3?0:.7),D.P=Re;let He=bt(.36,.68,Re),q=te.dia,vt=q?.l||0,me=q?bt(D.vh*.7,0,q.top):0;a.uTempo.value=ee;let _e=rt((Re-.36)/.3);if(R){R.t+=J/1.7;let Ve=rt(R.t);c.U.uMonta.value=Ve*1.02,c.U.uRaio.value=Ve*36,t.V.uS.value.z=Ve>=1?1e4:Math.max(Ve*36,Ve*Ve*Ve*260),R.de.U.uFora.value=Ve*1.02,R.de.U.uBuraco.value=Ve*36,Ve>=1&&(l.remove(R.de.G),Pe(c),R=null)}else c.U.uMonta.value=_e;a.uOnda.value=Re>=.7?1e4:bt(.37,.6,Re)*44+Math.pow(bt(.52,.7,Re),2)*420,t.visible=Re>.3,n.linha.visible=Re>.68,t.V.uMolhado.value=O.chuva,p.v.uPronto.value=bt(.6,.68,Re);let j=m??(xe?13.5:lt(13.5,20.8,q?q.curta?bt(1,10,q.visto):bt(.12,.72,vt):0));S+=(j-S)*(K?Math.min(1,J*7):1),Math.abs(j-S)<.01&&(S=j);let be=K?Math.min(1,J*1.8):1;for(let Ve of["cinza","chuva","neve","acende"])O[Ve]+=((P[Ve]||0)-O[Ve])*be;O.vento+=((P.vento||1)-O.vento)*be;for(let Ve of["cor","ceu","ceu2"])O[Ve]=P[Ve]||(O.cinza>.05?O[Ve]:void 0);let fe=lr(a,S,O);y==="bravo"&&K&&(ee>N&&(N=ee+4.5+Math.random()*5,G=1),G*=Math.pow(.02,J),G>.02&&(a.uCor.value.addScalar(G*.55),a.uCeu1.value.addScalar(G*.3),a.uCeu2.value.addScalar(G*.3))),a.uVento.value=O.vento,a.uMolhado.value=O.chuva,_.v.uQ.value=O.chuva,_.visible=O.chuva>.02,p.v.uNeve.value=O.neve,p.v.uFogo.value=Re>=.68&&K&&y==="sol"?bt(19.5,20.3,S):0,p.v.uFogoL.value.set(D.W/D.H<1.1?$.x*.4+12:22,D.W/D.H<1.1?5:3.5,D.W/D.H<1.1?1:-9);let Me=Ad[w];p.v.uPet.value.set(...Rn(Me[0])),p.v.uPetN.value=Me[1]*(1-O.chuva);let I=[Math.round(S*10)/10,y,w,fe>.3].join();I!==X&&(X=I,D.avisa("estado",{hora:S,tempo:y,estacao:w,noite:fe>.3||O.cinza>.7,auto:m===null}));let b=Re>.62&&!xe;if(h.anda=!1,h.sombra=1,!b)Re<.5&&([h.x,h.z]=Te(...tc),h.rota=null,z=0,h.espera=1);else if(ee>(h.feliz||0)){if(h.rota?.length)Sa(h,J,F?4:2.6)&&(F?(F.ao?.(),F=null,h.espera=7):h.espera=.7);else if((h.espera-=J)<0){let Ve=Te(...oe[z++%oe.length]);h.rota=f.rota(h.x,h.z,...Ve)}}let ne=y==="bravo";for(let Ve of u.atores)if(Ve.anda&&(Ve.anda=Ve===h),Ve!==h&&Ve.livre){if(!(!K||ee<(Ve.feliz||0))){if(Ve.rota?.length)Sa(Ve,J,Ve.vel*(ne?2.2:1));else if((Ve.espera-=J)<0){Ve.espera=ne?.2:.6+Math.random()*3.5;let Xn=[Ve.x+(Math.random()-.5)*18,Ve.z+(Math.random()-.5)*16];Ve.rota=f.rota(Ve.x,Ve.z,rt(Xn[0],1,38),rt(Xn[1],1,36)).slice(0,22)}}let Et=rt((c.U.uMonta.value*1.25-.7-Ve.i*.012)*6);Ve.ve=(R?1:Et)>0;let ds=R?1:Et<1?Math.sin(Et*2.2)*1.2:1;Ve.sx=Ve.sy=ds*(1+.32*He),Ve.i>13?(Ve.espelha=1,Ve.q=0,Ve.ry=0,Ve.alto=ee<(Ve.feliz||0)?Math.abs(Math.sin((Ve.feliz-ee)*7))*.5:Ve.anda?Math.abs(Math.sin(ee*9+Ve.i))*.1:0,Ve.sombra=1.1):ui(Ve,ee,ee<(Ve.feliz||0)&&Ve.feliz)}u.V.uBorda.value=Re>.55?1:0,ui(h,ee,ee<(h.feliz||0)&&h.feliz,He),h.sx=h.sy=1.12+.36*He,De(ee,J,He,ne),d.anda(ee),Re<.42&&r.anda(D);let ve=o.aspect<1.1,he=Math.tan(o.fov*Math.PI/360);D.fre=Re<.42&&D.janela,D.fre&&(B=D.janela);let[we,Ie,pe,ge]=B,Le=.07/((ge-Ie)/42*he),[We,H]=Te(...tc);ce.set(We-(we+pe)/2*Le*he*o.aspect,.56-(Ie+16*(ge-Ie)/42)*Le*he,H+Le+.2);let de=te.cidade,Ce=te.dia,Ne=ve?lt(de?.c||0,Ce?.c||0,me)*bt(.42,.7,Re):0,Ue=ve?lt(de?.f||1,Ce?.f||1,me):1;s=Math.max(me,bt(.5,.7,Re)*(de?bt(D.vh*.3,D.vh,de.top):0));let Be=ve?lt(16.5,34,s):lt(50,100,s),Ke=Math.max(Be/2/(he*o.aspect),(ve?lt(27,66,s)/lt(1,Ue,bt(.42,.7,Re)):lt(32,60,s))/2/he),Ee=ve?lt(.5,.4,s):lt(.37,.31,s),at=te.cidade?.l||0,qe=(xe?.1:lt(-.3,.2,(rt((Re-.5)*5)+at+vt)/3)+Math.sin(ee*.15)*.02)*(ve?.7:1)+W*(1-me),ze=rt(Math.abs(W)/.9),ot=0;if(ie=Be/D.W,a.uNv.value.set(Ke*1.12+6,Ke*1.12+190,He),!D.toque&&(ee-re>5||F)){let Ve=Math.pow(.5,J);W-=Math.round(W/6.2832)*6.2832,U*=Ve,W*=Ve}D.encaixa(o,Ne);let Dt=1-Math.pow(.25,J);Re<.6&&$.set(20,0,21.5),$.x+=(rt(h.x,9,31)-$.x)*Dt,$.z+=(rt(h.z-1,10,30)-$.z)*Dt;let dn=(ve?1:.12)*(1-s)*(1-ze);if(E.set(lt(20,$.x,dn),2.6+ot,lt(ve?lt(20.5,15,s):lt(19.5,12,s),$.z+(ve?1:0),dn)),ve){let Ve=E.x+U*(1-me),Et=rt(Ve,3,37);D.toque&&Ve!==Et&&(W-=(Ve-Et)*.022,U=Et-E.x),E.x=Et}Y.set(E.x+Math.sin(qe)*Math.cos(Ee)*Ke,E.y+Math.sin(Ee)*Ke,E.z+Math.cos(qe)*Math.cos(Ee)*Ke),o.position.copy(ce).lerp(Y,He*He*(He*.35+.65)),o.lookAt(Z.set(ce.x,ce.y,ce.z-Le).lerp(E,bt(0,.7,He))),L&&(o.position.set(...L.p),o.lookAt(...L.l)),o.updateMatrixWorld(),o.getWorldDirection(C),C.y=0,C.normalize().multiplyScalar(4e3).add(o.position),C.y=o.position.y,C.project(o),a.uHor.value=He>.5?rt((C.y+1)/2,-.4,2):-1;{let Ve=u.atores,Et=Ve[29],ds=lt(1.5,3,s),Xn=He>.75;Et.ve=Xn&&y!=="bravo";{let Bt=(ve?11:32)+Math.sin(ee*.03)*3,wt=ve?-35:-29,pn=Math.cos(qe),bn=Math.sin(qe);Et.x=20+Bt*pn+wt*bn,Et.z=19-Bt*bn+wt*pn}Et.y=(ve?9:12)+ds+Math.sin(ee*.4)*.4,Et.sx=Et.sy=ds*.8,Et.ry=qe,Et.sombra=0;for(let Bt of[30,31]){let wt=Ve[Bt],pn=(ee*.022+(Bt-30)*.5)%1,bn=Bt===30?pn:1-pn;wt.ve=Xn,wt.x=lt(n[0].x,n[1].x,bn),wt.y=lt(n[0].y,n[1].y,bn)-2.85,wt.z=lt(n[0].z,n[1].z,bn)+.4,wt.ry=Math.sin(ee*1.4+Bt)*.09,wt.sx=wt.sy=1,wt.sombra=0}for(let[Bt,wt,pn,bn]of[[32,78,.9,1],[33,92,.6,-1]]){let $t=Ve[Bt],Ea=(ee*pn+Bt*31)%150;$t.ve=Xn,$t.x=bn>0?Ea-50:100-Ea,$t.z=wt,$t.y=-.3+Math.sin(ee*1.5+Bt)*.1,$t.espelha=1,$t.vira=bn,$t.sx=$t.sy=Bt===32?1.5:1.3,$t.ry=Math.sin(ee*.9+Bt)*.04,$t.sombra=0}for(let Bt of[34,35]){let wt=Ve[Bt],pn=ee*.2+Bt*2;wt.ve=Xn,wt.x=24+Math.sin(pn)*26,wt.z=62+Math.cos(pn*.8)*9,wt.y=7+Math.sin(ee*.7+Bt),wt.sx=1.4,wt.sy=1.4*(.75+.35*Math.sin(ee*9+Bt)),wt.espelha=1,wt.vira=Math.cos(pn)>0?1:-1,wt.sombra=0}u.grava();let Ai=a.uAstro.value,Yn=C.set(Et.x,Et.y+3*Et.sy,Et.z).project(o),Wi=(Ai.x-(Yn.x+1)/2)*o.aspect,ps=.2;Ai.y=Math.max(Ai.y,a.uHor.value+.09),Et.ve&&Math.abs(Wi)<ps&&(Ai.y=Math.max(Ai.y,(Yn.y+1)/2+Math.sqrt(ps*ps-Wi*Wi)))}},desenha(D){let te=D.P,ee=D.fre,[J,K,xe,se]=D.fresta;if(te<.42&&r.fundoDe(D),te>.24){if(i.clearDepth(),ee){let ye=(rt(ee[0],-1,1)+1)/2*D.W,Re=Math.max(K,(rt(ee[1],-1,1)+1)/2*D.H),He=Math.min(K+se,(rt(ee[3],-1,1)+1)/2*D.H);i.setScissor(ye,Re,(rt(ee[2],-1,1)+1)/2*D.W-ye,Math.max(0,He-Re))}i.render(l,o),i.setScissor(J,K,xe,se),i.clearDepth()}te<.42&&r.desenha(D)},baixo(D,te){te.P<.2&&r.baixo(D,te),V=S},move(D,te,ee){if(ee.P<.2)return r.move(D,te,ee);let J=D.clientX-ee.toque.x0;ee.toque.sec==="dia"&&Math.abs(J)>8?m=rt(V+J/Math.min(ee.W,700)*15,6,22):ee.toque.sec!=="dia"&&ee.P>.62&&(re=ee.t,ee.W/ee.H<1.1?U-=te*ie:W-=te*.0045)},solta(D,te){r&&r.solta(D,te)},toque(D,te,ee){if(te.P<.2)return r.toque(D,te,ee);if(te.P<.62)return;let J=te.mira(D,o).ray,K=J.origin,xe=J.direction,se=null,ye=1.2;for(let fe of u.atores){if(!fe.livre&&fe!==h)continue;let Me=J.distanceToPoint(C.set(fe.x,.8,fe.z));Me<ye&&(ye=Me,se=fe)}if(se===h){h.feliz=te.t+1.3,d.de(h,te.t);return}let Re=null,He=-1;for(let fe of x){let[Me,I,b,ne,ve]=fe,he=(ve-qn-K.z)/xe.z,we=K.x+xe.x*he+hs,Ie=K.y+xe.y*he;he>0&&we>I-.2&&we<b+.2&&Ie>-.2&&Ie<ne+.3&&ve>He&&(Re=fe,He=ve)}if(se&&(ye<.75||!Re||se.z+qn>He-.5)){se.rota=null,se.espera=6;let fe=te.t;F={ao(){let Me=a.uTempo.value;h.feliz=se.feliz=Me+1.4,d.de(se,Me),te.avisa("oi",{quem:se.nome})}},h.rota=f.rota(h.x,h.z,se.x+(h.x<se.x?-1.2:1.2),se.z),h.rota.length||(F.ao(),F=null);return}if(Re){let fe=(Re[1]+Re[2])/2-hs;a.uToque.value.set(fe,Re[4]-qn-(Re[3]>3?.94:.2),te.t,.9),F={ao(){te.avisa("lugar",{id:Re[0],chegou:!0,...te.naTela(fe,Re[3],Re[4]-qn,o)})}},h.rota=f.rota(h.x,h.z,fe,Re[4]-qn+.6),te.avisa("lugar",{id:Re[0],chegou:!1,...te.naTela(fe,Re[3],Re[4]-qn,o)});return}let q=null,vt=-K.y/xe.y,me=K.x+xe.x*vt,_e=K.z+xe.z*vt,j=me+hs,be=_e+qn;((j-10)/6.8)**2+((be-8.5)/4.8)**2<1?q="lago":j>24&&j<41&&be>3&&be<15?q="bosque":j>28.8&&j<31.2&&be>31.8&&be<35.2&&(q="canteiro"),q&&te.avisa("lugar",{id:q,chegou:!1,x:D.clientX,y:D.clientY}),!(vt<0||me<0||_e<0||me>jl||_e>ec)&&(a.uToque.value.set(me,_e,te.t,1.6),F={},h.rota=f.rota(h.x,h.z,me,_e))}};function Pe(D){D.U.uMonta.value=1,D.U.uFora.value=0,D.U.uRaio.value=999,D.U.uBuraco.value=-1}function De(D,te,ee,J){let K=u.atores,xe=ee>.75;for(let se=18;se<K.length;se++){let ye=K[se];ye.ve=xe,ye.q=0}for(let se=18;se<22;se++){let ye=K[se],Re=Je(se,5),He=(D*.06+Re)%1,q=He>.8||J;if(ye.x=13+se*1.1%5+(se-18)*3.2+Math.sin(D*.3+se)*.4,ye.z=16.4+Je(se,6)*3,ye.sx=ye.sy=1.1,q){let vt=J?1:(He-.8)/.2;ye.y=Math.sin(vt*3.14)*5,ye.x+=Math.sin(vt*6.28)*6,ye.sy=.7+.5*Math.abs(Math.sin(D*16))}else ye.y=0,ye.alto=0,ye.ry=Math.sin(D*3+se*2)>.6?.6:0;ye.sombra=.7}for(let se=22;se<25;se++){let ye=K[se],Re=(D*(.028+se*.0011)+Je(se,1))%1,He=se%2?1:-1;ye.x=20+He*(Re*76-38),ye.z=8+se%3*8+Math.sin(Re*9)*3,ye.y=9+Math.sin(D*.7+se)*.7,ye.sx=1.3,ye.espelha=1,ye.vira=He,ye.sy=1.3*(.75+.35*Math.sin(D*9+se*2)),ye.sombra=0}{let se=K[25],ye=D*.35;se.x=26+Math.sin(ye)*7,se.z=26+Math.cos(ye*.8)*5,se.y=4.2+Math.sin(ye*2.3)*.6,se.sy=1.1*(.8+.3*Math.sin(D*14)),se.sx=1.1,se.espelha=1,se.vira=Math.cos(ye)>0?1:-1,se.sombra=0}{let se=K[26],ye=D*.12;se.x=8+Math.cos(ye)*3.4,se.z=6.6+Math.sin(ye)*1.7,se.y=.02+Math.sin(D*1.6)*.05,se.espelha=1,se.vira=Math.sin(ye)>0?-1:1,se.ry=Math.sin(D*1.3)*.05,se.sombra=0}{let se=K[27],ye=K[28],Re=D*.05%2,He=Re<1?1:-1,q=Re<1?Re:2-Re;se.x=ye.x=3+q*34,se.z=34.9,ye.z=34.75,se.espelha=ye.espelha=1,se.vira=ye.vira=He,se.sx=se.sy=1.35,ye.sx=ye.sy=1.2,se.y=0,ye.y=.42+Math.abs(Math.sin(D*8))*.04,ye.q=Math.floor(D*6)%2,ye.x-=He*.15,se.sombra=1.6,ye.sombra=0}}}var Pt=14,Tt=7.5,Lt=6.4,qx=[["estante",.3,1,0,12],["sofa",2,1.4,0,16],["poltrona",4.9,1.4,0,14],["rack",6.8,1.1,0,12],["abajur",9.6,1,0,8],["planta",10.8,1,0,8],["geladeira",12.4,1.2,0,16],["tapetao",4.6,5.6,0,0],["centro",5.3,4.4,0,14],["quadro",7.6,0,3.7,2],["relogio",10.2,0,3.9,2],["criado",.4,4.6,0,12],["bau",12.3,4.4,0,12]],Xx=[["plantag0",.1,1,0,10],["sofamod2",1.5,1.5,0,16],["barraled0",5.3,.9,0,5,"#ff9fd0"],["aquagig0",6.4,1.3,0,16,"#6fd0ff"],["fliper0",9,1.2,0,16,"#7fa8ff"],["fliper2",10.2,1.2,0,16,"#8fffb0"],["fliper3",11.4,1.2,0,16,"#ffd070"],["juke",12.6,1.1,0,12,"#ff8f6f"],["tapeteg4",1.6,4.5,0,0],["pista0",6.2,4.7,0,0,"#ff8fe0"],["pinball0",11.4,3.9,0,20,"#ffb0d0"],["pinball2",12.6,3.9,0,20,"#ffb0d0"],["dj0",9,3.1,0,12,"#b48fff"],["lava1",5.4,2.1,0,7,"#ff6f7f"],["lava2",5.4,3,0,7,"#7fff9f"],["abajurg3",.2,6.6,0,9,"#ffd9a0"],["planeta0",12.7,5.6,0,9,"#8fb0ff"],["tenisv0",.15,2.6,0,14,"#ffffff"],["arpufe1",3.6,6.4,0,12],["arpufe4",5,6.6,0,12],["gato0",11.4,6.6,0,8],["pipoca0",10,4.7,0,12,"#ffd0a0"],["doces0",12.7,7.1,0,12],["cauda0",.15,4.7,0,16],["guitarra0",2.7,3,0,5],["microfone0",3.9,3.4,0,4],["neonp4",5.7,0,4.2,2,"#ff7fd8",1],["neono5",8.7,0,3.9,2,"#b98fff",1],["neonr4",10,0,3.8,2,"#ff7fc8",1],["hexa0",11.2,0,4,2,"#9fd0ff",1],["skate10",.2,0,3.6,2],["skate12",.95,0,3.7,2],["skate13",1.7,0,3.6,2],["varal1",.4,.5,5.5,1,"#ffd9a0",1],["varal1",3,.5,5.6,1,"#ffd9a0",1],["varal1",8.6,.5,5.6,1,"#ffd9a0",1],["varal1",11.3,.5,5.5,1,"#ffd9a0",1],["globo0",3.1,3.4,5.6,8,"#ffffff",1]],Gu=(i,e)=>{let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d");return[t,(s,r,a,l,o)=>{n.fillStyle=o,n.fillRect(s,r,a,l)},n]},Aa="#33291f";function Ed(i){let e=Pt*16,t=Math.round(Lt*16),[n,s]=Gu(e,t),r=f=>t-f;s(0,0,e,t,i?"#3a2f7a":"#f6e2c4");for(let f=0;f<e;f+=i?12:10)s(f,0,i?1:3,t,i?"#46399a":"#f0d6b2");if(i)for(let f=0;f<60;f++)s(Je(f,1)*e|0,Je(f,2)*(t-26)|0,f%5?1:2,f%5?1:2,f%3?"#7f6fe0":"#ffe9a8");s(0,0,e,4,i?"#241d52":"#fff8ec"),s(0,r(15),e,1,Aa),s(0,r(14),e,14,i?"#241d52":"#fff8ec"),s(0,r(4),e,1,i?"#5a4bc0":"#d9c2a0");let a=36,l=22,o=52,c=44;if(s(a-3,l-3,o+6,c+6,Aa),s(a-2,l-2,o+4,c+4,i?"#8a7ae0":"#fff8ec"),s(a,l,o,c,i?"#1b2558":"#8fd6f2"),i){for(let f=0;f<14;f++)s(a+Je(f,7)*o|0,l+Je(f,8)*20|0,1,1,"#fff");for(let f=0;f<7;f++){let h=10+Je(f,3)*22|0;s(a+f*7.6|0,l+c-h,7,h,f%2?"#2f3f86":"#273474");for(let d=0;d<h-3;d+=4)for(let p=1;p<6;p+=3)Je(f*9+d,p)>.35&&s((a+f*7.6|0)+p,l+c-h+2+d,2,2,"#ffe27a")}}else{s(a+34,l+6,9,9,"#fff0a8"),s(a+5,l+12,16,5,"#fff"),s(a+9,l+9,8,4,"#fff");for(let f=0;f<7;f++){let h=8+Je(f,3)*14|0;s(a+f*7.6|0,l+c-h,7,h,f%2?"#7fb0dc":"#93bfe4")}}s(a+o/2-1,l,2,c,i?"#8a7ae0":"#fff8ec"),s(a,l+20,o,2,i?"#8a7ae0":"#fff8ec"),s(a-5,l+c+2,o+10,3,Aa);let u=i?["#d8509f","#a83a7a"]:["#7fa3c8","#5f83ac"];for(let f of[a-9,a+o-3]){s(f-1,l-5,14,c+11,Aa),s(f,l-4,12,c+9,u[0]);for(let h=2;h<12;h+=4)s(f+h,l-4,2,c+9,u[1])}return s(a-12,l-8,o+24,3,Aa),n}function Cd(i){let e=Pt*16,t=Tt*16,[n,s]=Gu(e,t);s(0,0,e,t,i?"#5b3f8a":"#d1914f");for(let r=0;r<t/10;r++){s(0,r*10,e,1,i?"#49316f":"#b97a3e");for(let a=r*37%46;a<e;a+=46)s(a,r*10,1,10,i?"#49316f":"#b97a3e");for(let a=0;a<9;a++)s(Je(a,r)*e|0,r*10+2+(Je(r,a)*6|0),6,1,i?"#664896":"#dba05f")}return n}function Rd(){let i=new k,e,t,n,s,r,a,l,o,c,u,f=0,h=null,d=0,p=0,_=null,g=null,x=w=>{let T=[],M=[],R=[];for(let[S,m,y,O,P,B,G]of w){if(!s.moveis[S])continue;let[N,F,V]=s.moveis[S];T.push(N,Math.round(m*16),Math.round(O*16),Math.round((y||.14)*16)-0,P||1,P?0:1,G?9:0),B&&(R.push([m+F/32,Math.min(Tt-.2,(y||.2)+.7),O?3.4:2.9,B,O?.75:.95]),M.push([m+F/32,O+V/32,O?3.4:2.4,B,y<1.8?1:.35]))}return{inst:T,luzes:M,pocas:R}};return{secoes:["casa"],estado:()=>({casa:h??(f>.5?"sonhos":"comum")}),livre:w=>g=w,async carrega(){let[w,T,M]=await Promise.all([rn("casa"),rn("gente"),fr()]);s=w,e=Gi(),t=new tn,n=new Ut(28,1,.3,200),e.uOrig.value.set(0,0),t.add(cr(e),ur(e,[[-30,19,-70,16],[34,23,-76,20],[7,27,-80,16]]));let R=x(qx),S=x(Xx),m={cx:-1,cz:Tt/2,raio:Pt+3.2,fundo:-.9,lado:5,semPorta:1};r=bi(e,s,{w:Pt,h:Tt,inst:R.inst},Cd(0),{...m,pronta:1}),await new Promise(ce=>setTimeout(ce)),a=bi(e,s,{w:Pt,h:Tt,inst:S.inst},Cd(1),{...m,pocas:S.pocas});for(let ce of[r,a])ce.U.uCen.value.set(-1,Tt/2);t.add(r.G,a.G);{let Y=dr(e,M,"rua",{z:Tt+4.2});Y.position.y=-.9,t.add(Y);let E=an(),C=M.D.tipos,Z=M.D.pos[0],$=M.D,oe=C.findIndex(Pe=>Pe[5]===2),Ae=(Pe,De,D)=>wa(E,M,3,Pe,De,D,-.9,[De,D,0,-.9],!0);for(let Pe=0;Pe<260;Pe++){let De=-44+Je(Pe,1)*102,D=-46+Je(Pe,2)*52;De>-2.4&&De<Pt+2.4&&D>-2.6||D>Tt-1||Je(Pe,3)<.5+.3*Math.sin(De*.3+D*.2)&&Ae(Z,De,D)}for(let Pe of[-31,-22,-13,-4,18.5,27.5,36.5,45.5])Ae(oe,Pe,Tt+2.1);$.tArte??($.tArte=Rt($.arte)),$.tLuz??($.tLuz=Rt($.luzImg));let Te=new je(Pn(E),Si({...e,uLuz:Y.V.uLuz,uReg:Y.V.uReg,uArte:{value:$.tArte},uGlow:{value:$.tLuz},uTam:{value:new Se($.W,$.H)}},{vert:"vW=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);"}));Te.frustumCulled=!1,Te.renderOrder=1,t.add(Te)}let y=8,[O,,P]=Gu(Pt*y,Math.round(Lt*y));P.fillStyle="#000",P.fillRect(0,0,O.width,O.height),P.globalCompositeOperation="lighten";for(let[ce,Y,E,C,Z]of S.luzes){let $=ce*y,oe=(Lt-Y)*y,Ae=E*y,Te=P.createRadialGradient($,oe,0,$,oe,Ae);Te.addColorStop(0,C),Te.addColorStop(.4,C+"a8"),Te.addColorStop(1,C+"00"),P.globalAlpha=Z,P.fillStyle=Te,P.fillRect($-Ae,oe-Ae,Ae*2,Ae*2)}let B=new mt,G=[],N=[],F=[],V=[],z=(ce,Y,E)=>{let C=G.length/3;ce.forEach(Z=>G.push(...Z)),Y.forEach(Z=>N.push(...Z));for(let Z=0;Z<4;Z++)F.push(E);V.push(C,C+1,C+2,C,C+2,C+3)},L=.32,X=-.9,U=[[0,1],[1,1],[1,0],[0,0]],W=Tt/Pt;z([[0,0,0],[Pt,0,0],[Pt,Lt,0],[0,Lt,0]],U,0),z([[0,0,Tt],[0,0,0],[0,Lt,0],[0,Lt,Tt]],[[W,1],[0,1],[0,0],[W,0]],1),z([[Pt,0,0],[Pt,0,Tt],[Pt,Lt,Tt],[Pt,Lt,0]],[[1,1],[1-W,1],[1-W,0],[1,0]],2);for(let[ce,Y]of[[-L,0],[Pt,Pt+L]])z([[ce,X,Tt],[Y,X,Tt],[Y,Lt,Tt],[ce,Lt,Tt]],U,3),z([[ce,Lt,Tt],[Y,Lt,Tt],[Y,Lt,-L],[ce,Lt,-L]],U,4);z([[0,Lt,0],[Pt,Lt,0],[Pt,Lt,-L],[0,Lt,-L]],U,4),z([[-L,X,-L],[-L,X,Tt],[-L,Lt,Tt],[-L,Lt,-L]],U,5),z([[Pt+L,X,Tt],[Pt+L,X,-L],[Pt+L,Lt,-L],[Pt+L,Lt,Tt]],U,5),B.setAttribute("position",new $e(G,3)),B.setAttribute("uv",new $e(N,2)),B.setAttribute("aF",new $e(F,1)),B.setIndex(V),l=new je(B,new _t({uniforms:{...e,uP0:{value:Rt(Ed(0))},uP1:{value:Rt(Ed(1))},uGl:{value:Rt(O)},uK:{value:0},uS:{value:new Se(Pt*16,Math.round(Lt*16))}},vertexShader:"attribute float aF;varying vec2 vU;varying vec3 vW;varying float vF;void main(){vU=uv;vF=aF;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU;varying vec3 vW;varying float vF;uniform sampler2D uP0,uP1,uGl;uniform vec2 uS;uniform float uK,uNoite,uTempo;uniform vec3 uCor;${ci}
 void main(){vec3 c;float k=floor(vF+.5);if(k>2.5){c=k>4.5?vec3(.86,.5,.36):vec3(1.,.97,.92);if(k>4.5){vec2 q=floor(vec2(vW.z+floor(vW.y*3.)*.4,vW.y*3.)*vec2(1.4,1.));c*=.92+.12*rnd(q);}gl_FragColor=vec4(c*max(uCor,vec3(.42,.4,.62))*(k<3.5?1.:k<4.5?1.05:.7),1.);return;}
 float d=length(vec2(vW.x+1.,vW.z-3.75))+(rnd(floor(vW.xy*2.+vW.z*2.))-.5)*1.4;float s=k<.5?1.:k<1.5?.86:.78;s*=mix(.82,1.,smoothstep(0.,.8,vW.y));vec3 a=pix(uP0,vU,uS).rgb,b=pix(uP1,vU,uS).rgb;vec3 g=texture2D(uGl,vU).rgb*(k<.5?1.:.55)*(1.+.05*sin(uTempo*3.));
 c=d<uK?max(b*vec3(.68,.6,.95)*s,b*g*1.25)+g*g*.32:a*s*uCor;if(d<uK&&k<.5&&b.r>.95&&b.g>.8&&b.b<.7)c=max(c,b);c+=vec3(1.,.95,.75)*.5*smoothstep(.5,0.,abs(d-uK))*step(.1,uK)*step(uK,18.);gl_FragColor=vec4(c,1.);}`})),t.add(l),o=Vi(e,T,["s1","tm4","n2","f5","s4","k3","gato0","cao0","papagaio0"],{luz:a.U.uLuz,reg:a.U.uReg,fino:{papagaio0:3}});let re=[[6.6,6.1],[6,4.1],[7.45,3.6],[8.9,4],[7.6,5.1],[3.4,1.75],[2.9,5.7],[9.4,6.7],[12,6.65]];o.atores.forEach((ce,Y)=>{[ce.x,ce.z]=re[Y],ce.sx=ce.sy=1.3}),c=hr();let ie=[];for(let ce=0;ce<40;ce++)ie.push([Math.random()*Pt,.3+Math.random()*1.5,.5+Math.random()*(Tt-1),6]);u=Hi(e,ie),t.add(o.malha,o.sombra,c,u)},mede(w){n&&(n.aspect=w.W/w.H,n.fov=n.aspect<1.1?34:26,n.updateProjectionMatrix(),e.uPx.value=w.H*w.dpr/2/Math.tan(n.fov*Math.PI/360),e.uAsp.value.set(n.aspect,1))},controle(w,T){return w!=="casa"?!1:(this.vista&&(h=T==null?null:["sonhos","loja","montada","1","true"].includes(String(T))?"sonhos":"comum"),!0)},anda(w){let T=w.sec.casa,{t:M,dt:R,vivo:S}=w;this.vista=!0,e.uTempo.value=M;let m=h?+(h==="sonhos"):(T.curta?T.visto>1.8:T.l>.38)?1:0;f=S?f+rt(m-f,-R/3.4,R/3.4):m,r.U.uFora.value=f*1.02,a.U.uMonta.value=bt(0,1,f)*0+f*1.02;let y=f*20.5;r.U.uBuraco.value=f>0?y:-1,a.U.uRaio.value=f>=1?999:y,l.material.uniforms.uK.value=f>=1?99:y-.2,r.G.visible=f<1,a.G.visible=f>0,lr(e,lt(13.5,21,f)),e.uNoite.value=f,e.uCor.value.set(1,.965,.89).lerp(new k(.7,.62,.92),f),e.uForca.value=.28,e.uSomb.value.set(.25,-.3),e.uSol.value=0,u.v.uPronto.value=f;let P=[h??(f>.5?"sonhos":"comum")].join();P!==_&&(_=P,w.avisa("estado",{casa:P}));let B=o.atores,G=f>.7;B.forEach((ce,Y)=>{ce.anda=!1;let E=Y===0||Y===6?1:rt((f*1.02*1.25-.35-Y*.07)*5);ce.ve=E>0;let C=(Y>0&&Y<5?1.12:1.3)*(E<1?Math.sin(E*2.2)*1.2:1);if(ce.sx=ce.sy=C,Y>5){ce.q=0,ce.alto=Y===7&&G?Math.abs(Math.sin(M*5))*.15:0,ce.ry=.15*Math.sin(M*.8+Y),Y===8&&(ce.y=2.35,ce.ve=f>.9);return}if(Y>0&&Y<5||Y===0&&G&&S&&!ce.feliz2){let Z=M*3+Y*1.3;if(Y===0){let $=M*.35%6.28;ce.x=6.9+Math.cos($)*2.6,ce.z=5.3+Math.sin($)*.6,ce.vira=Math.sin($)>0?-1:1,ce.anda=!0,ui(ce,M,M<(ce.feliz||0)&&ce.feliz)}else ce.q=Math.floor(Z)%2+2,ce.alto=Math.abs(Math.sin(Z*1.57))*.38,ce.vira=Math.floor(Z/4)%2?1:-1,ce.ry=ce.vira*.35}else Y===0&&(ce.x=6.6,ce.z=6.2),ui(ce,M,M<(ce.feliz||0)&&ce.feliz),Y===5&&(ce.y=.9);ce.sx=ce.sy=C}),G||(B[0].y=0),o.grava(),c.anda(M,.9),w.toque||(d+=p,p*=.92,d*=.985),d=rt(d,-.75,.75);let N=n.aspect<1.1,F=Math.tan(n.fov*Math.PI/360),V=N?T.curta?-3+6*(.5-.5*Math.cos(Math.max(0,T.visto-.8)*.42)):lt(-3,3,bt(0,.38,T.l)-bt(.38,.5,T.l)+bt(.5,1,T.l)):0;w.encaixa(n,T.c);let z=N?8.8:24.6,L=Math.max(z/2/(F*n.aspect),(N?7.6/T.f:11.5)/2/F),X=d+Math.sin(M*.2)*.05-.06+(w.quieto?.1:0),U=N?.5:.43,W=Pt/2+V-(N?0:3.5),re=N?2.6:2.7,ie=Tt*.45;n.position.set(W+Math.sin(X)*Math.cos(U)*L,re+Math.sin(U)*L,ie+Math.cos(X)*Math.cos(U)*L),n.lookAt(W,re,ie),e.uNv.value.set(L*1.05,L*1.05+46,1),n.updateMatrixWorld(),n.getWorldDirection(i),i.y=0,i.normalize().multiplyScalar(2e3).add(n.position),i.y=n.position.y,i.project(n),e.uHor.value=rt((i.y+1)/2,-.4,2),g&&(n.position.set(...g.p),n.lookAt(...g.l))},desenha:w=>w.R.render(t,n),move(w,T){p=-T*.005,d+=p},toque(w,T){let M=T.mira(w,n).ray,R=new k,S=null,m=.9;for(let F of o.atores){if(!F.ve)continue;let V=M.distanceToPoint(R.set(F.x,F.y+.7,F.z));V<m&&(m=V,S=F)}if(S){S.feliz=T.t+1.3,c.de(S,T.t);return}let y=M.origin,O=M.direction,P=f>.5?a:r,B=-(y.y-.8)/O.y,G=y.x+O.x*B,N=y.z+O.z*B;P.U.uToque.value.set(rt(G,0,Pt),rt(N,.3,Tt),T.t,1.3)}}}var wi=[["praia","praia",1,14,28,64],["montanha","montanha",2,10.5,31,74],["coqueiros","ilhas",1,15.4,26,41],["vulcao","ilhas",3,17.9,27,41],["flores","ilhas",0,13.5,25,39],["gelada","ilhas",2,9,27,43],["piratas","ilhas",1,17,28,43],["estrelas","ilhas",1,19.3,28,43],["ilhota","ilhas",1,16.4,19,30]],Yx=i=>i===3?-9:i===10?.04:i===11?.9:.5;function Pd(){let i=[],e=[],t,n,s,r,a=[],l=0,o=0,c=-1,u=0,f=0,h=14,d,p,_,g=-1,x,w=0,T=4,M=null,R,S=m=>[m?m*54:-18,m===1?-16:Math.sin(m*1.7)*9];return{secoes:["mundo"],estado:()=>({ilha:wi[g]?.[0]}),livre:m=>M=m,async carrega(){let[m,y,O,P,B,...G]=await Promise.all([fr(),rn("gente"),rn("praia",1),rn("montanha",1),rn("ilhas",1),...wi.map(z=>li("ilha-"+z[0]))]);t=Gi(),t.uOnda.value=1e4,n=new tn,s=new Ut(30,1,.5,420),n.add(cr(t));let N=[];for(let z=0;z<26;z++)N.push([-50+z*22,16+Je(z,1)*16,-60-Je(z,2)*30,14+Je(z,3)*14]);n.add(ur(t,N)),d=new je(new zt(1100,420).rotateX(-Math.PI/2),new _t({uniforms:t,vertexShader:"varying vec3 vW;varying float vD;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 v=viewMatrix*w;vD=-v.z;gl_Position=projectionMatrix*v;}",fragmentShader:`varying vec3 vW;varying float vD;uniform float uTempo,uNoite;uniform vec3 uCor,uCeu2;${ci}
 void main(){vec3 c=vec3(.19,.53,.78);vec2 q=floor(vW.xz*vec2(1.6,3.2));float t=floor(uTempo*2.5);float o=sin(q.x*.35+q.y*1.3+t*.35)*sin(q.y*.61-t*.21+q.x*.07);c+=vec3(.05,.07,.07)*step(.25,sin(vW.z*.35+sin(vW.x*.11)*2.+uTempo*.25));float r=rnd(floor(q/vec2(3.,1.))+floor(t*.16+rnd(floor(q/vec2(3.,1.)))));c+=vec3(.42,.36,.24)*step(.93,o)*step(.55,r);
 vec3 f=c*mix(uCor,vec3(dot(uCor,vec3(.33)))*vec3(.95,1.,1.08),.62)*1.04;f=mix(f,uCeu2,smoothstep(75.,230.,vD)*.94);gl_FragColor=vec4(f,1.);}`})),d.position.set(216,-.02,-40),d.renderOrder=0,n.add(d);{let z=B.ilhas.flores,L=z.w;if(!z.limpa){z.limpa=1,z.q=[...z.q].map((U,W)=>W%L<2?"3":U).join("");let X=[];for(let U=0;U<z.inst.length;U+=7)z.inst[U+1]+B.sp[z.inst[U]][2]/2>34&&X.push(...z.inst.slice(U,U+7));z.inst=X}}for(let z=0;z<wi.length;z++){let[L,X,U]=wi[z],W={praia:O,montanha:P,ilhas:B}[X],re=W.ilhas[L],ie=bi(t,W,re,G[z],{lado:U,altura:Yx,alto:re.degraus?0:.5,fundo:re.degraus?-1.2:-.5,pronta:1,verso:1,pocas:L==="estrelas"?Array.from({length:26},(E,C)=>[4+Je(C,1)*26,4+Je(C,2)*16,4.4,["#7fe0ff","#b48fff","#8fffc8","#ffd9a0"][C%4],1]):L==="vulcao"?[[15,9,7,"#ff8a3c",1],[21,14,4,"#ff8a3c",1]]:[],ganho:z===1||z===5?1.1:z===7?1.5:1,semPorta:X==="ilhas"}),[ce,Y]=S(z);ie.G.position.set(ce-re.w/2,re.degraus?1:0,Y-re.h/2),ie.x=ce,ie.z=Y,ie.l=re,ie.lib,n.add(ie.G),a.push(ie),await new Promise(E=>setTimeout(E))}{let z=Math.round(a[0].z-a[0].l.h/2),L=92,X=dr(t,m,"terra",{x1:L,z1:z,x0:a[0].x});X.position.y=.5,X.V.uS.value.set(0,0,1e4),n.add(X),e=[X];let U=an(),W=m.D,re=W.tipos,ie=(E,C,Z)=>wa(U,m,0,E,C,Z,.5,[C,Z,0,.5],Z>z-16),ce=[];for(let E=0;E<W.pos.length;E+=3)W.pos[E+2]>=430&&W.pos[E+2]<=455&&W.sp[re[W.pos[E]][0]][2]>60&&ce.push([W.pos[E],W.pos[E+1]/2]);for(let[E,C]of ce)ie(E,a[0].x-22+C,z-.6);for(let E=0;E<900;E++){let C=-120+Je(E,1)*208,Z=z-1-Je(E,2)*110;Z>z-5&&Math.abs(C-a[0].x)<23||Math.sin(C*.12)*Math.sin(Z*.14+C*.04)+.45<Je(E,3)*.9||Math.abs(C-a[1].x)<23&&Z>a[1].z-28||ie(C>25?W.extra.pine:W.pos[0],C,Z)}{let E=re.findIndex((C,Z)=>C[5]===1&&W.sp[C[0]][3]>30&&W.sp[C[0]][3]<56&&Z!==W.pos[0]&&W.pos.some(($,oe)=>oe%3===0&&$===Z&&W.pos[oe+2]>450));if(E>=0)for(let C=0;C<34;C++){let Z=a[0].x-24-Je(C,5)*80,$=z+1+Je(C,6)*11;ie(E,C%4?Z:a[0].x+24+Je(C,7)*5,$)}}W.tArte??(W.tArte=Rt(W.arte)),W.tLuz??(W.tLuz=Rt(W.luzImg));let Y=new je(Pn(U),Si({...t,uLuz:X.V.uLuz,uReg:X.V.uReg,uArte:{value:W.tArte},uGlow:{value:W.tLuz},uTam:{value:new Se(W.W,W.H)}},{vert:"vW=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);"}));Y.frustumCulled=!1,Y.renderOrder=1,n.add(Y),e.push(Y)}for(let z=2;z<10;z++){let L=a[[6,4,7,3,2,5,2,6][z-2]],X=new Xt;for(let U of L.G.children){if(U===L.sombra)continue;let W=new je(U.geometry,U.material);W.renderOrder=U.renderOrder,X.add(W)}X.position.set(z*54+20+Je(z,4)*14-L.l.w/2,0,-92-Je(z,6)*34-L.l.h/2),i.push(X),n.add(X)}{let z=a[1],[L,X]=[z.l.marcos.find(E=>E[1]===0),z.l.marcos.find(E=>E[1]>5)],U=z.G.position,W=new k(L[0]+1.6+U.x,3.6+U.y,L[2]-1+U.z),re=new k(22+4.5+U.x,9+5.6+U.y,X[2]+3+U.z);p={A:W,B:re};let ie=new mt().setFromPoints([W,re]);n.add(new Li(ie,new Ni({color:3352863})));let ce=new kn(.3,1,.3),Y=new gn({color:5921384});for(let E of[0,.36,.68,1]){let C=W.clone().lerp(re,E),Z=C.z-U.z,$=z.nivel.find(Te=>Z>=Te[0]&&Z<=Te[1])||z.nivel[0],oe=$[2]+U.y,Ae=new je(ce,Y);Ae.scale.y=C.y-oe+.2,Ae.position.set(C.x,(C.y+oe)/2,C.z),n.add(Ae)}}T=y.sp[y.quem.balao[0][0]][3]/16,r=Vi(t,y,["barca","cabine","cabine","s1","tm4","f5","s4","n2","tv1","gaivota","gaivota","gaivota","gaivota","barquinho","barco2","balao","foca","cao0","gato2"],{fino:{barca:15,cabine:20,gaivota:2,barquinho:7,barco2:7,balao:12}}),x=r.atores[0],x.x=-8,x.z=24,x.sx=x.sy=1.5,n.add(r.malha,r.sombra);let F=[],V=a[3];for(let z=0;z<14;z++)F.push([V.x-1.6+Math.random(),9.6,V.z-3.5,4]);for(let z=0;z<150;z++)F.push([a[5].x-20+Math.random()*40,Math.random()*14,a[5].z-14+Math.random()*30,5]);for(let z=0;z<150;z++)F.push([a[1].x-22+Math.random()*44,6+Math.random()*12,a[1].z-26+Math.random()*30,5]);for(let z=0;z<90;z++)F.push([a[7].x-14+Math.random()*28,1+Math.random()*3,a[7].z-10+Math.random()*20,1]);for(let z=0;z<60;z++)F.push([a[4].x-14+Math.random()*26,Math.random()*9,a[4].z-12+Math.random()*24,2]);_=Hi(t,F),_.v.uNeve.value=1,n.add(_)},mede(m){s&&(s.aspect=m.W/m.H,s.fov=s.aspect<1.1?36:28,s.updateProjectionMatrix(),t.uPx.value=m.H*m.dpr/2/Math.tan(s.fov*Math.PI/360),t.uAsp.value.set(s.aspect,1))},controle(m,y){if(m!=="ilha")return!1;let O=rt(this.base+o,0,8);if(y==="girar")return this.escolheu=!0,f=.11,!0;let P=y==="proxima"?O+1:y==="anterior"?O-1:wi.findIndex(B=>B[0]===y);return P<0&&y!=="anterior"&&(P=+y),P>=-1&&(P=(P+9)%9,this.escolheu=!0,o=P-this.base),!0},base:0,anda(m){let{t:y,dt:O,vivo:P}=m,B=m.sec.mundo;t.uTempo.value=y,B.curta&&!this.escolheu&&B.visto===0&&(this.volta=0);let G=B.curta?this.escolheu?this.base:Math.floor(Math.max(0,B.visto-1)/6.5)%9:rt(Math.floor(B.l*9.001),0,8);G!==this.base&&(this.base=G,o=0);let N=rt(G+o,0,8);N!==g&&(g=N,w=y,u=f=0,m.avisa("estado",{ilha:wi[N][0],indice:N,total:9})),l=P&&Math.abs(N-l)<3.5?l+(N-l)*(1-Math.pow(.09,O)):P?N-Math.sign(N-l)*3:N,Math.abs(N-l)<.002&&(l=N);let F=Math.floor(l),V=Math.min(8,F+1),z=bt(0,1,l-F),L=J=>lt(wi[F][J],wi[V][J],z);if(h=L(3),lr(t,h),t.uNev.value=0,!(m.toque&&m.toque.c===this)&&(u+=f,f*=.955,Math.abs(f)<.004)){let J=Math.round(u/6.283)*6.283;u+=(J-u)*(P?.03:.2)}let X=s.aspect<1.1,U=Math.tan(s.fov*Math.PI/360),W=1-Math.min(1,Math.abs(l-1)),re=L(X?4:5),ie=Math.sin((l-Math.floor(l))*Math.PI)*14,ce=Math.max(re/2/(U*s.aspect),(X?lt(15,27,W)/B.f:25)/2/U)+ie,Y=lt(a[F].x,a[V].x,z)-(X?0:re*.12),E=lt(a[F].z,a[V].z,z)+W*4+(X?0:(1-W)*4.4),C=X?lt(.62,.6,W):lt(.36,.44,W),Z=u+(m.quieto?.12:Math.sin(y*.16)*.12),$=(X?1:2.6)+W*3.5;t.uNv.value.set(ce*1.1,ce*1.1+150,.9);for(let J of e)J.visible=l<3.4;for(let J of i)J.visible=Math.abs(J.position.x+15-Y)<150;s.position.set(Y+Math.sin(Z)*Math.cos(C)*ce,$+Math.sin(C)*ce,E+Math.cos(Z)*Math.cos(C)*ce),s.lookAt(Y,$,E),m.encaixa(s,B.c),M&&(s.position.set(...M.p),s.lookAt(...M.l));for(let J=0;J<9;J++)a[J].G.visible=Math.abs(J-l)<2.1;let oe=r.atores,Ae=a[N],Te=Ae.x+(N===1?15:N===0?9:3.6),Pe=Ae.z+(N===1?31:N===0?17:Ae.l.h/2+1.2),De=Te-x.x,D=Pe-x.z,te=Math.hypot(De,D),ee=P?Math.min(te,Math.max(4,te*.9)*O):te;te>.05&&(x.x+=De/te*ee,x.z+=D/te*ee+(te>8?Math.sin(rt(te/54)*3.14)*O*6:0)),x.y=-.35+Math.sin(y*1.5)*.12,x.ry=rt(De*.02,-.35,.35)+Math.sin(y*.9)*.04,x.sombra=0;for(let J of[1,2]){let K=oe[J],xe=(y*.045+(J-1)*.5)%1,se=J===1?xe:1-xe;K.x=lt(p.A.x,p.B.x,se),K.y=lt(p.A.y,p.B.y,se)-2.85,K.z=lt(p.A.z,p.B.z,se)+.4,K.ry=Math.sin(y*1.4+J)*.09,K.sombra=0,K.sx=K.sy=.95,K.ve=Math.abs(l-1)<2}if(this.em!==N){this.em=N;let J=Ae.l,K=[];if(J.q)for(let xe=2;xe<J.h-2;xe++)for(let se=2;se<J.w-2;se++){let ye=J.q.charCodeAt(xe*J.w+se)-48;[1,7,8,16,42,32].includes(ye)&&K.push([se,xe])}if(J.q&&K.length<25)for(let xe=2;xe<J.h-2;xe++)for(let se=2;se<J.w-2;se++)[0,9].includes(J.q.charCodeAt(xe*J.w+se)-48)&&K.push([se,xe]);for(let xe=3;xe<19;xe++){if(xe>8&&xe<16)continue;let se=oe[xe],ye;if(J.degraus){let Re=Ae.nivel[[3,3,2,3,1,0][xe%6]];ye=[16+Je(xe,N)*12,lt(Re[0]+3,Re[1]-1.5,Je(xe,3)),Re[2]+1]}else{let Re=K[Math.floor(Je(xe*7.3+N*3.1,xe)*K.length)]||[J.w/2,J.h/2];ye=[Re[0]+.5,Re[1]+.7,.5]}se.x0=Ae.x-J.w/2+ye[0],se.z0=Ae.z-J.h/2+ye[1],se.y=ye[2],se.x=se.x0,se.z=se.z0,se.nasce=y+.25+xe*.05}oe[16].ve=N===5}for(let J=3;J<19;J++){if(J>8&&J<16)continue;let K=oe[J],xe=rt((y-K.nasce)*3),se=1.5*(xe<1&&P?Math.sin(xe*2.2)*1.2:1),ye=Math.sin(y*.5+J*2);K.x=K.x0+ye*.8,K.anda=Math.abs(Math.cos(y*.5+J*2))>.3,K.vira=Math.cos(y*.5+J*2)>0?1:-1,J>8?(K.q=0,K.ry=0,K.espelha=1):ui(K,y,y<(K.feliz||0)&&K.feliz),K.sx=K.sy=se,K.ve=(J!==16||N===5)&&xe>0}for(let J=9;J<13;J++){let K=oe[J],xe=y*.25+J*1.7;K.x=Ae.x+Math.sin(xe)*(16+J),K.z=Ae.z+Math.cos(xe*.8)*12,K.y=9+J%3*2+Math.sin(y+J),K.sx=1.9,K.sy=1.9*(.75+.35*Math.sin(y*9+J)),K.espelha=1,K.vira=Math.cos(xe)>0?1:-1,K.sombra=0}{let J=oe[13],K=oe[14],xe=oe[15],se=Ae.x;J.x=se-24+y*.8%60,J.z=Ae.z+19+(N===1?14:0),K.x=se+26-(y*.6+20)%60,K.z=Ae.z-20-(N===1?14:0);for(let He of[J,K])He.y=-.2+Math.sin(y*1.7+He.i)*.1,He.sx=He.sy=1.4,He.sombra=0,He.ry=Math.sin(y+He.i)*.06;K.espelha=1,K.vira=-1,s.updateMatrixWorld();let ye=ce*1.75,Re=m.ponto((X?.17:.86)+Math.sin(y*.05)*.03,(X?.5+B.c-B.f/2+.115:.25)+Math.sin(y*.5)*.006,ye,s);xe.x=Re.x,xe.y=Re.y,xe.z=Re.z,xe.sx=xe.sy=(X?.085:.12)*2*ye*U/T,xe.sombra=0}r.grava()},desenha:m=>m.R.render(n,s),move(m,y){f=-y*.008,u+=f},toque(m,y){let O=y.mira(m,s).ray,P=new k,B=null,G=1.2;for(let L of r.atores){if(!L.ve)continue;let X=O.distanceToPoint(P.set(L.x,L.y+.9,L.z));X<G&&(G=X,B=L)}if(B)return void(B.feliz=y.t+1.3);let N=O.origin,F=O.direction,V=-(N.y-1.5)/F.y,z=a[g];z.U.uToque.value.set(N.x+F.x*V-z.G.position.x,N.z+F.z*V-z.G.position.z,y.t,2.4),y.avisa("lugar",{id:wi[g][0],chegou:!0,x:m.clientX,y:m.clientY})}}}var Vu=["#7fe0ff","#b48fff","#8fffc8"],Zx=i=>{let e=new je(new zt(2,2),new _t({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 vU;uniform vec2 uAsp;uniform float uTempo;float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 p=floor(vU*uAsp*110.)/110.;float y=1.-p.y;vec3 c=mix(vec3(.03,.02,.075),vec3(.085,.055,.19),smoothstep(0.,.55,y));c+=vec3(.05,.03,.12)*smoothstep(.5,0.,distance(p,vec2(uAsp.x*.5,.45)));
for(int i=0;i<3;i++){float f=float(i),w=.16-.035*f,x=p.x/w+f*7.3,k=floor(x),d=abs(fract(x)-.5)*2.,h=(.10+.16*r(vec2(k,f)))*(1.25-f*.22)*(uAsp.x<1.1?1.75:1.);float b=h*(1.-pow(d,.75))+.045*(1.-f*.3)+.02*r(vec2(floor(p.x*36.),f));if(y<b)c=mix(vec3(.13,.09,.27),vec3(.045,.03,.10),f*.5)*(1.-.35*step(d,.0))*(.85+.3*step(.0,fract(x)-.5)*.6);}
vec2 g=floor(vU*uAsp*170.);float s=r(g);c+=step(.9975,s)*(.35+.35*sin(uTempo*1.4+s*800.))*mix(vec3(.4,.8,1.),vec3(.7,.5,1.),r(g+3.));gl_FragColor=vec4(c,1.);}`}));return e.frustumCulled=!1,e.renderOrder=-10,e};function Id(){let i,e,t,n,s,r,a,l,o,c=0,u=0,f,h=null,d=null,p=0;return{secoes:["fundezas"],get cam(){return t},altar:()=>[o.altar[0],.9,o.altar[1]],livre:_=>h=_,async carrega(){let[_,g,x]=await Promise.all([rn("gente"),rn("fundezas",1),li("ilha-fundezas")]);o=g.ilhas.fundezas,i=Gi(),e=new tn,t=new Ut(30,1,.3,200),i.uCinza.value=1,i.uNoite.value=1,i.uOnda.value=1e4,i.uCor.value.set(.4,.33,.6),i.uCeu1.value.set(.035,.025,.08),i.uCeu2.value.set(.1,.06,.2),i.uFim.value.set(.07,.045,.15),i.uNev.value=.5,i.uForca.value=0,i.uOrig.value.set(13,10),e.add(Zx(i));let[w,T]=o.altar,M=o.brilho.map(([V,z,L,X])=>[V,z+(L==="cogumL"?.3:0),{cogumL:4.6,cogG:6,cristalE:3,cristalG:2.6,cogumL1:2.4,luzinha:1.3}[L]||2,L==="cristalE"?["#7fd3ff","#ff9fe0","#8fffc0"][X]:Vu[X||0],L==="luzinha"?.6:1]);M.push([w,T+.4,5,"#ffd98a",1]);let R=o.inst.slice(),S=[];for(let V=0;V<o.inst.length;V+=7){let z=g.sp[o.inst[V]];z[3]>10&&z[3]<40&&z[2]<30&&S.push(o.inst.slice(V,V+7))}let m=[];for(let V=0;V<230;V++){let z=-26+Je(V,1)*(o.w+52),L=-26+Je(V,2)*(o.h+40);if(z>-1&&z<o.w+1&&L>-1&&L<o.h+1)continue;let X=S[Je(V,3)*S.length|0].slice();X[1]=Math.round(z*16),X[2]=0,X[3]=Math.round(L*16),R.push(...X),V%2&&m.push([z+g.sp[X[0]][2]/32,g.sp[X[0]][3]/32,L,V%3])}n=bi(i,g,{...o,inst:R},x,{lado:4,altura:V=>V===27||V===29?0:-9,fundo:-.05,pronta:1,solta:1,verso:1,ganho:1.5,pocas:M,semPorta:1}),e.add(n.G);{let V=new je(new zt(200,200).rotateX(-Math.PI/2),new _t({uniforms:i,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:"varying vec3 vW;uniform vec3 uFim;float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 t=floor(vW.xz),q=floor(vW.xz*16.);float l=smoothstep(.9,2.,max(fwidth(vW.x),fwidth(vW.z))*16.),d=1./gl_FragCoord.w;vec3 c=vec3(.125,.085,.225)*(1.+.22*(r(t)-.5)+.2*(r(floor(vW.xz/3.))-.5));c*=1.+(1.-l)*(.5*step(.965,r(floor(q/vec2(3.,1.))))-.3*step(r(floor(q/vec2(2.,1.))+7.),.03));gl_FragColor=vec4(mix(c,uFim*.62,smoothstep(26.,62.,d)),1.);}"}));V.position.set(o.w/2,-.06,o.h/2),V.renderOrder=2,e.add(V)}r=$l(Array.from({length:o.h*o.w},(V,z)=>{let L=o.q.charCodeAt(z)-48,X=z%o.w,U=z/o.w|0;return(L===27||L===29)&&!o.brilho.some(W=>W[2]!=="luzinha"&&Math.abs(W[0]-.5-X)<1&&Math.abs(W[1]-1-U)<1)&&!(Math.abs(X+.5-w)<1&&Math.abs(U+1-T)<1.1)?".":"#"}).join(""),o.w,o.h),s=Vi(i,_,["s1","f3","tm4","bbM"],{luz:n.U.uLuz,reg:n.U.uReg}),a=s.atores[0],s.V.uCor={value:new k(.8,.74,.98)},s.atores.forEach((V,z)=>{let L=r.perto(w+[1.6,-5,6,3][z],T+[2.4,2,-1,5][z])||[w,T];V.x=L[0]+.5,V.z=L[1]+.7,V.sx=V.sy=1.35,V.espera=1+z}),l=hr();let y=[];for(let V=0;V<120;V++)y.push([Math.random()*o.w,Math.random()*2,Math.random()*o.h,6]);let O=Hi(i,y),P=[],B=[],G=[];for(let[V,z,L,X]of o.brilho){if(L==="luzinha")continue;P.push(V,{cogumL:1.7,cogG:2.6,cristalE:.7,cristalG:.7}[L]||.6,z+.2);let U=new nt(L==="cristalE"?["#7fd3ff","#ff9fe0","#8fffc0"][X]:Vu[X||0]);B.push(U.r,U.g,U.b),G.push({cogumL:4,cogG:6}[L]||2.4)}for(let[V,z,L,X]of m){P.push(V,z,L+.2);let U=new nt(Vu[X]);B.push(U.r*.8,U.g*.8,U.b*.8),G.push(2.6)}P.push(w,1.7,T+.1),B.push(1,.72,.35),G.push(4.5);let N=new mt;N.setAttribute("position",new $e(P,3)),N.setAttribute("aC",new $e(B,3)),N.setAttribute("aS",new $e(G,1));let F=new ts(N,new _t({uniforms:i,transparent:!0,depthWrite:!1,blending:rs,vertexShader:"attribute vec3 aC;attribute float aS;varying vec3 vC;uniform float uTempo,uPx;uniform vec4 uToque;void main(){vC=aC*(.42+.1*sin(uTempo*1.3+position.x*2.+position.z));float d=distance(position.xz,uToque.xy),t=uTempo-uToque.z;vC*=1.+2.2*smoothstep(1.2,0.,abs(d-t*7.))*step(0.,t)*step(t,3.);vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=aS*uPx/-v.z;}",fragmentShader:"varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*pow(max(0.,1.-d),2.2),1.);}"}));F.frustumCulled=!1,F.renderOrder=7,e.add(s.malha,s.sombra,l,O,F),f=new k(a.x,0,a.z)},mede(_){t&&(t.aspect=_.W/_.H,t.fov=t.aspect<1.1?36:28,t.updateProjectionMatrix(),i.uPx.value=_.H*_.dpr/2/Math.tan(t.fov*Math.PI/360),i.uAsp.value.set(t.aspect,1))},anda(_){let{t:g,dt:x,vivo:w}=_,T=_.sec.fundezas;i.uTempo.value=g;for(let F of s.atores){if(F.anda=!1,w&&!(g<(F.feliz||0))){if(F.rota?.length)Sa(F,x,F===a&&d?3.4:1.5)&&F===a&&d&&(d.ao?.(),d=null,F.espera=5);else if((F.espera-=x)<0){F.espera=1.5+Math.random()*3;let[V,z]=o.altar;F.rota=F===a?r.rota(F.x,F.z,V-4+Math.random()*9,z+1.8+Math.random()*4):r.rota(F.x,F.z,rt(F.x+(Math.random()-.5)*12,1,o.w-1),rt(F.z+(Math.random()-.5)*10,1,o.h-1)).slice(0,14)}}ui(F,g,g<(F.feliz||0)&&F.feliz)}s.grava(),l.anda(g),_.toque&&_.toque.c===this||(c+=u,u*=.93,c*=.985),c=rt(c,-.7,.7);let M=t.aspect<1.1,R=Math.tan(t.fov*Math.PI/360),S=1-Math.pow(.3,x);f.x+=(rt(a.x,8,o.w-8)-f.x)*S,f.z+=(rt(a.z,7,o.h-6)-f.z)*S;let m=M?15.5:31,y=Math.max(m/2/(R*t.aspect),(M?13/T.f:20)/2/R)*lt(1.12,1,bt(0,.4,T.l)),O=M?.6:.2,P=lt(o.w/2,f.x,O)-(M?0:4),B=lt(o.h/2,f.z,O),G=c+lt(-.2,.2,T.l)+Math.sin(g*.13)*.03,N=M?.62:.56;t.position.set(P+Math.sin(G)*Math.cos(N)*y,1.4+Math.sin(N)*y,B+Math.cos(G)*Math.cos(N)*y),t.lookAt(P,1.4,B),_.encaixa(t,T.c),h&&(t.position.set(...h.p),t.lookAt(...h.l))},desenha:_=>_.R.render(e,t),move(_,g){u=-g*.005,c+=u},toque(_,g){let x=g.mira(_,t).ray,w=new k,T=x.origin,M=x.direction,[R,S]=o.altar;for(let B of s.atores)if(x.distanceToPoint(w.set(B.x,.8,B.z))<.9){B.feliz=g.t+1.3,l.de(B,g.t);return}let m=-T.y/M.y,y=T.x+M.x*m,O=T.z+M.z*m;if(m<0)return;i.uToque.value.set(y,O,g.t,1.4),n.U.uToque.value.set(y,O,g.t,1.4);let P=x.distanceToPoint(w.set(R,.8,S))<1.3;d=P?{ao(){i.uToque.value.set(R,S,i.uTempo.value,1.4),g.avisa("lugar",{id:"altar",chegou:!0,...g.naTela(R,1.8,S,t)})}}:{},P&&g.avisa("lugar",{id:"altar",chegou:!1,...g.naTela(R,1.8,S,t)}),a.rota=r.rota(a.x,a.z,P?R:y,P?S+1.2:O)}}}var on=null,fs=[],Hu=[],nc=document.documentElement,qu=(i,e={})=>{let t=i==="lugar";document.dispatchEvent(new CustomEvent(t?"mopalu:lugar":"mopalu:cena",{detail:t?e:{tipo:i,...e}}))},Wu=()=>(nc.classList.remove("cenas-vivas"),nc.classList.add("cenas-fixas"),qu("fixa"),!1),Ta=window.MopaluCenas={vivo:!1,ILHAS:["praia","montanha","coqueiros","vulcao","flores","gelada","piratas","estrelas","ilhota"],async iniciar(i={}){if(on)return!0;let e=typeof i.canvas=="object"&&i.canvas||document.querySelector(i.canvas||"#palco"),t=i.quieto??matchMedia("(prefers-reduced-motion:reduce)").matches;if(!e||!i.forcar&&(t||navigator.connection?.saveData))return Wu();hd(i.base||"assets/cenas/");try{on=fd({cv:e,quieto:t,guarda:!!window.__foto,avisa:qu,caiu(){Ta.vivo=!1,Wu()}})}catch{return on=null,Wu()}fs=[Td(on.R),Rd(on.R),Pd(on.R),Id(on.R)];for(let n of fs)on.poe(n);return Ta.cenas=fs,Ta.S=on,new Promise(n=>{let s=r=>{r.detail.tipo==="pronta"&&(document.removeEventListener("mopalu:cena",s),requestAnimationFrame(()=>{nc.classList.remove("cenas-fixas"),nc.classList.add("cenas-vivas"),Ta.vivo=!0;for(let a of Hu)Ta.controle(...a);Hu=[],qu("viva"),n(!0)}))};document.addEventListener("mopalu:cena",s),on.e.pinta(60)})},controle(i,e){if(!on)return void Hu.push([i,e]);for(let t of fs)if(t.controle){let n=()=>{t.controle(i,e,on.e),on.e.pinta(60)};t.pronta?n():(t.fila??(t.fila=[])).push(n)}},aparelho:()=>fs[0]?.ap?.caixa(on.e),estado:()=>Object.assign({},...fs.filter(i=>i.pronta).map(i=>i.estado?.())),pausar(){on?.pausa(!0)},continuar(){on?.pausa(!1)}};document.addEventListener("mopalu:cena",i=>{if(i.detail.tipo==="pronta"){for(let e of fs)if(e.pronta&&e.fila){let t=e.fila;e.fila=null,t.forEach(n=>n())}}});document.dispatchEvent(new CustomEvent("mopalu:cena",{detail:{tipo:"carregada"}}));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
//# cenas 1337950bea568479
