(()=>{var Rh=0,wc=1,Ph=2;var kr=1,Ih=2,Ls=3,Hn=0,Qt=1,sn=2,ki=0,Ds=1,Gi=2,Ac=3,Tc=4,Lo=5;var Vi=100,Nh=101,Lh=102,Dh=103,Uh=104,Fh=200,Do=201,Oh=202,Bh=203,Ec=204,Gr=205,zh=206,kh=207,Gh=208,Vh=209,Hh=210,Wh=211,Xh=212,qh=213,Yh=214,Ya=0,Za=1,Ja=2,ds=3,$a=4,Ka=5,Qa=6,ja=7,Cc=0,Zh=1,Jh=2,Wn=0,Rc=1,Pc=2,Ic=3,Nc=4,Lc=5,Dc=6,Uc=7;var Fc=300,ri=301,vi=302,Vr=303,Hr=304,eo=1e3,Fn=1001,to=1002,Mt=1003,Uo=1004;var Oc=1005;var Ft=1006,$h=1007;var Hi=1008;var rn=1009,Bc=1010,zc=1011,Us=1012,Fo=1013,En=1014,jt=1015,Cn=1016,Oo=1017,Bo=1018,Wi=1020,kc=35902,Gc=35899,Vc=1021,Hc=1022,Rn=1023,On=1026,Xn=1027,zo=1028,ko=1029,_i=1030,Go=1031;var Vo=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Ho=35840,Wo=35841,Xo=35842,qo=35843,Yo=36196,Zo=37492,Jo=37496,$o=37488,Ko=37489,Zr=37490,Qo=37491,jo=37808,el=37809,tl=37810,nl=37811,il=37812,sl=37813,rl=37814,al=37815,ol=37816,ll=37817,cl=37818,ul=37819,hl=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,xl=36284,Jr=36285,vl=36286;var lr=2300,no=2301,Xa=2302,fc=2303,dc=2400,pc=2401,mc=2402;var Kh=3200;var _l=0,Qh=1,Pn="",Kt="srgb",cr="srgb-linear",ur="linear",vt="srgb";var qa=7680,Wc=7681;var Xc=517;var jh=519,ef=512,tf=513,nf=514,qc=515,sf=516,rf=517,Yc=518,Zc=519,Jc=35044;var $c="300 es",mn=2e3,ps=2001;function wd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ad={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ad.Float16Array=Float16Array);function Td(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){let i=hr("canvas");return i.style.display="block",i}var Bu={},ms=null;function fr(...i){let e="THREE."+i.shift();ms?ms("log",e,...i):console.log(e,...i)}function of(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=of(i);let e="THREE."+i.shift();if(ms)ms("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=of(i);let e="THREE."+i.shift();if(ms)ms("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function gn(...i){let e=i.join(" ");e in Bu||(Bu[e]=!0,Ke(...i))}function lf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var cf={[Ya]:Ya,[Ja]:Qa,[$a]:$a,[ds]:Ka,[Za]:Za,[Qa]:Ja,[ja]:ja,[Ka]:ds},Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ol=Math.PI/180,io=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function Ed(i,e){return(i%e+e)%e}function Bl(i,e,t){return(1-t)*i+t*e}function yl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ml(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ml(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function hf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ml(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var nu=class nu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nu.prototype.isVector2=!0;var Se=nu,zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],h=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||o!==d||c!==h||u!==p){let m=o*d+c*h+u*p+f*_;m<0&&(d=-d,h=-h,p=-p,_=-_,m=-m);let x=1-l;if(m<.9995){let w=Math.acos(m),T=Math.sin(w);x=Math.sin(x*w)/T,l=Math.sin(l*w)/T,o=o*x+d*l,c=c*x+h*l,u=u*x+p*l,f=f*x+_*l}else{o=o*x+d*l,c=c*x+h*l,u=u*x+p*l,f=f*x+_*l;let w=1/Math.sqrt(o*o+c*c+u*u+f*f);o*=w,c*=w,u*=w,f*=w}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],h=r[a+2],p=r[a+3];return e[t]=l*p+u*f+o*h-c*d,e[t+1]=o*p+u*d+c*f-l*h,e[t+2]=c*p+u*h+l*d-o*f,e[t+3]=u*p-l*f-o*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(s/2),f=l(r/2),d=o(n/2),h=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"YZX":this._x=d*u*f+c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f-d*h*p;break;case"XZY":this._x=d*u*f-c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f+d*h*p;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],u=t[6],f=t[10],d=n+l+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-o)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(n>l&&n>f){let h=2*Math.sqrt(1+n-l-f);this._w=(u-o)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(l>f){let h=2*Math.sqrt(1+l-n-f);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(o+u)/h}else{let h=2*Math.sqrt(1+f-n-l);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(o+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=n*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-n*c,this._z=r*u+a*c+n*o-s*l,this._w=a*u-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},iu=class iu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),u=2*(l*t-r*s),f=2*(r*n-a*t);return this.x=t+o*c+a*f-l*u,this.y=n+o*u+l*c-r*f,this.z=s+o*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zl.copy(this).projectOnVector(e),this.sub(zl)}reflect(e){return this.sub(zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};iu.prototype.isVector3=!0;var O=iu,zl=new O,zu=new zn,su=class su{constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],p=n[8],_=s[0],m=s[3],x=s[6],w=s[1],T=s[4],b=s[7],E=s[2],y=s[5],g=s[8];return r[0]=a*_+l*w+o*E,r[3]=a*m+l*T+o*y,r[6]=a*x+l*b+o*g,r[1]=c*_+u*w+f*E,r[4]=c*m+u*T+f*y,r[7]=c*x+u*b+f*g,r[2]=d*_+h*w+p*E,r[5]=d*m+h*T+p*y,r[8]=d*x+h*b+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-n*r*u+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],f=u*a-l*c,d=l*o-u*r,h=c*r-a*o,p=t*f+n*d+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(s*c-u*n)*_,e[2]=(l*n-s*a)*_,e[3]=d*_,e[4]=(u*t-s*o)*_,e[5]=(s*r-l*t)*_,e[6]=h*_,e[7]=(n*o-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kl.makeScale(e,t)),this}rotate(e){return gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kl.makeRotation(-e)),this}translate(e,t){return gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};su.prototype.isMatrix3=!0;var tt=su,kl=new tt,ku=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){let i={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cr]:{primaries:e,whitePoint:n,transfer:ur,toXYZ:ku,fromXYZ:Gu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:ku,fromXYZ:Gu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}var ht=Cd();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zi,so=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zi===void 0&&(Zi=hr("canvas")),Zi.width=e.width,Zi.height=e.height;let s=Zi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rd=0,gs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Gl(s[a].image)):r.push(Gl(s[a]))}else r=Gl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?so.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Pd=0,Vl=new O,Gt=class i extends Bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=Ft,a=Hi,l=Rn,o=rn,c=i.DEFAULT_ANISOTROPY,u=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=yi(),this.name="",this.source=new gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vl).x}get height(){return this.source.getSize(Vl).y}get depth(){return this.source.getSize(Vl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case eo:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case eo:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Fc;Gt.DEFAULT_ANISOTROPY=1;var ru=class ru{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=lt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],u=o[4],f=o[8],d=o[1],h=o[5],p=o[9],_=o[2],m=o[6],x=o[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,b=(h+1)/2,E=(x+1)/2,y=(u+d)/4,g=(f+_)/4,M=(p+m)/4;return T>b&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=y/n,r=g/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=y/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=M/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-p)/w,this.y=(f-_)/w,this.z=(d-u)/w,this.w=Math.acos((c+h+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ru.prototype.isVector4=!0;var mt=ru,ro=class extends Bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new gs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},dr=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ao=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var No=class No{constructor(e,t,n,s,r,a,l,o,c,u,f,d,h,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,u,f,d,h,p,_,m)}set(e,t,n,s,r,a,l,o,c,u,f,d,h,p,_,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=o,x[2]=c,x[6]=u,x[10]=f,x[14]=d,x[3]=h,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new No().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ji.setFromMatrixColumn(e,0).length(),r=1/Ji.setFromMatrixColumn(e,1).length(),a=1/Ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,h=a*f,p=l*u,_=l*f;t[0]=o*u,t[4]=-o*f,t[8]=c,t[1]=h+p*c,t[5]=d-_*c,t[9]=-l*o,t[2]=_-d*c,t[6]=p+h*c,t[10]=a*o}else if(e.order==="YXZ"){let d=o*u,h=o*f,p=c*u,_=c*f;t[0]=d+_*l,t[4]=p*l-h,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-l,t[2]=h*l-p,t[6]=_+d*l,t[10]=a*o}else if(e.order==="ZXY"){let d=o*u,h=o*f,p=c*u,_=c*f;t[0]=d-_*l,t[4]=-a*f,t[8]=p+h*l,t[1]=h+p*l,t[5]=a*u,t[9]=_-d*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let d=a*u,h=a*f,p=l*u,_=l*f;t[0]=o*u,t[4]=p*c-h,t[8]=d*c+_,t[1]=o*f,t[5]=_*c+d,t[9]=h*c-p,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,h=a*c,p=l*o,_=l*c;t[0]=o*u,t[4]=_-d*f,t[8]=p*f+h,t[1]=f,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=h*f+p,t[10]=d-_*f}else if(e.order==="XZY"){let d=a*o,h=a*c,p=l*o,_=l*c;t[0]=o*u,t[4]=-f,t[8]=c*u,t[1]=d*f+_,t[5]=a*u,t[9]=h*f-p,t[2]=p*f-h,t[6]=l*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Nd)}lookAt(e,t,n){let s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),ui.crossVectors(n,on),ui.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ui.crossVectors(n,on)),ui.normalize(),ua.crossVectors(on,ui),s[0]=ui.x,s[4]=ua.x,s[8]=on.x,s[1]=ui.y,s[5]=ua.y,s[9]=on.y,s[2]=ui.z,s[6]=ua.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],p=n[2],_=n[6],m=n[10],x=n[14],w=n[3],T=n[7],b=n[11],E=n[15],y=s[0],g=s[4],M=s[8],L=s[12],P=s[1],N=s[5],D=s[9],C=s[13],I=s[2],z=s[6],J=s[10],k=s[14],$=s[3],G=s[7],F=s[11],U=s[15];return r[0]=a*y+l*P+o*I+c*$,r[4]=a*g+l*N+o*z+c*G,r[8]=a*M+l*D+o*J+c*F,r[12]=a*L+l*C+o*k+c*U,r[1]=u*y+f*P+d*I+h*$,r[5]=u*g+f*N+d*z+h*G,r[9]=u*M+f*D+d*J+h*F,r[13]=u*L+f*C+d*k+h*U,r[2]=p*y+_*P+m*I+x*$,r[6]=p*g+_*N+m*z+x*G,r[10]=p*M+_*D+m*J+x*F,r[14]=p*L+_*C+m*k+x*U,r[3]=w*y+T*P+b*I+E*$,r[7]=w*g+T*N+b*z+E*G,r[11]=w*M+T*D+b*J+E*F,r[15]=w*L+T*C+b*k+E*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],p=e[3],_=e[7],m=e[11],x=e[15],w=o*h-c*d,T=l*h-c*f,b=l*d-o*f,E=a*h-c*u,y=a*d-o*u,g=a*f-l*u;return t*(_*w-m*T+x*b)-n*(p*w-m*E+x*y)+s*(p*T-_*E+x*g)-r*(p*b-_*y+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(a*u-l*c)-n*(r*u-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],p=e[12],_=e[13],m=e[14],x=e[15],w=t*l-n*a,T=t*o-s*a,b=t*c-r*a,E=n*o-s*l,y=n*c-r*l,g=s*c-r*o,M=u*_-f*p,L=u*m-d*p,P=u*x-h*p,N=f*m-d*_,D=f*x-h*_,C=d*x-h*m,I=w*C-T*D+b*N+E*P-y*L+g*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return e[0]=(l*C-o*D+c*N)*z,e[1]=(s*D-n*C-r*N)*z,e[2]=(_*g-m*y+x*E)*z,e[3]=(d*y-f*g-h*E)*z,e[4]=(o*P-a*C-c*L)*z,e[5]=(t*C-s*P+r*L)*z,e[6]=(m*b-p*g-x*T)*z,e[7]=(u*g-d*b+h*T)*z,e[8]=(a*D-l*P+c*M)*z,e[9]=(n*P-t*D-r*M)*z,e[10]=(p*y-_*b+x*w)*z,e[11]=(f*b-u*y-h*w)*z,e[12]=(l*L-a*N-o*M)*z,e[13]=(t*N-n*L+s*M)*z,e[14]=(_*T-p*E-m*w)*z,e[15]=(u*E-f*T+d*w)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,u=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+n,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,u=a+a,f=l+l,d=r*c,h=r*u,p=r*f,_=a*u,m=a*f,x=l*f,w=o*c,T=o*u,b=o*f,E=n.x,y=n.y,g=n.z;return s[0]=(1-(_+x))*E,s[1]=(h+b)*E,s[2]=(p-T)*E,s[3]=0,s[4]=(h-b)*y,s[5]=(1-(d+x))*y,s[6]=(m+w)*y,s[7]=0,s[8]=(p+T)*g,s[9]=(m-w)*g,s[10]=(1-(d+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ji.set(s[0],s[1],s[2]).length(),l=Ji.set(s[4],s[5],s[6]).length(),o=Ji.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_n.copy(this);let c=1/a,u=1/l,f=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=u,_n.elements[5]*=u,_n.elements[6]*=u,_n.elements[8]*=f,_n.elements[9]*=f,_n.elements[10]*=f,t.setFromRotationMatrix(_n),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=mn,o=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s),p,_;if(o)p=r/(a-r),_=a*r/(a-r);else if(l===mn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===ps)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=mn,o=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s),p,_;if(o)p=1/(a-r),_=a/(a-r);else if(l===mn)p=-2/(a-r),_=-(a+r)/(a-r);else if(l===ps)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};No.prototype.isMatrix4=!0;var ft=No,Ji=new O,_n=new ft,Id=new O(0,0,0),Nd=new O(1,1,1),ui=new O,ua=new O,on=new O,Vu=new ft,Hu=new zn,ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,h),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,h));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ld=0,Wu=new O,$i=new zn,Jn=new ft,ha=new O,Js=new O,Dd=new O,Ud=new zn,Xu=new O(1,0,0),qu=new O(0,1,0),Yu=new O(0,0,1),Zu={type:"added"},Fd={type:"removed"},Ki={type:"childadded",child:null},Hl={type:"childremoved",child:null},Wl=!0,Xl=!0,Vt=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new ti,n=new zn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new tt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Wl,this.matrixWorldAutoUpdate=Xl,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(Xu,e)}rotateY(e){return this.rotateOnAxis(qu,e)}rotateZ(e){return this.rotateOnAxis(Yu,e)}translateOnAxis(e,t){return Wu.copy(e).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xu,e)}translateY(e){return this.translateOnAxis(qu,e)}translateZ(e){return this.translateOnAxis(Yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Js,ha,this.up):Jn.lookAt(ha,Js,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Jn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zu),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zu),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,Dd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,Ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let f=o[c];r(e.shapes,f)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),h=a(e.animations),p=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xl=e}};Vt.DEFAULT_UP=new O(0,1,0);var cn=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Od={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;c.inputState.pinching&&d>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Od)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},Ri={h:0,s:0,l:0};function ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Ed(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ql(a,r,e+1/3),this.g=ql(a,r,e),this.b=ql(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=ff[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return ht.workingToColorSpace(qt.copy(this),e),Math.round(lt(qt.r*255,0,255))*65536+Math.round(lt(qt.g*255,0,255))*256+Math.round(lt(qt.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(qt.copy(this),t);let n=qt.r,s=qt.g,r=qt.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=u<=.5?f/(a+l):f/(2-a-l),a){case n:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-n)/f+2;break;case r:o=(n-s)/f+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Kt){ht.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,s=qt.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yn),this.setHSL(yn.h+e,yn.s+t,yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yn),e.getHSL(Ri),yn.s===0&&(yn.h=Ri.h),Ri.s===0&&(Ri.h=yn.h);let n=Bl(yn.h,Ri.h,t),s=Bl(yn.s,Ri.s,t),r=Bl(yn.l,Ri.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Qe;Qe.NAMES=ff;var Yt=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mn=new O,$n=new O,Yl=new O,Kn=new O,Qi=new O,ji=new O,Ju=new O,Zl=new O,Jl=new O,$l=new O,Kl=new mt,Ql=new mt,jl=new mt,_s=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),$n.subVectors(n,t),Yl.subVectors(e,t);let a=Mn.dot(Mn),l=Mn.dot($n),o=Mn.dot(Yl),c=$n.dot($n),u=$n.dot(Yl),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(c*o-l*u)*d,p=(a*u-l*o)*d;return r.set(1-h-p,p,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,Kn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Kn.x),o.addScaledVector(a,Kn.y),o.addScaledVector(l,Kn.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return Kl.setScalar(0),Ql.setScalar(0),jl.setScalar(0),Kl.fromBufferAttribute(e,t),Ql.fromBufferAttribute(e,n),jl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Kl,r.x),a.addScaledVector(Ql,r.y),a.addScaledVector(jl,r.z),a}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),$n.subVectors(e,t),Mn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Mn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Qi.subVectors(s,n),ji.subVectors(r,n),Zl.subVectors(e,n);let o=Qi.dot(Zl),c=ji.dot(Zl);if(o<=0&&c<=0)return t.copy(n);Jl.subVectors(e,s);let u=Qi.dot(Jl),f=ji.dot(Jl);if(u>=0&&f<=u)return t.copy(s);let d=o*f-u*c;if(d<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(Qi,a);$l.subVectors(e,r);let h=Qi.dot($l),p=ji.dot($l);if(p>=0&&h<=p)return t.copy(r);let _=h*c-o*p;if(_<=0&&c>=0&&p<=0)return l=c/(c-p),t.copy(n).addScaledVector(ji,l);let m=u*p-h*f;if(m<=0&&f-u>=0&&h-p>=0)return Ju.subVectors(r,s),l=(f-u)/(f-u+(h-p)),t.copy(s).addScaledVector(Ju,l);let x=1/(m+_+d);return a=_*x,l=d*x,t.copy(n).addScaledVector(Qi,a).addScaledVector(ji,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter($s),da.subVectors(this.max,$s),es.subVectors(e.a,$s),ts.subVectors(e.b,$s),ns.subVectors(e.c,$s),!ec(Bd,es,ts,ns,da)))return!1;hi.subVectors(ts,es),fi.subVectors(ns,ts),Pi.subVectors(es,ns);let t=[0,-hi.z,hi.y,0,-fi.z,fi.y,0,-Pi.z,Pi.y,hi.z,0,-hi.x,fi.z,0,-fi.x,Pi.z,0,-Pi.x,-hi.y,hi.x,0,-fi.y,fi.x,0,-Pi.y,Pi.x,0];return ec(t,es,ts,ns,da)?(pa.crossVectors(hi,fi),t=[pa.x,pa.y,pa.z],ec(t,es,ts,ns,da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new O,new O,new O,new O,new O,new O,new O,new O],Sn=new O,fa=new kn,es=new O,ts=new O,ns=new O,hi=new O,fi=new O,Pi=new O,$s=new O,da=new O,pa=new O,Ii=new O,Bd=[1,0,0,0,1,0,0,0,1];function ec(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ii.fromArray(i,r);let l=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),o=e.dot(Ii),c=t.dot(Ii),u=n.dot(Ii);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var Dt=new O,ma=new Se,zd=0,tn=class extends Bn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=jt,this.version=0,this._normalizationScale=e!==void 0?Ml(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hf(e,this.array)}};var ys=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ms=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},kd=new kn,Ks=new O,tc=new O,Gn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let t=Ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(tc)),this.expandByPoint(Ks.copy(e.center).sub(tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gd=0,pn=new ft,nc=new Vt,is=new O,ln=new kn,Qs=new kn,Dn=new O,ga=new O,xa=new O,gt=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wd(e)?Ms:ys)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return nc.lookAt(e),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(ga.addVectors(this.boundingBox.min,ln.min),xa.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(ga),this.boundingBox.expandByPoint(xa)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Qs.setFromBufferAttribute(l),this.morphTargetsRelative?(ga.addVectors(ln.min,Qs.min),xa.addVectors(ln.max,Qs.max),ln.expandByPoint(ga),ln.expandByPoint(xa)):(ln.expandByPoint(Qs.min),ln.expandByPoint(Qs.max))}ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Dn.fromBufferAttribute(l,c),o&&(is.fromBufferAttribute(e,c),Dn.add(is)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)l[L]=new O,o[L]=new O;let u=new O,f=new O,d=new O,h=new Se,p=new Se,_=new Se,m=new O,x=new O;function w(L,P,N){c[L]=c[P]=c[N]=1,u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,P),d.fromBufferAttribute(n,N),h.fromBufferAttribute(r,L),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,N),f.sub(u),d.sub(u),p.sub(h),_.sub(h);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(D),x.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(D),l[L].add(m),l[P].add(m),l[N].add(m),o[L].add(x),o[P].add(x),o[N].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,P=T.length;L<P;++L){let N=T[L],D=N.start,C=N.count;for(let I=D,z=Math.min(e.count,D+C);I<z;I+=3)w(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let b=new O,E=new O,y=new O,g=new O;function M(L){y.fromBufferAttribute(s,L),g.copy(y);let P=l[L];b.copy(P),b.sub(y.multiplyScalar(y.dot(P))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),E.crossVectors(g,P);let D=E.dot(o[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,D)}for(let L=0,P=n.count;L<P;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,l=new O,o=new O,c=new O,u=new O,f=new O;if(e)for(let d=0,h=e.count;d<h;d+=3){let p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),l.add(u),o.add(u),c.add(u),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dn.fromBufferAttribute(e,t),Dn.normalize(),e.setXYZ(t,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,f=l.normalized,d=new c.constructor(o.length*u),h=0,p=0;for(let _=0,m=o.length;_<m;_++){l.isInterleavedBufferAttribute?h=o[_]*l.data.stride+l.offset:h=o[_]*u;for(let x=0;x<u;x++)d[p++]=c[h++]}return new tn(d,u,f)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=e(d,n);o.push(h)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jc,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$u(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$u(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $u(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var $t=new O,Ss=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ml(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){fr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hf(e,this.data.array)}},ic=new O,Vd=new O,Hd=new tt,bn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ic.subVectors(n,t).cross(Vd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hd.getNormalMatrix(e),s=this.coplanarPoint(ic).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wd=0,wn=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Ds,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=Gr,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bs=class extends wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ss,js=new O,rs=new O,as=new O,os=new Se,er=new Se,df=new ft,va=new O,tr=new O,_a=new O,Ku=new Se,sc=new Se,Qu=new Se,mr=class extends Vt{constructor(e=new bs){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pr(t,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new Ss(n,3,0,!1)),ss.setAttribute("uv",new Ss(n,2,3,!1))}this.geometry=ss,this.material=e,this.center=new Se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),df.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-as.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ya(va.set(-.5,-.5,0),as,a,rs,s,r),ya(tr.set(.5,-.5,0),as,a,rs,s,r),ya(_a.set(.5,.5,0),as,a,rs,s,r),Ku.set(0,0),sc.set(1,0),Qu.set(1,1);let l=e.ray.intersectTriangle(va,tr,_a,!1,js);if(l===null&&(ya(tr.set(-.5,.5,0),as,a,rs,s,r),sc.set(0,1),l=e.ray.intersectTriangle(va,_a,tr,!1,js),l===null))return;let o=e.ray.origin.distanceTo(js);o<e.near||o>e.far||t.push({distance:o,point:js.clone(),uv:_s.getInterpolation(js,va,tr,_a,Ku,sc,Qu,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ya(i,e,t,n,s,r){os.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(er.x=r*os.x-s*os.y,er.y=s*os.x+r*os.y):er.copy(os),i.copy(e),i.x+=er.x,i.y+=er.y,i.applyMatrix4(df)}var jn=new O,rc=new O,Ma=new O,Sa=new O,Ui=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rc.copy(e).add(t).multiplyScalar(.5),Ma.copy(t).sub(e).normalize(),Sa.copy(this.origin).sub(rc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ma),l=Sa.dot(this.direction),o=-Sa.dot(Ma),c=Sa.lengthSq(),u=Math.abs(1-a*a),f,d,h,p;if(u>0)if(f=a*o-l,d=a*l-o,p=r*u,f>=0)if(d>=-p)if(d<=p){let _=1/u;f*=_,d*=_,h=f*(f+a*d+2*l)+d*(a*f+d+2*o)+c}else d=r,f=Math.max(0,-(a*d+l)),h=-f*f+d*(d+2*o)+c;else d=-r,f=Math.max(0,-(a*d+l)),h=-f*f+d*(d+2*o)+c;else d<=-p?(f=Math.max(0,-(-a*r+l)),d=f>0?-r:Math.min(Math.max(-r,-o),r),h=-f*f+d*(d+2*o)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-o),r),h=d*(d+2*o)+c):(f=Math.max(0,-(a*r+l)),d=f>0?r:Math.min(Math.max(-r,-o),r),h=-f*f+d*(d+2*o)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+l)),h=-f*f+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(rc).addScaledVector(Ma,d),h}intersectSphere(e,t){if(e.radius<0)return null;jn.subVectors(e.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(e.min.z-d.z)*f,o=(e.max.z-d.z)*f):(l=(e.max.z-d.z)*f,o=(e.min.z-d.z)*f),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,f=e.x-a.x,d=e.y-a.y,h=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,x=n.x-a.x,w=n.y-a.y,T=n.z-a.z,b=Math.abs(o),E=Math.abs(c),y=Math.abs(u),g,M,L,P,N,D,C,I,z,J,k,$;if(b>=E&&b>=y?(L=o,D=f,z=p,$=x,o>=0?(g=c,M=u,P=d,N=h,C=_,I=m,J=w,k=T):(g=u,M=c,P=h,N=d,C=m,I=_,J=T,k=w)):E>=y?(L=c,D=d,z=_,$=w,c>=0?(g=u,M=o,P=h,N=f,C=m,I=p,J=T,k=x):(g=o,M=u,P=f,N=h,C=p,I=m,J=x,k=T)):(L=u,D=h,z=m,$=T,u>=0?(g=o,M=c,P=f,N=d,C=p,I=_,J=x,k=w):(g=c,M=o,P=d,N=f,C=_,I=p,J=w,k=x)),L===0)return null;let G=g/L,F=M/L,U=1/L,X=P-G*D,ne=N-F*D,V=C-G*z,ae=I-F*z,pe=J-G*$,Ee=k-F*$,me=pe*ae-Ee*V,Q=X*Ee-ne*pe,Ce=V*ne-ae*X;if(s){if(me<0||Q<0||Ce<0)return null}else if((me<0||Q<0||Ce<0)&&(me>0||Q>0||Ce>0))return null;let de=me+Q+Ce;if(de===0)return null;let ve=U*(me*D+Q*z+Ce*$);return(de>0?ve<0:ve>0)?null:this.at(ve/de,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ju=new ft,Ni=new Ui,ba=new Gn,eh=new O,wa=new O,Aa=new O,Ta=new O,th=new O,nh=new O,ih=new O,Ea=new Se,Ca=new Se,Ra=new Se,ac=new mt,Pa=new mt,sh=new O,Ia=new O,nt=class extends Vt{constructor(e=new gt,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Pa.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=o[c];f!==0&&(ac.fromBufferAttribute(a[c],t),l?Pa.addScaledVector(ac,f):Pa.addScaledVector(ac.sub(n),f))}n.add(Pa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(ba.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(ba,eh)===null||Ni.origin.distanceToSquared(eh)>(e.far-e.near)**2))&&(ju.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(ju),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],x=a[m.materialIndex],w=Math.max(m.start,h.start),T=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let b=w,E=T;b<E;b+=3){let y=l.getX(b),g=l.getX(b+1),M=l.getX(b+2);s=Na(this,x,e,n,c,u,f,y,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let m=p,x=_;m<x;m+=3){let w=l.getX(m),T=l.getX(m+1),b=l.getX(m+2);s=Na(this,a,e,n,c,u,f,w,T,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],x=a[m.materialIndex],w=Math.max(m.start,h.start),T=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let b=w,E=T;b<E;b+=3){let y=b,g=b+1,M=b+2;s=Na(this,x,e,n,c,u,f,y,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let m=p,x=_;m<x;m+=3){let w=m,T=m+1,b=m+2;s=Na(this,a,e,n,c,u,f,w,T,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Xd(i,e,t,n,s,r,a,l){let o;if(e.side===Qt?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===Hn,l),o===null)return null;Ia.copy(l),Ia.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ia);return c<t.near||c>t.far?null:{distance:c,point:Ia.clone(),object:i}}function Na(i,e,t,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,wa),i.getVertexAttribute("position",o,Aa),i.getVertexAttribute("position",c,Ta);let u=Xd(i,e,t,n,wa,Aa,Ta,sh);if(u){let f=new O;_s.getBarycoord(sh,wa,Aa,Ta,f),s&&(i.getVertexAttribute("uv",l,Ea),i.getVertexAttribute("uv",o,Ca),i.getVertexAttribute("uv",c,Ra),u.uv=new Se().addScaledVector(Ea,f.x).addScaledVector(Ca,f.y).addScaledVector(Ra,f.z)),r&&(i.getVertexAttribute("uv1",l,Ea),i.getVertexAttribute("uv1",o,Ca),i.getVertexAttribute("uv1",c,Ra),u.uv1=new Se().addScaledVector(Ea,f.x).addScaledVector(Ca,f.y).addScaledVector(Ra,f.z)),a&&(i.getVertexAttribute("normal",l,th),i.getVertexAttribute("normal",o,nh),i.getVertexAttribute("normal",c,ih),u.normal=new O().addScaledVector(th,f.x).addScaledVector(nh,f.y).addScaledVector(ih,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new O,materialIndex:0};_s.getNormal(wa,Aa,Ta,d.normal),u.face=d,u.barycoord=f}return u}var An=class extends Gt{constructor(e=null,t=1,n=1,s,r,a,l,o,c=Mt,u=Mt,f,d){super(null,a,l,o,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class extends tn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ls=new ft,rh=new ft,La=[],ah=new kn,qd=new ft,nr=new nt,ir=new Gn,Fi=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),ah.copy(e.boundingBox).applyMatrix4(ls),this.boundingBox.union(ah)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),ir.copy(e.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),rh.multiplyMatrices(n,ls),nr.matrixWorld=rh,nr.raycast(e,La);for(let a=0,l=La.length;a<l;a++){let o=La[a];o.instanceId=r,o.object=this,t.push(o)}La.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new An(new Float32Array(s*this.count),s,this.count,zo,jt));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Li=new Gn,Yd=new Se(.5,.5),Da=new O,pi=class{constructor(e=new bn,t=new bn,n=new bn,s=new bn,r=new bn,a=new bn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],f=r[5],d=r[6],h=r[7],p=r[8],_=r[9],m=r[10],x=r[11],w=r[12],T=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,h-u,x-p,E-w).normalize(),s[1].setComponents(c+a,h+u,x+p,E+w).normalize(),s[2].setComponents(c+l,h+f,x+_,E+T).normalize(),s[3].setComponents(c-l,h-f,x-_,E-T).normalize(),n)s[4].setComponents(o,d,m,b).normalize(),s[5].setComponents(c-o,h-d,x-m,E-b).normalize();else if(s[4].setComponents(c-o,h-d,x-m,E-b).normalize(),t===mn)s[5].setComponents(c+o,h+d,x+m,E+b).normalize();else if(t===ps)s[5].setComponents(o,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){Li.center.set(0,0,0);let t=Yd.distanceTo(e.center);return Li.radius=.7071067811865476+t,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Da.x=s.normal.x>0?e.max.x:e.min.x,Da.y=s.normal.y>0?e.max.y:e.min.y,Da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oh=new ft,oo=class i{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];oh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new pi),n[s].setFromProjectionMatrix(oh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new pi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var As=class extends wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lo=new O,co=new O,lh=new ft,sr=new Ui,Ua=new Gn,oc=new O,ch=new O,Ts=class extends Vt{constructor(e=new gt,t=new As){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)lo.fromBufferAttribute(t,s-1),co.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=lo.distanceTo(co);e.setAttribute("lineDistance",new Ye(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,e.ray.intersectsSphere(Ua)===!1)return;lh.copy(s).invert(),sr.copy(e.ray).applyMatrix4(lh);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=h,m=p-1;_<m;_+=c){let x=u.getX(_),w=u.getX(_+1),T=Fa(this,e,sr,o,x,w,_);T&&t.push(T)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(h),x=Fa(this,e,sr,o,_,m,p-1);x&&t.push(x)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=h,m=p-1;_<m;_+=c){let x=Fa(this,e,sr,o,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=Fa(this,e,sr,o,p-1,h,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Fa(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(lo.fromBufferAttribute(l,s),co.fromBufferAttribute(l,r),t.distanceSqToSegment(lo,co,oc,ch)>n)return;oc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oc);if(!(c<e.near||c>e.far))return{distance:c,point:ch.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var uh=new O,hh=new O,gr=class extends Ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uh.fromBufferAttribute(t,s),hh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uh.distanceTo(hh);e.setAttribute("lineDistance",new Ye(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var uo=class extends wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fh=new ft,gc=new Ui,Oa=new Gn,Ba=new O,Oi=class extends Vt{constructor(e=new gt,t=new uo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;fh.copy(s).invert(),gc.copy(e.ray).applyMatrix4(fh);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let p=d,_=h;p<_;p++){let m=c.getX(p);Ba.fromBufferAttribute(f,m),dh(Ba,m,o,s,e,t,this)}}else{let d=Math.max(0,a.start),h=Math.min(f.count,a.start+a.count);for(let p=d,_=h;p<_;p++)Ba.fromBufferAttribute(f,p),dh(Ba,p,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function dh(i,e,t,n,s,r,a){let l=gc.distanceSqToPoint(i);if(l<t){let o=new O;gc.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var xr=class extends Gt{constructor(e=[],t=ri,n,s,r,a,l,o,c,u){super(e,t,n,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vn=class extends Gt{constructor(e,t,n,s,r,a,l,o,c){super(e,t,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ni=class extends Gt{constructor(e,t,n=En,s,r,a,l=Mt,o=Mt,c,u=On,f=1){if(u!==On&&u!==Xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vr=class extends ni{constructor(e,t=En,n=ri,s,r,a=Mt,l=Mt,o,c=On){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_r=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tn=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],f=[],d=0,h=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(f,2));function p(_,m,x,w,T,b,E,y,g,M,L){let P=b/g,N=E/M,D=b/2,C=E/2,I=y/2,z=g+1,J=M+1,k=0,$=0,G=new O;for(let F=0;F<J;F++){let U=F*N-C;for(let X=0;X<z;X++){let ne=X*P-D;G[_]=ne*w,G[m]=U*T,G[x]=I,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[x]=y>0?1:-1,u.push(G.x,G.y,G.z),f.push(X/g),f.push(1-F/M),k+=1}}for(let F=0;F<M;F++)for(let U=0;U<g;U++){let X=d+U+z*F,ne=d+U+z*(F+1),V=d+(U+1)+z*(F+1),ae=d+(U+1)+z*F;o.push(X,ne,ae),o.push(ne,V,ae),$+=6}l.addGroup(h,$,L),h+=$,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yr=class i extends gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],o=[],c=new O,u=new Se;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let h=n+f/t*s;c.x=e*Math.cos(h),c.y=e*Math.sin(h),a.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,o.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mr=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],p=0,_=[],m=n/2,x=0;w(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(h,2));function w(){let b=new O,E=new O,y=0,g=(t-e)/n;for(let M=0;M<=r;M++){let L=[],P=M/r,N=P*(t-e)+e;for(let D=0;D<=s;D++){let C=D/s,I=C*o+l,z=Math.sin(I),J=Math.cos(I);E.x=N*z,E.y=-P*n+m,E.z=N*J,f.push(E.x,E.y,E.z),b.set(z,g,J).normalize(),d.push(b.x,b.y,b.z),h.push(C,1-P),L.push(p++)}_.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){let P=_[L][M],N=_[L+1][M],D=_[L+1][M+1],C=_[L][M+1];(e>0||L!==0)&&(u.push(P,N,C),y+=3),(t>0||L!==r-1)&&(u.push(N,D,C),y+=3)}c.addGroup(x,y,0),x+=y}function T(b){let E=p,y=new Se,g=new O,M=0,L=b===!0?e:t,P=b===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*P,0),d.push(0,P,0),h.push(.5,.5),p++;let N=p;for(let D=0;D<=s;D++){let I=D/s*o+l,z=Math.cos(I),J=Math.sin(I);g.x=L*J,g.y=m*P,g.z=L*z,f.push(g.x,g.y,g.z),d.push(0,P,0),y.x=z*.5+.5,y.y=J*.5*P+.5,h.push(y.x,y.y),p++}for(let D=0;D<s;D++){let C=E+D,I=N+D;b===!0?u.push(I,I+1,C):u.push(I+1,I,C),M+=3}c.addGroup(x,M,b===!0?1:2),x+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,h=(a-u)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new Se:new O);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],a=[],l=new O,o=new ft;for(let h=0;h<=e;h++){let p=h/e;s[h]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),l.crossVectors(s[h-1],s[h]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(lt(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(o.makeRotationAxis(l,p))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(lt(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(h=-h);for(let p=1;p<=e;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],h*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Es=class extends hn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=o-this.aX,h=c-this.aY;o=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ho=class extends Es{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kc(){let i=0,e=0,t=0,n=0;function s(r,a,l,o){i=r,e=l,t=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,u,f){let d=(a-r)/c-(l-r)/(c+u)+(l-a)/u,h=(l-a)/u-(o-a)/(u+f)+(o-l)/f;d*=u,h*=u,s(a,l,d,h)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var ph=new O,mh=new O,lc=new Kc,cc=new Kc,uc=new Kc,Cs=class extends hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(mh.subVectors(s[0],s[1]).add(s[0]),c=mh);let f=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ph),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),h),_=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),lc.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,p,_,m),cc.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,p,_,m),uc.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),cc.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),uc.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(lc.calc(o),cc.calc(o),uc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,o=i*l;return(2*t-2*n+r+a)*o+(-3*t+3*n-2*r-a)*l+r*i+t}function Zd(i,e){let t=1-i;return t*t*e}function Jd(i,e){return 2*(1-i)*i*e}function $d(i,e){return i*i*e}function ar(i,e,t,n){return Zd(i,e)+Jd(i,t)+$d(i,n)}function Kd(i,e){let t=1-i;return t*t*t*e}function Qd(i,e){let t=1-i;return 3*t*t*i*e}function jd(i,e){return 3*(1-i)*i*i*e}function ep(i,e){return i*i*i*e}function or(i,e,t,n,s){return Kd(i,e)+Qd(i,t)+jd(i,n)+ep(i,s)}var Sr=class extends hn{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(or(e,s.x,r.x,a.x,l.x),or(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends hn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(or(e,s.x,r.x,a.x,l.x),or(e,s.y,r.y,a.y,l.y),or(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},br=class extends hn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends hn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wr=class extends hn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ar(e,s.x,r.x,a.x),ar(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ar=class extends hn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ar(e,s.x,r.x,a.x),ar(e,s.y,r.y,a.y),ar(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tr=class extends hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(gh(l,o.x,c.x,u.x,f.x),gh(l,o.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},mo=Object.freeze({__proto__:null,ArcCurve:ho,CatmullRomCurve3:Cs,CubicBezierCurve:Sr,CubicBezierCurve3:fo,EllipseCurve:Es,LineCurve:br,LineCurve3:po,QuadraticBezierCurve:wr,QuadraticBezierCurve3:Ar,SplineCurve:Tr}),go=class extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let u=o[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new mo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Er=class extends go{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new br(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new wr(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new Sr(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Tr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,o){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,l,o),this}absellipse(e,t,n,s,r,a,l,o){let c=new Es(e,t,n,s,r,a,l,o);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rs=class extends Er{constructor(e){super(e),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Er().fromJSON(s))}return this}};function tp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=pf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=ap(i,e,r,t)),i.length>80*t){l=i[0],o=i[1];let u=l,f=o;for(let d=t;d<s;d+=t){let h=i[d],p=i[d+1];h<l&&(l=h),p<o&&(o=p),h>u&&(u=h),p>f&&(f=p)}c=Math.max(u-l,f-o),c=c!==0?32767/c:0}return Cr(r,a,t,l,o,c,0),a}function pf(i,e,t,n,s){let r;if(s===xp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=xh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=xh(a/n|0,i[a],i[a+1],r);return r&&Ps(r,r.next)&&(Pr(r),r=r.next),r}function Bi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ps(t,t.next)||It(t.prev,t,t.next)===0)){if(Pr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Cr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&hp(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?ip(i,n,s,r):np(i)){e.push(o.i,i.i,c.i),Pr(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=sp(Bi(i),e),Cr(i,e,t,n,s,r,2)):a===2&&rp(i,e,t,n,s,r):Cr(Bi(i),e,t,n,s,r,1);break}}}function np(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,o=t.y,c=n.y,u=Math.min(s,r,a),f=Math.min(l,o,c),d=Math.max(s,r,a),h=Math.max(l,o,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=h&&rr(s,l,r,o,a,c,p.x,p.y)&&It(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ip(i,e,t,n){let s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,u=s.y,f=r.y,d=a.y,h=Math.min(l,o,c),p=Math.min(u,f,d),_=Math.max(l,o,c),m=Math.max(u,f,d),x=xc(h,p,e,t,n),w=xc(_,m,e,t,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=x&&b&&b.z<=w;){if(T.x>=h&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&rr(l,u,o,f,c,d,T.x,T.y)&&It(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=h&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&rr(l,u,o,f,c,d,b.x,b.y)&&It(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=x;){if(T.x>=h&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&rr(l,u,o,f,c,d,T.x,T.y)&&It(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=w;){if(b.x>=h&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&rr(l,u,o,f,c,d,b.x,b.y)&&It(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function sp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ps(n,s)&&gf(n,t,t.next,s)&&Rr(n,s)&&Rr(s,n)&&(e.push(n.i,t.i,s.i),Pr(t),Pr(t.next),t=i=s),t=t.next}while(t!==i);return Bi(t)}function rp(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&pp(a,l)){let o=xf(a,l);a=Bi(a,a.next),o=Bi(o,o.next),Cr(a,e,t,n,s,r,0),Cr(o,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function ap(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,o=r<a-1?e[r+1]*n:i.length,c=pf(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(dp(c))}s.sort(op);for(let r=0;r<s.length;r++)t=lp(s[r],t);return t}function op(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function lp(i,e){let t=cp(i,e);if(!t)return e;let n=xf(t,i);return Bi(n,n.next),Bi(t,t.next)}function cp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ps(i,t))return t;do{if(Ps(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&mf(s<c?n:r,s,o,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Rr(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&up(a,t)))&&(a=t,u=f)}t=t.next}while(t!==l);return a}function up(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function hp(i,e,t,n){let s=i;do s.z===0&&(s.z=xc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,fp(s)}function fp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function xc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function dp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function mf(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function rr(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&mf(i,e,t,n,s,r,a,l)}function pp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!mp(i,e)&&(Rr(i,e)&&Rr(e,i)&&gp(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Ps(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ps(i,e){return i.x===e.x&&i.y===e.y}function gf(i,e,t,n){let s=ka(It(i,e,t)),r=ka(It(i,e,n)),a=ka(It(t,n,i)),l=ka(It(t,n,e));return!!(s!==r&&a!==l||s===0&&za(i,t,e)||r===0&&za(i,n,e)||a===0&&za(t,i,n)||l===0&&za(t,e,n))}function za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ka(i){return i>0?1:i<0?-1:0}function mp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&gf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Rr(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function gp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function xf(i,e){let t=vc(i.i,i.x,i.y),n=vc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xh(i,e,t,n){let s=vc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _c=class{static triangulate(e,t,n=2){return tp(e,t,n)}},Di=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];vh(e),_h(n,e);let a=e.length;t.forEach(vh);for(let o=0;o<t.length;o++)s.push(a),a+=t[o].length,_h(n,t[o]);let l=_c.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function vh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function _h(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ir=class i extends gt{constructor(e=new Rs([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:vp,T,b=!1,E,y,g,M;if(x){T=x.getSpacedPoints(u),b=!0,d=!1;let ie=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(u,ie),y=new O,g=new O,M=new O}d||(m=0,h=0,p=0,_=0);let L=l.extractPoints(c),P=L.shape,N=L.holes;!Di.isClockWise(P)&&(P=P.reverse());for(let ie=0,W=N.length;ie<W;ie++){let Y=N[ie];Di.isClockWise(Y)&&(N[ie]=Y.reverse())}function C(ie){let Y=10000000000000001e-36,j=ie[0];for(let re=1;re<=ie.length;re++){let Ne=re%ie.length,De=ie[Ne],Ge=De.x-j.x,et=De.y-j.y,it=Ge*Ge+et*et,H=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(j.x),Math.abs(j.y)),at=Y*H*H;if(it<=at){ie.splice(Ne,1),re--;continue}j=De}}C(P),N.forEach(C);let I=N.length,z=P;for(let ie=0;ie<I;ie++){let W=N[ie];P=P.concat(W)}function J(ie,W,Y){return W||$e("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(W,Y)}let k=P.length;function $(ie,W,Y){let j,re,Ne,De=ie.x-W.x,Ge=ie.y-W.y,et=Y.x-ie.x,it=Y.y-ie.y,H=De*De+Ge*Ge,at=De*it-Ge*et;if(Math.abs(at)>Number.EPSILON){let he=Math.sqrt(H),ge=Math.sqrt(et*et+it*it),Z=W.x-Ge/he,ye=W.y+De/he,ce=Y.x-it/ge,xe=Y.y+et/ge,R=((ce-Z)*it-(xe-ye)*et)/(De*it-Ge*et);j=Z+De*R-ie.x,re=ye+Ge*R-ie.y;let S=j*j+re*re;if(S<=2)return new Se(j,re);Ne=Math.sqrt(S/2)}else{let he=!1;De>Number.EPSILON?et>Number.EPSILON&&(he=!0):De<-Number.EPSILON?et<-Number.EPSILON&&(he=!0):Math.sign(Ge)===Math.sign(it)&&(he=!0),he?(j=-Ge,re=De,Ne=Math.sqrt(H)):(j=De,re=Ge,Ne=Math.sqrt(H/2))}return new Se(j/Ne,re/Ne)}let G=[];for(let ie=0,W=z.length,Y=W-1,j=ie+1;ie<W;ie++,Y++,j++)Y===W&&(Y=0),j===W&&(j=0),G[ie]=$(z[ie],z[Y],z[j]);let F=[],U,X=G.concat();for(let ie=0,W=I;ie<W;ie++){let Y=N[ie];U=[];for(let j=0,re=Y.length,Ne=re-1,De=j+1;j<re;j++,Ne++,De++)Ne===re&&(Ne=0),De===re&&(De=0),U[j]=$(Y[j],Y[Ne],Y[De]);F.push(U),X=X.concat(U)}let ne;if(m===0)ne=Di.triangulateShape(z,N);else{let ie=[],W=[];for(let Y=0;Y<m;Y++){let j=Y/m,re=h*Math.cos(j*Math.PI/2),Ne=p*Math.sin(j*Math.PI/2)+_;for(let De=0,Ge=z.length;De<Ge;De++){let et=J(z[De],G[De],Ne);Q(et.x,et.y,-re),j===0&&ie.push(et)}for(let De=0,Ge=I;De<Ge;De++){let et=N[De];U=F[De];let it=[];for(let H=0,at=et.length;H<at;H++){let he=J(et[H],U[H],Ne);Q(he.x,he.y,-re),j===0&&it.push(he)}j===0&&W.push(it)}}ne=Di.triangulateShape(ie,W)}let V=ne.length,ae=p+_;for(let ie=0;ie<k;ie++){let W=d?J(P[ie],X[ie],ae):P[ie];b?(g.copy(E.normals[0]).multiplyScalar(W.x),y.copy(E.binormals[0]).multiplyScalar(W.y),M.copy(T[0]).add(g).add(y),Q(M.x,M.y,M.z)):Q(W.x,W.y,0)}for(let ie=1;ie<=u;ie++)for(let W=0;W<k;W++){let Y=d?J(P[W],X[W],ae):P[W];b?(g.copy(E.normals[ie]).multiplyScalar(Y.x),y.copy(E.binormals[ie]).multiplyScalar(Y.y),M.copy(T[ie]).add(g).add(y),Q(M.x,M.y,M.z)):Q(Y.x,Y.y,f/u*ie)}for(let ie=m-1;ie>=0;ie--){let W=ie/m,Y=h*Math.cos(W*Math.PI/2),j=p*Math.sin(W*Math.PI/2)+_;for(let re=0,Ne=z.length;re<Ne;re++){let De=J(z[re],G[re],j);Q(De.x,De.y,f+Y)}for(let re=0,Ne=N.length;re<Ne;re++){let De=N[re];U=F[re];for(let Ge=0,et=De.length;Ge<et;Ge++){let it=J(De[Ge],U[Ge],j);b?Q(it.x,it.y+T[u-1].y,T[u-1].x+Y):Q(it.x,it.y,f+Y)}}}pe(),Ee();function pe(){let ie=s.length/3;if(d){let W=0,Y=k*W;for(let j=0;j<V;j++){let re=ne[j];Ce(re[2]+Y,re[1]+Y,re[0]+Y)}W=u+m*2,Y=k*W;for(let j=0;j<V;j++){let re=ne[j];Ce(re[0]+Y,re[1]+Y,re[2]+Y)}}else{for(let W=0;W<V;W++){let Y=ne[W];Ce(Y[2],Y[1],Y[0])}for(let W=0;W<V;W++){let Y=ne[W];Ce(Y[0]+k*u,Y[1]+k*u,Y[2]+k*u)}}n.addGroup(ie,s.length/3-ie,0)}function Ee(){let ie=s.length/3,W=0;me(z,W),W+=z.length;for(let Y=0,j=N.length;Y<j;Y++){let re=N[Y];me(re,W),W+=re.length}n.addGroup(ie,s.length/3-ie,1)}function me(ie,W){let Y=ie.length;for(;--Y>=0;){let j=Y,re=Y-1;re<0&&(re=ie.length-1);for(let Ne=0,De=u+m*2;Ne<De;Ne++){let Ge=k*Ne,et=k*(Ne+1),it=W+j+Ge,H=W+re+Ge,at=W+re+et,he=W+j+et;de(it,H,at,he)}}}function Q(ie,W,Y){o.push(ie),o.push(W),o.push(Y)}function Ce(ie,W,Y){ve(ie),ve(W),ve(Y);let j=s.length/3,re=w.generateTopUV(n,s,j-3,j-2,j-1);Te(re[0]),Te(re[1]),Te(re[2])}function de(ie,W,Y,j){ve(ie),ve(W),ve(j),ve(W),ve(Y),ve(j);let re=s.length/3,Ne=w.generateSideWallUV(n,s,re-6,re-3,re-2,re-1);Te(Ne[0]),Te(Ne[1]),Te(Ne[3]),Te(Ne[1]),Te(Ne[2]),Te(Ne[3])}function ve(ie){s.push(o[ie*3+0]),s.push(o[ie*3+1]),s.push(o[ie*3+2])}function Te(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _p(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new mo[s.type]().fromJSON(s)),new i(n,e.options)}},vp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],o=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Se(r,a),new Se(l,o),new Se(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[s*3],h=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(l-u)<Math.abs(a-c)?[new Se(a,1-o),new Se(c,1-f),new Se(d,1-p),new Se(_,1-x)]:[new Se(l,1-o),new Se(u,1-f),new Se(h,1-p),new Se(m,1-x)]}};function _p(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var kt=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,u=o+1,f=e/l,d=t/o,h=[],p=[],_=[],m=[];for(let x=0;x<u;x++){let w=x*d-a;for(let T=0;T<c;T++){let b=T*f-r;p.push(b,-w,0),_.push(0,0,1),m.push(T/l),m.push(1-x/o)}}for(let x=0;x<o;x++)for(let w=0;w<l;w++){let T=w+c*x,b=w+c*(x+1),E=w+1+c*(x+1),y=w+1+c*x;h.push(T,b,y),h.push(b,E,y)}this.setIndex(h),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ii=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,u=[],f=new O,d=new O,h=[],p=[],_=[],m=[];for(let x=0;x<=n;x++){let w=[],T=x/n,b=a+T*l,E=e*Math.cos(b),y=Math.sqrt(e*e-E*E),g=0;x===0&&a===0?g=.5/t:x===n&&o===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){let L=M/t,P=s+L*r;f.x=-y*Math.cos(P),f.y=E,f.z=y*Math.sin(P),p.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(L+g,1-T),w.push(c++)}u.push(w)}for(let x=0;x<n;x++)for(let w=0;w<t;w++){let T=u[x][w+1],b=u[x][w],E=u[x+1][w],y=u[x+1][w+1];(x!==0||a>0)&&h.push(T,b,y),(x!==n-1||o<Math.PI)&&h.push(b,E,y)}this.setIndex(h),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Is=class i extends gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],u=[],f=[],d=new O,h=new O,p=new O;for(let _=0;_<=n;_++){let m=a+_/n*l;for(let x=0;x<=s;x++){let w=x/s*r;h.x=(e+t*Math.cos(m))*Math.cos(w),h.y=(e+t*Math.cos(m))*Math.sin(w),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),d.x=e*Math.cos(w),d.y=e*Math.sin(w),p.subVectors(h,d).normalize(),u.push(p.x,p.y,p.z),f.push(x/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,w=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,b=(s+1)*_+m;o.push(x,w,b),o.push(w,T,b)}this.setIndex(o),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Nr=class i extends gt{constructor(e=new Ar(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new O,o=new O,c=new Se,u=new O,f=[],d=[],h=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(h,2));function _(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),w(),x()}function m(T){u=e.getPointAt(T/t,u);let b=a.normals[T],E=a.binormals[T];for(let y=0;y<=s;y++){let g=y/s*Math.PI*2,M=Math.sin(g),L=-Math.cos(g);o.x=L*b.x+M*E.x,o.y=L*b.y+M*E.y,o.z=L*b.z+M*E.z,o.normalize(),d.push(o.x,o.y,o.z),l.x=u.x+n*o.x,l.y=u.y+n*o.y,l.z=u.z+n*o.z,f.push(l.x,l.y,l.z)}}function x(){for(let T=1;T<=t;T++)for(let b=1;b<=s;b++){let E=(s+1)*(T-1)+(b-1),y=(s+1)*T+(b-1),g=(s+1)*T+b,M=(s+1)*(T-1)+b;p.push(E,y,M),p.push(y,g,M)}}function w(){for(let T=0;T<=t;T++)for(let b=0;b<=s;b++)c.x=T/t,c.y=b/s,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new mo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Xi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(yh(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yh(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=Xi(i[t]);for(let s in n)e[s]=n[s]}return e}function yh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var vf={clone:Xi,merge:Zt},Mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xi(e.uniforms),this.uniformsGroups=yp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xo=class extends _t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},si=class extends wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zi=class extends si{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var vo=class extends wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_o=class extends wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ga(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var mi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yo=class extends mi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case pc:r=e,l=2*t-n;break;case mc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case pc:a=e,o=2*n-t;break;case mc:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,x=-d*m+2*d*_-d*p,w=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,T=(-1-h)*m+(1.5+h)*_+.5*p,b=h*m-h*_;for(let E=0;E!==l;++E)r[E]=x*a[u+E]+w*a[c+E]+T*a[o+E]+b*a[f+E];return r}},Mo=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(n-t)/(s-t),f=1-u;for(let d=0;d!==l;++d)r[d]=a[c+d]*f+a[o+d]*u;return r}},So=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bo=class extends mi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==l;++m)r[m]=a[c+m]*_+a[o+m]*p;return r}let d=l*2,h=e-1;for(let p=0;p!==l;++p){let _=a[c+p],m=a[o+p],x=h*d+p*2,w=f[x],T=f[x+1],b=e*d+p*2,E=u[b],y=u[b+1],g=wp(n,t,w,E,s);r[p]=_f(g,_,T,y,m)}return r}};function _f(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=_f(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=bp(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ga(e.settings)&&(n.settings={inTangents:cs(e.settings.inTangents,Array),outTangents:cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case Xa:t=this.InterpolantFactoryMethodSmooth;break;case fc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return Xa;case this.InterpolantFactoryMethodBezier:return fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ga(this.settings)&&(Mh(this.settings.inTangents,e),Mh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ga(this.settings)&&(Sh(this.settings.inTangents,e),Sh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){$e("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){$e("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&Td(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)o=!0;else{let f=l*n,d=f-n,h=f+n;for(let p=0;p!==n;++p){let _=t[f+p];if(_!==t[d+p]||_!==t[h+p]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let f=l*n,d=a*n;for(let h=0;h!==n;++h)t[d+h]=t[f+h]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ga(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Sh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=no;var gi=class extends fn{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=lr;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};wo.prototype.ValueTypeName="color";var Ao=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};Ao.prototype.ValueTypeName="number";var To=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)zn.slerpFlat(r,0,a,c-l,a,c,o);return r}},Lr=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends fn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=lr;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};Eo.prototype.ValueTypeName="vector";var Co=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],p=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yf=new Co,Ro=class{constructor(e){this.manager=e!==void 0?e:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ur=class extends Dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hc=new ft,bh=new O,wh=new O,Po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pi,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bh.setFromMatrixPosition(e.matrixWorld),t.position.copy(bh),wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ps||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Va=new O,Ha=new zn,Un=new O,Fr=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Va,Ha,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Un.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Va,Ha,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Un.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},di=new O,Ah=new Se,Th=new Se,Pt=class extends Fr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,Ah,Th),t.subVectors(Th,Ah)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ol*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Or=class extends Fr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yc=class extends Po{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new yc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var us=-90,hs=1,Ns=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(us,hs,e,t);s.layers=this.layers,this.add(s);let r=new Pt(us,hs,e,t);r.layers=this.layers,this.add(r);let a=new Pt(us,hs,e,t);a.layers=this.layers,this.add(a);let l=new Pt(us,hs,e,t);l.layers=this.layers,this.add(l);let o=new Pt(us,hs,e,t);o.layers=this.layers,this.add(o);let c=new Pt(us,hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Io=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jc="\\[\\]\\.:\\/",Ap=new RegExp("["+jc+"]","g"),eu="[^"+jc+"]",Tp="[^"+jc.replace("\\.","")+"]",Ep=/((?:WC+[\/:])*)/.source.replace("WC",eu),Cp=/(WCOD+)?/.source.replace("WCOD",Tp),Rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),Pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),Ip=new RegExp("^"+Ep+Cp+Rp+Pp+"$"),Np=["material","materials","bones","map"],Wa=["__proto__","constructor","prototype"],Mc=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(e){let t=Ip.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Np.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wa.includes(n)||Wa.includes(t.objectIndex)||Wa.includes(s)||Wa.includes(r)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Mc;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ov=new Float32Array(1);var Eh=new ft,zr=class{constructor(e,t,n=0,s=1/0){this.ray=new Ui(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Eh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eh),this}intersectObject(e,t=!0,n=[]){return Sc(e,this,n,t),n.sort(Ch),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Sc(e[s],this,n,t);return n.sort(Ch),n}};function Ch(i,e){return i.distance-e.distance}function Sc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Sc(r[a],e,t,!0)}}var au=class au{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};au.prototype.isMatrix2=!0;var bc=au;function tu(i,e,t,n){let s=Lp(n);switch(t){case Vc:return i*e;case zo:return i*e/s.components*s.byteLength;case ko:return i*e/s.components*s.byteLength;case _i:return i*e*2/s.components*s.byteLength;case Go:return i*e*2/s.components*s.byteLength;case Hc:return i*e*3/s.components*s.byteLength;case Rn:return i*e*4/s.components*s.byteLength;case Vo:return i*e*4/s.components*s.byteLength;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wo:case qo:return Math.max(i,16)*Math.max(e,8)/4;case Ho:case Xo:return Math.max(i,8)*Math.max(e,8)/2;case Yo:case Zo:case $o:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jo:case Zr:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gl:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jr:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lp(i){switch(i){case rn:case Bc:return{byteLength:1,components:1};case Us:case zc:case Cn:return{byteLength:2,components:1};case Oo:case Bo:return{byteLength:2,components:4};case En:case Fo:case jt:return{byteLength:4,components:1};case kc:case Gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function zp(i){let e=new WeakMap;function t(o,c){let u=o.array,f=o.usage,d=u.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,u,f),o.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,u){let f=c.array,d=c.updateRanges;if(i.bindBuffer(u,o),d.length===0)i.bufferSubData(u,0,f);else{d.sort(s);let h=0;for(let p=1;p<d.length;p++){let _=d[h],m=d[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++h,d[h]=m)}d.length=h+1;for(let p=0,_=d.length;p<_;p++){let m=d[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gp=`#ifdef USE_ALPHAHASH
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
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qp=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jp=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cm=`#define PI 3.141592653589793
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
} // validated`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tm=`#ifdef USE_GRADIENTMAP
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
}`,Em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Im=`#ifdef USE_ANISOTROPY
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
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fm=`PhysicalMaterial material;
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
#endif`,Om=`uniform sampler2D dfgLUT;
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
}`,Bm=`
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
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
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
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
}`,Ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform float backgroundBlurriness;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,e0=`uniform vec3 diffuse;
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
}`,t0=`#define LAMBERT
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,a0=`#define NORMAL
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
}`,o0=`#define PHONG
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
}`,l0=`#define PHONG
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
}`,c0=`#define STANDARD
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
}`,u0=`#define STANDARD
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
}`,h0=`#define TOON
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
}`,f0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,v0=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:kp,alphahash_pars_fragment:Gp,alphamap_fragment:Vp,alphamap_pars_fragment:Hp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:qp,aomap_pars_fragment:Yp,batching_pars_vertex:Zp,batching_vertex:Jp,begin_vertex:$p,beginnormal_vertex:Kp,bsdfs:Qp,iridescence_fragment:jp,bumpmap_pars_fragment:em,clipping_planes_fragment:tm,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:im,clipping_planes_vertex:sm,color_fragment:rm,color_pars_fragment:am,color_pars_vertex:om,color_vertex:lm,common:cm,defaultnormal_vertex:um,displacementmap_pars_vertex:hm,displacementmap_vertex:fm,emissivemap_fragment:dm,emissivemap_pars_fragment:pm,colorspace_fragment:mm,colorspace_pars_fragment:gm,envmap_fragment:xm,envmap_common_pars_fragment:vm,envmap_pars_fragment:_m,envmap_pars_vertex:ym,envmap_physical_pars_fragment:Im,envmap_vertex:Mm,fog_vertex:Sm,fog_pars_vertex:bm,fog_fragment:wm,fog_pars_fragment:Am,gradientmap_pars_fragment:Tm,lightmap_pars_fragment:Em,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Rm,lights_pars_begin:Pm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Lm,lights_phong_fragment:Dm,lights_phong_pars_fragment:Um,lights_physical_fragment:Fm,lights_physical_pars_fragment:Om,lights_fragment_begin:Bm,lights_fragment_maps:zm,lights_fragment_end:km,lightprobes_pars_fragment:Gm,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:Wm,logdepthbuf_vertex:Xm,map_fragment:qm,map_pars_fragment:Ym,map_particle_fragment:Zm,map_particle_pars_fragment:Jm,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Km,morphinstance_vertex:Qm,morphcolor_vertex:jm,morphnormal_vertex:eg,morphtarget_pars_vertex:tg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:rg,normal_pars_vertex:ag,normal_vertex:og,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:hg,iridescence_pars_fragment:fg,opaque_fragment:dg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:xg,dithering_pars_fragment:vg,roughnessmap_fragment:_g,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:Sg,shadowmap_vertex:bg,shadowmask_pars_fragment:wg,skinbase_vertex:Ag,skinning_pars_vertex:Tg,skinning_vertex:Eg,skinnormal_vertex:Cg,specularmap_fragment:Rg,specularmap_pars_fragment:Pg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Ng,transmission_fragment:Lg,transmission_pars_fragment:Dg,uv_pars_fragment:Ug,uv_pars_vertex:Fg,uv_vertex:Og,worldpos_vertex:Bg,background_vert:zg,background_frag:kg,backgroundCube_vert:Gg,backgroundCube_frag:Vg,cube_vert:Hg,cube_frag:Wg,depth_vert:Xg,depth_frag:qg,distance_vert:Yg,distance_frag:Zg,equirect_vert:Jg,equirect_frag:$g,linedashed_vert:Kg,linedashed_frag:Qg,meshbasic_vert:jg,meshbasic_frag:e0,meshlambert_vert:t0,meshlambert_frag:n0,meshmatcap_vert:i0,meshmatcap_frag:s0,meshnormal_vert:r0,meshnormal_frag:a0,meshphong_vert:o0,meshphong_frag:l0,meshphysical_vert:c0,meshphysical_frag:u0,meshtoon_vert:h0,meshtoon_frag:f0,points_vert:d0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:x0,sprite_frag:v0},Qr=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:ki});r.uniforms.tEquirect.value=t;let a=new nt(s,r),l=t.minFilter;return t.minFilter===Hi&&(t.minFilter=Ft),new Ns(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},wl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ns(1,10,null),this._boxMesh=new nt(new Tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ri||e.mapping===vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Al(i,e,t){return new Qr(i,{minFilter:Hi,generateMipmaps:e,type:Cn,colorSpace:cr,depthBuffer:t})}function Bs(i,e,t){return new _t({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Qt,blending:ki,depthTest:!1,depthWrite:!1})}function Mf(i){return Bs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sf(i){return Bs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _0=256,bf=256,y0=512,cu=class{constructor(e){this._cubeMapGenerator=new wl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yl(6/r),16),_0),l=Math.min(2*a,bf),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Al(a,!1,!1),n.texture.minFilter=Ft);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=M0());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ri||e.mapping===vi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yl(s),bf),y0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Al(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function M0(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ze={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Yn={basic:{uniforms:Zt([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Zt([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Zt([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Zt([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Zt([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Qe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Zt([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Zt([ze.points,ze.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Zt([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Zt([ze.common,ze.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Zt([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Zt([ze.sprite,ze.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Zt([ze.common,ze.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Zt([ze.lights,ze.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Yn.physical={uniforms:Zt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Sl={r:0,b:0,g:0},S0=new ft,Hf=new tt;Hf.set(-1,0,0,0,1,0,0,0,1);function b0(i,e,t,n,s,r){let a=new Qe(0),l=s===!0?0:1,o,c,u=null,f=0,d=null,h=new WeakMap,p=null;function _(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){let g=y.mapping;(g===ri||g===vi||g===Vr||g===Hr)&&E.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(E):y=e.get(y)}return y}function m(E){let y=E.background,g=h.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},h.set(E,g));let M=E.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==M){let L=y.image;if(!(L&&(y.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new cu(i)),g.renderTarget=p.fromTexture(y,M,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function x(E){let y=!1,g=_(E);g===null?T(a,l):g&&g.isColor&&(T(g,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(E,y){let g=_(y);g&&g.isCubeTexture?(c===void 0&&(c=new nt(new Tn(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:Xi(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(S0.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hf),c.material.toneMapped=ht.getTransfer(g.colorSpace)!==vt,(u!==g||f!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new nt(new kt(2,2),new _t({name:"BackgroundMaterial",uniforms:Xi(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,o.material.toneMapped=ht.getTransfer(g.colorSpace)!==vt,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,u=g,f=g.version,d=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function T(E,y){E.getRGB(Sl,Qc(i)),t.buffers.color.setClear(Sl.r,Sl.g,Sl.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),l=y,T(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,T(a,l)},render:x,addToRenderList:w,dispose:b}}function w0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(N,D,C,I,z){let J=!1,k=f(N,I,C,D);r!==k&&(r=k,c(r.object)),J=h(N,I,C,z),J&&p(N,I,C,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,b(N,D,C,I),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function o(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function f(N,D,C,I){let z=I.wireframe===!0,J=n[D.id];J===void 0&&(J={},n[D.id]=J);let k=N.isInstancedMesh===!0?N.id:0,$=J[k];$===void 0&&($={},J[k]=$);let G=$[C.id];G===void 0&&(G={},$[C.id]=G);let F=G[z];return F===void 0&&(F=d(o()),G[z]=F),F}function d(N){let D=[],C=[],I=[];for(let z=0;z<t;z++)D[z]=0,C[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:I,object:N,attributes:{},index:null}}function h(N,D,C,I){let z=r.attributes,J=D.attributes,k=0,$=C.getAttributes();for(let G in $)if($[G].location>=0){let U=z[G],X=J[G];if(X===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(X=N.instanceColor)),U===void 0||U.attribute!==X||X&&U.data!==X.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function p(N,D,C,I){let z={},J=D.attributes,k=0,$=C.getAttributes();for(let G in $)if($[G].location>=0){let U=J[G];U===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(U=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(U=N.instanceColor));let X={};X.attribute=U,U&&U.data&&(X.data=U.data),z[G]=X,k++}r.attributes=z,r.attributesNum=k,r.index=I}function _(){let N=r.newAttributes;for(let D=0,C=N.length;D<C;D++)N[D]=0}function m(N){x(N,0)}function x(N,D){let C=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;C[N]=1,I[N]===0&&(i.enableVertexAttribArray(N),I[N]=1),z[N]!==D&&(i.vertexAttribDivisor(N,D),z[N]=D)}function w(){let N=r.newAttributes,D=r.enabledAttributes;for(let C=0,I=D.length;C<I;C++)D[C]!==N[C]&&(i.disableVertexAttribArray(C),D[C]=0)}function T(N,D,C,I,z,J,k){k===!0?i.vertexAttribIPointer(N,D,C,z,J):i.vertexAttribPointer(N,D,C,I,z,J)}function b(N,D,C,I){_();let z=I.attributes,J=C.getAttributes(),k=D.defaultAttributeValues;for(let $ in J){let G=J[$];if(G.location>=0){let F=z[$];if(F===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(F=N.instanceColor)),F!==void 0){let U=F.normalized,X=F.itemSize,ne=e.get(F);if(ne===void 0)continue;let V=ne.buffer,ae=ne.type,pe=ne.bytesPerElement,Ee=ae===i.INT||ae===i.UNSIGNED_INT||F.gpuType===Fo;if(F.isInterleavedBufferAttribute){let me=F.data,Q=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Ce=F.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let de=0;de<G.locationSize;de++)x(G.location+de,me.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let de=0;de<G.locationSize;de++)m(G.location+de);i.bindBuffer(i.ARRAY_BUFFER,V);for(let de=0;de<G.locationSize;de++)T(G.location+de,X/G.locationSize,ae,U,Q*pe,(Ce+X/G.locationSize*de)*pe,Ee)}else{if(F.isInstancedBufferAttribute){for(let me=0;me<G.locationSize;me++)x(G.location+me,F.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let me=0;me<G.locationSize;me++)m(G.location+me);i.bindBuffer(i.ARRAY_BUFFER,V);for(let me=0;me<G.locationSize;me++)T(G.location+me,X/G.locationSize,ae,U,X*pe,X/G.locationSize*me*pe,Ee)}}else if(k!==void 0){let U=k[$];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(G.location,U);break;case 3:i.vertexAttrib3fv(G.location,U);break;case 4:i.vertexAttrib4fv(G.location,U);break;default:i.vertexAttrib1fv(G.location,U)}}}}w()}function E(){L();for(let N in n){let D=n[N];for(let C in D){let I=D[C];for(let z in I){let J=I[z];for(let k in J)u(J[k].object),delete J[k];delete I[z]}}delete n[N]}}function y(N){if(n[N.id]===void 0)return;let D=n[N.id];for(let C in D){let I=D[C];for(let z in I){let J=I[z];for(let k in J)u(J[k].object),delete J[k];delete I[z]}}delete n[N.id]}function g(N){for(let D in n){let C=n[D];for(let I in C){let z=C[I];if(z[N.id]===void 0)continue;let J=z[N.id];for(let k in J)u(J[k].object),delete J[k];delete z[N.id]}}}function M(N){for(let D in n){let C=n[D],I=N.isInstancedMesh===!0?N.id:0,z=C[I];if(z!==void 0){for(let J in z){let k=z[J];for(let $ in k)u(k[$].object),delete k[$];delete z[J]}delete C[I],Object.keys(C).length===0&&delete n[D]}}}function L(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function A0(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,u){u!==0&&(i.drawArraysInstanced(n,o,c,u),t.update(c,n,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function T0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Rn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let M=g===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==rn&&g!==jt&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=o(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:b,maxSamples:E,samples:y}}function E0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new bn,l=new tt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||s;return s=d,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let w=r?0:n,T=w*4,b=x.clippingState||null;o.value=b,b=u(p,d,T,h);for(let E=0;E!==T;++E)b[E]=t[E];x.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=o.value,p!==!0||m===null){let x=h+_*4,w=d.matrixWorldInverse;l.getNormalMatrix(w),(m===null||m.length<x)&&(m=new Float32Array(x));for(let T=0,b=h;T!==_;++T,b+=4)a.copy(f[T]).applyMatrix4(w,l),a.normal.toArray(m,b),m[b+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var wf=256,C0=3,R0=20,Wf=256,Xf=16,P0=3,I0=new O,N0=new Qe,Os=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=I0}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,d=o.autoClearColor,h=o.autoClearDepth,p=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(N0));let m=new Ns(n,s,u);return m.position.copy(l),m.update(o,e),o.autoClear=f,o.autoClearColor=d,o.autoClearDepth=h,o.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wf,yl(e))}_fromTexture(e,t){e.mapping===ri||e.mapping===vi?this._setSize(e.image.length===0?wf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Al(e,!1,!1),n=Math.log2(e)-C0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Al(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=L0(),this._integrationMaterial=D0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Xf);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-P0)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(Wf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=U0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function L0(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wf}u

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
	`)}function D0(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xf}},`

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
	`)}function U0(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R0}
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
	`)}function F0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===Vr||h===Hr)if(e.has(d)){let p=e.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Qr(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),l(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,p=h===Vr||h===Hr,_=h===ri||h===vi;if(p||_){let m=t.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Os(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let w=d.image;return p&&w&&w.height>0||_&&w&&o(w)?(n===null&&(n=new Os(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function l(d,h){return h===Vr?d.mapping=ri:h===Hr&&(d.mapping=vi),d}function o(d){let h=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&h++;return h===p}function c(d){let h=d.target;h.removeEventListener("dispose",c);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function O0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gn("WebGLRenderer: "+n+" extension not supported."),s}}}function B0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let w=_!==null?_.count:m.count-1,T=m.count>=65535?Ms:ys,b=new T(Math.ceil(w/3)*6,1),E=b.array;if(_!==null){let g=_.array;x=_.version;for(let M=0,L=0;M<w;M+=3){let P=g[M+0],N=g[M+1],D=g[M+2];E[L++]=P,E[L++]=N,E[L++]=N,E[L++]=D,E[L++]=D,E[L++]=P}}else{x=m.version;for(let g=0,M=0;g<w;g+=3){let L=g+0,P=g+1,N=g+2;E[M++]=L,E[M++]=P,E[M++]=P,E[M++]=N,E[M++]=N,E[M++]=L}}b.version=x;let y=r.get(p);y&&e.remove(y),r.set(p,b)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function h(){for(let p in s){let _=s[p].deref();_!==void 0&&o(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function z0(i,e,t){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,h){h!==0&&(i.drawElementsInstanced(n,d,r,f*a,h),t.update(d,n,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,h);let _=0;for(let m=0;m<h;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function k0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function G0(i,e,t){let n=new WeakMap,s=new mt;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(l);if(d===void 0||d.count!==f){let L=function(){g.dispose(),n.delete(l),l.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let h=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],w=l.morphAttributes.color||[],T=0;h===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let b=l.attributes.position.count*T,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let y=new Float32Array(b*E*4*f),g=new dr(y,b,E,f);g.type=jt,g.needsUpdate=!0;let M=T*4;for(let P=0;P<f;P++){let N=m[P],D=x[P],C=w[P],I=b*E*4*P;for(let z=0;z<N.count;z++){let J=z*M;h===!0&&(s.fromBufferAttribute(N,z),y[I+J+0]=s.x,y[I+J+1]=s.y,y[I+J+2]=s.z,y[I+J+3]=0),p===!0&&(s.fromBufferAttribute(D,z),y[I+J+4]=s.x,y[I+J+5]=s.y,y[I+J+6]=s.z,y[I+J+7]=0),_===!0&&(s.fromBufferAttribute(C,z),y[I+J+8]=s.x,y[I+J+9]=s.y,y[I+J+10]=s.z,y[I+J+11]=C.itemSize===4?s.w:1)}}d={count:f,texture:g,size:new Se(b,E)},n.set(l,d),l.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let p=l.morphTargetsRelative?1:1-h;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function V0(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}var H0={[Rc]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[Ic]:"CINEON_TONE_MAPPING",[Nc]:"ACES_FILMIC_TONE_MAPPING",[Dc]:"AGX_TONE_MAPPING",[Uc]:"NEUTRAL_TONE_MAPPING",[Lc]:"CUSTOM_TONE_MAPPING"};function W0(i,e,t,n,s,r){let a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new gt;u.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let f=new xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(u,f),h=new Or(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,w=null,T=[],b=!1,E=performance.now();this.setSize=function(y,g){a.setSize(y,g),l!==null&&l.setSize(y,g),o!==null&&o.setSize(y,g);for(let M=0;M<T.length;M++){let L=T[M];L.setSize&&L.setSize(y,g)}},this.setEffects=function(y){T=y,b=T.length>0&&T[0].isRenderPass===!0;let g=a.width,M=a.height;T.length>0&&l===null&&(l=new un(g,M,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),o=new un(g,M,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&T.some(P=>P.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new ni(g,M),r===!0&&(c.format=Xn,c.type=Wi)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let P=0;P<T.length;P++){let N=T[P];N.setSize&&N.setSize(g,M),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,g){if(m||y.toneMapping===Wn&&T.length===0)return!1;if(w=g,g!==null){let M=g.width,L=g.height;(a.width!==M||a.height!==L)&&this.setSize(M,L)}return b===!1&&y.setRenderTarget(a),x=y.toneMapping,y.toneMapping=Wn,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=x,m=!0;let g=performance.now(),M=(g-E)/1e3;E=g;let L=a,P=l;for(let N=0;N<T.length;N++){let D=T[N];D.enabled!==!1&&(D.render(y,P,L,M),D.needsSwap!==!1&&(L=P,P=P===l?o:l))}if(p!==y.outputColorSpace||_!==y.toneMapping){p=y.outputColorSpace,_=y.toneMapping,f.defines={},ht.getTransfer(p)===vt&&(f.defines.SRGB_TRANSFER="");let N=H0[_];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,y.setRenderTarget(w),y.render(d,h),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var qf=new Gt,Yf=new ni(1,1),Zf=new vr(1),Jf=new dr,$f=new ao,Kf=new xr,Af=[],Tf=[],Ef=new Float32Array(16),Cf=new Float32Array(9),Rf=new Float32Array(4);function zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Af[s];if(r===void 0&&(r=new Float32Array(s),Af[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function El(i,e){let t=Tf[e];t===void 0&&(t=new Int32Array(e),Tf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function X0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function J0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Rf.set(n),i.uniformMatrix2fv(this.addr,!1,Rf),Bt(t,n)}}function $0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Cf.set(n),i.uniformMatrix3fv(this.addr,!1,Cf),Bt(t,n)}}function K0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Ef.set(n),i.uniformMatrix4fv(this.addr,!1,Ef),Bt(t,n)}}function Q0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Cl(i){return i.version===0&&(i.compareFunction=Zc,i.needsUpdate=!0),i}function ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cl(Yf):r=qf,t.setTexture2D(e||r,s)}function ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$f,s)}function lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cl(Zf):r=Kf,t.setTextureCube(e||r,s)}function cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jf,s)}function ux(i){switch(i){case 5126:return X0;case 35664:return q0;case 35665:return Y0;case 35666:return Z0;case 35674:return J0;case 35675:return $0;case 35676:return K0;case 5124:case 35670:return Q0;case 35667:case 35671:return j0;case 35668:case 35672:return ex;case 35669:case 35673:return tx;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}function hx(i,e){i.uniform1fv(this.addr,e)}function fx(i,e){let t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function dx(i,e){let t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function px(i,e){let t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function mx(i,e){let t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gx(i,e){let t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xx(i,e){let t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vx(i,e){i.uniform1iv(this.addr,e)}function _x(i,e){i.uniform2iv(this.addr,e)}function yx(i,e){i.uniform3iv(this.addr,e)}function Mx(i,e){i.uniform4iv(this.addr,e)}function Sx(i,e){i.uniform1uiv(this.addr,e)}function bx(i,e){i.uniform2uiv(this.addr,e)}function wx(i,e){i.uniform3uiv(this.addr,e)}function Ax(i,e){i.uniform4uiv(this.addr,e)}function Tx(i,e,t){let n=this.cache,s=e.length,r=El(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Cl(Yf):a=qf;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Ex(i,e,t){let n=this.cache,s=e.length,r=El(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$f,r[a])}function Cx(i,e,t){let n=this.cache,s=e.length,r=El(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Cl(Zf):a=Kf;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Rx(i,e,t){let n=this.cache,s=e.length,r=El(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jf,r[a])}function Px(i){switch(i){case 5126:return hx;case 35664:return fx;case 35665:return dx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return xx;case 5124:case 35670:return vx;case 35667:case 35671:return _x;case 35668:case 35672:return yx;case 35669:case 35673:return Mx;case 5125:return Sx;case 36294:return bx;case 36295:return wx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Rx}}var uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ux(t.type)}},hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Px(t.type)}},fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Pf(i,e){i.seq.push(e),i.map[e.id]=e}function Ix(i,e,t){let n=i.name,s=n.length;for(ou.lastIndex=0;;){let r=ou.exec(n),a=ou.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Pf(t,c===void 0?new uu(l,i,e):new hu(l,i,e));break}else{let f=t.map[l];f===void 0&&(f=new fu(l),Pf(t,f)),t=f}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);Ix(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function If(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Nx=37297,Lx=0;function Dx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Nf=new tt;function Ux(i){ht._getMatrix(Nf,ht.workingColorSpace,i);let e=`mat3( ${Nf.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case ur:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Dx(i.getShaderSource(e),l)}else return r}function Fx(i,e){let t=Ux(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ox={[Rc]:"Linear",[Pc]:"Reinhard",[Ic]:"Cineon",[Nc]:"ACESFilmic",[Dc]:"AgX",[Uc]:"Neutral",[Lc]:"Custom"};function Bx(i,e){let t=Ox[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bl=new O;function zx(){ht.getLuminanceCoefficients(bl);let i=bl.x.toFixed(4),e=bl.y.toFixed(4),t=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function Gx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Kr(i){return i!==""}function Df(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Uf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(i){return i.replace(Hx,Wx)}function Wx(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return du(t)}var Xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(i){return i.replace(Xx,qx)}function qx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Of(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Yx={[kr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function Zx(i){return Yx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jx={[vi]:"ENVMAP_MODE_REFRACTION"};function $x(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kx={[Cc]:"ENVMAP_BLENDING_MULTIPLY",[Zh]:"ENVMAP_BLENDING_MIX",[Jh]:"ENVMAP_BLENDING_ADD"};function Qx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kx[i.combine]||"ENVMAP_BLENDING_NONE"}function jx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=Zx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=$x(t),f=Qx(t),d=kx(t),h=Gx(r),p=s.createProgram(),_,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Kr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Kr).join(`
`),m.length>0&&(m+=`
`)):(_=[Of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),m=[Of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?ot.tonemapping_pars_fragment:"",t.toneMapping!==Wn?Bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Fx("linearToOutputTexel",t.outputColorSpace),zx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),a=du(a),a=Df(a,t),a=Uf(a,t),l=du(l),l=Df(l,t),l=Uf(l,t),a=Ff(a),l=Ff(l),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=x+_+a,T=x+m+l,b=If(s,s.VERTEX_SHADER,w),E=If(s,s.FRAGMENT_SHADER,T);s.attachShader(p,b),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(b)||"",C=s.getShaderInfoLog(E)||"",I=N.trim(),z=D.trim(),J=C.trim(),k=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,E);else{let G=Lf(s,b,"vertex"),F=Lf(s,E,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+G+`
`+F)}else I!==""?Ke("WebGLProgram: Program Info Log:",I):(z===""||J==="")&&($=!1);$&&(P.diagnostics={runnable:k,programLog:I,vertexShader:{log:z,prefix:_},fragmentShader:{log:J,prefix:m}})}s.deleteShader(b),s.deleteShader(E),g=new Fs(s,p),M=Vx(s,p)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Nx)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=E,this}var ev=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mu(e),t.set(e,n)),n}},mu=class{constructor(e){this.id=ev++,this.code=e,this.usedTimes=0}};function tv(i){return i===_i||i===Zr||i===Jr}function nv(i,e,t,n,s,r){let a=new xs,l=new pu,o=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(g){return o.add(g),g===0?"uv":`uv${g}`}function p(g,M,L,P,N,D){let C=P.fog,I=N.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=e.get(g.envMap||z,J),$=d[g.type],G=n.precision;g.precision!==null&&(G=n.getMaxPrecision(g.precision),G!==g.precision&&Ke("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let F=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,U=F!==void 0?F.length:0,X=0;I.morphAttributes.position!==void 0&&(X=1),I.morphAttributes.normal!==void 0&&(X=2),I.morphAttributes.color!==void 0&&(X=3);let ne,V,ae,pe;if($){let Be=Yn[$];ne=Be.vertexShader,V=Be.fragmentShader}else{ne=g.vertexShader,V=g.fragmentShader;let Be=l.getVertexShaderStage(g),st=l.getFragmentShaderStage(g);l.update(g,Be,st),ae=Be.id,pe=st.id}let Ee=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Q=N.isInstancedMesh===!0,Ce=N.isBatchedMesh===!0,de=!!g.map,ve=!!g.matcap,Te=!!k,ie=Te&&k.isPMREMTexture===!0,W=!!g.aoMap,Y=!!g.lightMap,j=!!g.bumpMap&&g.wireframe===!1,re=!!g.normalMap,Ne=!!g.displacementMap,De=!!g.emissiveMap,Ge=!!g.metalnessMap,et=!!g.roughnessMap,it=g.anisotropy>0,H=g.clearcoat>0,at=g.diffuseRoughness>0,he=g.dispersion>0,ge=g.retroreflectivity>0,Z=g.iridescence>0,ye=g.sheen>0,ce=g.transmission>0,xe=it&&!!g.anisotropyMap,R=H&&!!g.clearcoatMap,S=H&&!!g.clearcoatNormalMap,K=H&&!!g.clearcoatRoughnessMap,_e=at&&!!g.diffuseRoughnessMap,oe=Z&&!!g.iridescenceMap,Me=Z&&!!g.iridescenceThicknessMap,Pe=ye&&!!g.sheenColorMap,ue=ye&&!!g.sheenRoughnessMap,fe=!!g.specularMap,Ie=!!g.specularColorMap,He=!!g.specularIntensityMap,B=ce&&!!g.transmissionMap,le=ce&&!!g.thicknessMap,be=!!g.gradientMap,Re=!!g.alphaMap,Le=g.alphaTest>0,Oe=!!g.alphaHash,Je=!!g.extensions,we=Wn;g.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(we=i.toneMapping);let Ae=ie?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ve={shaderID:$,shaderType:g.type,shaderName:g.name,vertexShader:ne,fragmentShader:V,defines:g.defines,customVertexShaderID:ae,customFragmentShaderID:pe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:Ce,batchingColor:Ce&&N._colorsTexture!==null,instancing:Q,instancingColor:Q&&N.instanceColor!==null,instancingMorph:Q&&N.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:de,matcap:ve,envMap:Te,envMapMode:Te&&k.mapping,envMapPMREM:ie,envMapMaxLod:ie?Ae.length-1:null,envMapSize:ie?Ae[0].width:null,aoMap:W,lightMap:Y,bumpMap:j,normalMap:re,displacementMap:Ne,emissiveMap:De,normalMapObjectSpace:re&&g.normalMapType===Qh,normalMapTangentSpace:re&&g.normalMapType===_l,packedNormalMap:re&&g.normalMapType===_l&&tv(g.normalMap.format),metalnessMap:Ge,roughnessMap:et,anisotropy:it,anisotropyMap:xe,clearcoat:H,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:K,diffuseRoughness:at,diffuseRoughnessMap:_e,dispersion:he,retroreflection:ge,iridescence:Z,iridescenceMap:oe,iridescenceThicknessMap:Me,sheen:ye,sheenColorMap:Pe,sheenRoughnessMap:ue,specularMap:fe,specularColorMap:Ie,specularIntensityMap:He,transmission:ce,transmissionMap:B,thicknessMap:le,gradientMap:be,opaque:g.transparent===!1&&g.blending===Ds&&g.alphaToCoverage===!1,alphaMap:Re,alphaTest:Le,alphaHash:Oe,combine:g.combine,mapUv:de&&h(g.map.channel),aoMapUv:W&&h(g.aoMap.channel),lightMapUv:Y&&h(g.lightMap.channel),bumpMapUv:j&&h(g.bumpMap.channel),normalMapUv:re&&h(g.normalMap.channel),displacementMapUv:Ne&&h(g.displacementMap.channel),emissiveMapUv:De&&h(g.emissiveMap.channel),metalnessMapUv:Ge&&h(g.metalnessMap.channel),roughnessMapUv:et&&h(g.roughnessMap.channel),anisotropyMapUv:xe&&h(g.anisotropyMap.channel),clearcoatMapUv:R&&h(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&h(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&h(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&h(g.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&h(g.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&h(g.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&h(g.sheenColorMap.channel),sheenRoughnessMapUv:ue&&h(g.sheenRoughnessMap.channel),specularMapUv:fe&&h(g.specularMap.channel),specularColorMapUv:Ie&&h(g.specularColorMap.channel),specularIntensityMapUv:He&&h(g.specularIntensityMap.channel),transmissionMapUv:B&&h(g.transmissionMap.channel),thicknessMapUv:le&&h(g.thicknessMap.channel),alphaMapUv:Re&&h(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(re||it),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(de||Re),fog:!!C,useFog:g.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&re===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:X,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:de&&g.map.isVideoTexture===!0&&ht.getTransfer(g.map.colorSpace)===vt,decodeVideoTextureEmissive:De&&g.emissiveMap.isVideoTexture===!0&&ht.getTransfer(g.emissiveMap.colorSpace)===vt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===sn,flipSided:g.side===Qt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Je&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&g.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ve.vertexUv1s=o.has(1),Ve.vertexUv2s=o.has(2),Ve.vertexUv3s=o.has(3),o.clear(),Ve}function _(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)M.push(L),M.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(m(M,g),x(M,g)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function x(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function w(g){let M=d[g.type],L;if(M){let P=Yn[M];L=vf.clone(P.uniforms)}else L=g.uniforms;return L}function T(g,M){let L=u.get(M);return L!==void 0?++L.usedTimes:(L=new jx(i,M,g,s),c.push(L),u.set(M,L)),L}function b(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function E(g){l.remove(g)}function y(){l.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:w,acquireProgram:T,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:y}}function iv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function sv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Bf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function l(d,h,p,_,m,x){let w=i[e];return w===void 0?(w={id:d.id,object:d,geometry:h,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:x},i[e]=w):(w.id=d.id,w.object=d,w.geometry=h,w.material=p,w.materialVariant=a(d),w.groupOrder=_,w.renderOrder=d.renderOrder,w.z=m,w.group=x),e++,w}function o(d,h,p,_,m,x,w){w.reversedDepth===!0&&(m=-m);let T=l(d,h,p,_,m,x);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(d,h,p,_,m,x){let w=l(d,h,p,_,m,x);p.transmission>0?n.unshift(w):p.transparent===!0?s.unshift(w):t.unshift(w)}function u(d,h){t.length>1&&t.sort(d||sv),n.length>1&&n.sort(h||Bf),s.length>1&&s.sort(h||Bf)}function f(){for(let d=e,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:u}}function rv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new zf,i.set(n,[a])):s>=r.length?(a=new zf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function av(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Qe};break;case"SpotLight":t={position:new O,direction:new O,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function ov(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lv=0;function cv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function uv(i){let e=new av,t=ov(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new ft,a=new ft;function l(c){let u=0,f=0,d=0,h=0,p=0,_=0,m=0,x=0,w=0,T=0,b=0,E=0,y=0,g=0,M=0,L=0;c.sort(cv);for(let N=0,D=c.length;N<D;N++){let C=c[N],I=C.color,z=C.intensity,J=C.distance,k=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===_i?k=C.shadow.map.texture:k=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=I.r*z,f+=I.g*z,d+=I.b*z;else if(C.isSunLight){let $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,F=t.get(C);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=F,n.sunShadowMap[p]=k;let U=G.getViewportCount();for(let X=0;X<U;X++)n.sunShadowMatrix[_+X]=G.getMatrix(X),n.sunShadowCascade[_+X]=G._cascadeData[X];_+=U,p++}n.sun[h]=$,h++}else if(C.isDirectionalLight){let $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,F=t.get(C);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.directionalShadow[m]=F,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=C.shadow.matrix,E++}n.directional[m]=$,m++}else if(C.isSpotLight){let $=e.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(I).multiplyScalar(z),$.distance=J,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,n.spot[w]=$;let G=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,G.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[w]=G.matrix,C.castShadow){let F=t.get(C);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.spotShadow[w]=F,n.spotShadowMap[w]=k,g++}w++}else if(C.isRectAreaLight){let $=e.get(C);$.color.copy(I).multiplyScalar(z),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),n.rectArea[T]=$,T++}else if(C.isPointLight){let $=e.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){let G=C.shadow,F=t.get(C);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,F.shadowCameraNear=G.camera.near,F.shadowCameraFar=G.camera.far,n.pointShadow[x]=F,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=C.shadow.matrix,y++}n.point[x]=$,x++}else if(C.isHemisphereLight){let $=e.get(C);$.skyColor.copy(C.color).multiplyScalar(z),$.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[b]=$,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let P=n.hash;(P.sunLength!==h||P.directionalLength!==m||P.pointLength!==x||P.spotLength!==w||P.rectAreaLength!==T||P.hemiLength!==b||P.numSunShadows!==p||P.numDirectionalShadows!==E||P.numPointShadows!==y||P.numSpotShadows!==g||P.numSpotMaps!==M)&&(n.sun.length=h,n.directional.length=m,n.spot.length=w,n.rectArea.length=T,n.point.length=x,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,P.sunLength=h,P.directionalLength=m,P.pointLength=x,P.spotLength=w,P.rectAreaLength=T,P.hemiLength=b,P.numSunShadows=p,P.numDirectionalShadows=E,P.numPointShadows=y,P.numSpotShadows=g,P.numSpotMaps=M,n.version=lv++)}function o(c,u){let f=0,d=0,h=0,p=0,_=0,m=0,x=u.matrixWorldInverse;for(let w=0,T=c.length;w<T;w++){let b=c[w];if(b.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(x),f++}else if(b.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),d++}else if(b.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),p++}else if(b.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(b.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let E=n.point[h];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(x),h++}else if(b.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(x),m++}}}return{setup:l,setupView:o,state:n}}function kf(i){let e=new uv(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){n.push(f)}function o(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function hv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new kf(i),e.set(s,[l])):r>=a.length?(l=new kf(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`,pv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],mv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Gf=new ft,$r=new O,lu=new O;function gv(i,e,t){let n=new pi,s=new Se,r=new Se,a=new mt,l=new vo,o=new _o,c={},u=t.maxTextureSize,f={[Hn]:Qt,[Qt]:Hn,[sn]:sn},d=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:fv,fragmentShader:dv}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new gt;p.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new nt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let x=this.type;this.render=function(y,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Ih&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ki),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let C=x!==this.type;C&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=y.length;I<z;I++){let J=y[I],k=J.shadow;if(k===void 0){Ke("WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();s.multiply($),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,k.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||C===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ls){if(J.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new un(s.x,s.y,{format:_i,type:Cn,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),k.map.texture.name=J.name+".shadowMap",k.map.depthTexture=new ni(s.x,s.y,jt),k.map.depthTexture.name=J.name+".shadowMapDepth",k.map.depthTexture.format=On,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Mt,k.map.depthTexture.magFilter=Mt}else J.isPointLight?(k.map=new Qr(s.x),k.map.depthTexture=new vr(s.x,En)):(k.map=new un(s.x,s.y),k.map.depthTexture=new ni(s.x,s.y,En)),k.map.depthTexture.name=J.name+".shadowMap",k.map.depthTexture.format=On,this.type===kr?(k.map.depthTexture.compareFunction=G?Yc:qc,k.map.depthTexture.minFilter=Ft,k.map.depthTexture.magFilter=Ft):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Mt,k.map.depthTexture.magFilter=Mt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let F=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();J.isPointLight!==!0&&k.updateMatrices(J,M);let U=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let X=0;X<F;X++){let ne=k.getCamera(X);if(J.isPointLight){let V=k.camera,ae=k.matrix,pe=J.distance||V.far;pe!==V.far&&(V.far=pe,V.updateProjectionMatrix()),$r.setFromMatrixPosition(J.matrixWorld),V.position.copy($r),lu.copy(V.position),lu.add(pv[X]),V.up.copy(mv[X]),V.lookAt(lu),V.updateMatrixWorld(),ae.makeTranslation(-$r.x,-$r.y,-$r.z),Gf.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Gf,V.coordinateSystem,V.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,X),i.clear();else{X===0&&(i.setRenderTarget(k.map),i.clear());let V=k.getViewport(X);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),D.viewport(a)}n=k.getFrustum(X),b(g,M,ne,J,U,this.type)}k.isPointLightShadow!==!0&&this.type===Ls&&w(k,M),k.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(L,P,N)};function w(y,g){let M=e.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,h.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),y.mapPass===null?y.mapPass=new un(s.x,s.y,{format:_i,type:Cn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,M,d,_,null),h.uniforms.shadow_pass.value=y.mapPass.texture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,M,h,_,null)}function T(y,g,M,L){let P=null,N=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)P=N;else if(P=M.isPointLight===!0?o:l,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=P.uuid,C=g.uuid,I=c[D];I===void 0&&(I={},c[D]=I);let z=I[C];z===void 0&&(z=P.clone(),I[C]=z,g.addEventListener("dispose",E)),P=z}if(P.visible=g.visible,P.wireframe=g.wireframe,L===Ls?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:f[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let D=i.properties.get(P);D.light=M}return P}function b(y,g,M,L,P,N){if(y.visible===!1)return;if(y.layers.test(P)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===Ls)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let I=e.update(y),z=y.material;if(Array.isArray(z)){let J=I.groups;for(let k=0,$=J.length;k<$;k++){let G=J[k],F=z[G.materialIndex];if(F&&F.visible){let U=T(y,F,L,N);y.onBeforeShadow(i,y,g,M,I,U,G),i.renderBufferDirect(M,null,I,U,y,G),y.onAfterShadow(i,y,g,M,I,U,G)}}}else if(z.visible){let J=T(y,z,L,N);y.onBeforeShadow(i,y,g,M,I,J,null),i.renderBufferDirect(M,null,I,J,y,null),y.onAfterShadow(i,y,g,M,I,J,null)}}let C=y.children;for(let I=0,z=C.length;I<z;I++)b(C[I],g,M,L,P,N)}function E(y){y.target.removeEventListener("dispose",E);for(let M in c){let L=c[M],P=y.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function xv(i,e){function t(){let B=!1,le=new mt,be=null,Re=new mt(0,0,0,0);return{setMask:function(Le){be!==Le&&!B&&(i.colorMask(Le,Le,Le,Le),be=Le)},setLocked:function(Le){B=Le},setClear:function(Le,Oe,Je,we,Ae){Ae===!0&&(Le*=we,Oe*=we,Je*=we),le.set(Le,Oe,Je,we),Re.equals(le)===!1&&(i.clearColor(Le,Oe,Je,we),Re.copy(le))},reset:function(){B=!1,be=null,Re.set(-1,0,0,0)}}}function n(){let B=!1,le=!1,be=null,Re=null,Le=null;return{setReversed:function(Oe){if(le!==Oe){let Je=e.get("EXT_clip_control");Oe?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),le=Oe;let we=Le;Le=null,this.setClear(we)}},getReversed:function(){return le},setTest:function(Oe){Oe?me(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(Oe){be!==Oe&&!B&&(i.depthMask(Oe),be=Oe)},setFunc:function(Oe){if(le&&(Oe=cf[Oe]),Re!==Oe){switch(Oe){case Ya:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case Ja:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case $a:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case Qa:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Oe}},setLocked:function(Oe){B=Oe},setClear:function(Oe){Le!==Oe&&(Le=Oe,le&&(Oe=1-Oe),i.clearDepth(Oe))},reset:function(){B=!1,be=null,Re=null,Le=null,le=!1}}}function s(){let B=!1,le=null,be=null,Re=null,Le=null,Oe=null,Je=null,we=null,Ae=null;return{setTest:function(Ve){B||(Ve?me(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(Ve){le!==Ve&&!B&&(i.stencilMask(Ve),le=Ve)},setFunc:function(Ve,Be,st){(be!==Ve||Re!==Be||Le!==st)&&(i.stencilFunc(Ve,Be,st),be=Ve,Re=Be,Le=st)},setOp:function(Ve,Be,st){(Oe!==Ve||Je!==Be||we!==st)&&(i.stencilOp(Ve,Be,st),Oe=Ve,Je=Be,we=st)},setLocked:function(Ve){B=Ve},setClear:function(Ve){Ae!==Ve&&(i.clearStencil(Ve),Ae=Ve)},reset:function(){B=!1,le=null,be=null,Re=null,Le=null,Oe=null,Je=null,we=null,Ae=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,u={},f={},d={},h=new WeakMap,p=[],_=null,m=!1,x=null,w=null,T=null,b=null,E=null,y=null,g=null,M=new Qe(0,0,0),L=0,P=!1,N=null,D=null,C=null,I=null,z=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=$>=2);let F=null,U={},X=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),V=new mt().fromArray(X),ae=new mt().fromArray(ne);function pe(B,le,be,Re){let Le=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(B,Oe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<be;Je++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(le+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Oe}let Ee={};Ee[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),me(i.DEPTH_TEST),a.setFunc(ds),re(!1),Ne(wc),me(i.CULL_FACE),Y(ki);function me(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function Q(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Ce(B,le){return B===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===le&&d[i.READ_FRAMEBUFFER]===le?!1:(i.bindFramebuffer(i.FRAMEBUFFER,le),d[i.DRAW_FRAMEBUFFER]=le,d[i.READ_FRAMEBUFFER]=le,!0):d[B]===le?!1:(i.bindFramebuffer(B,le),d[B]=le,!0)}function de(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),d[B]||null}function ve(B,le){let be=p,Re=!1;if(B){be=h.get(le),be===void 0&&(be=[],h.set(le,be));let Le=B.textures;if(be.length!==Le.length||be[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,Je=Le.length;Oe<Je;Oe++)be[Oe]=i.COLOR_ATTACHMENT0+Oe;be.length=Le.length,Re=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Re=!0);Re&&i.drawBuffers(be)}function Te(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let ie={[Vi]:i.FUNC_ADD,[Nh]:i.FUNC_SUBTRACT,[Lh]:i.FUNC_REVERSE_SUBTRACT};ie[Dh]=i.MIN,ie[Uh]=i.MAX;let W={[Fh]:i.ZERO,[Do]:i.ONE,[Oh]:i.SRC_COLOR,[Ec]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[Gh]:i.DST_COLOR,[zh]:i.DST_ALPHA,[Bh]:i.ONE_MINUS_SRC_COLOR,[Gr]:i.ONE_MINUS_SRC_ALPHA,[Vh]:i.ONE_MINUS_DST_COLOR,[kh]:i.ONE_MINUS_DST_ALPHA,[Wh]:i.CONSTANT_COLOR,[Xh]:i.ONE_MINUS_CONSTANT_COLOR,[qh]:i.CONSTANT_ALPHA,[Yh]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(B,le,be,Re,Le,Oe,Je,we,Ae,Ve){if(B===ki){m===!0&&(Q(i.BLEND),m=!1);return}if(m===!1&&(me(i.BLEND),m=!0),B!==Lo){if(B!==x||Ve!==P){if((w!==Vi||E!==Vi)&&(i.blendEquation(i.FUNC_ADD),w=Vi,E=Vi),Ve)switch(B){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFunc(i.ONE,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",B);break}else switch(B){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ac:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tc:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",B);break}T=null,b=null,y=null,g=null,M.set(0,0,0),L=0,x=B,P=Ve}return}Le=Le||le,Oe=Oe||be,Je=Je||Re,(le!==w||Le!==E)&&(i.blendEquationSeparate(ie[le],ie[Le]),w=le,E=Le),(be!==T||Re!==b||Oe!==y||Je!==g)&&(i.blendFuncSeparate(W[be],W[Re],W[Oe],W[Je]),T=be,b=Re,y=Oe,g=Je),(we.equals(M)===!1||Ae!==L)&&(i.blendColor(we.r,we.g,we.b,Ae),M.copy(we),L=Ae),x=B,P=!1}function j(B,le){B.side===sn?Q(i.CULL_FACE):me(i.CULL_FACE);let be=B.side===Qt;le&&(be=!be),re(be),B.blending===Ds&&B.transparent===!1?Y(ki):Y(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Re=B.stencilWrite;l.setTest(Re),Re&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ge(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(B){N!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),N=B)}function Ne(B){B!==Rh?(me(i.CULL_FACE),B!==D&&(B===wc?i.cullFace(i.BACK):B===Ph?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),D=B}function De(B){B!==C&&(k&&i.lineWidth(B),C=B)}function Ge(B,le,be){B?(me(i.POLYGON_OFFSET_FILL),(I!==le||z!==be)&&(I=le,z=be,a.getReversed()&&(le=-le,be=-be),i.polygonOffset(le,be))):Q(i.POLYGON_OFFSET_FILL)}function et(B){B?me(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function it(B){B===void 0&&(B=i.TEXTURE0+J-1),F!==B&&(i.activeTexture(B),F=B)}function H(B,le,be){be===void 0&&(F===null?be=i.TEXTURE0+J-1:be=F);let Re=U[be];Re===void 0&&(Re={type:void 0,texture:void 0},U[be]=Re),(Re.type!==B||Re.texture!==le)&&(F!==be&&(i.activeTexture(be),F=be),i.bindTexture(B,le||Ee[B]),Re.type=B,Re.texture=le)}function at(){let B=U[F];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(B){$e("WebGLState:",B)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(B){$e("WebGLState:",B)}}function Z(){try{i.texSubImage2D(...arguments)}catch(B){$e("WebGLState:",B)}}function ye(){try{i.texSubImage3D(...arguments)}catch(B){$e("WebGLState:",B)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(B){$e("WebGLState:",B)}}function xe(){try{i.compressedTexSubImage3D(...arguments)}catch(B){$e("WebGLState:",B)}}function R(){try{i.texStorage2D(...arguments)}catch(B){$e("WebGLState:",B)}}function S(){try{i.texStorage3D(...arguments)}catch(B){$e("WebGLState:",B)}}function K(){try{i.texImage2D(...arguments)}catch(B){$e("WebGLState:",B)}}function _e(){try{i.texImage3D(...arguments)}catch(B){$e("WebGLState:",B)}}function oe(B){return f[B]!==void 0?f[B]:i.getParameter(B)}function Me(B,le){f[B]!==le&&(i.pixelStorei(B,le),f[B]=le)}function Pe(B){V.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),V.copy(B))}function ue(B){ae.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ae.copy(B))}function fe(B,le){let be=c.get(le);be===void 0&&(be=new WeakMap,c.set(le,be));let Re=be.get(B);Re===void 0&&(Re=i.getUniformBlockIndex(le,B.name),i.uniformBlockBinding(le,Re,Re),be.set(B,Re))}function Ie(B,le,be){let Le=c.get(le).get(B);o[Le]!==be&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,be),o[Le]=be)}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},F=null,U={},d={},o={},h=new WeakMap,p=[],_=null,m=!1,x=null,w=null,T=null,b=null,E=null,y=null,g=null,M=new Qe(0,0,0),L=0,P=!1,N=null,D=null,C=null,I=null,z=null,V.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:me,disable:Q,bindFramebuffer:Ce,getBoundFramebuffer:de,drawBuffers:ve,useProgram:Te,setBlending:Y,setMaterial:j,setFlipSided:re,setCullFace:Ne,setLineWidth:De,setPolygonOffset:Ge,setScissorTest:et,activeTexture:it,bindTexture:H,unbindTexture:at,compressedTexImage2D:he,compressedTexImage3D:ge,texImage2D:K,texImage3D:_e,pixelStorei:Me,getParameter:oe,updateUBOMapping:fe,uniformBlockBinding:Ie,texStorage2D:R,texStorage3D:S,texSubImage2D:Z,texSubImage3D:ye,compressedTexSubImage2D:ce,compressedTexSubImage3D:xe,scissor:Pe,viewport:ue,reset:He}}function vv(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap,f=new Set,d,h=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,S){return m?new OffscreenCanvas(R,S):hr("canvas")}function w(R,S,K){let _e=1,oe=xe(R);if((oe.width>K||oe.height>K)&&(_e=K/Math.max(oe.width,oe.height)),_e<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Me=Math.floor(_e*oe.width),Pe=Math.floor(_e*oe.height);d===void 0&&(d=x(Me,Pe));let ue=S?x(Me,Pe):d;return ue.width=Me,ue.height=Pe,ue.getContext("2d").drawImage(R,0,0,Me,Pe),Ke("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Me+"x"+Pe+")."),ue}else return"data"in R&&Ke("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),R;return R}function T(R){return R.type===jt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,S,K,_e,oe,Me=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Pe;_e&&(Pe=e.get("EXT_texture_norm16"),Pe||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=S;if(S===i.RED&&(K===i.FLOAT&&(ue=i.R32F),K===i.HALF_FLOAT&&(ue=i.R16F),K===i.UNSIGNED_BYTE&&(ue=i.R8),K===i.UNSIGNED_SHORT&&Pe&&(ue=Pe.R16_EXT),K===i.SHORT&&Pe&&(ue=Pe.R16_SNORM_EXT)),S===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.R8UI),K===i.UNSIGNED_SHORT&&(ue=i.R16UI),K===i.UNSIGNED_INT&&(ue=i.R32UI),K===i.BYTE&&(ue=i.R8I),K===i.SHORT&&(ue=i.R16I),K===i.INT&&(ue=i.R32I)),S===i.RG&&(K===i.FLOAT&&(ue=i.RG32F),K===i.HALF_FLOAT&&(ue=i.RG16F),K===i.UNSIGNED_BYTE&&(ue=i.RG8),K===i.UNSIGNED_SHORT&&Pe&&(ue=Pe.RG16_EXT),K===i.SHORT&&Pe&&(ue=Pe.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RG8UI),K===i.UNSIGNED_SHORT&&(ue=i.RG16UI),K===i.UNSIGNED_INT&&(ue=i.RG32UI),K===i.BYTE&&(ue=i.RG8I),K===i.SHORT&&(ue=i.RG16I),K===i.INT&&(ue=i.RG32I)),S===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),K===i.UNSIGNED_INT&&(ue=i.RGB32UI),K===i.BYTE&&(ue=i.RGB8I),K===i.SHORT&&(ue=i.RGB16I),K===i.INT&&(ue=i.RGB32I)),S===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),K===i.UNSIGNED_INT&&(ue=i.RGBA32UI),K===i.BYTE&&(ue=i.RGBA8I),K===i.SHORT&&(ue=i.RGBA16I),K===i.INT&&(ue=i.RGBA32I)),S===i.RGB&&(K===i.UNSIGNED_SHORT&&Pe&&(ue=Pe.RGB16_EXT),K===i.SHORT&&Pe&&(ue=Pe.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),S===i.RGBA){let fe=Me?ur:ht.getTransfer(oe);K===i.FLOAT&&(ue=i.RGBA32F),K===i.HALF_FLOAT&&(ue=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ue=fe===vt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Pe&&(ue=Pe.RGBA16_EXT),K===i.SHORT&&Pe&&(ue=Pe.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function g(R,S){let K;return R?S===null||S===En||S===Wi?K=i.DEPTH24_STENCIL8:S===jt?K=i.DEPTH32F_STENCIL8:S===Us&&(K=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===En||S===Wi?K=i.DEPTH_COMPONENT24:S===jt?K=i.DEPTH_COMPONENT32F:S===Us&&(K=i.DEPTH_COMPONENT16),K}function M(R,S){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Mt&&R.minFilter!==Ft?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function L(R){let S=new WeakRef(R);n.get(R).__ref=S,p.add(S),_.register(R,S,S)}function P(R){let S=n.get(R).__ref;S!==void 0&&(p.delete(S),_.unregister(S))}function N(R){C(R.target)}function D(R){I(R.target)}function C(R){R.removeEventListener("dispose",N),P(R),J(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function I(R){R.removeEventListener("dispose",D),P(R),$(R)}function z(){for(let R of p){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):C(S))}p.clear(),f.clear()}function J(R){let S=n.get(R);if(S.__webglInit===void 0)return;let K=R.source,_e=h.get(K);if(_e){let oe=_e[S.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&k(R),Object.keys(_e).length===0&&h.delete(K)}n.remove(R)}function k(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let K=R.source,_e=h.get(K);delete _e[S.__cacheKey],a.memory.textures--}function $(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let K=R.depthTexture;if(K&&K.renderTarget===R&&C(K),R.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(S.__webglFramebuffer[oe]))for(let Me=0;Me<S.__webglFramebuffer[oe].length;Me++)i.deleteFramebuffer(S.__webglFramebuffer[oe][Me]);else i.deleteFramebuffer(S.__webglFramebuffer[oe]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[oe])}else{if(Array.isArray(S.__webglFramebuffer))for(let oe=0;oe<S.__webglFramebuffer.length;oe++)i.deleteFramebuffer(S.__webglFramebuffer[oe]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let oe=0;oe<S.__webglColorRenderbuffer.length;oe++)S.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[oe]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let _e=R.textures;for(let oe=0,Me=_e.length;oe<Me;oe++){let Pe=n.get(_e[oe]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),a.memory.textures--),n.remove(_e[oe])}n.remove(R)}let G=0;function F(){G=0}function U(){return G}function X(R){G=R}function ne(){let R=G;return R>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,R}function V(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function ae(R,S){let K=n.get(R);if(R.isVideoTexture&&ye(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&K.__version!==R.version){let _e=R.image;if(_e===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(K,R,S);return}}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+S)}function pe(R,S){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){Y(K,R,S);return}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+S)}function Ee(R,S){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){Y(K,R,S);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+S)}function me(R,S){let K=n.get(R);if(R.version>0&&K.__version!==R.version){j(K,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+S)}let Q={[eo]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},Ce={[Mt]:i.NEAREST,[Uo]:i.NEAREST_MIPMAP_NEAREST,[Oc]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[$h]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},de={[ef]:i.NEVER,[Zc]:i.ALWAYS,[tf]:i.LESS,[qc]:i.LEQUAL,[nf]:i.EQUAL,[Yc]:i.GEQUAL,[sf]:i.GREATER,[rf]:i.NOTEQUAL};function ve(R,S){let K=S.magFilter,_e=S.minFilter;if(S.type===jt&&S.format!==On&&S.format!==Xn&&e.has("OES_texture_float_linear")===!1&&((K!==Mt||_e!==Mt&&_e!==Uo)&&gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Mt,_e=_e!==Mt&&_e!==Ft&&S.mipmaps.length>0?Uo:Mt),i.texParameteri(R,i.TEXTURE_WRAP_S,Q[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Q[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Q[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ce[K]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ce[_e]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,de[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Mt||S.minFilter!==Oc&&S.minFilter!==Hi||S.type===jt&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Te(R,S){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",N),L(S));let _e=S.source,oe=h.get(_e);oe===void 0&&(oe={},h.set(_e,oe));let Me=V(S);if(Me!==R.__cacheKey){oe[Me]===void 0&&(oe[Me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),oe[Me].usedTimes++;let Pe=oe[R.__cacheKey];Pe!==void 0&&(oe[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&k(S)),R.__cacheKey=Me,R.__webglTexture=oe[Me].texture}return K}function ie(R,S,K){return Math.floor(Math.floor(R/K)/S)}function W(R,S,K,_e){let Me=R.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,K,_e,S.data);else{Me.sort((He,B)=>He.start-B.start);let Pe=0;for(let He=1;He<Me.length;He++){let B=Me[Pe],le=Me[He],be=B.start+B.count,Re=ie(le.start,S.width,4),Le=ie(B.start,S.width,4);le.start<=be+1&&Re===Le&&ie(le.start+le.count-1,S.width,4)===Re?B.count=Math.max(B.count,le.start+le.count-B.start):(++Pe,Me[Pe]=le)}Me.length=Pe+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ie=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let He=0,B=Me.length;He<B;He++){let le=Me[He],be=Math.floor(le.start/4),Re=Math.ceil(le.count/4),Le=be%S.width,Oe=Math.floor(be/S.width),Je=Re,we=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,Le,Oe,Je,we,K,_e,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function Y(R,S,K){let _e=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(_e=i.TEXTURE_3D);let oe=Te(R,S),Me=S.source;t.bindTexture(_e,R.__webglTexture,i.TEXTURE0+K);let Pe=n.get(Me);if(Me.version!==Pe.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let we=ht.getPrimaries(ht.workingColorSpace),Ae=S.colorSpace===Pn?null:ht.getPrimaries(S.colorSpace),Ve=S.colorSpace===Pn||we===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let fe=w(S.image,!1,s.maxTextureSize);fe=ce(S,fe);let Ie=r.convert(S.format,S.colorSpace),He=r.convert(S.type),B=y(S.internalFormat,Ie,He,S.normalized,S.colorSpace,S.isVideoTexture);ve(_e,S);let le,be=S.mipmaps,Re=S.isVideoTexture!==!0,Le=Pe.__version===void 0||oe===!0,Oe=Me.dataReady,Je=M(S,fe);if(S.isDepthTexture)B=g(S.format===Xn,S.type),Le&&(Re?t.texStorage2D(i.TEXTURE_2D,1,B,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,B,fe.width,fe.height,0,Ie,He,null));else if(S.isDataTexture)if(be.length>0){Re&&Le&&t.texStorage2D(i.TEXTURE_2D,Je,B,be[0].width,be[0].height);for(let we=0,Ae=be.length;we<Ae;we++)le=be[we],Re?Oe&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,le.width,le.height,Ie,He,le.data):t.texImage2D(i.TEXTURE_2D,we,B,le.width,le.height,0,Ie,He,le.data);S.generateMipmaps=!1}else Re?(Le&&t.texStorage2D(i.TEXTURE_2D,Je,B,fe.width,fe.height),Oe&&W(S,fe,Ie,He)):t.texImage2D(i.TEXTURE_2D,0,B,fe.width,fe.height,0,Ie,He,fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Re&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,B,be[0].width,be[0].height,fe.depth);for(let we=0,Ae=be.length;we<Ae;we++)if(le=be[we],S.format!==Rn)if(Ie!==null)if(Re){if(Oe)if(S.layerUpdates.size>0){let Ve=tu(le.width,le.height,S.format,S.type);for(let Be of S.layerUpdates){let st=le.data.subarray(Be*Ve/le.data.BYTES_PER_ELEMENT,(Be+1)*Ve/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,Be,le.width,le.height,1,Ie,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,le.width,le.height,fe.depth,Ie,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,B,le.width,le.height,fe.depth,0,le.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,le.width,le.height,fe.depth,Ie,He,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,B,le.width,le.height,fe.depth,0,Ie,He,le.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Re&&Le&&t.texStorage2D(i.TEXTURE_2D,Je,B,be[0].width,be[0].height);for(let we=0,Ae=be.length;we<Ae;we++)le=be[we],S.format!==Rn?Ie!==null?Re?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,le.width,le.height,Ie,le.data):t.compressedTexImage2D(i.TEXTURE_2D,we,B,le.width,le.height,0,le.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Oe&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,le.width,le.height,Ie,He,le.data):t.texImage2D(i.TEXTURE_2D,we,B,le.width,le.height,0,Ie,He,le.data)}else if(S.isDataArrayTexture)if(Re){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,B,fe.width,fe.height,fe.depth),Oe)if(S.layerUpdates.size>0){let we=tu(fe.width,fe.height,S.format,S.type);for(let Ae of S.layerUpdates){let Ve=fe.data.subarray(Ae*we/fe.data.BYTES_PER_ELEMENT,(Ae+1)*we/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ae,fe.width,fe.height,1,Ie,He,Ve)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ie,He,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,B,fe.width,fe.height,fe.depth,0,Ie,He,fe.data);else if(S.isData3DTexture)Re?(Le&&t.texStorage3D(i.TEXTURE_3D,Je,B,fe.width,fe.height,fe.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ie,He,fe.data)):t.texImage3D(i.TEXTURE_3D,0,B,fe.width,fe.height,fe.depth,0,Ie,He,fe.data);else if(S.isFramebufferTexture){if(Le)if(Re)t.texStorage2D(i.TEXTURE_2D,Je,B,fe.width,fe.height);else{let we=fe.width,Ae=fe.height;for(let Ve=0;Ve<Je;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,B,we,Ae,0,Ie,He,null),we>>=1,Ae>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let we=i.canvas;if(we.getAttribute("content")!=="drawable"&&we.setAttribute("content","drawable"),fe.hasAttribute("drawable")||fe.setAttribute("drawable",""),fe.parentNode!==we){we.appendChild(fe),f.add(S),we.onpaint=st=>{let Lt=st.changedElements;for(let xn of f)Lt.includes(xn.image)&&(xn.needsUpdate=!0)},we.requestPaint();return}let Ae;try{Ae=we.getElementImageDefaultSize(fe)}catch(st){if(st.name!=="InvalidStateError")throw st;we.requestPaint();return}let Ve=Math.ceil(Ae.width),Be=Math.ceil(Ae.height);if(Ve===0||Be===0)return;(Le||R.__width!==Ve||R.__height!==Be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ve,R.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,fe,{width:Ve,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(Re&&Le){let we=xe(be[0]);t.texStorage2D(i.TEXTURE_2D,Je,B,we.width,we.height)}for(let we=0,Ae=be.length;we<Ae;we++)le=be[we],Re?Oe&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Ie,He,le):t.texImage2D(i.TEXTURE_2D,we,B,Ie,He,le);S.generateMipmaps=!1}else if(Re){if(Le){let we=xe(fe);t.texStorage2D(i.TEXTURE_2D,Je,B,we.width,we.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,He,fe)}else t.texImage2D(i.TEXTURE_2D,0,B,Ie,He,fe);T(S)&&S.mipmapsAutoUpdate===!0&&b(_e),Pe.__version=Me.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function j(R,S,K){if(S.image.length!==6)return;let _e=Te(R,S),oe=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+K);let Me=n.get(oe);if(oe.version!==Me.__version||_e===!0){t.activeTexture(i.TEXTURE0+K);let Pe=ht.getPrimaries(ht.workingColorSpace),ue=S.colorSpace===Pn?null:ht.getPrimaries(S.colorSpace),fe=S.colorSpace===Pn||Pe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ie=S.isCompressedTexture||S.image[0].isCompressedTexture,He=S.image[0]&&S.image[0].isDataTexture,B=[];for(let Be=0;Be<6;Be++)!Ie&&!He?B[Be]=w(S.image[Be],!0,s.maxCubemapSize):B[Be]=He?S.image[Be].image:S.image[Be],B[Be]=ce(S,B[Be]);let le=B[0],be=r.convert(S.format,S.colorSpace),Re=r.convert(S.type),Le=y(S.internalFormat,be,Re,S.normalized,S.colorSpace),Oe=S.isVideoTexture!==!0,Je=Me.__version===void 0||_e===!0,we=oe.dataReady,Ae=M(S,le);ve(i.TEXTURE_CUBE_MAP,S);let Ve;if(S.isDepthTexture){if(Le=g(S.format===Xn,S.type),Je)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,le.width,le.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Le,le.width,le.height,0,be,Re,null)}else if(Ie){Oe&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Le,le.width,le.height);for(let Be=0;Be<6;Be++){Ve=B[Be].mipmaps;for(let st=0;st<Ve.length;st++){let Lt=Ve[st];S.format!==Rn?be!==null?Oe?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,st,0,0,Lt.width,Lt.height,be,Lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,st,Le,Lt.width,Lt.height,0,Lt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,st,0,0,Lt.width,Lt.height,be,Re,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,st,Le,Lt.width,Lt.height,0,be,Re,Lt.data)}}}else{if(Ve=S.mipmaps,Oe&&Je){Ve.length>0&&Ae++;let Be=xe(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Le,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(He){Oe?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,B[Be].width,B[Be].height,be,Re,B[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Le,B[Be].width,B[Be].height,0,be,Re,B[Be].data);for(let st=0;st<Ve.length;st++){let xn=Ve[st].image[Be].image;Oe?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,st+1,0,0,xn.width,xn.height,be,Re,xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,st+1,Le,xn.width,xn.height,0,be,Re,xn.data)}}else{Oe?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,be,Re,B[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Le,be,Re,B[Be]);for(let st=0;st<Ve.length;st++){let Lt=Ve[st];Oe?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,st+1,0,0,be,Re,Lt.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,st+1,Le,be,Re,Lt.image[Be])}}}T(S)&&S.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Me.__version=oe.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function re(R,S,K,_e,oe,Me){let Pe=r.convert(K.format,K.colorSpace),ue=r.convert(K.type),fe=y(K.internalFormat,Pe,ue,K.normalized,K.colorSpace),Ie=n.get(S),He=n.get(K);if(He.__renderTarget=S,!Ie.__hasExternalTextures){let B=Math.max(1,S.width>>Me),le=Math.max(1,S.height>>Me);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,Me,fe,B,le,S.depth,0,Pe,ue,null):t.texImage2D(oe,Me,fe,B,le,0,Pe,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Z(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,oe,He.__webglTexture,0,ge(S)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,oe,He.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(R,S,K){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let _e=S.depthTexture,oe=_e&&_e.isDepthTexture?_e.type:null,Me=g(S.stencilBuffer,oe),Pe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Z(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(S),Me,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(S),Me,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Me,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,R)}else{let _e=S.textures;for(let oe=0;oe<_e.length;oe++){let Me=_e[oe],Pe=r.convert(Me.format,Me.colorSpace),ue=r.convert(Me.type),fe=y(Me.internalFormat,Pe,ue,Me.normalized,Me.colorSpace);Z(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(S),fe,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(S),fe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,fe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(R,S,K){let _e=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(S.depthTexture);oe.__renderTarget=S;let Me=_e?S.depthTexture.image[0]:S.depthTexture.image;(!oe.__webglTexture||Me.width!==S.width||Me.height!==S.height)&&(Me.width=S.width,Me.height=S.height,S.depthTexture.needsUpdate=!0),_e?me(S.depthTexture,0):ae(S.depthTexture,0);let Pe=oe.__webglTexture,ue=ge(S),fe=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Ie=S.depthTexture.format===Xn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===On)Z(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,fe,Pe,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ie,fe,Pe,0);else if(S.depthTexture.format===Xn)Z(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,fe,Pe,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ie,fe,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(R){let S=n.get(R),K=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let _e=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),_e){let oe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,_e.removeEventListener("dispose",oe)};_e.addEventListener("dispose",oe),S.__depthDisposeCallback=oe}S.__boundDepthTexture=_e}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(K)for(let _e=0;_e<6;_e++)De(S.__webglFramebuffer[_e],R,_e);else R.texture.mipmaps.length>0?De(S.__webglFramebuffer[0],R,0):De(S.__webglFramebuffer,R,0);else if(K){S.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[_e]),S.__webglDepthbuffer[_e]===void 0)S.__webglDepthbuffer[_e]=i.createRenderbuffer(),Ne(S.__webglDepthbuffer[_e],R,!1);else{let oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=S.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ne(S.__webglDepthbuffer,R,!1);else{let oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(R,S,K){let _e=n.get(R);S!==void 0&&re(_e.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ge(R)}function it(R){let S=R.texture,K=n.get(R),_e=n.get(S);R.addEventListener("dispose",D),L(R);let oe=R.textures,Me=R.isWebGLCubeRenderTarget===!0,Pe=oe.length>1;if(Pe||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=S.version,a.memory.textures++),Me){K.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(S.mipmaps.length>0){K.__webglFramebuffer[ue]=[];for(let fe=0;fe<S.mipmaps.length;fe++)K.__webglFramebuffer[ue][fe]=i.createFramebuffer()}else K.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(S.mipmaps.length>0){K.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)K.__webglFramebuffer[ue]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ue=0,fe=oe.length;ue<fe;ue++){let Ie=n.get(oe[ue]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Z(R)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ue=0;ue<oe.length;ue++){let fe=oe[ue];K.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ue]);let Ie=r.convert(fe.format,fe.colorSpace),He=r.convert(fe.type),B=y(fe.internalFormat,Ie,He,fe.normalized,fe.colorSpace,R.isXRRenderTarget===!0),le=ge(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,B,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,K.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(K.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),ve(i.TEXTURE_CUBE_MAP,S);for(let ue=0;ue<6;ue++)if(S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)re(K.__webglFramebuffer[ue][fe],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe);else re(K.__webglFramebuffer[ue],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);T(S)?b(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ue=0,fe=oe.length;ue<fe;ue++){let Ie=oe[ue],He=n.get(Ie),B=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(B=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,He.__webglTexture),ve(B,Ie),re(K.__webglFramebuffer,R,Ie,i.COLOR_ATTACHMENT0+ue,B,0),T(Ie)&&b(B)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,_e.__webglTexture),ve(ue,S),S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)re(K.__webglFramebuffer[fe],R,S,i.COLOR_ATTACHMENT0,ue,fe);else re(K.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ue,0);T(S)?b(ue):S.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ge(R)}function H(R){let S=R.textures;for(let K=0,_e=S.length;K<_e;K++){let oe=S[K];if(T(oe)&&oe.mipmapsAutoUpdate===!0){let Me=E(R),Pe=n.get(oe).__webglTexture;t.bindTexture(Me,Pe),b(Me),t.unbindTexture()}}}let at=[];function he(R){if(R.samples>0){if(Z(R)===!1){let S=R.textures,K=R.width,_e=R.height,oe=i.COLOR_BUFFER_BIT,Me=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(R),ue=S.length>1;if(ue)for(let Ie=0;Ie<S.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ie=0;Ie<S.length;Ie++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);let He=n.get(S[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,K,_e,0,0,K,_e,oe,i.NEAREST),o===!0&&(at.length=0,at.push(i.COLOR_ATTACHMENT0+Ie),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&at.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ie=0;Ie<S.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);let He=n.get(S[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&o){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ge(R){return Math.min(s.maxSamples,R.samples)}function Z(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ye(R){let S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function ce(R,S){let K=R.colorSpace,_e=R.format,oe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==cr&&K!==Pn&&(ht.getTransfer(K)===vt?(_e!==Rn||oe!==rn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",K)),S}function xe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=F,this.getTextureUnits=U,this.setTextureUnits=X,this.setTexture2D=ae,this.setTexture2DArray=pe,this.setTexture3D=Ee,this.setTextureCube=me,this.rebindTextures=et,this.setupRenderTarget=it,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Z,this.dispose=z}function _v(i,e){function t(n,s=Pn){let r,a=ht.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===Oo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return i.BYTE;if(n===zc)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===Fo)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===jt)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===Vc)return i.ALPHA;if(n===Hc)return i.RGB;if(n===Rn)return i.RGBA;if(n===On)return i.DEPTH_COMPONENT;if(n===Xn)return i.DEPTH_STENCIL;if(n===zo)return i.RED;if(n===ko)return i.RED_INTEGER;if(n===_i)return i.RG;if(n===Go)return i.RG_INTEGER;if(n===Vo)return i.RGBA_INTEGER;if(n===Wr||n===Xr||n===qr||n===Yr)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Wo||n===Xo||n===qo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yo||n===Zo||n===Jo||n===$o||n===Ko||n===Zr||n===Qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yo||n===Zo)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$o)return r.COMPRESSED_R11_EAC;if(n===Ko)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zr)return r.COMPRESSED_RG11_EAC;if(n===Qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===ul||n===hl||n===fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===pl||n===ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dl)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===xl||n===Jr||n===vl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:yv,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends Bn{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,f=null,d=null,h=null,p=null,_=typeof XRWebGLBinding<"u",m=new gu,x={},w=t.getContextAttributes(),T=null,b=null,E=[],y=[],g=new Se,M=null,L=null,P=new Pt;P.viewport=new mt;let N=new Pt;N.viewport=new mt;let D=[P,N],C=new Io,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ae=E[V];return ae===void 0&&(ae=new vs,E[V]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(V){let ae=E[V];return ae===void 0&&(ae=new vs,E[V]=ae),ae.getGripSpace()},this.getHand=function(V){let ae=E[V];return ae===void 0&&(ae=new vs,E[V]=ae),ae.getHandSpace()};function J(V){let ae=y.indexOf(V.inputSource);if(ae===-1)return;let pe=E[ae];pe!==void 0&&(pe.update(V.inputSource,V.frame,c||a),pe.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let V=0;V<E.length;V++){let ae=y[V];ae!==null&&(y[V]=null,E[V].disconnect(ae))}I=null,z=null,m.reset();for(let V in x)delete x[V];if(e.setRenderTarget(T),h=null,d=null,f=null,s=null,b=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),L!==null){let V=L.camera;V.fov=L.fov,V.zoom=L.zoom,V.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){l=V,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),w.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ee=null,me=null;w.depth&&(me=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=w.stencil?Xn:On,Ee=w.stencil?Wi:En);let Q={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Q),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new un(d.textureWidth,d.textureHeight,{format:Rn,type:rn,depthTexture:new ni(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new un(h.framebufferWidth,h.framebufferHeight,{format:Rn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(V){for(let ae=0;ae<V.removed.length;ae++){let pe=V.removed[ae],Ee=y.indexOf(pe);Ee>=0&&(y[Ee]=null,E[Ee].disconnect(pe))}for(let ae=0;ae<V.added.length;ae++){let pe=V.added[ae],Ee=y.indexOf(pe);if(Ee===-1){for(let Q=0;Q<E.length;Q++)if(Q>=y.length){y.push(pe),Ee=Q;break}else if(y[Q]===null){y[Q]=pe,Ee=Q;break}if(Ee===-1)break}let me=E[Ee];me&&me.connect(pe)}}function G(V,ae){ae===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ae.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ae=V.near,pe=V.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),C.near=N.near=P.near=ae,C.far=N.far=P.far=pe,(I!==C.near||z!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,z=C.far),C.layers.mask=V.layers.mask|6,P.layers.mask=C.layers.mask&-5,N.layers.mask=C.layers.mask&-3;let Ee=V.parent,me=C.cameras;G(C,Ee);for(let Q=0;Q<me.length;Q++)G(me[Q],Ee);C.projectionMatrix.copy(P.projectionMatrix),C.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&V.isPerspectiveCamera&&(L={camera:V,fov:V.fov,zoom:V.zoom}),F(V,C,Ee)};function F(V,ae,pe){pe===null?V.matrix.copy(ae.matrixWorld):(V.matrix.copy(pe.matrixWorld),V.matrix.invert(),V.matrix.multiply(ae.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ae.projectionMatrix),V.projectionMatrixInverse.copy(ae.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=io*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&h===null))return o},this.setFoveation=function(V){o=V,d!==null&&(d.fixedFoveation=V),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(V){return x[V]};let U=null;function X(V,ae){if(u=ae.getViewerPose(c||a),p=ae,u!==null){let pe=u.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let Ee=!1;pe.length!==C.cameras.length&&(C.cameras.length=0,Ee=!0);for(let de=0;de<pe.length;de++){let ve=pe[de],Te=null;if(h!==null)Te=h.getViewport(ve);else{let W=f.getViewSubImage(d,ve);Te=W.viewport,de===0&&(e.setRenderTargetTextures(b,W.colorTexture,W.depthStencilTexture),e.setRenderTarget(b))}let ie=D[de];ie===void 0&&(ie=new Pt,ie.layers.enable(de),ie.viewport=new mt,D[de]=ie),ie.matrix.fromArray(ve.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ve.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Te.x,Te.y,Te.width,Te.height),de===0&&(C.matrix.copy(ie.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ee===!0&&C.cameras.push(ie)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let de=f.getDepthInformation(pe[0]);de&&de.isValid&&de.texture&&m.init(de,s.renderState)}if(me&&me.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let de=0;de<pe.length;de++){let ve=pe[de].camera;if(ve){let Te=x[ve];Te||(Te=new _r,x[ve]=Te);let ie=f.getCameraImage(ve);Te.sourceTexture=ie}}}}for(let pe=0;pe<E.length;pe++){let Ee=y[pe],me=E[pe];Ee!==null&&me!==void 0&&me.update(Ee,ae,c||a)}U&&U(V,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),p=null}let ne=new Vf;ne.setAnimationLoop(X),this.setAnimationLoop=function(V){U=V},this.dispose=function(){}}},Sv=new ft,Qf=new tt;Qf.set(-1,0,0,0,1,0,0,0,1);function bv(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Qc(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,w,T,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&h(m,x,b)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&l(m,x)):x.isPointsMaterial?o(m,x,w,T):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Qt&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Qt&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let w=e.get(x),T=w.envMap,b=w.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qf),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function l(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function o(m,x,w,T){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*w,m.scale.value=T*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function h(m,x,w){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Qt&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let w=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wv(i,e,t,n){let s={},r={};function a(w,T){let b=T.program;n.uniformBlockBinding(w,b,s[w.id])}function l(w,T){let b=s[w.id];b===void 0&&(p(w),b=o(w),s[w.id]=b,w.addEventListener("dispose",m));let E=T.program;n.updateUBOMapping(w,E);let y=e.render.frame;r[w.id]!==y&&(c(w),r[w.id]=y)}function o(w){let T=i.createBuffer(),b=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(w){let T=s[w.id],b=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,g=b.length;y<g;y++){let M=b[y];if(Array.isArray(M))for(let L=0,P=M.length;L<P;L++)u(M[L],y,L,E);else u(M,y,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,T,b,E){if(d(w,T,b,E)===!0){let y=w.__offset,g=w.value;if(Array.isArray(g)){let M=0;for(let L=0;L<g.length;L++){let P=g[L],N=_(P,!0);f(P,w.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,w.__data)}}function f(w,T,b){typeof w=="number"||typeof w=="boolean"?T[b]=w:w.isMatrix3?(T[b]=w.elements[0],T[b+1]=w.elements[1],T[b+2]=w.elements[2],T[b+3]=0,T[b+4]=w.elements[3],T[b+5]=w.elements[4],T[b+6]=w.elements[5],T[b+7]=0,T[b+8]=w.elements[6],T[b+9]=w.elements[7],T[b+10]=w.elements[8],T[b+11]=0):ArrayBuffer.isView(w)?T.set(w.subarray(0,T.length-b),b):w.toArray(T,b)}function d(w,T,b,E){let y=w.value,g=T+"_"+b;if(Array.isArray(y)){E[g]===void 0&&(E[g]=[]);let M=E[g],L=!1;for(let P=0;P<y.length;P++)h(y[P],M,P)===!0&&(L=!0);return L}return h(y,E,g)}function h(w,T,b){if(T[b]===void 0)return typeof w=="number"||typeof w=="boolean"?T[b]=w:ArrayBuffer.isView(w)?T[b]=w.slice():T[b]=w.clone(),!0;{let E=T[b];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return T[b]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(E.equals(w)===!1)return E.copy(w),!0}}return!1}function p(w){let T=w.uniforms,b=0,E=16;for(let g=0,M=T.length;g<M;g++){let L=Array.isArray(T[g])?T[g]:[T[g]];for(let P=0,N=L.length;P<N;P++){let D=L[P],C=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(T[g])||Array.isArray(D.value),z=b;for(let k=0,$=C.length;k<$;k++){let G=C[k],F=_(G,I),U=b%E,X=U%F.boundary,ne=U+X;b+=X,ne!==0&&E-ne<F.storage&&(b+=E-ne),k===0&&(z=b),b+=F.storage}let J=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new J((b-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let y=b%E;return y>0&&(b+=E-y),w.__size=b,w.__cache={},this}function _(w,T){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=16,b.storage=48):w.isMatrix4?(b.boundary=16,b.storage=64):w.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(b.boundary=16,b.storage=w.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",w),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(w){let T=w.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function x(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:l,dispose:x}}var Av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function Tv(){return qn===null&&(qn=new An(Av,16,16,_i,Cn),qn.name="DFG_LUT",qn.minFilter=Ft,qn.magFilter=Ft,qn.wrapS=Fn,qn.wrapT=Fn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var Tl=class{constructor(e={}){let{canvas:t=af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=rn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=h,m=new Set([Vo,Go,ko]),x=new Set([rn,En,Us,Wi,Oo,Bo]),w=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,y=null,g=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,D=null,C=null,I=null,z=null;this._outputColorSpace=Kt;let J=0,k=0,$=null,G=-1,F=null,U=new mt,X=new mt,ne=null,V=new Qe(0),ae=0,pe=t.width,Ee=t.height,me=1,Q=null,Ce=null,de=new mt(0,0,pe,Ee),ve=new mt(0,0,pe,Ee),Te=!1,ie=new pi,W=new oo,Y=!1,j=!1,re=new ft,Ne=new O,De=new mt,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function it(){return $===null?me:1}let H=n;function at(A,q){return t.getContext(A,q)}let he,ge,Z,ye,ce,xe,R,S,K,_e,oe,Me,Pe,ue,fe,Ie,He,B,le,be,Re,Le,Oe;try{let A={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Be,!1),H===null){let q="webgl2";if(H=at(q,A),H===null)throw at(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(A){throw t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),$e("WebGLRenderer: "+A.message),A}function Je(){he=new O0(H),he.init(),Re=new _v(H,he),ge=new T0(H,he,e,Re),Z=new xv(H,he),ge.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),C=H.createFramebuffer(),I=H.createFramebuffer(),z=H.createFramebuffer(),ye=new k0(H),ce=new iv,xe=new vv(H,he,Z,ce,ge,Re,ye),R=new F0(P),S=new zp(H),Le=new w0(H,S),K=new B0(H,S,ye,Le),_e=new V0(H,K,S,Le,ye),B=new G0(H,ge,xe),fe=new E0(ce),oe=new nv(P,R,he,ge,Le,fe),Me=new bv(P,ce),Pe=new rv,ue=new hv(he),He=new b0(P,R,Z,_e,p,o),Ie=new gv(P,_e,ge),Oe=new wv(H,ye,ge,Z),le=new A0(H,he,ye),be=new z0(H,he,ye),ye.programs=oe.programs,P.capabilities=ge,P.extensions=he,P.properties=ce,P.renderLists=Pe,P.shadowMap=Ie,P.state=Z,P.info=ye}_!==rn&&(L=new W0(_,t.width,t.height,l,s,r));let we=new xu(P,H);this.xr=we,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=he.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=he.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(A){A===void 0||A===me||(me=A,this.setSize(pe,Ee,!1))},this.getSize=function(A){return A.set(pe,Ee)},this.setSize=function(A,q,se=!0){if(we.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=A,Ee=q,t.width=Math.floor(A*me),t.height=Math.floor(q*me),se===!0&&(t.style.width=A+"px",t.style.height=q+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(pe*me,Ee*me).floor()},this.setDrawingBufferSize=function(A,q,se){pe=A,Ee=q,me=se,t.width=Math.floor(A*se),t.height=Math.floor(q*se),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(_===rn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(U)},this.getViewport=function(A){return A.copy(de)},this.setViewport=function(A,q,se,ee){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,q,se,ee),Z.viewport(U.copy(de).multiplyScalar(it()).round())},this.getScissor=function(A){return A.copy(ve)},this.setScissor=function(A,q,se,ee){A.isVector4?ve.set(A.x,A.y,A.z,A.w):ve.set(A,q,se,ee),Z.scissor(X.copy(ve).multiplyScalar(it()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(A){Z.setScissorTest(Te=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){Ce=A},this.getClearColor=function(A){return A.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,se=!0){let ee=0;if(A){let te=!1;if($!==null){let Ue=$.texture.format;te=m.has(Ue)}if(te){let Ue=$.texture.type,We=x.has(Ue),Fe=He.getClearColor(),ke=He.getClearAlpha(),Ze=Fe.r,je=Fe.g,ut=Fe.b;We?(w[0]=Ze,w[1]=je,w[2]=ut,w[3]=ke,H.clearBufferuiv(H.COLOR,0,w)):(T[0]=Ze,T[1]=je,T[2]=ut,T[3]=ke,H.clearBufferiv(H.COLOR,0,T))}else ee|=H.COLOR_BUFFER_BIT}q&&(ee|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ee|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&H.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),L!==null&&L.dispose(),He.dispose(),Pe.dispose(),ue.dispose(),xe.dispose(),ce.dispose(),R.dispose(),_e.dispose(),K.dispose(),Le.dispose(),Oe.dispose(),oe.dispose(),we.dispose(),we.removeEventListener("sessionstart",Cu),we.removeEventListener("sessionend",Ru),Ti.stop()};function Ae(A){A.preventDefault(),fr("WebGLRenderer: Context Lost."),N=!0}function Ve(){fr("WebGLRenderer: Context Restored."),N=!1;let A=ye.autoReset,q=Ie.enabled,se=Ie.autoUpdate,ee=Ie.needsUpdate,te=Ie.type;Je(),ye.autoReset=A,Ie.enabled=q,Ie.autoUpdate=se,Ie.needsUpdate=ee,Ie.type=te}function Be(A){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function st(A){let q=A.target;q.removeEventListener("dispose",st),Lt(q)}function Lt(A){xn(A),ce.remove(A)}function xn(A){let q=ce.get(A).programs;q!==void 0&&(q.forEach(function(se){oe.releaseProgram(se)}),(A.isShaderMaterial||A.isNodeMaterial)&&oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,se,ee,te,Ue){q===null&&(q=Ge);let We=te.isMesh&&te.matrixWorld.determinantAffine()<0,Fe=Md(A,q,se,ee,te);Z.setMaterial(ee,We);let ke=se.index,Ze=1;if(ee.wireframe===!0){if(ke=K.getWireframeAttribute(se),ke===void 0)return;Ze=2}let je=se.drawRange,ut=se.attributes.position,qe=je.start*Ze,ct=(je.start+je.count)*Ze;Ue!==null&&(qe=Math.max(qe,Ue.start*Ze),ct=Math.min(ct,(Ue.start+Ue.count)*Ze)),ke!==null?(qe=Math.max(qe,0),ct=Math.min(ct,ke.count)):ut!=null&&(qe=Math.max(qe,0),ct=Math.min(ct,ut.count));let Nt=ct-qe;if(Nt<0||Nt===1/0)return;Le.setup(te,ee,Fe,se,ke);let bt,yt=le;if(ke!==null&&(bt=S.get(ke),yt=be,yt.setIndex(bt)),te.isMesh)ee.wireframe===!0?(Z.setLineWidth(ee.wireframeLinewidth*it()),yt.setMode(H.LINES)):yt.setMode(H.TRIANGLES);else if(te.isLine){let Ht=ee.linewidth;Ht===void 0&&(Ht=1),Z.setLineWidth(Ht*it()),te.isLineSegments?yt.setMode(H.LINES):te.isLineLoop?yt.setMode(H.LINE_LOOP):yt.setMode(H.LINE_STRIP)}else te.isPoints?yt.setMode(H.POINTS):te.isSprite&&yt.setMode(H.TRIANGLES);if(te.isBatchedMesh)if(he.get("WEBGL_multi_draw"))yt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Ht=te._multiDrawStarts,Xe=te._multiDrawCounts,Jt=te._multiDrawCount,xt=ke?S.get(ke).bytesPerElement:1,Ei=ce.get(ee).currentProgram.getUniforms();for(let Wt=0;Wt<Jt;Wt++)Ei.setValue(H,"_gl_DrawID",Wt),yt.render(Ht[Wt]/xt,Xe[Wt])}else if(te.isInstancedMesh)yt.renderInstances(qe,Nt,te.count);else if(se.isInstancedBufferGeometry){let Ht=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Xe=Math.min(se.instanceCount,Ht);yt.renderInstances(qe,Nt,Xe)}else yt.render(qe,Nt)};function Eu(A,q,se,ee){D!==null&&A.isNodeMaterial&&D.setObject(ee,A),Y===!0&&fe.setState(A,se,!1),A.transparent===!0&&A.side===sn&&A.forceSinglePass===!1?(A.side=Qt,A.needsUpdate=!0,Zs(A,q,ee),A.side=Hn,A.needsUpdate=!0,Zs(A,q,ee),A.side=sn):Zs(A,q,ee)}this.compile=function(A,q,se=null){se===null&&(se=A),D!==null&&D.renderStart(A,q,se),y=ue.get(se),y.init(q),M.push(y),se.traverseVisible(function(te){te.isLight&&te.layers.test(q.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))}),A!==se&&A.traverseVisible(function(te){te.isLight&&te.layers.test(q.layers)&&(y.pushLight(te),te.castShadow&&y.pushShadow(te))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),j=this.localClippingEnabled,Y=fe.init(this.clippingPlanes,j),Y===!0&&fe.setGlobalState(this.clippingPlanes,q),D!==null&&Ie.render(y.state.shadowsArray,se,q);let ee=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ue=te.material;if(Ue)if(Array.isArray(Ue))for(let We=0;We<Ue.length;We++){let Fe=Ue[We];Eu(Fe,se,q,te),ee.add(Fe)}else Eu(Ue,se,q,te),ee.add(Ue)}),y=M.pop(),D!==null&&D.renderEnd(),ee},this.compileAsync=function(A,q,se=null){let ee=this.compile(A,q,se);return new Promise(te=>{function Ue(){if(ee.forEach(function(We){let ke=ce.get(We).currentProgram;(ke===void 0||ke.isReady())&&ee.delete(We)}),ee.size===0){te(A);return}setTimeout(Ue,10)}he.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Ul=null;function _d(A){Ul&&Ul(A)}function Cu(){Ti.stop()}function Ru(){Ti.start()}let Ti=new Vf;Ti.setAnimationLoop(_d),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(A){Ul=A,we.setAnimationLoop(A),A===null?Ti.stop():Ti.start()},we.addEventListener("sessionstart",Cu),we.addEventListener("sessionend",Ru),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(A,q);let se=we.enabled===!0&&we.isPresenting===!0,ee=L!==null&&($===null||se)&&L.begin(P,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(q),q=we.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,q,$),y=ue.get(A,M.length),y.init(q),y.state.textureUnits=xe.getTextureUnits(),M.push(y),re.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?W.setFromArrayCamera(q):ie.setFromProjectionMatrix(re,mn,q.reversedDepth),j=this.localClippingEnabled,Y=fe.init(this.clippingPlanes,j),E=Pe.get(A,g.length),E.init(),g.push(E),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let We=P.xr.getDepthSensingMesh();We!==null&&Fl(We,q,-1/0,P.sortObjects)}Fl(A,q,0,P.sortObjects),E.finish(),D!==null&&D.updateLights(y.state.lightsArray),P.sortObjects===!0&&E.sort(Q,Ce),et=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,et&&He.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),Y===!0&&fe.beginShadows();let te=y.state.shadowsArray;if(Ie.render(te,A,q),Y===!0&&fe.endShadows(),(ee&&L.hasRenderPass())===!1){let We=E.opaque,Fe=E.transmissive;if(y.setupLights(),q.isArrayCamera){let ke=q.cameras;if(Fe.length>0)for(let Ze=0,je=ke.length;Ze<je;Ze++){let ut=ke[Ze];Iu(We,Fe,A,ut)}et&&He.render(A);for(let Ze=0,je=ke.length;Ze<je;Ze++){let ut=ke[Ze];Pu(E,A,ut,ut.viewport)}}else Fe.length>0&&Iu(We,Fe,A,q),et&&He.render(A),Pu(E,A,q)}$!==null&&k===0&&(xe.updateMultisampleRenderTarget($),xe.updateRenderTargetMipmap($)),ee&&L.end(P),A.isScene===!0&&A.onAfterRender(P,A,q),Le.resetDefaultState(),G=-1,F=null,M.pop(),M.length>0?(y=M[M.length-1],xe.setTextureUnits(y.state.textureUnits),Y===!0&&fe.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,D!==null&&D.renderEnd()};function Fl(A,q,se,ee){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)se=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let We=q.isArrayCamera?W:ie;if(!A.frustumCulled||A.intersectsFrustum(We)){ee&&De.setFromMatrixPosition(A.matrixWorld).applyMatrix4(re);let Fe=_e.update(A),ke=A.material;ke.visible&&E.push(A,Fe,ke,se,De.z,null,q)}}else if(A.isMesh||A.isLine||A.isPoints){let We=q.isArrayCamera?W:ie;if(!A.frustumCulled||A.intersectsFrustum(We)){let Fe=_e.update(A),ke=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),De.copy(A.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),De.copy(Fe.boundingSphere.center)),De.applyMatrix4(A.matrixWorld).applyMatrix4(re)),Array.isArray(ke)){let Ze=Fe.groups;for(let je=0,ut=Ze.length;je<ut;je++){let qe=Ze[je],ct=ke[qe.materialIndex];ct&&ct.visible&&E.push(A,Fe,ct,se,De.z,qe,q)}}else ke.visible&&E.push(A,Fe,ke,se,De.z,null,q)}}}let Ue=A.children;for(let We=0,Fe=Ue.length;We<Fe;We++)Fl(Ue[We],q,se,ee)}function Pu(A,q,se,ee){let{opaque:te,transmissive:Ue,transparent:We}=A;y.setupLightsView(se),Y===!0&&fe.setGlobalState(P.clippingPlanes,se),ee&&Z.viewport(U.copy(ee)),te.length>0&&oa(te,q,se),Ue.length>0&&oa(Ue,q,se),We.length>0&&oa(We,q,se),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Iu(A,q,se,ee){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ee.id]===void 0){let qe=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ee.id]=new un(1,1,{generateMipmaps:!0,type:qe?Cn:rn,minFilter:Hi,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Ue=y.state.transmissionRenderTarget[ee.id],We=ee.viewport||U;Ue.setSize(We.z*P.transmissionResolutionScale,We.w*P.transmissionResolutionScale);let Fe=P.getRenderTarget(),ke=P.getActiveCubeFace(),Ze=P.getActiveMipmapLevel();P.setRenderTarget(Ue),P.getClearColor(V),ae=P.getClearAlpha(),ae<1&&P.setClearColor(16777215,.5),P.clear(),et&&He.render(se);let je=P.toneMapping;P.toneMapping=Wn;let ut=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),y.setupLightsView(ee),Y===!0&&fe.setGlobalState(P.clippingPlanes,ee),oa(A,se,ee),xe.updateMultisampleRenderTarget(Ue),xe.updateRenderTargetMipmap(Ue),he.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let ct=0,Nt=q.length;ct<Nt;ct++){let bt=q[ct],{object:yt,geometry:Ht,material:Xe,group:Jt}=bt;if(Xe.side===sn&&yt.layers.test(ee.layers)){let xt=Xe.side;Xe.side=Qt,Xe.needsUpdate=!0,Nu(yt,se,ee,Ht,Xe,Jt),Xe.side=xt,Xe.needsUpdate=!0,qe=!0}}qe===!0&&(xe.updateMultisampleRenderTarget(Ue),xe.updateRenderTargetMipmap(Ue))}P.setRenderTarget(Fe,ke,Ze),P.setClearColor(V,ae),ut!==void 0&&(ee.viewport=ut),P.toneMapping=je}function oa(A,q,se){let ee=q.isScene===!0?q.overrideMaterial:null;for(let te=0,Ue=A.length;te<Ue;te++){let We=A[te],{object:Fe,geometry:ke,group:Ze}=We,je=We.material;je.allowOverride===!0&&ee!==null&&(je=ee),Fe.layers.test(se.layers)&&Nu(Fe,q,se,ke,je,Ze)}}function Nu(A,q,se,ee,te,Ue){D!==null&&te.isNodeMaterial&&D.setObject(A,te),A.onBeforeRender(P,q,se,ee,te,Ue),A.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(P,q,se,ee,A,Ue),te.transparent===!0&&te.side===sn&&te.forceSinglePass===!1?(te.side=Qt,te.needsUpdate=!0,P.renderBufferDirect(se,q,ee,te,A,Ue),te.side=Hn,te.needsUpdate=!0,P.renderBufferDirect(se,q,ee,te,A,Ue),te.side=sn):P.renderBufferDirect(se,q,ee,te,A,Ue),A.onAfterRender(P,q,se,ee,te,Ue)}function Lu(A){let q=0;for(let se of A)se.texture!==null&&q++;return q}function Zs(A,q,se){q.isScene!==!0&&(q=Ge);let ee=ce.get(A),te=y.state.lights,Ue=y.state.shadowsArray,We=te.state.version,Fe=oe.getParameters(A,te.state,Ue,q,se,y.state.lightProbeGridArray),ke=oe.getProgramCacheKey(Fe),Ze=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,ee.fog=q.fog;let je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=R.get(A.envMap||ee.environment,je),ee.envMapRotation=ee.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Ze===void 0&&(A.addEventListener("dispose",st),Ze=new Map,ee.programs=Ze,ee.programVariants=new Map);let ut=Ze.get(ke);if(ut!==void 0){if(ee.currentProgram===ut&&ee.lightsStateVersion===We)return Uu(A,Fe),ut}else Fe.uniforms=oe.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,se,Fe),A.onBeforeCompile(Fe,P),ut=oe.acquireProgram(Fe,ke),Ze.set(ke,ut),ee.uniforms=Fe.uniforms;let qe=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qe.clippingPlanes=fe.uniform),Uu(A,Fe),ee.needsLights=bd(A),ee.lightsStateVersion=We,ee.needsLights&&(qe.ambientLightColor.value=te.state.ambient,qe.sunLights.value=te.state.sun,qe.sunLightShadows.value=te.state.sunShadow,qe.directionalLights.value=te.state.directional,qe.directionalLightShadows.value=te.state.directionalShadow,qe.spotLights.value=te.state.spot,qe.spotLightShadows.value=te.state.spotShadow,qe.rectAreaLights.value=te.state.rectArea,qe.ltc_1.value=te.state.rectAreaLTC1,qe.ltc_2.value=te.state.rectAreaLTC2,qe.pointLights.value=te.state.point,qe.pointLightShadows.value=te.state.pointShadow,qe.hemisphereLights.value=te.state.hemi,qe.sunShadowMatrix.value=te.state.sunShadowMatrix,qe.sunShadowCascade.value=te.state.sunShadowCascade,qe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,qe.spotLightMatrix.value=te.state.spotLightMatrix,qe.spotLightMap.value=te.state.spotLightMap,qe.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.numLightProbeGrids=Lu(y.state.lightProbeGridArray),ee.currentProgram=ut,ee.uniformsList=null,ut}function yd(A,q,se,ee,te){let Ue=ce.get(A),We=Ue.currentProgram.id+","+ee+","+te,Fe=Ue.programVariants.get(We);return Fe===void 0?(Fe=Zs(A,q,se),Ue.programVariants.set(We,Fe)):(Ue.currentProgram=Fe,Ue.uniformsList=null,Ue.outputColorSpace=ee,Ue.toneMapping=te),Fe}function Du(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=Fs.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function Uu(A,q){let se=ce.get(A);se.outputColorSpace=q.outputColorSpace,se.batching=q.batching,se.batchingColor=q.batchingColor,se.instancing=q.instancing,se.instancingColor=q.instancingColor,se.instancingMorph=q.instancingMorph,se.skinning=q.skinning,se.morphTargets=q.morphTargets,se.morphNormals=q.morphNormals,se.morphColors=q.morphColors,se.morphTargetsCount=q.morphTargetsCount,se.numClippingPlanes=q.numClippingPlanes,se.numIntersection=q.numClipIntersection,se.vertexAlphas=q.vertexAlphas,se.vertexTangents=q.vertexTangents,se.toneMapping=q.toneMapping}function Md(A,q,se,ee,te){q.isScene!==!0&&(q=Ge),xe.resetTextureUnits();let Ue=q.fog,We=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?q.environment:null,Fe=$===null?P.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ht.workingColorSpace,ke=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ze=R.get(ee.envMap||We,ke),je=ee.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ut=!!se.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),qe=!!se.morphAttributes.position,ct=!!se.morphAttributes.normal,Nt=!!se.morphAttributes.color,bt=Wn;ee.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(bt=P.toneMapping);let yt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Ht=yt!==void 0?yt.length:0,Xe=ce.get(ee),Jt=y.state.lights;if(Y===!0&&(j===!0||A!==F)){let At=A===F&&ee.id===G;fe.setState(ee,A,At)}let xt=!1,Ei=!1;ee.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Jt.state.version||te.isBatchedMesh&&Xe.batching===!1||!te.isBatchedMesh&&Xe.batching===!0||te.isBatchedMesh&&Xe.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Xe.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Xe.instancing===!1||!te.isInstancedMesh&&Xe.instancing===!0||te.isSkinnedMesh&&Xe.skinning===!1||!te.isSkinnedMesh&&Xe.skinning===!0||te.isInstancedMesh&&Xe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Xe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Xe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Xe.instancingMorph===!1&&te.morphTexture!==null||Xe.envMap!==Ze||ee.fog===!0&&Xe.fog!==Ue||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==fe.numPlanes||Xe.numIntersection!==fe.numIntersection)||Xe.vertexAlphas!==je||Xe.vertexTangents!==ut||Xe.morphTargets!==qe||Xe.morphNormals!==ct||Xe.morphColors!==Nt||Xe.morphTargetsCount!==Ht||Xe.numLightProbeGrids!==Lu(y.state.lightProbeGridArray)?xt=!0:(Xe.outputColorSpace!==Fe||Xe.toneMapping!==bt)&&(Ei=!0):(xt=!0,Xe.__version=ee.version);let Wt=Xe.currentProgram;(xt===!0||Ei===!0)&&(Wt=Ei===!0?yd(ee,q,te,Fe,bt):Zs(ee,q,te),D&&ee.isNodeMaterial&&D.onUpdateProgram(ee,Wt,Xe));let la=!1,ci=!1,Ci=!1,dt=Wt.getUniforms(),zt=Xe.uniforms;if(Z.useProgram(Wt.program)&&(la=!0,ci=!0,Ci=!0),ee.id!==G&&(G=ee.id,ci=!0),la||F!==A){Z.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),dt.setValue(H,"projectionMatrix",A.projectionMatrix),dt.setValue(H,"viewMatrix",A.matrixWorldInverse);let Ut=dt.map.cameraPosition;Ut!==void 0&&Ut.setValue(H,Ne.setFromMatrixPosition(A.matrixWorld)),ge.logarithmicDepthBuffer&&dt.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&dt.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),F!==A&&(F=A,ci=!0,Ci=!0)}if(Xe.needsLights&&(Jt.state.sunShadowMap.length>0&&dt.setValue(H,"sunShadowMap",Jt.state.sunShadowMap,xe),Jt.state.directionalShadowMap.length>0&&dt.setValue(H,"directionalShadowMap",Jt.state.directionalShadowMap,xe),Jt.state.spotShadowMap.length>0&&dt.setValue(H,"spotShadowMap",Jt.state.spotShadowMap,xe),Jt.state.pointShadowMap.length>0&&dt.setValue(H,"pointShadowMap",Jt.state.pointShadowMap,xe)),te.isSkinnedMesh){dt.setOptional(H,te,"bindMatrix"),dt.setOptional(H,te,"bindMatrixInverse");let At=te.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),dt.setValue(H,"boneTexture",At.boneTexture,xe))}te.isBatchedMesh&&(dt.setOptional(H,te,"batchingTexture"),dt.setValue(H,"batchingTexture",te._matricesTexture,xe),dt.setOptional(H,te,"batchingIdTexture"),dt.setValue(H,"batchingIdTexture",te._indirectTexture,xe),dt.setOptional(H,te,"batchingColorTexture"),te._colorsTexture!==null&&dt.setValue(H,"batchingColorTexture",te._colorsTexture,xe));let vn=se.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&B.update(te,se,Wt),(ci||Xe.receiveShadow!==te.receiveShadow)&&(Xe.receiveShadow=te.receiveShadow,dt.setValue(H,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&q.environment!==null&&(zt.envMapIntensity.value=q.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=Tv()),ci){if(dt.setValue(H,"toneMappingExposure",P.toneMappingExposure),Xe.needsLights&&Sd(zt,Ci),Ue&&ee.fog===!0&&Me.refreshFogUniforms(zt,Ue),Me.refreshMaterialUniforms(zt,ee,me,Ee,y.state.transmissionRenderTarget[A.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let At=b,Ut=0;for(let Ln of y.state.lightProbeGridArray)Ln.texture!==null&&(At.textures[Ut]=Ln.texture,At.min[Ut]=Ln.boundingBox.min,At.max[Ut]=Ln.boundingBox.max,At.resolution[Ut]=Ln.resolution,At.intensity[Ut]=Ln.intensity,Ut++);for(let Ln in At)At[Ln].length=Ut;zt.probesSH.value=At.textures,zt.probesMin.value=At.min,zt.probesMax.value=At.max,zt.probesResolution.value=At.resolution,zt.probesIntensity.value=At.intensity}Fs.upload(H,Du(Xe),zt,xe)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Fs.upload(H,Du(Xe),zt,xe),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&dt.setValue(H,"center",te.center),dt.setValue(H,"modelViewMatrix",te.modelViewMatrix),dt.setValue(H,"normalMatrix",te.normalMatrix),dt.setValue(H,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){let At=ee.uniformsGroups;for(let Ut=0,Ln=At.length;Ut<Ln;Ut++){let Ou=At[Ut];Oe.update(Ou,Wt),Oe.bind(Ou,Wt)}}return Wt}function Sd(A,q){A.ambientLightColor.needsUpdate=q,A.sunLights.needsUpdate=q,A.sunLightShadows.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function bd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,q,se){let ee=ce.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ce.get(A.texture).__webglTexture=q,ce.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:se,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){let se=ce.get(A);se.__webglFramebuffer=q,se.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,se=0){$=A,J=q,k=se;let ee=null,te=!1,Ue=!1;if(A){let Fe=ce.get(A);if(Fe.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer(H.FRAMEBUFFER,Fe.__webglFramebuffer),U.copy(A.viewport),X.copy(A.scissor),ne=A.scissorTest,Z.viewport(U),Z.scissor(X),Z.setScissorTest(ne),G=-1;return}else if(Fe.__webglFramebuffer===void 0)xe.setupRenderTarget(A);else if(Fe.__hasExternalTextures)xe.rebindTextures(A,ce.get(A.texture).__webglTexture,ce.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let je=A.depthTexture;if(Fe.__boundDepthTexture!==je){if(je!==null&&ce.has(je)&&(A.width!==je.image.width||A.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(A)}}let ke=A.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ue=!0);let Ze=ce.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ze[q])?ee=Ze[q][se]:ee=Ze[q],te=!0):A.samples>0&&xe.useMultisampledRTT(A)===!1?ee=ce.get(A).__webglMultisampledFramebuffer:Array.isArray(Ze)?ee=Ze[se]:ee=Ze,U.copy(A.viewport),X.copy(A.scissor),ne=A.scissorTest}else U.copy(de).multiplyScalar(me).round(),X.copy(ve).multiplyScalar(me).round(),ne=Te;if(se!==0&&(ee=C),Z.bindFramebuffer(H.FRAMEBUFFER,ee)&&Z.drawBuffers(A,ee),Z.viewport(U),Z.scissor(X),Z.setScissorTest(ne),te){let Fe=ce.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+q,Fe.__webglTexture,se)}else if(Ue){let Fe=q;for(let ke=0;ke<A.textures.length;ke++){let Ze=ce.get(A.textures[ke]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ke,Ze.__webglTexture,se,Fe)}}else if(A!==null&&se!==0){let Fe=ce.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Fe.__webglTexture,se)}G=-1};function Fu(A){let q=ce.get(A);return(q.__readFormat!==A.format||q.__readType!==A.type)&&(q.__readFormat=A.format,q.__readType=A.type,q.__formatReadable=ge.textureFormatReadable(A.format),q.__typeReadable=ge.textureTypeReadable(A.type)),q}this.readRenderTargetPixels=function(A,q,se,ee,te,Ue,We,Fe=0){if(!(A&&A.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We]),Array.isArray(ke)&&(ke=ke[0]),ke){let Ze=Z.getBoundFramebuffer(H.READ_FRAMEBUFFER);Z.bindFramebuffer(H.READ_FRAMEBUFFER,ke);try{let je=A.textures[Fe],ut=je.format,qe=je.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Fe);let ct=Fu(je);if(ct.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-ee&&se>=0&&se<=A.height-te&&H.readPixels(q,se,ee,te,Re.convert(ut),Re.convert(qe),Ue)}finally{Z.bindFramebuffer(H.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(A,q,se,ee,te,Ue,We,Fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We]),Array.isArray(ke)&&(ke=ke[0]),ke)if(q>=0&&q<=A.width-ee&&se>=0&&se<=A.height-te){let Ze=Z.getBoundFramebuffer(H.READ_FRAMEBUFFER);Z.bindFramebuffer(H.READ_FRAMEBUFFER,ke);let je=A.textures[Fe],ut=je.format,qe=je.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Fe);let ct=Fu(je);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Nt),H.bufferData(H.PIXEL_PACK_BUFFER,Ue.byteLength,H.STREAM_READ),H.readPixels(q,se,ee,te,Re.convert(ut),Re.convert(qe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Z.bindFramebuffer(H.READ_FRAMEBUFFER,Ze);let bt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await lf(H,bt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Nt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ue),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Nt),H.deleteSync(bt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,se=0){let ee=Math.pow(2,-se),te=Math.floor(A.image.width*ee),Ue=Math.floor(A.image.height*ee),We=q!==null?q.x:0,Fe=q!==null?q.y:0;xe.setTexture2D(A,0),Z.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,se,0,0,We,Fe,te,Ue),Z.unbindTexture()},this.copyTextureToTexture=function(A,q,se=null,ee=null,te=0,Ue=0){let We,Fe,ke,Ze,je,ut,qe,ct,Nt,bt=A.isCompressedTexture?A.mipmaps[Ue]:A.image;if(se!==null)We=se.max.x-se.min.x,Fe=se.max.y-se.min.y,ke=se.isBox3?se.max.z-se.min.z:1,Ze=se.min.x,je=se.min.y,ut=se.isBox3?se.min.z:0;else{let dt=Math.pow(2,-te);We=Math.floor(A.width*dt),Fe=Math.floor(A.height*dt),A.isDataArrayTexture?ke=bt.depth:A.isData3DTexture?ke=Math.floor(bt.depth*dt):ke=1,Ze=0,je=0,ut=0}ee!==null?(qe=ee.x,ct=ee.y,Nt=ee.z):(qe=0,ct=0,Nt=0);let yt=Re.convert(q.format),Ht=Re.convert(q.type),Xe;q.isData3DTexture?(xe.setTexture3D(q,0),Xe=H.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(xe.setTexture2DArray(q,0),Xe=H.TEXTURE_2D_ARRAY):(xe.setTexture2D(q,0),Xe=H.TEXTURE_2D),Z.activeTexture(H.TEXTURE0),Z.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,q.flipY),Z.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Z.pixelStorei(H.UNPACK_ALIGNMENT,q.unpackAlignment);let Jt=Z.getParameter(H.UNPACK_ROW_LENGTH),xt=Z.getParameter(H.UNPACK_IMAGE_HEIGHT),Ei=Z.getParameter(H.UNPACK_SKIP_PIXELS),Wt=Z.getParameter(H.UNPACK_SKIP_ROWS),la=Z.getParameter(H.UNPACK_SKIP_IMAGES);Z.pixelStorei(H.UNPACK_ROW_LENGTH,bt.width),Z.pixelStorei(H.UNPACK_IMAGE_HEIGHT,bt.height),Z.pixelStorei(H.UNPACK_SKIP_PIXELS,Ze),Z.pixelStorei(H.UNPACK_SKIP_ROWS,je),Z.pixelStorei(H.UNPACK_SKIP_IMAGES,ut);let ci=A.isDataArrayTexture||A.isData3DTexture,Ci=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){let dt=ce.get(A),zt=ce.get(q),vn=ce.get(dt.__renderTarget),At=ce.get(zt.__renderTarget);Z.bindFramebuffer(H.READ_FRAMEBUFFER,vn.__webglFramebuffer),Z.bindFramebuffer(H.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ut=0;Ut<ke;Ut++)ci&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ce.get(A).__webglTexture,te,ut+Ut),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ce.get(q).__webglTexture,Ue,Nt+Ut)),H.blitFramebuffer(Ze,je,Ze+We,je+Fe,qe,ct,qe+We,ct+Fe,H.DEPTH_BUFFER_BIT,H.NEAREST);Z.bindFramebuffer(H.READ_FRAMEBUFFER,null),Z.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||ce.has(A)){let dt=ce.get(A),zt=ce.get(q);Z.bindFramebuffer(H.READ_FRAMEBUFFER,I),Z.bindFramebuffer(H.DRAW_FRAMEBUFFER,z);for(let vn=0;vn<ke;vn++)ci?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dt.__webglTexture,te,ut+vn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dt.__webglTexture,te),Ci?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,zt.__webglTexture,Ue,Nt+vn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,zt.__webglTexture,Ue),te!==0?H.blitFramebuffer(Ze,je,Ze+We,je+Fe,qe,ct,qe+We,ct+Fe,H.COLOR_BUFFER_BIT,H.NEAREST):Ci?H.copyTexSubImage3D(Xe,Ue,qe,ct,Nt+vn,Ze,je,We,Fe):H.copyTexSubImage2D(Xe,Ue,qe,ct,Ze,je,We,Fe);Z.bindFramebuffer(H.READ_FRAMEBUFFER,null),Z.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ci?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Xe,Ue,qe,ct,Nt,We,Fe,ke,yt,Ht,bt.data):q.isCompressedArrayTexture?H.compressedTexSubImage3D(Xe,Ue,qe,ct,Nt,bt.width,bt.height,ke,yt,bt.data):H.texSubImage3D(Xe,Ue,qe,ct,Nt,We,Fe,ke,yt,Ht,bt):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ue,qe,ct,We,Fe,yt,Ht,bt.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ue,qe,ct,bt.width,bt.height,yt,bt.data):H.texSubImage2D(H.TEXTURE_2D,Ue,qe,ct,We,Fe,yt,Ht,bt);Z.pixelStorei(H.UNPACK_ROW_LENGTH,Jt),Z.pixelStorei(H.UNPACK_IMAGE_HEIGHT,xt),Z.pixelStorei(H.UNPACK_SKIP_PIXELS,Ei),Z.pixelStorei(H.UNPACK_SKIP_ROWS,Wt),Z.pixelStorei(H.UNPACK_SKIP_IMAGES,la),Ue===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&H.generateMipmap(Xe),Z.unbindTexture()},this.initRenderTarget=function(A){ce.get(A).__webglFramebuffer===void 0&&xe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?xe.setTextureCube(A,0):A.isData3DTexture?xe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?xe.setTexture2DArray(A,0):xe.setTexture2D(A,0),Z.unbindTexture()},this.resetState=function(){J=0,k=0,$=null,Z.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var rt=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),wt=(i,e,t)=>(t=rt((t-i)/(e-i)),t*t*(3-2*t)),pt=(i,e,t)=>i+(e-i)*t,vu=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=i}),ai=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255),jr="assets/cenas/",jf=i=>{jr=i},ks={},an=(i,e)=>ks[i]??(ks[i]=Promise.all([fetch(jr+i+".json").then(t=>{if(!t.ok)throw Error(i);return t.json()}),vu(jr+i+".png"),e?vu(jr+i+"-luz.png"):null]).then(([t,n,s])=>({...t,arte:n,luzImg:s}))),Gs=i=>{var e;return ks[e="f"+i]??(ks[e]=vu(jr+i+".png"))},St=(i,e=0)=>{let t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)};function ed({cv:i,quieto:e,guarda:t,caiu:n,avisa:s}){let r=new Tl({canvas:i,antialias:!0,alpha:!0,stencil:!0,powerPreference:"low-power",preserveDrawingBuffer:t});r.setClearColor(0,0),r.autoClear=!1,r.info.autoReset=!1;let a=[],l=[...document.querySelectorAll("[data-cena]")].map(F=>({el:F,nome:F.dataset.cena,l:0,top:0,h:1}));for(let F of l)F.el.style.touchAction||(F.el.style.touchAction="pan-y");let o={R:r,W:0,H:0,vh:0,dpr:0,t:0,dt:0,vivo:!e,quieto:e,toque:null,sec:Object.fromEntries(l.map(F=>[F.nome,F])),avisa:s,sujo:0,pinta:(F=40)=>{u=Math.max(u,F),I()}},c=innerWidth<800?1.5:2,u=3,f=!1,d=0,h=0,p=0,_=0,m=null,x=scrollY,w=!1,T=()=>{let F=i.clientWidth,U=i.clientHeight,X=Math.min(devicePixelRatio||1,c);if(o.vh=innerHeight,!(!F||F===o.W&&U===o.H&&X===o.dpr)){Object.assign(o,{W:F,H:U,dpr:X}),r.setPixelRatio(X),r.setSize(F,U,!1);for(let ne of a)ne.mede?.(o);u=Math.max(u,3)}},b=0,E=()=>{let F=o.W/o.H<.8;for(let U of l){let X=0,ne=Math.min(1,U.h/o.vh);if(F&&U.h<o.vh*1.45){let pe=U.el.getBoundingClientRect().top;for(let Ee of U.el.querySelectorAll(".texto,.mesa,[data-ocupa]")){let me=Ee.getBoundingClientRect();if(!me.height||me.bottom-pe>o.vh*1.45)continue;let Q=(me.top-pe)/o.vh,Ce=(me.bottom-pe)/o.vh;Ee.matches(".texto")?X=Math.max(X,Ce):ne=Math.min(ne,Q)}if(ne-X<.28){let Ee=(X+ne)/2;X=Ee-.14,ne=Ee+.14}}else X=0,ne=1;let V=(X+ne)/2-.5,ae=ne-X;U.c=U.c==null?V:U.c+(V-U.c)*.15,U.f=U.f==null?ae:U.f+(ae-U.f)*.15,Math.abs(V-U.c)<.002&&(U.c=V)}};o.encaixa=(F,U)=>{let X=Math.round(U*o.vh+(o.vh-o.H)/2);F.setViewOffset(o.W,o.H,0,-X,o.W,o.H)};let y=()=>{(u>30||++b%6===0||l[0]?.c==null)&&E();let F=e?0:x-scrollY;for(let U of l){let X=U.el.getBoundingClientRect();U.top=X.top,U.h=X.height;let ne=X.top-F,V=o.vh;U.l=U.h>V*1.2?rt(-ne/(U.h-V)):rt((V-ne)/(V+U.h)),U.curta=U.h<=V*1.45;let ae=ne<V*.35&&ne+U.h>V*.65;U.visto=ae?(U.visto||0)+o.dt:ne>V||ne+U.h<0?0:U.visto||0,U.m=rt((V*.6-ne)/Math.max(1,U.h-V*.4))}};function g(F){o.dt=Math.min(.05,d?(F-d)/1e3:.016),d=F,o.vivo=!(f||e),o.vivo&&(o.t+=o.dt),x+=(scrollY-x)*(t?1:1-Math.pow(8e-4,o.dt)),Math.abs(x-scrollY)<.5&&(x=scrollY),y(),o.sujo=u,r.info.reset(),r.setScissorTest(!1),r.clear();let U=null,X=0;for(let V of a){let ae=1e9,pe=-1e9;for(let Q of V.secoes){let Ce=o.sec[Q];Ce&&(ae=Math.min(ae,Ce.top),pe=Math.max(pe,Ce.top+Ce.h))}if(ae>o.vh*2.2||pe<-o.vh*1.2)continue;V.perto??(V.perto=V.carrega().then(()=>{V.pronta=!0,V.mede?.(o),s("pronta",{cena:V.secoes[0]}),o.pinta()},Q=>{console.error(Q)}));let Ee=Math.max(0,ae),me=Math.min(o.H,pe);if(!(!V.pronta||me-Ee<1)){ae<o.vh/2&&pe>o.vh/2&&(U=V),o.fresta=[0,o.H-me,o.W,me-Ee],X++&&r.clearDepth();try{V.anda(o),r.setScissorTest(!0),r.setScissor(...o.fresta),r.clear(!1,!0,!0),V.desenha(o)}catch(Q){console.error(Q),V.pronta=!1}}}r.setScissorTest(!1),o.meio=U;let ne=null;for(let V of l)V.top<=o.vh/2&&V.top+V.h>o.vh/2&&(ne=V.nome);ne!==m&&(m=ne,s("cena",{cena:ne})),window.__cenas={tri:r.info.render.triangles,cham:r.info.render.calls,dpr:o.dpr,cena:m,quadros:(window.__cenas?.quadros||0)+1},u>0&&u--}let M=0,L=0,P=!1,N=()=>l.some(F=>{let U=F.el.getBoundingClientRect();return U.bottom>-innerHeight*1.2&&U.top<innerHeight*2.2}),D=()=>l.some(F=>{let U=F.el.getBoundingClientRect();return U.bottom>0&&U.top<innerHeight});function C(F){if(h=0,w)return;if(document.hidden||!N()){u&&(u=0,r.setScissorTest(!1),r.clear()),d=_=0;return}let U=D();if((U?o.vivo&&!f||u||x!==scrollY:u||a.some(X=>!X.perto))&&g(F),!U)_=0;else if(_||(_=F,p=0),p++,F-_>1500){let X=p*1e3/(F-_);!t&&p>5&&o.vivo&&(M=X<26?M+1:0,L=X>50?L+1:0,M>1&&c>.8?(c=c>1.2?1:.75,M=0,P=!0,T()):L>2&&!P&&c<2&&(c=2,T())),_=F,p=0}(U||u)&&I()}function I(){h||(h=requestAnimationFrame(C))}let z=F=>F.closest?.("a,button,input,select,textarea,summary,label,[data-controle],[data-livre]");addEventListener("pointerdown",F=>{let U=F.target.closest?.("[data-cena]");if(!U||z(F.target)||F.button>0)return;let X=a.find(ne=>ne.pronta&&ne.secoes.includes(U.dataset.cena));X?.toque&&(o.toque={c:X,x:F.clientX,x0:F.clientX,y0:F.clientY,s:performance.now(),sec:U.dataset.cena},X.baixo?.(F,o),o.pinta())}),addEventListener("pointermove",F=>{let U=o.toque;if(!U)return;let X=F.clientX-U.x;U.x=F.clientX,U.c.move?.(F,X,o),o.pinta()});let J=F=>{let U=o.toque;U&&(o.toque=null,F.type==="pointerup"&&Math.hypot(F.clientX-U.x0,F.clientY-U.y0)<9&&performance.now()-U.s<600&&U.c.toque(F,o,U),U.c.solta?.(U,o),o.pinta())};addEventListener("pointerup",J),addEventListener("pointercancel",J);let k=new zr,$=new Se;o.mira=(F,U)=>{let X=i.getBoundingClientRect();return $.set((F.clientX-X.left)/X.width*2-1,1-(F.clientY-X.top)/X.height*2),k.setFromCamera($,U),k};let G=new O;return o.naTela=(F,U,X,ne)=>(G.set(F,U,X).project(ne),{x:(G.x+1)/2*o.W,y:(1-G.y)/2*o.H}),o.ponto=(F,U,X,ne)=>G.set(F*2-1,1-U*o.vh/o.H*2,.5).unproject(ne).sub(ne.position).normalize().multiplyScalar(X).add(ne.position),addEventListener("scroll",()=>o.pinta(3),{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden||o.pinta(3)}),new ResizeObserver(()=>{T(),o.pinta(3)}).observe(i),addEventListener("resize",()=>{T(),o.pinta(3)}),i.addEventListener("webglcontextlost",F=>{F.preventDefault(),w=!0,n()}),T(),{e:o,R:r,poe:F=>{F.secoes.some(U=>o.sec[U])&&a.push(F)},pausa:F=>{f=F,d=0,o.pinta()}}}function Vs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new gt;o.morphTargetsRelative=l;let c=0;for(let u=0;u<i.length;++u){let f=i[u],d=0,h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let d=0;d<i.length;++d){let h=i[d].index;for(let p=0;p<h.count;++p)f.push(h.getX(p)+u);u+=i[d].attributes.position.count}o.setIndex(f)}for(let u in r){let f=td(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;o.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let _=0;_<a[u].length;++_)h.push(a[u][_][d]);let p=td(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;o.morphAttributes[u].push(p)}}}return o}function td(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?jt:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),l=new tn(a,t,n),o=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=o/t;for(let d=0,h=u.count;d<h;d++)for(let p=0;p<t;p++){let _=u.getComponent(d,p);l.setComponent(d+f,p,_)}}else a.set(u.array,o);o+=u.count*t}return s!==void 0&&(l.gpuType=s),l}var Ev=new Float64Array(1),zM=new Int32Array(Ev.buffer);var nd=['<path d="M3 20h4v-7H3ZM10 20h4V8h-4ZM17 20h4V3h-4Z"/>','<path d="M2 11h20c0 6-4 10-7 10H9c-3 0-7-4-7-10Z"/><path d="M8 3c2 2-2 3 0 6M13 3c2 2-2 3 0 6" fill="none" stroke-width="1.9"/>','<path fill-rule="evenodd" d="M8 3h11c3 0 3 8 0 8v10h-9V11c-5 2-6-8-2-8Zm0 2c-2 0-2 5 0 5s2-5 0-5Z"/>','<path fill-rule="evenodd" d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm4 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm4 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/>','<circle cx="5" cy="12" r="3"/><circle cx="19" cy="12" r="3"/><path d="M9 7c2 3 2 7 0 10M12 5v14M15 7c-2 3-2 7 0 10" fill="none" stroke-width="1.9"/>','<path fill-rule="evenodd" d="M2 7h20v5h-6a7 7 0 1 1-14 1Zm7 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/><path d="M17 1v4M21 2l-2 3" stroke-width="1.9"/>','<path fill-rule="evenodd" d="M14 3a5 5 0 0 1 7 7L10 21a5 5 0 0 1-7-7Zm-2 5 4 4 3-3a3 3 0 0 0-4-4Z"/>','<path d="M15 2a10 10 0 1 0 7 14A9 9 0 0 1 15 2Z"/><circle cx="19" cy="6" r="1.7"/>','<path fill-rule="evenodd" d="M4 2h14a2 2 0 0 1 2 2v18H4Zm3 4v2h9V6Zm0 5v2h9v-2Zm0 5v2h6v-2Z"/>','<path d="M12 2a7 7 0 0 1 7 7v5l2 4H3l2-4V9a7 7 0 0 1 7-7ZM9 19h6a3 3 0 0 1-6 0Z"/>'];function id(i){let e=new Yt,t=new cn;e.add(t);{let he=new Yt;he.background=new Qe(9414312);let ge=(ye,ce,xe,R,S,K,_e)=>{let oe=new nt(new kt(K,_e),new nn({color:new Qe(ye).multiplyScalar(ce),side:2}));oe.position.set(xe,R,S),oe.lookAt(0,0,0),he.add(oe)};ge(16777215,7,-5,6,5,5,3),ge(16773328,3,6,3,4,2,6),ge(16767392,1.6,0,-6,2,10,5),ge(16777215,3.5,3,5,-6,5,3),ge(12577023,2,-6,0,-5,3,6);let Z=new Os(i);e.environment=Z.fromScene(he,.03,.1,100,{size:128}).texture,e.environmentIntensity=.5,Z.dispose()}let n=new Br(16777215,1.35);n.position.set(-3,5,6),e.add(n,new Ur(16777215,16769712,.98));let s=(he,ge={})=>new zi({color:he,roughness:.34,clearcoat:.9,clearcoatRoughness:.12,...ge}),r=1.5,a=1.98,l=.7,o=(he,ge,Z)=>{let ye=r*(1-.03*ge/a);return Math.pow(Math.pow(Math.pow(Math.abs(he/ye),2.9)+Math.pow(Math.abs(ge/a),2.7),3.2/2.8)+Math.pow(Math.abs(Z/l),3.2),1/3.2)},c=(he,ge,Z)=>{let ye=0;for(let ce=0;ce<Z;ce++){let xe=(ye+ge)/2;he(xe)<1?ye=xe:ge=xe}return ye},u=(he,ge)=>c(Z=>o(he,ge,Z),l,20),f=new ii(1,96,60);f.rotateX(Math.PI/2);{let he=f.attributes.position,ge=f.attributes.normal,Z=new O,ye=new O,ce=[],xe=new Qe(16742965),R=new Qe(15227420),S=.004;for(let Me=0;Me<he.count;Me++){Z.fromBufferAttribute(he,Me).normalize(),Z.multiplyScalar(c(ue=>o(Z.x*ue,Z.y*ue,Z.z*ue),4,22)),he.setXYZ(Me,Z.x,Z.y,Z.z>.5&&Math.abs(Z.x)<1.02&&Math.abs(Z.y-.42)<1.05?.45:Z.z),ye.set(o(Z.x+S,Z.y,Z.z)-o(Z.x-S,Z.y,Z.z),o(Z.x,Z.y+S,Z.z)-o(Z.x,Z.y-S,Z.z),o(Z.x,Z.y,Z.z+S)-o(Z.x,Z.y,Z.z-S)).normalize(),ge.setXYZ(Me,ye.x,ye.y,ye.z);let Pe=Z.z>0?xe:R;ce.push(Pe.r,Pe.g,Pe.b)}f.setAttribute("color",new Ye(ce,3));let K=f.index.array,_e=[],oe=Me=>he.getZ(Me)>0&&Math.abs(he.getX(Me))<.96&&Math.abs(he.getY(Me)-.4)<1.05;for(let Me=0;Me<K.length;Me+=3)oe(K[Me])||oe(K[Me+1])||oe(K[Me+2])||_e.push(K[Me],K[Me+1],K[Me+2]);f.setIndex(_e)}let d=new nt(f,s(16777215,{vertexColors:!0}));t.add(d);{let he=[];for(let ge=0;ge<60;ge++){let Z=ge/60*Math.PI*2,ye=Math.cos(Z),ce=Math.sin(Z),xe=c(R=>o(ye*R,ce*R,0),4,20);he.push(new O(ye*xe,ce*xe,0))}t.add(new nt(new Nr(new Cs(he,!0),110,.017,5,!0),new si({color:9383690,roughness:.6})))}let h=(he,ge,Z,ye=0)=>{let ce=new Rs,xe=he/2,R=ge/2,S=(K,_e,oe,Me)=>ye?ce.quadraticCurveTo(K,_e,oe,Me):ce.lineTo(oe,Me);return ce.moveTo(-xe+Z,-R),S(0,-R-ye,xe-Z,-R),ce.quadraticCurveTo(xe,-R,xe,-R+Z),S(xe+ye,0,xe,R-Z),ce.quadraticCurveTo(xe,R,xe-Z,R),S(0,R+ye,-xe+Z,R),ce.quadraticCurveTo(-xe,R,-xe,R-Z),S(-xe-ye,0,-xe,-R+Z),ce.quadraticCurveTo(-xe,-R,-xe+Z,-R),ce},p=(he,ge,Z)=>new Ir(he,{depth:ge,bevelEnabled:!!Z,bevelSize:Z,bevelThickness:Z,bevelSegments:4,curveSegments:12}),_=1.78,m=_*42/38,x=.42,w=-.045,T=.79;{let he=h(2.24,2.4,.3,.05),ge=h(_+.06,m+.06,.09);ge.curves.forEach(ye=>["v0","v1","v2"].forEach(ce=>ye[ce]&&(ye[ce].y+=w))),he.holes.push(ge);let Z=p(he,.36,.05);Z.translate(0,x,T-.41),t.add(new nt(Z,s(16774108))),t.add(new nt(Vs([[0,m/2+.008,_+.05,.034],[0,-m/2-.008,_+.05,.034],[_/2+.008,0,.034,m],[-_/2-.008,0,.034,m]].map(([ye,ce,xe,R])=>new Tn(xe,R,.2).translate(ye,x+w+ce,T-.14))),new si({color:2306155,roughness:.7})))}let b=760,E=840,y=20,g=120,M=60,L=()=>{let he=document.createElement("canvas");return he.width=b,he.height=E,he},P=he=>{let ge=new Vn(he);return ge.colorSpace=Kt,ge.anisotropy=4,ge},N=L(),D=N.getContext("2d");D.fillStyle="#e4ecd6",D.fillRect(0,0,b,E),D.strokeStyle="#cfe0ea",D.lineWidth=26;for(let he=70;he<700;he+=84)D.beginPath(),D.arc(b/2,E/2+300,he,0,7),D.stroke();D.fillStyle="#f8d3c4",D.fillRect(0,0,b,g-8),D.fillRect(0,E-g+8,b,g),D.fillStyle="#fbe3d8";for(let he=0;he<5;he++)for(let ge of[56,E-56])D.beginPath(),D.arc(76+he*152,ge,46,0,7),D.fill();let C=L(),I=C.getContext("2d"),z=P(C),J=[],k=(he,ge)=>{let Z=new nt(new kt(_,m),he);return Z.position.set(0,x+w,ge),t.add(Z),Z},$=(he,ge,Z=1)=>{let ye=new nn({transparent:!0,depthWrite:!1,...he});return ye.userData.op=Z,J.push(ye),k(ye,ge)};$({map:P(N)},T-.2);let G=$({map:z},T-.195,.17);G.position.x+=.012,G.position.y-=.016;let F=$({map:z},T-.15),U=new zi({color:0,roughness:.06,transparent:!0,blending:Gi,depthWrite:!1,specularIntensity:.55}),X=k(U,T-.045);X.renderOrder=5;let ne=nd.map(he=>[...he.matchAll(/<path([^>]*)>|<circle([^>]*)>/g)].map(ge=>{let Z=ge[1]||ge[2],ye=xe=>(Z.match(new RegExp("(?:^|\\s)"+xe+'="([^"]*)"'))||[])[1],ce;return ge[1]?ce=new Path2D(ye("d")):(ce=new Path2D,ce.arc(+ye("cx"),+ye("cy"),+ye("r"),0,7)),{p:ce,even:ye("fill-rule")==="evenodd",line:+ye("stroke-width")||0,only:ye("fill")==="none"}})),V="";function ae(he,ge){let Z=ge+he.join();if(Z===V)return!1;V=Z,I.clearRect(0,0,b,E),I.fillStyle="#1c2a3308";for(let ye=0;ye<30;ye++)for(let ce=0;ce<32;ce++)I.fillRect(M+ce*y+1,g+ye*y+1,y-2,y-2);I.fillStyle="#16232cf2";for(let ye of he){let ce=ye%32,xe=ye>>5;xe<30&&I.fillRect(M+ce*y+1,g+xe*y+1,y-2,y-2)}return ne.forEach((ye,ce)=>{I.save(),I.translate(76+ce%5*152-39,(ce<5?56:E-56)-39),I.scale(3.25,3.25),I.globalAlpha=ge===ce+1?.93:.09,I.fillStyle=I.strokeStyle="#16232c",I.lineCap="round";for(let xe of ye)xe.only||I.fill(xe.p,xe.even?"evenodd":"nonzero"),xe.line&&(I.lineWidth=xe.line,I.stroke(xe.p));I.restore()}),z.needsUpdate=!0,!0}let pe=(he,ge,Z,ye="800 92px Grandstander, sans-serif")=>{let ce=document.createElement("canvas"),xe=ce.getContext("2d");return xe.font=ye,ce.width=Math.ceil(xe.measureText(he).width)+24,ce.height=128,xe.font=ye,xe.fillStyle=Z,xe.textAlign="center",xe.textBaseline="middle",xe.fillText(he,ce.width/2,68),new nt(new kt(ge*ce.width/128,ge),new nn({map:P(ce),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}))},Ee={},me=[],Q=[],Ce=Vs([new ii(.225,28,10,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.62),new Mr(.225,.225,.14,28,1,!0).rotateX(Math.PI/2).translate(0,0,-.07)]),de=s(2907112,{roughness:.42,clearcoat:.55});for(let[he,ge,Z]of[["A",-.62,-1.24],["B",0,-1.37],["C",.62,-1.24]]){let ye=u(ge,Z),ce=new cn,xe=.01,R=new O(o(ge+xe,Z,ye)-o(ge-xe,Z,ye),o(ge,Z+xe,ye)-o(ge,Z-xe,ye),o(ge,Z,ye+xe)-o(ge,Z,ye-xe)).normalize().add(new O(0,0,1.6)).normalize();ce.position.set(ge,Z,ye),ce.quaternion.setFromUnitVectors(new O(0,0,1),R),ce.updateMatrix(),Q.push(new Is(.248,.034,8,32).applyMatrix4(ce.matrix));let S=new nt(Ce,de);S.position.z=.035,ce.add(S);let K=new nt(new ii(.34,8,6),new nn({visible:!1}));K.userData.k=he,ce.add(K),me.push(K),t.add(ce),Ee[he]={b:S,t:0}}t.add(new nt(Vs(Q),s(12075791)));let ve=new cn;ve.rotation.y=Math.PI,t.add(ve);{let he=p(h(1.7,1.25,.16),.1,.03);he.translate(0,-.12,.62),ve.add(new nt(he,s(15755816,{roughness:.5,clearcoat:.3})));let ge=[];for(let Z=0;Z<4;Z++)ge.push(new Tn(.36-.05*Z,.022,.012).translate(0,-.46-.055*Z,.751));ve.add(new nt(Vs(ge),new si({color:5905412,roughness:.9})))}t.add(new nt(Vs([-.82,.82].map(he=>new ii(.34,28,18).scale(1,.95,.8).translate(he,1.78,0))),new zi({color:2907112,roughness:.25,clearcoat:1})));let Te=new O(1.6,.5,0);{let he=new nt(new Is(.14,.045,10,28),s(15227420));he.position.copy(Te),t.add(he)}let ie=14,W=.115,Y=new Fi(new ii(.05,10,7),new si({color:14936042,metalness:1,roughness:.2}),ie);Y.frustumCulled=!1,e.add(Y);let j=[],re=[],Ne=new ft,De=new O,Ge=new O,et=()=>t.localToWorld(De.set(Te.x+.02,Te.y-.13,0));function it(he){if(t.updateMatrixWorld(),!j.length){let ge=et();for(let Z=0;Z<ie;Z++)j[Z]=new O(ge.x+Z*.004,ge.y-Z*W,ge.z),re[Z]=j[Z].clone()}for(let ge=0;ge<he;ge++){for(let Z=1;Z<ie;Z++){let ye=j[Z],ce=re[Z];Ge.copy(ye).sub(ce).multiplyScalar(.965),ce.copy(ye),ye.add(Ge),ye.y-=.0045}for(let Z=0;Z<8;Z++){j[0].copy(et());for(let ye=1;ye<ie;ye++){Ge.copy(j[ye]).sub(j[ye-1]);let ce=Ge.length()||1e-4,xe=(ce-W)/ce*(ye===1?1:.5);j[ye].addScaledVector(Ge,-xe),ye>1&&j[ye-1].addScaledVector(Ge,xe)}for(let ye=2;ye<ie;ye++){let ce=t.worldToLocal(Ge.copy(j[ye])),xe=o(ce.x*.965,ce.y*.965,ce.z*.93);xe<1&&(ce.multiplyScalar(1/Math.max(xe,.4)),j[ye].copy(t.localToWorld(ce)))}}}for(let ge=0;ge<ie;ge++)Y.setMatrixAt(ge,Ne.makeTranslation(j[ge].x,j[ge].y,j[ge].z));Y.instanceMatrix.needsUpdate=!0}let H;{let he=document.createElement("canvas");he.width=he.height=128;let ge=he.getContext("2d"),Z=ge.createRadialGradient(64,64,4,64,64,62);Z.addColorStop(0,"#0a164099"),Z.addColorStop(.5,"#0a164044"),Z.addColorStop(1,"#0a164000"),ge.fillStyle=Z,ge.fillRect(0,0,128,128),H=new nt(new kt(3.5,.6),new nn({map:new Vn(he),transparent:!0,depthWrite:!1})),H.position.set(0,-2.32,-.6),H.renderOrder=-1,e.add(H)}{let he=pe("Mopalu",.17,"#23306b");he.position.set(0,x+1.075,T+.004),t.add(he);for(let Z in Ee){let ye=pe(Z,.17,"#dfe8ff");ye.position.z=.146,Ee[Z].b.add(ye)}let ge=pe("Mopalu",.3,"#a33c0b");ge.position.set(0,.1,.755),ve.add(ge)}let at=he=>{J.forEach(ge=>{ge.opacity=ge.userData.op*(1-he)}),ve.visible=he<=0,U.opacity=.38*(1-he),X.visible=he<.98;for(let ge of J)ge.visible=he<.995};return{scene:e,dev:t,K:Ee,hits:me,shell:d,lcdP:F,LW:_,LH:m,CX:0,CY:x+w,FZ:T,tela:ae,corrente:it,abre:at,som:H}}function sd(i,e){let t=new nt(new kt(2,2),new _t({uniforms:{uA:{value:new Se(1,1)},uC:{value:new Se(.5,.36)},uT:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 vU;uniform vec2 uA,uC;uniform float uT;void main(){vec2 p=(vU-uC)*uA;float d=length(p)/min(1.,max(uA.x,.62)),px=fwidth(d);vec3 c=vec3(.498,.816,.949);for(int i=0;i<4;i++){float r=.30+float(i)*.145+.006*sin(uT*.8-float(i)*.9);c=mix(c,vec3(1.),smoothstep(px,-px,abs(d-r)-.026)*(.5-.12*float(i)));}
float x=vU.x*uA.x,y=vU.y,py=fwidth(y)*1.2,k=1.7/max(uA.x,.75);float a=.185+.028*sin(x*k*3.1+.6+uT*.25)+.014*sin(x*k*6.7-uT*.2),b=.095+.02*sin(x*k*3.6+2.6-uT*.2)+.01*sin(x*k*7.9);c=mix(c,vec3(.294,.553,.941),smoothstep(py,-py,y-a));c=mix(c,vec3(.137,.188,.42),smoothstep(py,-py,y-b));gl_FragColor=vec4(c,1.);}`}));t.frustumCulled=!1,t.renderOrder=-20;let n=id(i),s=new Yt;s.add(t),ca=new Pt(26,1,.05,60),v=new O,v2=new O;let r=(()=>{let h=document.createElement("canvas");h.width=e.W,h.height=e.H;let p=h.getContext("2d",{willReadFrequently:!0});return p.drawImage(e.arte,0,0),[[0,1],[2,3]].map(_=>_.map(m=>{let[x,w,T]=e.quem.s1[m],[b,E,y,g]=e.sp[x],M=p.getImageData(b,E,y,g).data,L=[];for(let P=0;P<g;P++)for(let N=0;N<y;N++){let D=(P*y+N)*4;M[D+3]>200&&M[D]+M[D+1]+M[D+2]<215&&L.push([N+w+16,28-T-g+P])}return L}))})(),a=[".##.##.","#######","#######",".#####.","..###..","...#..."].flatMap((h,p)=>[...h].map((_,m)=>_==="#"?[m,p]:0).filter(Boolean)),l=0,o=0,c=0,u=-9,f=()=>{let h=n.dev.localToWorld(v.set(-n.LW/2,n.CY-n.LH/2,n.FZ-.05)).project(ca),p=h.x,_=h.y,m=n.dev.localToWorld(v2.set(n.LW/2,n.CY+n.LH/2,n.FZ-.05)).project(ca);return[p,_,m.x,m.y]},d=(h,p)=>{h==="A"?c=c%9+1:(h==="C"&&(c=0),u=p+1.6),n.K[h].t=p+.15};return{ativa:h=>h<.42,toca:h=>h<.2,fundo:t,mede(h){t.material.uniforms.uA.value.set(h.W/h.H,1),t.material.uniforms.uC.value.set(h.W/h.H>1.1?.71:.5,h.W/h.H>1.1?.52:.36),ca.aspect=h.W/h.H,ca.updateProjectionMatrix()},anda(h){let{t:p,vivo:_,W:m,H:x}=h,w=h.P,T=wt(.1,.4,w),b=wt(.27,.39,w),E=1-wt(.03,.16,w),y=m/x>1.1;if(!(h.toque&&h.P<.2)){l+=o,o*=.93;let $=Math.round(l/(Math.PI*2))*Math.PI*2;Math.abs(o)<.002&&(l+=($-l)*(_?.05:.2))}n.dev.rotation.set((.1+Math.sin(p*.9)*.03)*E,(l+(h.quieto?-.32:-.34+Math.sin(p*.7)*.2))*E,0),n.dev.position.y=Math.sin(p*1.3)*.04*E;for(let $ in n.K){let G=n.K[$];G.b.position.z+=((G.t>p||G.s?-.085:.035)-G.b.position.z)*.4}let g=Math.tan(ca.fov*Math.PI/360),M=h.sec.topo||{c:0,f:1},L=y?2.75/g:Math.max(2.5/g/(M.f*.97),1.95/(g*ca.aspect)),P=Math.min(n.LH/2/g,n.LW/2/(g*ca.aspect))*.96,N=Math.exp(pt(Math.log(L),Math.log(P),T)),D=1-wt(.06,.24,w),C=y?L*g*ca.aspect*.42*D:0,I=y?0:-L*g*2*M.c*D;ca.position.set(-C,pt(0,n.CY,wt(0,.55,T))-I,n.FZ-.05+N),ca.lookAt(ca.position.x,ca.position.y,0),ca.updateMatrixWorld(),n.abre(b),(_||h.sujo)&&n.corrente(_?2:h.sujo>2?90:2);let z=p<u,J=Math.floor(p*(z?5:1.7))%2,k=r[z?1:0][J].map(([$,G])=>(G+(z&&J?-3:0))*32+$);if(z)for(let[$,G]of a)k.push((G+3)*32+$+21);n.tela(k,c),n.scene.updateMatrixWorld(),t.material.uniforms.uT.value=p,h.janela=f(),h.abre=b},fundoDe:h=>h.R.render(s,ca),desenha:h=>h.R.render(n.scene,ca),baixo(h,p){let _=p.mira(h,ca).intersectObjects([...n.hits,n.shell],!1)[0]?.object.userData.k;_&&(p.toque.k=_,n.K[_].s=1,d(_,p.t))},move(h,p,_){_.toque.k||(o=p*.009,l+=o)},toque(h,p){!p.toque&&p.mira(h,ca).intersectObject(n.lcdP)[0]&&(u=p.t+1.6)},solta(h,p){h.k&&(n.K[h.k].s=0),p.quieto&&(o=0)}}}var qi=O,Pl=Se,od=i=>i.map(([e,...t])=>[e,t.map(ai)]),Cv=od([[0,"#6970ae"],[4.8,"#6970ae"],[5.8,"#a68fb6"],[6.6,"#f6c6a2"],[8,"#fff0d6"],[11,"#fffaf0"],[15,"#fff1d6"],[16.4,"#ffdca6"],[17.4,"#ffc18e"],[18.2,"#f7ac8c"],[18.9,"#c792a8"],[19.8,"#7a76b0"],[20.8,"#6970ae"],[24,"#6970ae"]]),Rv=od([[0,"#141b4a","#4a4c96"],[4.8,"#1a2256","#565399"],[6,"#6a7fc4","#ffc3a0"],[7.5,"#74c3ee","#ffeccf"],[10,"#6ec8f0","#d8f3fb"],[15,"#6ec8f0","#dcf4f6"],[16.8,"#7fb8e6","#ffe2b0"],[17.9,"#7a86cf","#ffb487"],[18.8,"#4f4f9f","#f78f86"],[19.8,"#262b6b","#8a62a4"],[20.8,"#141b4a","#4a4c96"],[24,"#141b4a","#4a4c96"]]),rd=(i,e)=>{let t=1;for(;t<i.length-1&&i[t][0]<e;)t++;let n=i[t-1],s=i[t],r=Math.max(0,Math.min(1,(e-n[0])/(s[0]-n[0])));return r=r*r*(3-2*r),n[1].map((a,l)=>a.map((o,c)=>o+(s[1][l][c]-o)*r))},dn=(i,e=Ft)=>{let t=i.isTexture?i:i.getContext?new Vn(i):new Gt(i);return t.colorSpace=Pn,t.generateMipmaps=!1,t.minFilter=t.magFilter=e,t.flipY=!1,t.needsUpdate=!0,t},_u=(()=>{let i=new An(new Uint8Array([0,0,0,255]),1,1);return i.needsUpdate=!0,i})(),Mi=()=>({uTempo:{value:0},uCor:{value:new qi(1,1,1)},uNoite:{value:0},uSol:{value:0},uOnda:{value:99},uOrig:{value:new Pl(22,24.6)},uSomb:{value:new Pl},uForca:{value:.35},uCeu1:{value:new qi},uCeu2:{value:new qi},uAstro:{value:new qi},uAsp:{value:new Pl(1,1)},uFim:{value:new qi},uNev:{value:0},uPx:{value:1},uVento:{value:1},uToque:{value:new mt(0,0,-9,2.2)},uMolhado:{value:0},uCinza:{value:0}}),ad=new qi,Rl=new qi;function Hs(i,e,t={}){let[n]=rd(Cv,e),[s,r]=rd(Rv,e),a=e<5?1:e<6.5?1-(e-5)/1.5:e<17.2?0:e<19.4?(e-17.2)/2.2:1,l=Math.max(-1,Math.min(1,(e-12.5)/6)),o=t.cinza||0;i.uCor.value.set(...n),i.uCeu1.value.set(...s),i.uCeu2.value.set(...r),o&&(ad.set(...ai(a>.6?"#4f598f":t.cor||"#a9b8cc")),i.uCor.value.lerp(ad,o*.62),Rl.set(...ai(a>.6?"#1a2040":t.ceu||"#8fa3ba")),i.uCeu1.value.lerp(Rl,o*.8),Rl.set(...ai(a>.6?"#343b66":t.ceu2||"#c3d0dc")),i.uCeu2.value.lerp(Rl,o*.8));let c=Math.max(a,o*(t.acende||0));i.uNoite.value=c,i.uSol.value=l,i.uFim.value.copy(i.uCeu2.value),i.uCinza.value=o;let u=Math.max(0,Math.cos(l*1.25));if(i.uSomb.value.set(l*1.25+.12,-.28-.3*(1-u)),i.uForca.value=(a>=1?.16:.4*(1-a)+.16*a)*(1-o*.75),a>.5){let p=Math.min(1,(a-.5)*2);i.uSomb.value.lerp(Pv,p*p)}let f=e>5.6&&e<18.9,d=f?(e-5.6)/13.3:((e<12?e+24:e)-18.9)/10.7,h=i.uAsp.value.x<.8;return i.uAstro.value.set(h?.91:f?.5+.42*d:.86-.1*d,f?.42+.46*Math.sin(d*Math.PI):.76+.12*Math.sin(d*Math.PI),f?0:1),h&&(i.uAstro.value.y=Math.min(i.uAstro.value.y,.8)),a}var Pv=new Pl(.35,-.35),Si=`
vec4 pix(sampler2D t,vec2 u,vec2 s){vec2 p=u*s,f=fwidth(p),i=floor(p+.5);p=i+clamp((p-i)/max(f,1e-4),-.5,.5);return texture2D(t,p/s);}
vec3 visor(vec3 c){float l=dot(c,vec3(.3,.59,.11));return mix(vec3(.13,.19,.22),vec3(.894,.925,.839),smoothstep(.28,.62,l));}
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}`,yu=`
uniform vec3 uCor,uFim;uniform float uNoite,uOnda,uSol,uNev,uTempo;uniform sampler2D uLuz;uniform vec2 uOrig,uReg;
vec3 acende(vec3 c,vec3 w,float sombra,float alto){vec3 p=texture2D(uLuz,w.xz/uReg).rgb*uNoite*alto;vec3 r=max(c*uCor*sombra,c*p*vec3(1.12,1.02,.92));return r+p*p*vec3(.10,.06,.03);}
vec3 onda(vec3 c,vec3 v,vec3 w){float d=distance(w.xz,uOrig)-uOnda;d+=(rnd(floor(w.xz*4.))-.5)*1.2;float k=smoothstep(0.,.35,-d);c=mix(v,c,k);return c+vec3(1.,.95,.7)*.5*smoothstep(1.4,0.,abs(d+.6))*step(.05,uOnda);}`;function Ws(i){let e=new nt(new kt(2,2),new _t({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 vU;uniform vec3 uCeu1,uCeu2,uAstro;uniform vec2 uAsp;uniform float uNoite,uTempo,uOnda,uCinza;${Si}
void main(){vec2 p=vU*uAsp;float y=vU.y;vec3 c=mix(uCeu2,uCeu1,smoothstep(.3,.95,y));c=mix(c,mix(uCeu2,uCeu1,.72),smoothstep(.36,.0,y));
 vec2 g=floor(p*120.);float r=rnd(g);c+=step(.9965,r)*smoothstep(.35,.9,y)*uNoite*(1.-uCinza)*(.55+.45*sin(uTempo*2.+r*900.))*vec3(1.,.96,.8);
 float gr=uAsp.x<.8?130.:90.;vec2 a=(floor(p*gr)+.5)/gr-uAstro.xy*uAsp;a*=uAsp.x<.8?1.35:1.;float d=length(a);vec3 k=uAstro.z>.5?vec3(1.,.95,.76):vec3(1.,.93,.62);float m=step(d,.05);if(uAstro.z>.5)m*=1.-step(length(a-vec2(.02,.012)),.04);c+=(k*.22*smoothstep(.3,.04,d))*(1.-uCinza);c=mix(c,k,m*(1.-uCinza));
 gl_FragColor=vec4(mix(vec3(.894,.925,.839),c,smoothstep(2.,14.,uOnda)),1.);}`}));return e.frustumCulled=!1,e.renderOrder=-10,e}function Xs(i,e){let t=document.createElement("canvas");t.width=40,t.height=16;let n=t.getContext("2d"),s=(d,h,p,_,m)=>{n.fillStyle=m,n.fillRect(d,h,p,_)};s(4,8,32,6,"#fff"),s(8,5,12,4,"#fff"),s(11,2,8,4,"#fff"),s(20,4,10,5,"#fff"),s(2,10,36,3,"#fff"),s(4,13,32,1,"#c3d8f0"),s(2,12,3,1,"#c3d8f0"),s(20,8,10,1,"#e2eefa");let r=dn(t,Mt);r.flipY=!0;let a=[],l=[],o=[],c=[];e.forEach(([d,h,p,_],m)=>{a.push(d-_/2,h,p,d+_/2,h,p,d+_/2,h+_*.4,p,d-_/2,h+_*.4,p),l.push(0,0,1,0,1,1,0,1),o.push(d,d,d,d),c.push(m*4,m*4+1,m*4+2,m*4,m*4+2,m*4+3)});let u=new gt;u.setAttribute("position",new Ye(a,3)),u.setAttribute("uv",new Ye(l,2)),u.setAttribute("aF",new Ye(o,1)),u.setIndex(c);let f=new nt(u,new _t({uniforms:{...i,uN:{value:r}},transparent:!0,depthWrite:!1,vertexShader:"attribute float aF;varying vec2 vU;uniform float uTempo,uVento;void main(){vU=uv;vec3 p=position;p.x+=sin(uTempo*.05+aF)*2.5;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 vU;uniform sampler2D uN;uniform vec3 uCeu2,uCor;uniform float uOnda,uNoite;void main(){vec4 t=texture2D(uN,vU);if(t.a<.5)discard;gl_FragColor=vec4(mix(t.rgb*uCor,uCeu2,.25+.45*uNoite),smoothstep(10.,24.,uOnda)*(.92-.3*uNoite));}"}));return f.frustumCulled=!1,f.renderOrder=-5,f}var ea=()=>({p:[],c:[],a:[],k:[],i:[],n:0}),bi=(i,e,t,n,s)=>{for(let a=0;a<4;a++){i.p.push(e[a][0],e[a][1],e[a][2]);let l=t.length===4?t[a]:t;i.c.push(l[0],l[1],l[2]),i.a.push(n[0],n[1],n[2],n[3]||0),i.k.push(s[0],s[1])}let r=i.n;i.i.push(r,r+1,r+2,r,r+2,r+3),i.n+=4};function Il(i,e,t,n,s,r,a,l,o,c,u){let[f,d,h,p,_]=e.sp[t],m=e.W,x=e.H,w=[[f,d+p],[f+h,d+p],[f+h,d],[f,d]].map(([b,E])=>[b/m,E/x,0]),T=b=>b.map(E=>E.map(y=>y/16));e.rgb??(e.rgb=e.cores.map(b=>ai("#"+b))),l?bi(i,T([[n,s+a,r],[n+h,s+a,r],[n+h,s+a,r-p],[n,s+a,r-p]]),w,c,[5,o]):(bi(i,T([[n,s,r],[n+h,s,r],[n+h,s+p,r],[n,s+p,r]]),w,c,[0,o]),u&&bi(i,T([[n,s,r-a],[n+h,s,r-a],[n+h,s+p,r-a],[n,s+p,r-a]]),w,c,[6,o]));for(let b=0;b<_.length;b+=5){let E=_[b],y=_[b+1],g=_[b+2],M=_[b+3],L=e.rgb[_[b+4]],P,N;if(l){let D=r-p+y,C=J=>r-p+J,I=s,z=s+a;if(E===0)continue;E===3?(P=[[n+g,I,D+1],[n+M,I,D+1],[n+M,z,D+1],[n+g,z,D+1]],N=4):E===1?(P=[[n+y,I,C(g)],[n+y,I,C(M)],[n+y,z,C(M)],[n+y,z,C(g)]],N=2):(P=[[n+y+1,I,C(M)],[n+y+1,I,C(g)],[n+y+1,z,C(g)],[n+y+1,z,C(M)]],N=3)}else{let D=s+p;if(E===3)continue;E===0?(P=[[n+g,D-y,r],[n+M,D-y,r],[n+M,D-y,r-a],[n+g,D-y,r-a]],N=1):E===1?(P=[[n+y,D-M,r-a],[n+y,D-M,r],[n+y,D-g,r],[n+y,D-g,r-a]],N=2):(P=[[n+y+1,D-M,r],[n+y+1,D-M,r-a],[n+y+1,D-g,r-a],[n+y+1,D-g,r]],N=3)}bi(i,T(P),L,c,[N,o])}}var ta=i=>{let e=new gt;return e.setAttribute("position",new Ye(i.p,3)),e.setAttribute("aC",new Ye(i.c,3)),e.setAttribute("aA",new Ye(i.a,4)),e.setAttribute("aK",new Ye(i.k,2)),e.setIndex(i.i),e},ld=`
uniform float uMonta,uFora,uVento;uniform vec4 uToque;
float mola(float k){k=clamp(k,0.,1.);return 1.-pow(2.,-8.*k)*cos(k*9.5);}
vec3 nasce(vec3 p,vec4 a,float tipo){float k=uMonta*1.25-a.z,m=mola(k/.25),q=smoothstep(0.,.02,k),s=1.-smoothstep(0.,.1,uFora*1.25-a.z);m*=s;q*=smoothstep(0.,.05,s);
 p.xz=a.xy+(p.xz-a.xy)*mix(.6,1.,m)*q;float y=p.y-a.w;y=y*(.25+.75*m)*q+(1.-m)*2.4*q*step(.5,s);
 if(tipo>.5&&tipo<1.5)p.x+=(sin(uTempo*(.9+uVento*.2)+a.x*1.7+a.y)*.05+sin(uTempo*2.3+a.y*2.)*.02+(uVento-1.)*.05)*y*.6*uVento;
 float d=distance(a.xy,uToque.xy),t=uTempo-uToque.z;if(d<uToque.w&&t>0.&&t<1.1){float h=t/1.1;y=y*(1.+.22*sin(h*18.)*exp(-h*5.))+abs(sin(h*6.28))*.5*exp(-h*3.5);}
 p.y=a.w+y;return p;}`,Mu=(i,{vert:e,decl:t="",defs:n={}})=>new _t({uniforms:i,defines:n,side:sn,vertexShader:`attribute vec3 aC;attribute vec4 aA;attribute vec2 aK;varying vec3 vC,vW;varying vec2 vK;varying float vH,vY;uniform float uTempo;${t}
void main(){vC=aC;vK=aK;vH=fract(aA.x*3.7+aA.y*1.3);vec3 p=position;vY=p.y-aA.w;${e}}`,fragmentShader:`varying vec3 vC,vW;varying vec2 vK;varying float vH,vY;uniform sampler2D uArte,uGlow;uniform vec2 uTam;${Si}${yu}
void main(){vec3 c=vC,b,gl=vec3(0.);float s=1.,g=0.,k=floor(vK.x+.5),o=floor(uTempo*3.)*.6;
 if(k<.5||k>4.5){vec4 t=pix(uArte,vC.xy,uTam);if(t.a<.5)discard;c=t.rgb;if(k<.5){vec4 q=texture2D(uGlow,(floor(vC.xy*uTam)+.5)/uTam);g=q.a*smoothstep(.25+vH*.5,.3+vH*.5,uNoite);gl=q.rgb;s=1.03;}else if(k>5.5)s=.72;else{s=1.05;if(c.b>.7&&c.r<.4)c+=.16*step(.93,sin(vW.x*9.+o)*sin(floor(vW.z*8.)*2.1+o*.7));}}
 else if(k<1.5){s=1.1;c=mix(c,vec3(1.),.1);}else if(k<2.5)s=mix(.86,.74,clamp(uSol*.5+.5,0.,1.));else if(k<3.5)s=mix(.7,.86,clamp(uSol*.5+.5,0.,1.));else s=.9;
 if(vK.y<.5||k>0.)s*=mix(.8,1.,smoothstep(0.,.55,vY));if(vK.y>.5&&vK.y<1.5)s*=mix(.86,1.05,smoothstep(.5,1.5,vY));
 vec3 v=visor(c),w=vW;w.z+=k<.5?.45:0.;w.x+=k>1.5&&k<2.5?-.4:k>2.5&&k<3.5?.4:0.;
#ifdef DENTRO
 b=acende(c,w,s,.8);
#else
 b=acende(c,w,s,exp(-max(0.,vY-1.2)*.42));
#endif
 if(vK.y>8.5)b=max(b,c*(k<.5?1.06:.8));
 b=mix(b,gl*1.06,g);b=mix(b,uFim,uNev*smoothstep(12.,-14.,vW.z-uReg.y*.5));gl_FragColor=vec4(onda(b,v,vW),1.);
}`}),Iv=[[[.45,.74,.36],[.27,.44,.27],[.62,.42,.27],[.5,.33,.22]],[[.95,.86,.62],[.8,.68,.44],[.86,.74,.5],[.78,.64,.42]],[[.93,.97,1],[.72,.8,.9],[.56,.56,.62],[.44,.44,.52]],[[.36,.33,.38],[.24,.21,.26],[.3,.27,.32],[.2,.18,.22]],[[.42,.3,.52],[.24,.18,.34],[.27,.22,.36],[.17,.14,.25]],[[.96,.93,.86],[.72,.66,.58],[.55,.4,.3],[.46,.33,.25]],[[.76,.71,.36],[.5,.45,.24],[.62,.42,.27],[.5,.33,.22]],[[.93,.96,.98],[.7,.78,.84],[.62,.42,.27],[.5,.33,.22]]];function oi(i,e,t,n,s={}){let r=new cn,{w:a,h:l}=t,o={G:r,w:a,h:l},c=s.cx??a/2,u=s.cz??l/2,f=s.raio??Math.hypot(a,l)/2,d=6,h=document.createElement("canvas");h.width=a*d,h.height=l*d;let p=h.getContext("2d");p.fillStyle="#000",p.fillRect(0,0,h.width,h.height),p.globalCompositeOperation="lighten";let _=document.createElement("canvas");_.width=h.width,_.height=h.height;let m=_.getContext("2d");m.fillStyle="#fff",m.fillRect(0,0,_.width,_.height),m.filter="blur(3px)";let x=(k,$,G,F,U=1)=>{k*=d,$*=d,G*=d;let X=p.createRadialGradient(k,$,0,k,$,G);X.addColorStop(0,F),X.addColorStop(.35,F+"c8"),X.addColorStop(.7,F+"50"),X.addColorStop(1,F+"00"),p.globalAlpha=U,p.fillStyle=X,p.fillRect(k-G,$-G,G*2,G*2)},w=ea(),T=ea(),b=[],E=t.inst;o.postes=[];for(let k=0;k<E.length;k+=7)b.push(E.slice(k,k+7));b.sort((k,$)=>$[3]-k[3]);for(let[k,$,G,F,U,X,ne]of b){let V=$-(s.dx||0)*16,ae=F-(s.dz||0)*16,pe=e.sp[k][2],Ee=e.sp[k][3],me=(V+pe/2)/16,Q=ne===1?Math.round(ae/16):ae/16-U/32,Ce=Math.min(1,Math.hypot(me-c,(Q-u)*1.1)/f+(s.atraso?.(me,Q)||0)),de=(s.alto||0)+(t.degraus?Math.floor(G/48)*3:0),ve=[me,Q,Ce*.94+Math.abs(Math.sin(me*12.9+Q*78.2)*43758)%1*.05,de],Te=G+(s.alto||0)*16;if(Il(w,e,k,V,Te,ae,U,X,ne,ve,s.verso),ne===2&&(o.postes.push([me,Te/16+Ee/16-.45,ae/16+.1]),x(me,ae/16+.2,4.6,"#ffcf8c")),pe>45&&!X&&Ee>45&&pe<72&&!s.semPorta&&x(me,ae/16+.5,3.4,"#ffc27a",.95),m.fillStyle=pe>45?"#0009":"#0007",X||m.fillRect(V/16*d-1,(ae-U)/16*d-1,pe/16*d+2,U/16*d+3),X)continue;let ie=Math.max(1,Math.ceil(U/9)),[W,Y]=e.sp[k],j=[[W,Y+Ee],[W+pe,Y+Ee],[W+pe,Y],[W,Y]].map(([re,Ne])=>[re/e.W,Ne/e.H,0]);for(let re=0;re<ie;re++){let Ne=ae-(ie>1?U*re/(ie-1):U/2);bi(T,[[V,Te,Ne],[V+pe,Te,Ne],[V+pe,Te+Ee,Ne],[V,Te+Ee,Ne]].map(De=>De.map(Ge=>Ge/16)),j,ve,[0,ne])}}for(let k of s.pocas||[])x(...k);e.tArte??(e.tArte=dn(e.arte)),e.tLuz??(e.tLuz=e.luzImg?dn(e.luzImg):Nv());let y=o.U={...i,uMonta:{value:s.pronta?1:0},uFora:{value:0},uRaio:{value:999},uBuraco:{value:-1},uReg:{value:new Se(a,l)},uLuz:{value:dn(h)},uAO:{value:dn(_)},uArte:{value:e.tArte},uGlow:{value:e.tLuz},uTam:{value:new Se(e.W,e.H)},uGanho:{value:s.ganho||1},uChao:{value:dn(n)},uCT:{value:new Se(n.width,n.height)},uLados:{value:Iv[s.lado||0].map(k=>new O(...k))},uCen:{value:new Se(c,u)}},g="vW=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);",M=o.cidade=new nt(ta(w),Mu(y,{decl:ld,vert:"p=nasce(p,aA,aK.y);"+g}));M.renderOrder=1;let L=ta(T),P=o.sombra=new nt(L,new _t({uniforms:y,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:Xc,stencilZPass:Wc,side:sn,vertexShader:`attribute vec3 aC;attribute vec4 aA;attribute vec2 aK;varying vec2 vU;varying vec3 vW;uniform vec2 uSomb;uniform float uTempo;${ld}
void main(){vU=aC.xy;vec3 p=nasce(position,aA,aK.y);p.xz+=uSomb*(p.y-aA.w);p.y=aA.w+.04;vW=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:"varying vec2 vU;varying vec3 vW;uniform sampler2D uArte;uniform float uForca,uOnda;uniform vec2 uOrig,uReg;void main(){if(texture2D(uArte,vU).a<.5||vW.x<0.||vW.x>uReg.x||vW.z<0.||vW.z>uReg.y||distance(vW.xz,uOrig)>uOnda)discard;gl_FragColor=vec4(.10,.12,.32,uForca);}"}));P.renderOrder=3;let N=ea(),D=s.alto||0,C=s.fundo??-2.2,I=(k,$,G,F,U,X=G,ne=F,V=t.hq||l)=>bi(N,[[k,U,F],[$,U,F],[$,U,G],[k,U,G]],[[k/a,ne/V,U],[$/a,ne/V,U],[$/a,X/V,U],[k/a,X/V,U]],[0,0,0],[0,0]),z=(k,$,G)=>bi(N,k,[0,0,$],[0,0,0],[G,0]);if(t.degraus){let k=t.hq=t.degraus.at(-1)[1]+4,$=0,G=t.degraus;o.nivel=[],G.forEach(([F,U,X],ne)=>{let V=F-2*ne-2,ae=U-2*ne-2;o.nivel.push([V,ae,X]),I(1,a-1,V,ae,X,F,U,64);let pe=ne<G.length-1?G[ne+1][2]:C;ne<G.length-1?bi(N,[[1,pe,ae],[a-1,pe,ae],[a-1,X,ae],[1,X,ae]],[[1/a,(U+2)/64,0],[(a-1)/a,(U+2)/64,0],[(a-1)/a,U/64,0],[1/a,U/64,0]],[0,0,0],[4,0]):z([[1,C,ae],[a-1,C,ae],[a-1,X,ae],[1,X,ae]],X,1),z([[1,C,V],[1,C,ae],[1,X,ae],[1,X,V]],X,2),z([[a-1,C,ae],[a-1,C,V],[a-1,X,V],[a-1,X,ae]],X,3)}),z([[a-1,C,0],[1,C,0],[1,G[0][2],0],[a-1,G[0][2],0]],G[0][2],1)}else if(!t.q)I(0,a,0,l,0),z([[0,C,l],[a,C,l],[a,0,l],[0,0,l]],0,1),z([[0,C,0],[0,C,l],[0,0,l],[0,0,0]],0,2),z([[a,C,l],[a,C,0],[a,0,0],[a,0,l]],0,3);else{let k=t.q,$=(G,F)=>{if(G<0||F<0||G>=a||F>=l)return-9;let U=k.charCodeAt(F*a+G)-48;return s.altura(U)};o.al=$;for(let G=0;G<l;G++){for(let F=0;F<a;){let U=$(F,G);if(U<-5){F++;continue}let X=F+1;for(;X<a&&$(X,G)===U;)X++;I(F,X,G,G+1,U),F=X}for(let F=0;F<a;){let U=$(F,G),X=$(F,G+1);if(U<.1||X>=U){F++;continue}let ne=F+1;for(;ne<a&&$(ne,G)===U&&$(ne,G+1)===X;)ne++;let V=Math.max(X,C);z([[F,V,G+1],[ne,V,G+1],[ne,U,G+1],[F,U,G+1]],U,1),F=ne}}for(let G=0;G<a;G++)for(let F of[-1,1])for(let U=0;U<l;){let X=$(G,U),ne=$(G+F,U);if(X<.1||ne>=X){U++;continue}let V=U+1;for(;V<l&&$(G,V)===X&&$(G+F,V)===ne;)V++;let ae=Math.max(ne,C),pe=F>0?G+1:G;z(F<0?[[pe,ae,U],[pe,ae,V],[pe,X,V],[pe,X,U]]:[[pe,ae,V],[pe,ae,U],[pe,X,U],[pe,X,V]],X,F<0?2:3),U=V}}let J=o.base=new nt(ta(N),new _t({uniforms:y,side:s.verso?sn:Hn,vertexShader:"attribute vec3 aC;attribute vec2 aK;varying vec3 vW,vC;varying float vF;void main(){vW=position;vC=aC;vF=aK.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vW,vC;varying float vF;uniform sampler2D uChao,uAO;uniform float uGanho,uMonta,uRaio,uBuraco,uMolhado;uniform vec2 uCT,uCen;uniform vec3 uLados[4];${Si}${yu}
void main(){vec3 c;float s=1.,k=floor(vF+.5),t=floor(uTempo*2.),dc=distance(vW.xz,uCen)+(rnd(floor(vW.xz*2.))-.5)*1.5;if(dc>uRaio||dc<uBuraco)discard;vec3 em=vec3(0.);
 if(k<.5||k>3.5){c=min(pix(uChao,vC.xy,uCT).rgb*uGanho,vec3(1.));if(k<.5){float ao=texture2D(uAO,vW.xz/uReg).r;s=mix(1.,ao,.55*smoothstep(.2,.7,uMonta)*(1.-smoothstep(.2,1.,uFimA())));}else s=.9;
  if(c.b>.7&&c.r<.4){vec2 q=floor(vW.xz*vec2(4.,8.));float o=sin(q.x*.7+q.y*1.9+t*.8)*sin(q.y*2.7-t*.35);c+=vec3(.2,.2,.14)*step(.82,o);}
  if(c.r>.85&&c.g<.55&&c.b<.25)em=c*(.75+.25*sin(uTempo*2.+floor(vW.x*4.)));
  if(uMolhado>0.&&k<.5){float n=rnd(floor(vW.xz*.5)+3.);c*=1.-.16*uMolhado;vec2 cel=floor(vW.xz*1.6),f=fract(vW.xz*1.6)-.5;float a=fract(uTempo*1.3+rnd(cel)*7.),r=length(floor(f*14.)/14.);c+=.22*uMolhado*step(abs(r-a*.45),.05)*(1.-a)*step(.35,rnd(cel+floor(uTempo*1.3+rnd(cel)*7.)));}}
 else{vec2 q=floor(vec2(k>1.5?vW.z:vW.x,vC.z-vW.y)*16.);float d=q.y,r=rnd(floor(q/vec2(2.,1.))),b=4.+floor(rnd(vec2(floor(q.x/3.),7.))*4.);c=d<b?uLados[0]:d<b+1.?uLados[1]:mix(uLados[2],uLados[3],step(16.+floor(sin(q.x*.09)*3.),d));if(d>b+1.&&r>.95)c*=.84;if(d>b+1.&&r<.03)c*=1.25;if(d<b&&r>.9)c*=1.1;s=k<1.5?.97:.78;s*=mix(1.,.72,smoothstep(0.,36.,d));}
 vec3 f=acende(c,vW,s,k<.5?1.:.35);f=max(f,em);f=mix(f,uFim,uNev*smoothstep(12.,-14.,vW.z-uReg.y*.5));gl_FragColor=vec4(onda(f,vec3(.894,.925,.839),vW),1.);}`.replace("void main()",`float uFimA(){return 0.;}
void main()`)}));J.renderOrder=2,r.add(M,P,J);for(let k of r.children)k.geometry.computeBoundingSphere(),k.geometry.boundingSphere.radius+=6;return o.lib=()=>{for(let k of r.children)k.geometry.dispose(),k.material.dispose();y.uLuz.value.dispose(),y.uAO.value.dispose()},o}var cd,Nv=()=>cd??(cd=(()=>{let i=new An(new Uint8Array(4),1,1);return i.needsUpdate=!0,i})());function wi(i,e,t,n={}){let s=t.length,r=ea(),a=t.map(()=>new mt),l=t.map(()=>new mt(0,1,1,0)),o=t.map((h,p)=>({nome:h,i:p,x:0,y:0,z:0,ry:0,q:0,sx:1,sy:1,ve:!0,sombra:1,vira:1,alto:0}));t.forEach((h,p)=>e.quem[h].forEach(([_,m,x,w],T)=>{let b=n.fino?.[h]??6;Il(r,e,_,m,x,3,b,0,0,[p,T,0,0],1),w>=0&&Il(r,e,w,m-1,x-1,3-b*.5,1,0,7,[p,T,0,0],1)})),e.tArte??(e.tArte=dn(e.arte));let c={...i,uBorda:{value:1},uP:{value:a},uQ:{value:l},uArte:{value:e.tArte},uGlow:{value:_u},uTam:{value:new Se(e.W,e.H)},uLuz:n.luz||{value:_u},uReg:n.reg||{value:new Se(1,1)}};c.uGlow={value:(()=>{let h=new An(new Uint8Array(4),1,1);return h.needsUpdate=!0,h})()};let u=new nt(ta(r),Mu(c,{decl:`uniform float uBorda;uniform vec4 uP[${s}],uQ[${s}];`,vert:"int i=int(aA.x+.5);vec4 P=uP[i],Q=uQ[i];float s=Q.w*(aK.y>6.5&&aK.y<7.5?uBorda:1.)*step(abs(aA.y-Q.x),.5);p*=vec3(Q.y,Q.z,1.)*s;float a=cos(P.w),b=sin(P.w);p=vec3(p.x*a+p.z*b,p.y,p.z*a-p.x*b)+P.xyz;vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);"}));u.frustumCulled=!1,u.renderOrder=1;let f=new Fi(new yr(.5,12).rotateX(-Math.PI/2),new nn({color:1317448,transparent:!0,opacity:.3,depthWrite:!1}),s);f.frustumCulled=!1,f.renderOrder=4;let d=new ft;return{V:c,malha:u,sombra:f,atores:o,por:h=>o.filter(p=>p.nome===h),grava(){for(let h of o){a[h.i].set(h.x,h.y+h.alto,h.z,h.ry),l[h.i].set(h.q,h.sx*(h.espelha?h.vira:1),h.sy,h.ve?1:0);let p=h.ve&&h.sombra?h.sombra*(1-Math.min(.7,h.alto*.3)):0;d.makeScale(p,1,p*.55),d.setPosition(h.x,h.y+.05,h.z+.02),f.setMatrixAt(h.i,d)}f.instanceMatrix.needsUpdate=!0}}}function Nl(i,e,t){let n=(r,a)=>r>=0&&a>=0&&r<e&&a<t&&i[a*e+r]===".",s=(r,a)=>{r=Math.floor(r),a=Math.floor(a);for(let l=0;l<7;l++)for(let o=-l;o<=l;o++)for(let c=-l;c<=l;c++)if(Math.max(Math.abs(c),Math.abs(o))===l&&n(r+c,a+o))return[r+c,a+o]};return{L:n,perto:s,rota(r,a,l,o){let c=s(r,a),u=s(l,o);if(!c||!u)return[];let f=new Int32Array(e*t).fill(-1),d=c[1]*e+c[0],h=u[1]*e+u[0],p=[d];f[d]=d;for(let m=0;m<p.length&&f[h]<0;m++){let x=p[m],w=x%e,T=x/e|0;for(let[b,E]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){let y=w+b,g=T+E,M=g*e+y;n(y,g)&&f[M]<0&&(!b||!E||n(w+b,T)&&n(w,T+E))&&(f[M]=x,p.push(M))}}if(f[h]<0)return[];let _=[];for(let m=h;m!==d;m=f[m])_.push([m%e+.5,(m/e|0)+.72]);return _.reverse()}}}function na(i,e,t){let n=i.rota?.[0];if(!n)return!0;let s=n[0]-i.x,r=n[1]-i.z,a=Math.hypot(s,r),l=t*e;return a<=l?(i.x=n[0],i.z=n[1],i.rota.shift()):(i.x+=s/a*l,i.z+=r/a*l),Math.abs(s)>.08&&(i.vira=s>0?1:-1),i.anda=!0,!i.rota.length}function Zn(i,e,t,n=1){i.alto=t?Math.abs(Math.sin((t-e)*7))*.55:i.anda?Math.abs(Math.sin(e*7+i.i))*.07:0,i.q=(t?2:0)+Math.floor(e*(t?6:i.anda?5:1.7)+i.i*.37)%2,i.ry=i.vira*.28*n}function Ai(i,e,t){let n=[],s=[];for(let[o,c,u,f,d]of e)n.push(o,c,u),s.push(f,d??Math.random());let r=new gt;r.setAttribute("position",new Ye(n,3)),r.setAttribute("aT",new Ye(s,2));let a={...i,uPet:{value:new O(1,.72,.82)},uPetN:{value:1},uNeve:{value:0},uFum:{value:1},uLar:{value:t||40},uPronto:{value:1},uFogo:{value:0},uFogoL:{value:new O(20,10,-5)}},l=new Oi(r,new _t({uniforms:a,transparent:!0,depthWrite:!1,blending:Lo,blendSrc:Do,blendDst:Gr,vertexShader:`attribute vec2 aT;varying vec2 vT;varying vec3 vC;varying float vA;uniform vec3 uFogoL;uniform vec2 uAsp;uniform float uFogo,uTempo,uNoite,uPx,uPetN,uNeve,uFum,uLar,uVento,uPronto;float rn(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vT=aT;vC=vec3(1.);vec3 p=position;float t=uTempo,s=.12,r=aT.y;vA=1.;
 if(aT.x<.5){s=4.2;vA=smoothstep(.2+r*.5,.3+r*.5,uNoite);}
 else if(aT.x<1.5){p+=vec3(sin(t*.5+r*40.)*1.2,sin(t*.8+r*90.)*.5,cos(t*.4+r*70.)*1.2);s=.5;vA=smoothstep(.7,1.,uNoite)*pow(max(0.,sin(t*1.6+r*60.)),2.);}
 else if(aT.x<2.5){float q=fract(p.y/9.-t*.045*(.7+r*.6)*(1.+(uVento-1.)*1.5));p.y=q*9.;p.x+=sin(t*.7+r*50.)*1.3+(1.-q)*2.5*uVento;p.z+=cos(t*.5+r*30.);s=.19;vA=(1.-.7*uNoite)*step(r,uPetN);}
 else if(aT.x<3.5){float q=fract(t*.9+r),a=r*97.;p+=vec3(cos(a)*q*1.35,.5*q*3.2-q*q*3.4,sin(a)*q*.7);s=.13;}
 else if(aT.x<4.5){float q=fract(t*.22+r);p+=vec3(q*q*1.6*uVento+sin(t+r*9.)*.1,q*2.6,0.);s=.35+q*.55;vA=(1.-q)*.8*uFum;}
 else if(aT.x<5.5){float q=fract(p.y/14.-t*.1*(.6+r*.8));p.y=q*14.;p.x+=mod(sin(t*.6+r*50.)*.9+(1.-q)*3.*(uVento-.4)*2.,uLar);s=.13+r*.12;vA=step(r,uNeve);}
 else if(aT.x>6.5){float T=t*.3+p.x*.37,n=floor(T),q=fract(T),k=max(0.,q-.22)/.78,g=1.-exp(-5.*k),R=(2.4+2.2*rn(vec2(n,p.x+4.)))*p.z*g*(uAsp.x<.8?1.:1.35);vec3 c=vec3(uFogoL.x+(rn(vec2(n,p.x))-.5)*(uAsp.x<.8?15.:36.),uFogoL.y+rn(vec2(p.x,n))*3.5,uFogoL.z);float h=floor(rn(vec2(n*3.,p.x))*5.);vC=h<1.?vec3(1.,.83,.36):h<2.?vec3(1.,.5,.62):h<3.?vec3(.5,.85,1.):h<4.?vec3(.6,1.,.6):vec3(.8,.62,1.);
  if(q<.22){p=c-vec3(0.,(1.-q/.22)*9.+r*1.4,0.);vA=step(p.z,9.)*step(r,.16)*.8;s=.16;}else{p=c+vec3(cos(position.y)*R,sin(position.y)*R-k*k*2.6,0.);vA=(1.-smoothstep(.45,1.,k))*(.75+.25*sin(t*14.+r*60.)*step(.4,k));s=.26;}vA*=uFogo;}
 else{float q=fract(r*7.+t*.05*(.5+r));p+=vec3(sin(t*.4+r*40.)*.8,q*6.,cos(t*.3+r*20.)*.8);s=.16+r*.14;vA=sin(q*3.14)*(.6+.4*sin(t*2.+r*50.));}
 vA*=uPronto;vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=vA<.01?0.:max(1.5,s*uPx/-v.z);}`,fragmentShader:`varying vec2 vT;varying vec3 vC;varying float vA;uniform vec3 uCor,uPet;void main(){if(vA<.01)discard;vec2 q=gl_PointCoord-.5;float d=length(q)*2.;
 if(vT.x<.5){float a=pow(max(0.,1.-d),2.4)*.62*vA;gl_FragColor=vec4(vec3(1.,.76,.4)*a,0.);}else if(vT.x<1.5){float a=(step(d,.32)+.35*pow(max(0.,1.-d),2.))*vA;gl_FragColor=vec4(vec3(.86,1.,.5)*a,0.);}
 else if(vT.x<2.5)gl_FragColor=vec4(uPet*uCor,1.)*vA;else if(vT.x<3.5)gl_FragColor=vec4(vec3(.9,.97,1.)*max(uCor,vec3(.6)),1.)*vA;else if(vT.x<4.5)gl_FragColor=vec4(vec3(1.)*uCor,1.)*vA;else if(vT.x<5.5)gl_FragColor=vec4(vec3(1.)*max(uCor,vec3(.72)),1.)*vA;else if(vT.x>6.5)gl_FragColor=vec4(vC*vA,vA*.3);
 else{float a=(step(d,.4)+.4*max(0.,1.-d))*vA;vec3 c=vT.y<.34?vec3(.5,.88,1.):vT.y<.67?vec3(.75,.6,1.):vec3(.55,1.,.78);gl_FragColor=vec4(c*a,0.);}}`}));return l.frustumCulled=!1,l.renderOrder=6,l.v=a,l}function ud(i,e,t,n=420){let s=[],r=[];for(let c=0;c<n;c++){let u=Math.random()*(e+8)-4,f=Math.random()*18,d=Math.random()*(t+8)-4,h=Math.random();s.push(u,f,d,u,f,d),r.push(0,h,1,h)}let a=new gt;a.setAttribute("position",new Ye(s,3)),a.setAttribute("aP",new Ye(r,2));let l={...i,uQ:{value:0}},o=new gr(a,new _t({uniforms:l,transparent:!0,depthWrite:!1,vertexShader:"attribute vec2 aP;uniform float uTempo,uVento,uQ;varying float vA;void main(){vec3 p=position;float l=.9+aP.y*.7;p.y=mod(p.y-uTempo*(17.+aP.y*7.),18.)+aP.x*l;p.x+=(p.y-6.)*-.12*(uVento*uVento);vA=step(aP.y,uQ)*(.25+.5*aP.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying float vA;uniform vec3 uCor;void main(){if(vA<.01)discard;gl_FragColor=vec4(mix(vec3(.75,.86,1.),uCor,.25),vA);}"}));return o.frustumCulled=!1,o.renderOrder=7,o.v=l,o}function qs(){let i=document.createElement("canvas");i.width=9,i.height=8;let e=i.getContext("2d");[".##.##.","#######","#######",".#####.","..###..","...#..."].forEach((a,l)=>[...a].forEach((o,c)=>{o==="#"&&(e.fillStyle=(c===1||c===2)&&l===1?"#ffd3dc":"#ff5f7c",e.fillRect(c+1,l+1,1,1))}));let t=new Vn(i);t.magFilter=Mt,t.generateMipmaps=!1,t.minFilter=Ft;let n=new mr(new bs({map:t,transparent:!0,depthTest:!1,toneMapped:!1}));n.visible=!1,n.renderOrder=8;let s=-9,r=null;return n.de=(a,l)=>{s=l,r=a},n.anda=(a,l=1)=>{let o=a-s;if(n.visible=!!r&&o<1.3&&o>=0,!n.visible)return;n.position.set(r.x,r.y+1.9*l+o*1.1,r.z);let c=(o<.2?o*5:1)*l;n.scale.set(.85*c,.76*c,1),n.material.opacity=o>.8?1-(o-.8)*2:1},n}var Yi=2,Nn=2,ia=40,sa=38,Ll=[22,24.62],hd={primavera:["#ffb8d1",1],verao:["#d8f0a0",.12],outono:["#e8923c",1],inverno:["#ffffff",0]},Su={sol:{},chuva:{cinza:.85,chuva:.55,vento:1.25,acende:.75},neve:{cinza:.22,neve:.75,vento:.8,acende:.25,cor:"#dfe8f6",ceu:"#b4c6da",ceu2:"#eef4f9"},bravo:{cinza:1,chuva:1,vento:2.3,acende:.9,cor:"#5d6d94",ceu:"#39445f",ceu2:"#6f7f9c"}};function fd(i){let e,t,n,s,r,a,l,o,c,u,f,d,h=[],p="primavera",_={},m=null,x=13.5,w=null,T="sol",b={cinza:0,chuva:0,neve:0,vento:1,acende:0},E=Su.sol,y=[-1,-1,1,1],g=0,M=6,L=null,P=0,N=0,D=null,C=null,I=0,z=0,J=-9,k=.05,$=new O,G=new O,F=new O,U=new O,X=new O,ne=new O(22,0,23),V=[[22,29],[17,36.5],[6.5,28],[7,21],[13,24],[22,18.6],[22,12],[17,9.4],[22,8.2],[27,19.5],[33,21],[36.5,21],[36.5,28],[33,36.5],[22,37.5],[22,24.6]],ae=async(Q,Ce)=>{let[de,ve]=await Promise.all([an("praca-"+Q,1),Gs("praca-"+Q+"-chao")]),Te=oi(t,de,{w:ia,h:sa,inst:de.inst},ve,{dx:Yi,dz:Nn,cx:20,cz:22,raio:27,lado:{outono:6,inverno:7}[Q]||0,pronta:Ce,ganho:Q==="inverno"?1.13:1,atraso:(ie,W)=>W>23.5&&!Ce&&Q==="primavera"&&!_.primavera?.usada?.3:0,pocas:[[20,20,5,"#a9d0ff",.6],[18.4,15.3,3,"#ffb8a0",.9],[21.6,15.3,3,"#ffb8a0",.9],[20.6,6.6,5.5,"#ffc987"],[16.5,5,3.4,"#ffb066"]]});return Te.D=de,Te.G.position.set(0,0,0),Te},pe=(Q,Ce)=>[Q-Yi,Ce-Nn];return{secoes:["topo","mergulho","cidade","dia"],get cam(){return s},lugares:()=>h,livre:Q=>D=Q,estado:()=>({hora:x,tempo:T,estacao:p}),async carrega(){let[Q]=await Promise.all([an("gente"),document.fonts?Promise.race([document.fonts.load("800 92px Grandstander").catch(()=>0),new Promise(ve=>setTimeout(ve,1500))]):0]);e=sd(i,Q),this.ap=e,await new Promise(ve=>setTimeout(ve)),t=Mi(),t.uOrig.value.set(...pe(...Ll)),n=new Yt,s=new Pt(30,1,.3,260),n.add(Ws(t),Xs(t,[[-8,-9,32,9],[44,-10,28,10],[20,-14,38,13],[-6,13,-18,11],[41,17,-22,13],[11,21,-26,10],[56,6,-12,9],[-20,4,-2,9],[28,-7,44,6],[4,-8,42,7]])),_.primavera=r=await ae("primavera"),_.primavera.usada=1,h=[...r.D.lug,["fonte",20,24,2.6,23,0]],n.add(r.G);let Ce=[...r.D.livre];l=Nl(Array.from({length:sa},(ve,Te)=>Ce.slice((Te+Nn)*44+Yi,(Te+Nn)*44+Yi+ia).join("")).join(""),ia,sa),a=wi(t,Q,["s1","tm4","s4","f5","tv1","n2","oF","s2","t4","f3","n5","tv5","oM","bbM","gato0","gato2","cao0","cao3","pomba","pomba","pomba","pomba","gaivota","gaivota","gaivota","papagaio0","barquinho","bike","k3","balao"],{luz:r.U.uLuz,reg:r.U.uReg,fino:{gaivota:2,pomba:3,bike:3,papagaio0:3}}),o=a.atores[0],a.eu=o,[o.x,o.z]=pe(...Ll),a.atores.forEach((ve,Te)=>{if(Te&&(ve.livre=Te<18,ve.livre)){let ie=l.perto(4+St(Te,1)*32,6+St(Te,2)*30)||[20,20];ve.x=ie[0]+.5,ve.z=ie[1]+.7,ve.espera=St(Te,3)*3,ve.vel=Te>13?1.9:1+St(Te,4)*.7}}),c=qs();let de=[];for(let ve of r.postes)de.push([...ve,0]);for(let ve=0;ve<46;ve++)de.push([2+Math.random()*36,.6+Math.random()*2.2,2+Math.random()*34,1]);for(let ve=0;ve<80;ve++)de.push([Math.random()*40,Math.random()*9,Math.random()*38,2]);for(let ve=0;ve<36;ve++)de.push([20,2.6,19.4,3]);for(let ve of h)if(/^(h\d|eu)$/.test(ve[0]))for(let Te=0;Te<4;Te++)de.push([ve[2]-2.7,ve[3]-.2,ve[4]-3,4]);for(let ve=0;ve<340;ve++)de.push([Math.random()*46-3,Math.random()*14,Math.random()*44-3,5]);for(let ve=0;ve<5;ve++)for(let Te=0;Te<64;Te++)de.push([ve,Te/32*Math.PI+Te%3*.05,[1,.74,.45][Te%3],7]);u=Ai(t,de),f=ud(t,ia,sa),f.position.y=u.position.y=0,n.add(a.malha,a.sombra,c,u,f),this.G=a},mede(Q){e?.mede(Q),s&&(s.aspect=Q.W/Q.H,s.fov=s.aspect<.8?36:28,s.updateProjectionMatrix(),t.uPx.value=Q.H*Q.dpr/2/Math.tan(s.fov*Math.PI/360),t.uAsp.value.set(s.aspect,1))},controle(Q,Ce,de){if(Q==="hora")w=Ce==null||Ce===""?null:+Ce;else if(Q==="tempo"||Q==="estacao")hd[Ce]?(this.muda(Ce,de),Q==="tempo"&&(T="sol")):Su[Ce]&&(T=Ce,Ce==="neve"?this.muda("inverno",de):Ce==="sol"&&p==="inverno"&&this.muda("primavera",de)),E=Su[T];else return!1;return!0},async muda(Q,Ce){if(Q===p&&!m)return;p=Q;let de=_[Q]??(_[Q]=await ae(Q));p!==Q||de===r||(m&&(m.de.G.parent&&n.remove(m.de.G),Ee(r)),n.add(de.G),m={de:r,t:Ce.vivo?0:1},r=de,de.U.uMonta.value=0,de.U.uFora.value=0,de.U.uRaio.value=0,de.U.uBuraco.value=-1,Ce.pinta(120),a.malha.material.uniforms.uLuz.value=de.U.uLuz.value)},anda(Q){let Ce=Q.sec,{t:de,dt:ve,vivo:Te,quieto:ie}=Q,W=Ce.mergulho,Y=Ce.topo,j=W?W.m>0?.04+.66*W.m:Y?.04*rt(-Y.top/Y.h):.04:Y&&Y.top+Y.h>Q.vh*.5?0:.7;ie&&(j=j<.3?0:.7),Q.P=j;let re=wt(.36,.68,j),Ne=Ce.dia,De=Ne?.l||0,Ge=Ne?wt(Q.vh*.7,0,Ne.top):0;t.uTempo.value=de;let et=rt((j-.36)/.3);if(m){m.t+=ve/1.7;let Ae=rt(m.t);r.U.uMonta.value=Ae*1.02,r.U.uRaio.value=Ae*36,m.de.U.uFora.value=Ae*1.02,m.de.U.uBuraco.value=Ae*36,Ae>=1&&(n.remove(m.de.G),Ee(r),m=null)}else r.U.uMonta.value=et;t.uOnda.value=j>=.7?99:wt(.37,.6,j)*44,t.uNev.value=.16*re,u.v.uPronto.value=wt(.6,.68,j);let it=w??(ie?13.5:pt(13.5,20.8,Ne?Ne.curta?wt(1,10,Ne.visto):wt(.12,.72,De):0));x+=(it-x)*(Te?Math.min(1,ve*7):1),Math.abs(it-x)<.01&&(x=it);let H=Te?Math.min(1,ve*1.8):1;for(let Ae of["cinza","chuva","neve","acende"])b[Ae]+=((E[Ae]||0)-b[Ae])*H;b.vento+=((E.vento||1)-b.vento)*H;for(let Ae of["cor","ceu","ceu2"])b[Ae]=E[Ae]||(b.cinza>.05?b[Ae]:void 0);let at=Hs(t,x,b);T==="bravo"&&Te&&(de>M&&(M=de+4.5+Math.random()*5,g=1),g*=Math.pow(.02,ve),g>.02&&(t.uCor.value.addScalar(g*.55),t.uCeu1.value.addScalar(g*.3),t.uCeu2.value.addScalar(g*.3))),t.uVento.value=b.vento,t.uMolhado.value=b.chuva,f.v.uQ.value=b.chuva,f.visible=b.chuva>.02,u.v.uNeve.value=b.neve,u.v.uFogo.value=j>=.68&&Te&&T==="sol"?wt(19.5,20.3,x):0,u.v.uFogoL.value.set(Q.W/Q.H<.8?ne.x*.4+12:22,Q.W/Q.H<.8?5:3.5,Q.W/Q.H<.8?1:-9);let he=hd[p];u.v.uPet.value.set(...ai(he[0])),u.v.uPetN.value=he[1]*(1-b.chuva);let ge=[Math.round(x*10)/10,T,p,at>.3].join();ge!==C&&(C=ge,Q.avisa("estado",{hora:x,tempo:T,estacao:p,noite:at>.3||b.cinza>.7,auto:w===null}));let Z=j>.62&&!ie;if(o.anda=!1,o.sombra=1,!Z)j<.5&&([o.x,o.z]=pe(...Ll),o.rota=null,N=0,o.espera=1);else if(de>(o.feliz||0)){if(o.rota?.length)na(o,ve,L?4:2.6)&&(L?(L.ao?.(),L=null,o.espera=7):o.espera=.7);else if((o.espera-=ve)<0){let Ae=pe(...V[N++%V.length]);o.rota=l.rota(o.x,o.z,...Ae)}}let ye=T==="bravo";for(let Ae of a.atores)if(Ae.anda&&(Ae.anda=Ae===o),Ae!==o&&Ae.livre){if(!(!Te||de<(Ae.feliz||0))){if(Ae.rota?.length)na(Ae,ve,Ae.vel*(ye?2.2:1));else if((Ae.espera-=ve)<0){Ae.espera=ye?.2:.6+Math.random()*3.5;let st=[Ae.x+(Math.random()-.5)*18,Ae.z+(Math.random()-.5)*16];Ae.rota=l.rota(Ae.x,Ae.z,rt(st[0],1,38),rt(st[1],1,36)).slice(0,22)}}let Ve=rt((r.U.uMonta.value*1.25-.7-Ae.i*.012)*6);Ae.ve=(m?1:Ve)>0;let Be=m?1:Ve<1?Math.sin(Ve*2.2)*1.2:1;Ae.sx=Ae.sy=Be*(1+.32*re),Ae.i>13?(Ae.espelha=1,Ae.q=0,Ae.ry=0,Ae.alto=de<(Ae.feliz||0)?Math.abs(Math.sin((Ae.feliz-de)*7))*.5:Ae.anda?Math.abs(Math.sin(de*9+Ae.i))*.1:0,Ae.sombra=1.1):Zn(Ae,de,de<(Ae.feliz||0)&&Ae.feliz)}a.V.uBorda.value=j>.55?1:0,Zn(o,de,de<(o.feliz||0)&&o.feliz,re),o.sx=o.sy=1.12+.36*re,me(de,ve,re,ye),c.anda(de),j<.42&&e.anda(Q);let ce=s.aspect<.8,xe=Math.tan(s.fov*Math.PI/360);Q.fre=j<.42&&Q.janela,Q.fre&&(y=Q.janela);let[R,S,K,_e]=y,oe=.07/((_e-S)/42*xe),[Me,Pe]=pe(...Ll);$.set(Me-(R+K)/2*oe*xe*s.aspect,.56-(S+16*(_e-S)/42)*oe*xe,Pe+oe+.2);let ue=Ce.cidade,fe=Ce.dia,Ie=ce?pt(ue?.c||0,fe?.c||0,Ge)*wt(.42,.7,j):0,He=ce?pt(ue?.f||1,fe?.f||1,Ge):1,B=ce?pt(16.5,20,Ge):54,le=Math.max(B/2/(xe*s.aspect),(ce?pt(20,30,Ge)/pt(1,He,wt(.42,.7,j)):36)/2/xe),be=ce?pt(.7,.8,Ge):.6,Re=Ce.cidade?.l||0,Le=(ie?.1:pt(-.3,.2,(rt((j-.5)*5)+Re+De)/3)+Math.sin(de*.15)*.02)*(ce?.7:1)+z*(1-Ge),Oe=0;if(k=B/Q.W,!Q.toque&&(de-J>5||L)){let Ae=Math.pow(.5,ve);I*=Ae,z*=Ae}Q.encaixa(s,Ie);let Je=1-Math.pow(.25,ve);j<.6&&ne.set(20,0,21.5),ne.x+=(rt(o.x,9,31)-ne.x)*Je,ne.z+=(rt(o.z-1,10,30)-ne.z)*Je;let we=ce?1-Ge:.12;F.set(pt(20,ne.x,we),2.6+Oe,pt(ce?20.5:19.5,ne.z+(ce?1:0),we)),G.set(F.x+Math.sin(Le)*Math.cos(be)*le,F.y+Math.sin(be)*le,F.z+Math.cos(Le)*Math.cos(be)*le),ce&&(I=rt(F.x+I*(1-Ge),7,33)-F.x,F.x+=I,G.x+=I),s.position.copy($).lerp(G,re*re*(re*.35+.65)),s.lookAt(X.set($.x,$.y,$.z-oe).lerp(F,wt(0,.7,re))),D&&(s.position.set(...D.p),s.lookAt(...D.l));{let Ae=a.atores[29];if(Ae.ve=!ce&&re>.9&&T!=="bravo",Ae.ve){s.updateMatrixWorld();let Ve=Q.ponto(.4+.52*(.5-.5*Math.cos(de*.035+1)),.24+Math.sin(de*.4)*.008,100,s);Ae.x=Ve.x,Ae.y=Ve.y,Ae.z=Ve.z,Ae.sx=Ae.sy=2,Ae.ry=Le,Ae.sombra=0}a.grava()}},desenha(Q){let Ce=Q.P,de=Q.fre,[ve,Te,ie,W]=Q.fresta;if(Ce<.42&&e.fundoDe(Q),Ce>.24){if(i.clearDepth(),de){let Y=(rt(de[0],-1,1)+1)/2*Q.W,j=Math.max(Te,(rt(de[1],-1,1)+1)/2*Q.H),re=Math.min(Te+W,(rt(de[3],-1,1)+1)/2*Q.H);i.setScissor(Y,j,(rt(de[2],-1,1)+1)/2*Q.W-Y,Math.max(0,re-j))}i.render(n,s),i.setScissor(ve,Te,ie,W),i.clearDepth()}Ce<.42&&e.desenha(Q)},baixo(Q,Ce){Ce.P<.2&&e.baixo(Q,Ce),P=x},move(Q,Ce,de){if(de.P<.2)return e.move(Q,Ce,de);let ve=Q.clientX-de.toque.x0;de.toque.sec==="dia"&&Math.abs(ve)>8?w=rt(P+ve/Math.min(de.W,700)*15,6,22):de.toque.sec!=="dia"&&de.P>.62&&(J=de.t,de.W/de.H<.8?I-=Ce*k:z=rt(z-Ce*.0035,-.6,.6))},solta(Q,Ce){e&&e.solta(Q,Ce)},toque(Q,Ce,de){if(Ce.P<.2)return e.toque(Q,Ce,de);if(Ce.P<.62)return;let ve=Ce.mira(Q,s).ray,Te=ve.origin,ie=ve.direction,W=null,Y=1.2;for(let at of a.atores){if(!at.livre&&at!==o)continue;let he=ve.distanceToPoint(U.set(at.x,.8,at.z));he<Y&&(Y=he,W=at)}if(W===o){o.feliz=Ce.t+1.3,c.de(o,Ce.t);return}let j=null,re=-1;for(let at of h){let[he,ge,Z,ye,ce]=at,xe=(ce-Nn-Te.z)/ie.z,R=Te.x+ie.x*xe+Yi,S=Te.y+ie.y*xe;xe>0&&R>ge-.2&&R<Z+.2&&S>-.2&&S<ye+.3&&ce>re&&(j=at,re=ce)}if(W&&(Y<.75||!j||W.z+Nn>re-.5)){W.rota=null,W.espera=6;let at=Ce.t;L={ao(){let he=t.uTempo.value;o.feliz=W.feliz=he+1.4,c.de(W,he),Ce.avisa("oi",{quem:W.nome})}},o.rota=l.rota(o.x,o.z,W.x+(o.x<W.x?-1.2:1.2),W.z),o.rota.length||(L.ao(),L=null);return}if(j){let at=(j[1]+j[2])/2-Yi;t.uToque.value.set(at,j[4]-Nn-(j[3]>3?.94:.2),Ce.t,.9),L={ao(){Ce.avisa("lugar",{id:j[0],chegou:!0,...Ce.naTela(at,j[3],j[4]-Nn,s)})}},o.rota=l.rota(o.x,o.z,at,j[4]-Nn+.6),Ce.avisa("lugar",{id:j[0],chegou:!1,...Ce.naTela(at,j[3],j[4]-Nn,s)});return}let Ne=null,De=-Te.y/ie.y,Ge=Te.x+ie.x*De,et=Te.z+ie.z*De,it=Ge+Yi,H=et+Nn;((it-10)/6.8)**2+((H-8.5)/4.8)**2<1?Ne="lago":it>24&&it<41&&H>3&&H<15?Ne="bosque":it>28.8&&it<31.2&&H>31.8&&H<35.2&&(Ne="canteiro"),Ne&&Ce.avisa("lugar",{id:Ne,chegou:!1,x:Q.clientX,y:Q.clientY}),!(De<0||Ge<0||et<0||Ge>ia||et>sa)&&(t.uToque.value.set(Ge,et,Ce.t,1.6),L={},o.rota=l.rota(o.x,o.z,Ge,et))}};function Ee(Q){Q.U.uMonta.value=1,Q.U.uFora.value=0,Q.U.uRaio.value=999,Q.U.uBuraco.value=-1}function me(Q,Ce,de,ve){let Te=a.atores,ie=de>.75;for(let W=18;W<Te.length;W++){let Y=Te[W];Y.ve=ie,Y.q=0}for(let W=18;W<22;W++){let Y=Te[W],j=St(W,5),re=(Q*.06+j)%1,Ne=re>.8||ve;if(Y.x=13+W*1.1%5+(W-18)*3.2+Math.sin(Q*.3+W)*.4,Y.z=16.4+St(W,6)*3,Y.sx=Y.sy=1.1,Ne){let De=ve?1:(re-.8)/.2;Y.y=Math.sin(De*3.14)*5,Y.x+=Math.sin(De*6.28)*6,Y.sy=.7+.5*Math.abs(Math.sin(Q*16))}else Y.y=0,Y.alto=0,Y.ry=Math.sin(Q*3+W*2)>.6?.6:0;Y.sombra=.7}for(let W=22;W<25;W++){let Y=Te[W],j=(Q*(.028+W*.0011)+St(W,1))%1,re=W%2?1:-1;Y.x=20+re*(j*76-38),Y.z=8+W%3*8+Math.sin(j*9)*3,Y.y=9+Math.sin(Q*.7+W)*.7,Y.sx=1.3,Y.espelha=1,Y.vira=re,Y.sy=1.3*(.75+.35*Math.sin(Q*9+W*2)),Y.sombra=0}{let W=Te[25],Y=Q*.35;W.x=26+Math.sin(Y)*7,W.z=26+Math.cos(Y*.8)*5,W.y=4.2+Math.sin(Y*2.3)*.6,W.sy=1.1*(.8+.3*Math.sin(Q*14)),W.sx=1.1,W.espelha=1,W.vira=Math.cos(Y)>0?1:-1,W.sombra=0}{let W=Te[26],Y=Q*.12;W.x=8+Math.cos(Y)*3.4,W.z=6.6+Math.sin(Y)*1.7,W.y=.02+Math.sin(Q*1.6)*.05,W.espelha=1,W.vira=Math.sin(Y)>0?-1:1,W.ry=Math.sin(Q*1.3)*.05,W.sombra=0}{let W=Te[27],Y=Te[28],j=Q*.05%2,re=j<1?1:-1,Ne=j<1?j:2-j;W.x=Y.x=3+Ne*34,W.z=34.9,Y.z=34.75,W.espelha=Y.espelha=1,W.vira=Y.vira=re,W.sx=W.sy=1.35,Y.sx=Y.sy=1.2,W.y=0,Y.y=.42+Math.abs(Math.sin(Q*8))*.04,Y.q=Math.floor(Q*6)%2,Y.x-=re*.15,W.sombra=1.6,Y.sombra=0}}}var Et=14,Ct=7.5,Rt=6.4,Lv=[["estante",.3,1,0,12],["sofa",2,1.4,0,16],["poltrona",4.9,1.4,0,14],["rack",6.8,1.1,0,12],["abajur",9.6,1,0,8],["planta",10.8,1,0,8],["geladeira",12.4,1.2,0,16],["tapetao",4.6,5.6,0,0],["centro",5.3,4.4,0,14],["quadro",7.6,0,3.7,2],["relogio",10.2,0,3.9,2],["criado",.4,4.6,0,12],["bau",12.3,4.4,0,12]],Dv=[["plantag0",.1,1,0,10],["sofamod2",1.5,1.5,0,16],["barraled0",5.3,.9,0,5,"#ff9fd0"],["aquagig0",6.4,1.3,0,16,"#6fd0ff"],["fliper0",9,1.2,0,16,"#7fa8ff"],["fliper2",10.2,1.2,0,16,"#8fffb0"],["fliper3",11.4,1.2,0,16,"#ffd070"],["juke",12.6,1.1,0,12,"#ff8f6f"],["tapeteg4",1.6,4.5,0,0],["pista0",6.2,4.7,0,0,"#ff8fe0"],["pinball0",11.4,3.9,0,20,"#ffb0d0"],["pinball2",12.6,3.9,0,20,"#ffb0d0"],["dj0",9,3.1,0,12,"#b48fff"],["lava1",5.4,2.1,0,7,"#ff6f7f"],["lava2",5.4,3,0,7,"#7fff9f"],["abajurg3",.2,6.6,0,9,"#ffd9a0"],["planeta0",12.7,5.6,0,9,"#8fb0ff"],["tenisv0",.15,2.6,0,14,"#ffffff"],["arpufe1",3.6,6.4,0,12],["arpufe4",5,6.6,0,12],["gato0",11.4,6.6,0,8],["pipoca0",10,4.7,0,12,"#ffd0a0"],["doces0",12.7,7.1,0,12],["cauda0",.15,4.7,0,16],["guitarra0",2.7,3,0,5],["microfone0",3.9,3.4,0,4],["neonp4",5.7,0,4.2,2,"#ff7fd8",1],["neono5",8.7,0,3.9,2,"#b98fff",1],["neonr4",10,0,3.8,2,"#ff7fc8",1],["hexa0",11.2,0,4,2,"#9fd0ff",1],["skate10",.2,0,3.6,2],["skate12",.95,0,3.7,2],["skate13",1.7,0,3.6,2],["varal1",.4,.5,5.5,1,"#ffd9a0",1],["varal1",3,.5,5.6,1,"#ffd9a0",1],["varal1",8.6,.5,5.6,1,"#ffd9a0",1],["varal1",11.3,.5,5.5,1,"#ffd9a0",1],["globo0",3.1,3.4,5.6,8,"#ffffff",1]],bu=(i,e)=>{let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d");return[t,(s,r,a,l,o)=>{n.fillStyle=o,n.fillRect(s,r,a,l)},n]},ra="#33291f";function dd(i){let e=Et*16,t=Math.round(Rt*16),[n,s]=bu(e,t),r=f=>t-f;s(0,0,e,t,i?"#3a2f7a":"#f6e2c4");for(let f=0;f<e;f+=i?12:10)s(f,0,i?1:3,t,i?"#46399a":"#f0d6b2");if(i)for(let f=0;f<60;f++)s(St(f,1)*e|0,St(f,2)*(t-26)|0,f%5?1:2,f%5?1:2,f%3?"#7f6fe0":"#ffe9a8");s(0,0,e,4,i?"#241d52":"#fff8ec"),s(0,r(15),e,1,ra),s(0,r(14),e,14,i?"#241d52":"#fff8ec"),s(0,r(4),e,1,i?"#5a4bc0":"#d9c2a0");let a=36,l=22,o=52,c=44;if(s(a-3,l-3,o+6,c+6,ra),s(a-2,l-2,o+4,c+4,i?"#8a7ae0":"#fff8ec"),s(a,l,o,c,i?"#1b2558":"#8fd6f2"),i){for(let f=0;f<14;f++)s(a+St(f,7)*o|0,l+St(f,8)*20|0,1,1,"#fff");for(let f=0;f<7;f++){let d=10+St(f,3)*22|0;s(a+f*7.6|0,l+c-d,7,d,f%2?"#2f3f86":"#273474");for(let h=0;h<d-3;h+=4)for(let p=1;p<6;p+=3)St(f*9+h,p)>.35&&s((a+f*7.6|0)+p,l+c-d+2+h,2,2,"#ffe27a")}}else{s(a+34,l+6,9,9,"#fff0a8"),s(a+5,l+12,16,5,"#fff"),s(a+9,l+9,8,4,"#fff");for(let f=0;f<7;f++){let d=8+St(f,3)*14|0;s(a+f*7.6|0,l+c-d,7,d,f%2?"#7fb0dc":"#93bfe4")}}s(a+o/2-1,l,2,c,i?"#8a7ae0":"#fff8ec"),s(a,l+20,o,2,i?"#8a7ae0":"#fff8ec"),s(a-5,l+c+2,o+10,3,ra);let u=i?["#d8509f","#a83a7a"]:["#7fa3c8","#5f83ac"];for(let f of[a-9,a+o-3]){s(f-1,l-5,14,c+11,ra),s(f,l-4,12,c+9,u[0]);for(let d=2;d<12;d+=4)s(f+d,l-4,2,c+9,u[1])}return s(a-12,l-8,o+24,3,ra),n}function pd(i){let e=Et*16,t=Ct*16,[n,s]=bu(e,t);s(0,0,e,t,i?"#5b3f8a":"#d1914f");for(let r=0;r<t/10;r++){s(0,r*10,e,1,i?"#49316f":"#b97a3e");for(let a=r*37%46;a<e;a+=46)s(a,r*10,1,10,i?"#49316f":"#b97a3e");for(let a=0;a<9;a++)s(St(a,r)*e|0,r*10+2+(St(r,a)*6|0),6,1,i?"#664896":"#dba05f")}return n}function md(){let i,e,t,n,s,r,a,l,o,c,u=0,f=null,d=0,h=0,p=null,_=null,m=x=>{let w=[],T=[],b=[];for(let[E,y,g,M,L,P,N]of x){if(!n.moveis[E])continue;let[D,C,I]=n.moveis[E];w.push(D,Math.round(y*16),Math.round(M*16),Math.round((g||.14)*16)-0,L||1,L?0:1,N?9:0),P&&(b.push([y+C/32,Math.min(Ct-.2,(g||.2)+.7),M?3.4:2.9,P,M?.75:.95]),T.push([y+C/32,M+I/32,M?3.4:2.4,P,g<1.8?1:.35]))}return{inst:w,luzes:T,pocas:b}};return{secoes:["casa"],estado:()=>({casa:f??(u>.5?"sonhos":"comum")}),livre:x=>_=x,async carrega(){let[x,w]=await Promise.all([an("casa"),an("gente")]);n=x,i=Mi(),e=new Yt,t=new Pt(28,1,.3,200),i.uOrig.value.set(0,0),e.add(Ws(i),Xs(i,[[-9,-5,2,8],[24,-4,-2,9],[-10,9,-12,9],[22,11,-14,10],[7,13,-16,8],[4,-7,8,7],[19,-6,7,6]]));let T=m(Lv),b=m(Dv),E={cx:-1,cz:Ct/2,raio:Et+3.2,fundo:-.9,lado:5,semPorta:1};s=oi(i,n,{w:Et,h:Ct,inst:T.inst},pd(0),{...E,pronta:1}),await new Promise(U=>setTimeout(U)),r=oi(i,n,{w:Et,h:Ct,inst:b.inst},pd(1),{...E,pocas:b.pocas});for(let U of[s,r])U.U.uCen.value.set(-1,Ct/2);e.add(s.G,r.G);let y=8,[g,,M]=bu(Et*y,Math.round(Rt*y));M.fillStyle="#000",M.fillRect(0,0,g.width,g.height),M.globalCompositeOperation="lighten";for(let[U,X,ne,V,ae]of b.luzes){let pe=U*y,Ee=(Rt-X)*y,me=ne*y,Q=M.createRadialGradient(pe,Ee,0,pe,Ee,me);Q.addColorStop(0,V),Q.addColorStop(.4,V+"a8"),Q.addColorStop(1,V+"00"),M.globalAlpha=ae,M.fillStyle=Q,M.fillRect(pe-me,Ee-me,me*2,me*2)}let L=new gt,P=[],N=[],D=[],C=[],I=(U,X,ne)=>{let V=P.length/3;U.forEach(ae=>P.push(...ae)),X.forEach(ae=>N.push(...ae));for(let ae=0;ae<4;ae++)D.push(ne);C.push(V,V+1,V+2,V,V+2,V+3)},z=.32,J=-.9,k=[[0,1],[1,1],[1,0],[0,0]],$=Ct/Et;I([[0,0,0],[Et,0,0],[Et,Rt,0],[0,Rt,0]],k,0),I([[0,0,Ct],[0,0,0],[0,Rt,0],[0,Rt,Ct]],[[$,1],[0,1],[0,0],[$,0]],1),I([[Et,0,0],[Et,0,Ct],[Et,Rt,Ct],[Et,Rt,0]],[[1,1],[1-$,1],[1-$,0],[1,0]],2);for(let[U,X]of[[-z,0],[Et,Et+z]])I([[U,J,Ct],[X,J,Ct],[X,Rt,Ct],[U,Rt,Ct]],k,3),I([[U,Rt,Ct],[X,Rt,Ct],[X,Rt,-z],[U,Rt,-z]],k,4);I([[0,Rt,0],[Et,Rt,0],[Et,Rt,-z],[0,Rt,-z]],k,4),I([[-z,J,-z],[-z,J,Ct],[-z,Rt,Ct],[-z,Rt,-z]],k,5),I([[Et+z,J,Ct],[Et+z,J,-z],[Et+z,Rt,-z],[Et+z,Rt,Ct]],k,5),L.setAttribute("position",new Ye(P,3)),L.setAttribute("uv",new Ye(N,2)),L.setAttribute("aF",new Ye(D,1)),L.setIndex(C),a=new nt(L,new _t({uniforms:{...i,uP0:{value:dn(dd(0))},uP1:{value:dn(dd(1))},uGl:{value:dn(g)},uK:{value:0},uS:{value:new Se(Et*16,Math.round(Rt*16))}},vertexShader:"attribute float aF;varying vec2 vU;varying vec3 vW;varying float vF;void main(){vU=uv;vF=aF;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU;varying vec3 vW;varying float vF;uniform sampler2D uP0,uP1,uGl;uniform vec2 uS;uniform float uK,uNoite,uTempo;uniform vec3 uCor;${Si}
 void main(){vec3 c;float k=floor(vF+.5);if(k>2.5){c=k>4.5?vec3(.86,.5,.36):vec3(1.,.97,.92);if(k>4.5){vec2 q=floor(vec2(vW.z+floor(vW.y*3.)*.4,vW.y*3.)*vec2(1.4,1.));c*=.92+.12*rnd(q);}gl_FragColor=vec4(c*max(uCor,vec3(.42,.4,.62))*(k<3.5?1.:k<4.5?1.05:.7),1.);return;}
 float d=length(vec2(vW.x+1.,vW.z-3.75))+(rnd(floor(vW.xy*2.+vW.z*2.))-.5)*1.4;float s=k<.5?1.:k<1.5?.86:.78;s*=mix(.82,1.,smoothstep(0.,.8,vW.y));vec3 a=pix(uP0,vU,uS).rgb,b=pix(uP1,vU,uS).rgb;vec3 g=texture2D(uGl,vU).rgb*(k<.5?1.:.55)*(1.+.05*sin(uTempo*3.));
 c=d<uK?max(b*vec3(.68,.6,.95)*s,b*g*1.25)+g*g*.32:a*s*uCor;if(d<uK&&k<.5&&b.r>.95&&b.g>.8&&b.b<.7)c=max(c,b);c+=vec3(1.,.95,.75)*.5*smoothstep(.5,0.,abs(d-uK))*step(.1,uK)*step(uK,18.);gl_FragColor=vec4(c,1.);}`})),e.add(a),l=wi(i,w,["s1","tm4","n2","f5","s4","k3","gato0","cao0","papagaio0"],{luz:r.U.uLuz,reg:r.U.uReg,fino:{papagaio0:3}});let G=[[6.6,6.1],[6,4.1],[7.45,3.6],[8.9,4],[7.6,5.1],[3.4,1.75],[2.9,5.7],[9.4,6.7],[12,6.65]];l.atores.forEach((U,X)=>{[U.x,U.z]=G[X],U.sx=U.sy=1.3}),o=qs();let F=[];for(let U=0;U<40;U++)F.push([Math.random()*Et,.3+Math.random()*1.5,.5+Math.random()*(Ct-1),6]);c=Ai(i,F),e.add(l.malha,l.sombra,o,c)},mede(x){t&&(t.aspect=x.W/x.H,t.fov=t.aspect<.8?34:26,t.updateProjectionMatrix(),i.uPx.value=x.H*x.dpr/2/Math.tan(t.fov*Math.PI/360),i.uAsp.value.set(t.aspect,1))},controle(x,w){return x!=="casa"?!1:(this.vista&&(f=w==null?null:["sonhos","loja","montada","1","true"].includes(String(w))?"sonhos":"comum"),!0)},anda(x){let w=x.sec.casa,{t:T,dt:b,vivo:E}=x;this.vista=!0,i.uTempo.value=T;let y=f?+(f==="sonhos"):(w.curta?w.visto>1.8:w.l>.38)?1:0;u=E?u+rt(y-u,-b/3.4,b/3.4):y,s.U.uFora.value=u*1.02,r.U.uMonta.value=wt(0,1,u)*0+u*1.02;let g=u*20.5;s.U.uBuraco.value=u>0?g:-1,r.U.uRaio.value=u>=1?999:g,a.material.uniforms.uK.value=u>=1?99:g-.2,s.G.visible=u<1,r.G.visible=u>0,Hs(i,pt(13.5,21,u)),i.uNoite.value=u,i.uCor.value.set(1,.965,.89).lerp(new O(.7,.62,.92),u),i.uForca.value=.28,i.uSomb.value.set(.25,-.3),i.uSol.value=0,c.v.uPronto.value=u;let L=[f??(u>.5?"sonhos":"comum")].join();L!==p&&(p=L,x.avisa("estado",{casa:L}));let P=l.atores,N=u>.7;P.forEach((X,ne)=>{X.anda=!1;let V=ne===0||ne===6?1:rt((u*1.02*1.25-.35-ne*.07)*5);X.ve=V>0;let ae=(ne>0&&ne<5?1.12:1.3)*(V<1?Math.sin(V*2.2)*1.2:1);if(X.sx=X.sy=ae,ne>5){X.q=0,X.alto=ne===7&&N?Math.abs(Math.sin(T*5))*.15:0,X.ry=.15*Math.sin(T*.8+ne),ne===8&&(X.y=2.35,X.ve=u>.9);return}if(ne>0&&ne<5||ne===0&&N&&E&&!X.feliz2){let pe=T*3+ne*1.3;if(ne===0){let Ee=T*.35%6.28;X.x=6.9+Math.cos(Ee)*2.6,X.z=5.3+Math.sin(Ee)*.6,X.vira=Math.sin(Ee)>0?-1:1,X.anda=!0,Zn(X,T,T<(X.feliz||0)&&X.feliz)}else X.q=Math.floor(pe)%2+2,X.alto=Math.abs(Math.sin(pe*1.57))*.38,X.vira=Math.floor(pe/4)%2?1:-1,X.ry=X.vira*.35}else ne===0&&(X.x=6.6,X.z=6.2),Zn(X,T,T<(X.feliz||0)&&X.feliz),ne===5&&(X.y=.9);X.sx=X.sy=ae}),N||(P[0].y=0),l.grava(),o.anda(T,.9),x.toque||(d+=h,h*=.92,d*=.985),d=rt(d,-.75,.75);let D=t.aspect<.8,C=Math.tan(t.fov*Math.PI/360),I=D?w.curta?-3+6*(.5-.5*Math.cos(Math.max(0,w.visto-.8)*.42)):pt(-3,3,wt(0,.38,w.l)-wt(.38,.5,w.l)+wt(.5,1,w.l)):0;x.encaixa(t,w.c);let z=D?8.8:24.6,J=Math.max(z/2/(C*t.aspect),(D?7.6/w.f:11.5)/2/C),k=d+Math.sin(T*.2)*.05-.06+(x.quieto?.1:0),$=D?.5:.43,G=Et/2+I-(D?0:3.5),F=D?2.6:2.7,U=Ct*.45;t.position.set(G+Math.sin(k)*Math.cos($)*J,F+Math.sin($)*J,U+Math.cos(k)*Math.cos($)*J),t.lookAt(G,F,U),_&&(t.position.set(..._.p),t.lookAt(..._.l))},desenha:x=>x.R.render(e,t),move(x,w){h=-w*.005,d+=h},toque(x,w){let T=w.mira(x,t).ray,b=new O,E=null,y=.9;for(let C of l.atores){if(!C.ve)continue;let I=T.distanceToPoint(b.set(C.x,C.y+.7,C.z));I<y&&(y=I,E=C)}if(E){E.feliz=w.t+1.3,o.de(E,w.t);return}let g=T.origin,M=T.direction,L=u>.5?r:s,P=-(g.y-.8)/M.y,N=g.x+M.x*P,D=g.z+M.z*P;L.U.uToque.value.set(rt(N,0,Et),rt(D,.3,Ct),w.t,1.3)}}}var li=[["praia","praia",1,14,28,64],["montanha","montanha",2,10.5,31,74],["coqueiros","ilhas",1,15.4,26,41],["vulcao","ilhas",3,17.9,27,41],["flores","ilhas",0,13.5,25,39],["gelada","ilhas",2,9,27,43],["piratas","ilhas",1,17,28,43],["estrelas","ilhas",1,19.3,28,43],["ilhota","ilhas",1,16.4,19,30]],Uv=i=>i===3?-9:i===10?.04:i===11?.9:.5;function gd(){let i,e,t,n,s=[],r=0,a=0,l=-1,o=0,c=0,u=14,f,d,h,p=-1,_,m=0,x=4,w=null,T,b=E=>[E?E*54:-18,E===1?-16:Math.sin(E*1.7)*9];return{secoes:["mundo"],estado:()=>({ilha:li[p]?.[0]}),livre:E=>w=E,async carrega(){let[E,y,g,M,...L]=await Promise.all([an("gente"),an("praia",1),an("montanha",1),an("ilhas",1),...li.map(C=>Gs("ilha-"+C[0]))]);i=Mi(),i.uOnda.value=1e4,e=new Yt,t=new Pt(30,1,.5,420),e.add(Ws(i));let P=[];for(let C=0;C<26;C++)P.push([-50+C*22,16+St(C,1)*16,-60-St(C,2)*30,14+St(C,3)*14]);e.add(Xs(i,P)),f=new nt(new kt(1100,420).rotateX(-Math.PI/2),new _t({uniforms:i,vertexShader:"varying vec3 vW;varying float vD;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 v=viewMatrix*w;vD=-v.z;gl_Position=projectionMatrix*v;}",fragmentShader:`varying vec3 vW;varying float vD;uniform float uTempo,uNoite;uniform vec3 uCor,uCeu2;${Si}
 void main(){vec3 c=vec3(.19,.53,.78);vec2 q=floor(vW.xz*vec2(1.6,3.2));float t=floor(uTempo*2.5);float o=sin(q.x*.35+q.y*1.3+t*.35)*sin(q.y*.61-t*.21+q.x*.07);c+=vec3(.05,.07,.07)*step(.25,sin(vW.z*.35+sin(vW.x*.11)*2.+uTempo*.25));float r=rnd(floor(q/vec2(3.,1.))+floor(t*.16+rnd(floor(q/vec2(3.,1.)))));c+=vec3(.42,.36,.24)*step(.93,o)*step(.55,r);
 vec3 f=c*mix(uCor,vec3(dot(uCor,vec3(.33)))*vec3(.95,1.,1.08),.62)*1.04;f=mix(f,uCeu2,smoothstep(75.,230.,vD)*.94);gl_FragColor=vec4(f,1.);}`})),f.position.set(216,-.02,-40),f.renderOrder=0,e.add(f);{let C=M.ilhas.flores,I=C.w;if(!C.limpa){C.limpa=1,C.q=[...C.q].map((J,k)=>k%I<2?"3":J).join("");let z=[];for(let J=0;J<C.inst.length;J+=7)C.inst[J+1]+M.sp[C.inst[J]][2]/2>34&&z.push(...C.inst.slice(J,J+7));C.inst=z}}for(let C=0;C<li.length;C++){let[I,z,J]=li[C],k={praia:y,montanha:g,ilhas:M}[z],$=k.ilhas[I],G=oi(i,k,$,L[C],{lado:J,altura:Uv,alto:$.degraus?0:.5,fundo:$.degraus?-1.2:-.5,pronta:1,verso:1,pocas:I==="estrelas"?Array.from({length:26},(X,ne)=>[4+St(ne,1)*26,4+St(ne,2)*16,4.4,["#7fe0ff","#b48fff","#8fffc8","#ffd9a0"][ne%4],1]):I==="vulcao"?[[15,9,7,"#ff8a3c",1],[21,14,4,"#ff8a3c",1]]:[],ganho:C===1||C===5?1.1:C===7?1.5:1,semPorta:z==="ilhas"}),[F,U]=b(C);G.G.position.set(F-$.w/2,$.degraus?1:0,U-$.h/2),G.x=F,G.z=U,G.l=$,G.lib,e.add(G.G),s.push(G),await new Promise(X=>setTimeout(X))}{let C=s[1],[I,z]=[C.l.marcos.find(X=>X[1]===0),C.l.marcos.find(X=>X[1]>5)],J=C.G.position,k=new O(I[0]+1.6+J.x,3.6+J.y,I[2]-1+J.z),$=new O(22+4.5+J.x,9+5.6+J.y,z[2]+3+J.z);d={A:k,B:$};let G=new gt().setFromPoints([k,$]);e.add(new Ts(G,new As({color:3352863})));let F=new Tn(.3,1,.3),U=new nn({color:5921384});for(let X of[0,.36,.68,1]){let ne=k.clone().lerp($,X),V=ne.z-J.z,ae=C.nivel.find(me=>V>=me[0]&&V<=me[1])||C.nivel[0],pe=ae[2]+J.y,Ee=new nt(F,U);Ee.scale.y=ne.y-pe+.2,Ee.position.set(ne.x,(ne.y+pe)/2,ne.z),e.add(Ee)}}x=E.sp[E.quem.balao[0][0]][3]/16,n=wi(i,E,["barca","cabine","cabine","s1","tm4","f5","s4","n2","tv1","gaivota","gaivota","gaivota","gaivota","barquinho","barco2","balao","foca","cao0","gato2"],{fino:{barca:15,cabine:20,gaivota:2,barquinho:7,barco2:7,balao:12}}),_=n.atores[0],_.x=-8,_.z=24,_.sx=_.sy=1.5,e.add(n.malha,n.sombra);let N=[],D=s[3];for(let C=0;C<14;C++)N.push([D.x-1.6+Math.random(),9.6,D.z-3.5,4]);for(let C=0;C<150;C++)N.push([s[5].x-20+Math.random()*40,Math.random()*14,s[5].z-14+Math.random()*30,5]);for(let C=0;C<150;C++)N.push([s[1].x-22+Math.random()*44,6+Math.random()*12,s[1].z-26+Math.random()*30,5]);for(let C=0;C<90;C++)N.push([s[7].x-14+Math.random()*28,1+Math.random()*3,s[7].z-10+Math.random()*20,1]);for(let C=0;C<60;C++)N.push([s[4].x-14+Math.random()*26,Math.random()*9,s[4].z-12+Math.random()*24,2]);h=Ai(i,N),h.v.uNeve.value=1,e.add(h)},mede(E){t&&(t.aspect=E.W/E.H,t.fov=t.aspect<.8?36:28,t.updateProjectionMatrix(),i.uPx.value=E.H*E.dpr/2/Math.tan(t.fov*Math.PI/360),i.uAsp.value.set(t.aspect,1))},controle(E,y){if(E!=="ilha")return!1;let g=rt(this.base+a,0,8);if(y==="girar")return this.escolheu=!0,c=.11,!0;let M=y==="proxima"?g+1:y==="anterior"?g-1:li.findIndex(L=>L[0]===y);return M<0&&y!=="anterior"&&(M=+y),M>=-1&&(M=(M+9)%9,this.escolheu=!0,a=M-this.base),!0},base:0,anda(E){let{t:y,dt:g,vivo:M}=E,L=E.sec.mundo;i.uTempo.value=y,L.curta&&!this.escolheu&&L.visto===0&&(this.volta=0);let P=L.curta?this.escolheu?this.base:Math.floor(Math.max(0,L.visto-1)/6.5)%9:rt(Math.floor(L.l*9.001),0,8);P!==this.base&&(this.base=P,a=0);let N=rt(P+a,0,8);N!==p&&(p=N,m=y,o=c=0,E.avisa("estado",{ilha:li[N][0],indice:N,total:9})),r=M&&Math.abs(N-r)<3.5?r+(N-r)*(1-Math.pow(.09,g)):M?N-Math.sign(N-r)*3:N,Math.abs(N-r)<.002&&(r=N);let D=Math.floor(r),C=Math.min(8,D+1),I=wt(0,1,r-D),z=W=>pt(li[D][W],li[C][W],I);if(u=z(3),Hs(i,u),i.uNev.value=0,!(E.toque&&E.toque.c===this)&&(o+=c,c*=.955,Math.abs(c)<.004)){let W=Math.round(o/6.283)*6.283;o+=(W-o)*(M?.03:.2)}let J=t.aspect<.8,k=Math.tan(t.fov*Math.PI/360),$=1-Math.min(1,Math.abs(r-1)),G=z(J?4:5),F=Math.sin((r-Math.floor(r))*Math.PI)*14,U=Math.max(G/2/(k*t.aspect),(J?pt(15,27,$)/L.f:25)/2/k)+F,X=pt(s[D].x,s[C].x,I)-(J?0:G*.12),ne=pt(s[D].z,s[C].z,I)+$*4+(J?0:(1-$)*4.4),V=J?pt(.62,.6,$):pt(.36,.44,$),ae=o+(E.quieto?.12:Math.sin(y*.16)*.12),pe=(J?1:2.6)+$*3.5;t.position.set(X+Math.sin(ae)*Math.cos(V)*U,pe+Math.sin(V)*U,ne+Math.cos(ae)*Math.cos(V)*U),t.lookAt(X,pe,ne),E.encaixa(t,L.c),w&&(t.position.set(...w.p),t.lookAt(...w.l));for(let W=0;W<9;W++)s[W].G.visible=Math.abs(W-r)<2.1;let Ee=n.atores,me=s[N],Q=me.x+(N===1?15:N===0?9:3.6),Ce=me.z+(N===1?31:N===0?17:me.l.h/2+1.2),de=Q-_.x,ve=Ce-_.z,Te=Math.hypot(de,ve),ie=M?Math.min(Te,Math.max(4,Te*.9)*g):Te;Te>.05&&(_.x+=de/Te*ie,_.z+=ve/Te*ie+(Te>8?Math.sin(rt(Te/54)*3.14)*g*6:0)),_.y=-.35+Math.sin(y*1.5)*.12,_.ry=rt(de*.02,-.35,.35)+Math.sin(y*.9)*.04,_.sombra=0;for(let W of[1,2]){let Y=Ee[W],j=(y*.045+(W-1)*.5)%1,re=W===1?j:1-j;Y.x=pt(d.A.x,d.B.x,re),Y.y=pt(d.A.y,d.B.y,re)-2.85,Y.z=pt(d.A.z,d.B.z,re)+.4,Y.ry=Math.sin(y*1.4+W)*.09,Y.sombra=0,Y.sx=Y.sy=.95,Y.ve=Math.abs(r-1)<2}if(this.em!==N){this.em=N;let W=me.l,Y=[];if(W.q)for(let j=2;j<W.h-2;j++)for(let re=2;re<W.w-2;re++){let Ne=W.q.charCodeAt(j*W.w+re)-48;[1,7,8,16,42,32].includes(Ne)&&Y.push([re,j])}if(W.q&&Y.length<25)for(let j=2;j<W.h-2;j++)for(let re=2;re<W.w-2;re++)[0,9].includes(W.q.charCodeAt(j*W.w+re)-48)&&Y.push([re,j]);for(let j=3;j<19;j++){if(j>8&&j<16)continue;let re=Ee[j],Ne;if(W.degraus){let De=me.nivel[[3,3,2,3,1,0][j%6]];Ne=[16+St(j,N)*12,pt(De[0]+3,De[1]-1.5,St(j,3)),De[2]+1]}else{let De=Y[Math.floor(St(j*7.3+N*3.1,j)*Y.length)]||[W.w/2,W.h/2];Ne=[De[0]+.5,De[1]+.7,.5]}re.x0=me.x-W.w/2+Ne[0],re.z0=me.z-W.h/2+Ne[1],re.y=Ne[2],re.x=re.x0,re.z=re.z0,re.nasce=y+.25+j*.05}Ee[16].ve=N===5}for(let W=3;W<19;W++){if(W>8&&W<16)continue;let Y=Ee[W],j=rt((y-Y.nasce)*3),re=1.5*(j<1&&M?Math.sin(j*2.2)*1.2:1),Ne=Math.sin(y*.5+W*2);Y.x=Y.x0+Ne*.8,Y.anda=Math.abs(Math.cos(y*.5+W*2))>.3,Y.vira=Math.cos(y*.5+W*2)>0?1:-1,W>8?(Y.q=0,Y.ry=0,Y.espelha=1):Zn(Y,y,y<(Y.feliz||0)&&Y.feliz),Y.sx=Y.sy=re,Y.ve=(W!==16||N===5)&&j>0}for(let W=9;W<13;W++){let Y=Ee[W],j=y*.25+W*1.7;Y.x=me.x+Math.sin(j)*(16+W),Y.z=me.z+Math.cos(j*.8)*12,Y.y=9+W%3*2+Math.sin(y+W),Y.sx=1.9,Y.sy=1.9*(.75+.35*Math.sin(y*9+W)),Y.espelha=1,Y.vira=Math.cos(j)>0?1:-1,Y.sombra=0}{let W=Ee[13],Y=Ee[14],j=Ee[15],re=me.x;W.x=re-24+y*.8%60,W.z=me.z+19+(N===1?14:0),Y.x=re+26-(y*.6+20)%60,Y.z=me.z-20-(N===1?14:0);for(let Ge of[W,Y])Ge.y=-.2+Math.sin(y*1.7+Ge.i)*.1,Ge.sx=Ge.sy=1.4,Ge.sombra=0,Ge.ry=Math.sin(y+Ge.i)*.06;Y.espelha=1,Y.vira=-1,t.updateMatrixWorld();let Ne=U*1.75,De=E.ponto((J?.17:.86)+Math.sin(y*.05)*.03,(J?.5+L.c-L.f/2+.115:.25)+Math.sin(y*.5)*.006,Ne,t);j.x=De.x,j.y=De.y,j.z=De.z,j.sx=j.sy=(J?.085:.12)*2*Ne*k/x,j.sombra=0}n.grava()},desenha:E=>E.R.render(e,t),move(E,y){c=-y*.008,o+=c},toque(E,y){let g=y.mira(E,t).ray,M=new O,L=null,P=1.2;for(let z of n.atores){if(!z.ve)continue;let J=g.distanceToPoint(M.set(z.x,z.y+.9,z.z));J<P&&(P=J,L=z)}if(L)return void(L.feliz=y.t+1.3);let N=g.origin,D=g.direction,C=-(N.y-1.5)/D.y,I=s[p];I.U.uToque.value.set(N.x+D.x*C-I.G.position.x,N.z+D.z*C-I.G.position.z,y.t,2.4),y.avisa("lugar",{id:li[p][0],chegou:!0,x:E.clientX,y:E.clientY})}}}var xd=["#7fe0ff","#b48fff","#8fffc8"],Fv=i=>{let e=new nt(new kt(2,2),new _t({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 vU;uniform vec2 uAsp;uniform float uTempo;float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 p=floor(vU*uAsp*110.)/110.;float y=1.-p.y;vec3 c=mix(vec3(.03,.02,.075),vec3(.085,.055,.19),smoothstep(0.,.55,y));c+=vec3(.05,.03,.12)*smoothstep(.5,0.,distance(p,vec2(uAsp.x*.5,.45)));
for(int i=0;i<3;i++){float f=float(i),w=.16-.035*f,x=p.x/w+f*7.3,k=floor(x),d=abs(fract(x)-.5)*2.,h=(.10+.16*r(vec2(k,f)))*(1.25-f*.22)*(uAsp.x<.8?1.75:1.);float b=h*(1.-pow(d,.75))+.045*(1.-f*.3)+.02*r(vec2(floor(p.x*36.),f));if(y<b)c=mix(vec3(.13,.09,.27),vec3(.045,.03,.10),f*.5)*(1.-.35*step(d,.0))*(.85+.3*step(.0,fract(x)-.5)*.6);}
vec2 g=floor(vU*uAsp*170.);float s=r(g);c+=step(.9975,s)*(.35+.35*sin(uTempo*1.4+s*800.))*mix(vec3(.4,.8,1.),vec3(.7,.5,1.),r(g+3.));gl_FragColor=vec4(c,1.);}`}));return e.frustumCulled=!1,e.renderOrder=-10,e};function vd(){let i,e,t,n,s,r,a,l,o,c=0,u=0,f,d=null,h=null,p=0;return{secoes:["fundezas"],get cam(){return t},altar:()=>[o.altar[0],.9,o.altar[1]],livre:_=>d=_,async carrega(){let[_,m,x]=await Promise.all([an("gente"),an("fundezas",1),Gs("ilha-fundezas")]);o=m.ilhas.fundezas,i=Mi(),e=new Yt,t=new Pt(30,1,.3,200),i.uCinza.value=1,i.uNoite.value=1,i.uOnda.value=1e4,i.uCor.value.set(.4,.33,.6),i.uCeu1.value.set(.035,.025,.08),i.uCeu2.value.set(.1,.06,.2),i.uFim.value.set(.07,.045,.15),i.uNev.value=.5,i.uForca.value=0,i.uOrig.value.set(13,10),e.add(Fv(i));let[w,T]=o.altar,b=o.brilho.map(([D,C,I,z])=>[D,C+(I==="cogumL"?.3:0),{cogumL:4.6,cogG:6,cristalE:3,cristalG:2.6,cogumL1:2.4,luzinha:1.3}[I]||2,I==="cristalE"?["#7fd3ff","#ff9fe0","#8fffc0"][z]:xd[z||0],I==="luzinha"?.6:1]);b.push([w,T+.4,5,"#ffd98a",1]),n=oi(i,m,o,x,{lado:4,altura:D=>D===27||D===29?0:-9,fundo:-2.4,pronta:1,ganho:1.5,pocas:b,semPorta:1}),e.add(n.G),r=Nl(Array.from({length:o.h*o.w},(D,C)=>{let I=o.q.charCodeAt(C)-48,z=C%o.w,J=C/o.w|0;return(I===27||I===29)&&!o.brilho.some(k=>k[2]!=="luzinha"&&Math.abs(k[0]-.5-z)<1&&Math.abs(k[1]-1-J)<1)&&!(Math.abs(z+.5-w)<1&&Math.abs(J+1-T)<1.1)?".":"#"}).join(""),o.w,o.h),s=wi(i,_,["s1","f3","tm4","bbM"],{luz:n.U.uLuz,reg:n.U.uReg}),a=s.atores[0],s.V.uCor={value:new O(.8,.74,.98)},s.atores.forEach((D,C)=>{let I=r.perto(w+[1.6,-5,6,3][C],T+[2.4,2,-1,5][C])||[w,T];D.x=I[0]+.5,D.z=I[1]+.7,D.sx=D.sy=1.35,D.espera=1+C}),l=qs();let E=[];for(let D=0;D<120;D++)E.push([Math.random()*o.w,Math.random()*2,Math.random()*o.h,6]);let y=Ai(i,E),g=[],M=[],L=[];for(let[D,C,I,z]of o.brilho){if(I==="luzinha")continue;g.push(D,{cogumL:1.7,cogG:2.6,cristalE:.7,cristalG:.7}[I]||.6,C+.2);let J=new Qe(I==="cristalE"?["#7fd3ff","#ff9fe0","#8fffc0"][z]:xd[z||0]);M.push(J.r,J.g,J.b),L.push({cogumL:4,cogG:6}[I]||2.4)}g.push(w,1.7,T+.1),M.push(1,.72,.35),L.push(4.5);let P=new gt;P.setAttribute("position",new Ye(g,3)),P.setAttribute("aC",new Ye(M,3)),P.setAttribute("aS",new Ye(L,1));let N=new Oi(P,new _t({uniforms:i,transparent:!0,depthWrite:!1,blending:Gi,vertexShader:"attribute vec3 aC;attribute float aS;varying vec3 vC;uniform float uTempo,uPx;uniform vec4 uToque;void main(){vC=aC*(.42+.1*sin(uTempo*1.3+position.x*2.+position.z));float d=distance(position.xz,uToque.xy),t=uTempo-uToque.z;vC*=1.+2.2*smoothstep(1.2,0.,abs(d-t*7.))*step(0.,t)*step(t,3.);vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=aS*uPx/-v.z;}",fragmentShader:"varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*pow(max(0.,1.-d),2.2),1.);}"}));N.frustumCulled=!1,N.renderOrder=7,e.add(s.malha,s.sombra,l,y,N),f=new O(a.x,0,a.z)},mede(_){t&&(t.aspect=_.W/_.H,t.fov=t.aspect<.8?36:28,t.updateProjectionMatrix(),i.uPx.value=_.H*_.dpr/2/Math.tan(t.fov*Math.PI/360),i.uAsp.value.set(t.aspect,1))},anda(_){let{t:m,dt:x,vivo:w}=_,T=_.sec.fundezas;i.uTempo.value=m;for(let I of s.atores){if(I.anda=!1,w&&!(m<(I.feliz||0))){if(I.rota?.length)na(I,x,I===a&&h?3.4:1.5)&&I===a&&h&&(h.ao?.(),h=null,I.espera=5);else if((I.espera-=x)<0){I.espera=1.5+Math.random()*3;let[z,J]=o.altar;I.rota=I===a?r.rota(I.x,I.z,z-4+Math.random()*9,J+1.8+Math.random()*4):r.rota(I.x,I.z,rt(I.x+(Math.random()-.5)*12,1,o.w-1),rt(I.z+(Math.random()-.5)*10,1,o.h-1)).slice(0,14)}}Zn(I,m,m<(I.feliz||0)&&I.feliz)}s.grava(),l.anda(m),_.toque&&_.toque.c===this||(c+=u,u*=.93,c*=.985),c=rt(c,-.7,.7);let b=t.aspect<.8,E=Math.tan(t.fov*Math.PI/360),y=1-Math.pow(.3,x);f.x+=(rt(a.x,8,o.w-8)-f.x)*y,f.z+=(rt(a.z,7,o.h-6)-f.z)*y;let g=b?15.5:31,M=Math.max(g/2/(E*t.aspect),(b?13/T.f:20)/2/E)*pt(1.12,1,wt(0,.4,T.l)),L=b?.6:.2,P=pt(o.w/2,f.x,L)-(b?0:4),N=pt(o.h/2,f.z,L),D=c+pt(-.2,.2,T.l)+Math.sin(m*.13)*.03,C=b?.62:.56;t.position.set(P+Math.sin(D)*Math.cos(C)*M,1.4+Math.sin(C)*M,N+Math.cos(D)*Math.cos(C)*M),t.lookAt(P,1.4,N),_.encaixa(t,T.c),d&&(t.position.set(...d.p),t.lookAt(...d.l))},desenha:_=>_.R.render(e,t),move(_,m){u=-m*.005,c+=u},toque(_,m){let x=m.mira(_,t).ray,w=new O,T=x.origin,b=x.direction,[E,y]=o.altar;for(let N of s.atores)if(x.distanceToPoint(w.set(N.x,.8,N.z))<.9){N.feliz=m.t+1.3,l.de(N,m.t);return}let g=-T.y/b.y,M=T.x+b.x*g,L=T.z+b.z*g;if(g<0)return;i.uToque.value.set(M,L,m.t,1.4),n.U.uToque.value.set(M,L,m.t,1.4);let P=x.distanceToPoint(w.set(E,.8,y))<1.3;h=P?{ao(){i.uToque.value.set(E,y,i.uTempo.value,1.4),m.avisa("lugar",{id:"altar",chegou:!0,...m.naTela(E,1.8,y,t)})}}:{},P&&m.avisa("lugar",{id:"altar",chegou:!1,...m.naTela(E,1.8,y,t)}),a.rota=r.rota(a.x,a.z,P?E:M,P?y+1.2:L)}}}var en=null,Ys=[],wu=[],Dl=document.documentElement,Tu=(i,e={})=>{let t=i==="lugar";document.dispatchEvent(new CustomEvent(t?"mopalu:lugar":"mopalu:cena",{detail:t?e:{tipo:i,...e}}))},Au=()=>(Dl.classList.remove("cenas-vivas"),Dl.classList.add("cenas-fixas"),Tu("fixa"),!1),aa=window.MopaluCenas={vivo:!1,ILHAS:["praia","montanha","coqueiros","vulcao","flores","gelada","piratas","estrelas","ilhota"],async iniciar(i={}){if(en)return!0;let e=typeof i.canvas=="object"&&i.canvas||document.querySelector(i.canvas||"#palco"),t=i.quieto??matchMedia("(prefers-reduced-motion:reduce)").matches;if(!e||!i.forcar&&(t||navigator.connection?.saveData))return Au();jf(i.base||"assets/cenas/");try{en=ed({cv:e,quieto:t,guarda:!!window.__foto,avisa:Tu,caiu(){aa.vivo=!1,Au()}})}catch{return en=null,Au()}Ys=[fd(en.R),md(en.R),gd(en.R),vd(en.R)];for(let n of Ys)en.poe(n);return aa.cenas=Ys,aa.S=en,new Promise(n=>{let s=r=>{r.detail.tipo==="pronta"&&(document.removeEventListener("mopalu:cena",s),requestAnimationFrame(()=>{Dl.classList.remove("cenas-fixas"),Dl.classList.add("cenas-vivas"),aa.vivo=!0;for(let a of wu)aa.controle(...a);wu=[],Tu("viva"),n(!0)}))};document.addEventListener("mopalu:cena",s),en.e.pinta(60)})},controle(i,e){if(!en)return void wu.push([i,e]);for(let t of Ys)if(t.controle){let n=()=>{t.controle(i,e,en.e),en.e.pinta(60)};t.pronta?n():(t.fila??(t.fila=[])).push(n)}},estado:()=>Object.assign({},...Ys.filter(i=>i.pronta).map(i=>i.estado?.())),pausar(){en?.pausa(!0)},continuar(){en?.pausa(!1)}};document.addEventListener("mopalu:cena",i=>{if(i.detail.tipo==="pronta"){for(let e of Ys)if(e.pronta&&e.fila){let t=e.fila;e.fila=null,t.forEach(n=>n())}}});document.dispatchEvent(new CustomEvent("mopalu:cena",{detail:{tipo:"carregada"}}));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
